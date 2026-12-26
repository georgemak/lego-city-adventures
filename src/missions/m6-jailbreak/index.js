// Mission 6, Jailbreak Patrol (adventures/missions/06-jailbreak-patrol.md).
// Officer {name} takes the police car on patrol: three corners of the city, and a go with the siren. Then the alarm:
// the villains break out of Brick Rock Prison and race for the North and South Bridges. Bump them, or "siren tag" them
// (stay close behind with the siren on), or, for Flo on foot, roll up slowly with the siren on or tag her on foot.
// Every villain shows on the map with the time left to their bridge. Made so a 7-year-old can win on Easy: the
// numbers are tested by a bot in tools/checks/m6.js, the bridge guard holds the first villain to reach a bridge,
// far-away villains slow down, and every catch is a checkpoint.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { ax, sz } from '../../world.js';
import { damp, mulberry32 } from '../../util.js';
import { STATION } from '../../city/landmarks/police-station.js';
import { PRISON } from '../../city/landmarks/prison.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Actor, dressOfficer } from '../m4-transport/cast.js';
import { VanRules, SirenSound, makeWay } from '../m4-transport/rules.js';
import { emojiSprite } from '../sq-kit/bits.js';
import { PatrolCar } from './patrol-car.js';
import { Villain, VILLAINS, Bags } from './villains.js';
import { Bridges } from './bridges.js';
import { Hud, fmt } from './hud.js';
import { Guide } from './guide.js';
import { hiVis } from './looks.js';

// Easy / Normal tuning from the brief. Speeds m/s, times s, distances m.
export const TUNE = {
  easy: { tagR: 15, tagSecs: 4, floR: 6, save: true, rubber: true },
  normal: { tagR: 12, tagSecs: 5, floR: 5, save: false, rubber: false },
  floSpeed: 8,         // the police car must be slower than this for Flo to give up
  bump: 1.45,          // radius round the police car's middle (and nose and tail) that counts as a bump
  rubberAt: 500, rubberMul: 0.8, helperMul: 0.85,
  saveAt: 60, saveHold: 15, saveStop: 9.5, // the bridge guard save: spotted this far from the gate, held this long, this far before it
  ring: 11,            // patrol corners: how close counts
};
const CHIEF = { name: 'Chief Marlow', face: '👮', color: '#4f86ff', pitch: 0.8 };
const SPARKY = { name: 'Sergeant Sparky', face: '📻', color: '#2fbf71', pitch: 1.1 };
const GUARD = { name: 'Bridge guard', face: '💂', color: '#9aa3b2', pitch: 0.92 };
const BLUE = '#2f9bff', RED = '#e8352c';
// the patrol corners: N(3,12) by the Tower, N(6,10) by the Car Wash, N(4,5) at the Park's north gate
const PATROL = [
  { a: 3, s: 12, name: 'the Tower corner', label: '🗼 Tower corner' },
  { a: 6, s: 10, name: 'the Car Wash corner', label: '🫧 Car Wash corner' },
  { a: 4, s: 5, name: 'the Park North gate', label: '🌳 Park North gate' },
].map((c) => ({ ...c, x: ax(c.a), z: sz(c.s) }));
const ALARM_AT = { x: ax(4) + 14, z: sz(5) - 4.6, yaw: -Math.PI / 2 }; // the 'alarm' checkpoint: on street 5 by the park gate
const JINGLE = [76, 79, 84, 79, 81, 77, 79, 76];
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class JailbreakPatrol extends Mission {
  static checkpoints = ['start', 'alarm'];

  begin(checkpoint = 'start', data = {}) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player, L = g.landmarks;
    const seed = data.seed != null ? data.seed : +(/[?&]seed=(\d+)/.exec(location.search) || [])[1] || 1;
    this.rnd = mulberry32(seed);
    if (data.normal != null) this.normal = !!data.normal;
    else if (this.normal == null) this.normal = /[?&]difficulty=normal\b/.test(location.search);
    this.cp = checkpoint; this.queue.length = 0; this.sayT = 0;
    this.hud.hideCard(); this.hud.alarm(false); this.hud.strip(null); this.hud.tag(null);
    this.ring.hide(); this.guide.set(null); this.won = false;
    L.prison.gate.snap(false); L.policeStation.barrier.snap(false);
    this._clearChase();
    this.retries = 0; this.saveEver = false; this.sirenTried = false; this.sirenAsked = false; this.redT = 0;
    if (p.state === 'drive' && p.car !== this.car) p.exitCar();
    if (checkpoint === 'alarm') {
      this.car.place(ALARM_AT.x, ALARM_AT.z, ALARM_AT.yaw); this._seat(); this.car.setSiren(false);
      this._alarm();
      return;
    }
    // the start: in the patrol car in the station yard, the Chief outside
    this.car.place(STATION.car.x, STATION.car.z, STATION.car.yaw); this._seat(); this.car.setSiren(false);
    this.chief.show(true); this.chief.place(STATION.chief.x, STATION.chief.z, STATION.chief.yaw); this.chief.act('idle');
    this.k = 0; this.rules.reset();
    if (data.normal == null && this.game.missions.isDone('m6') && !/[?&]difficulty=/.test(location.search)) { this._stage('choose'); this.hud.choiceCard(); }
    else this._go();
  }

  _go() {
    this.hud.hideCard();
    this._stage('patrol');
    this.game.ui.showBanner('JAILBREAK PATROL', this.normal ? 'Normal: five villains!' : 'Time for your patrol!', 3.2, RED);
    this.say(CHIEF, 'Time for your patrol, Officer {name}! Drive round the city and keep everyone safe.', true);
    this.say(SPARKY, 'Sparky on the radio! First stop: the Tower corner. Follow the blue arrows.');
  }

  _setup() {
    const g = this.game, p = g.player, S = g.scene;
    this.hud = new Hud(g); this.queue = []; this.sayT = 0;
    this.car = new PatrolCar(g);
    this.rules = new VanRules(g, this.car, { crashSpeed: 99, kerbSpeed: 99, sirenPass: 14 });
    this.siren = new SirenSound(g.audio);
    this.ring = new Beacon(S, '#ffd21f', TUNE.ring - 1);
    this.guide = new Guide(S);
    this.chief = new Actor(g, 'chief'); CHIEF.actor = this.chief;
    this.bags = new Bags(g);
    this.vs = []; this.climbers = []; this.arrows = [];
    this.wpPos = new THREE.Vector3(); this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    this.wasDriving = false; this.padLb = false; this.jingleT = 0;
    // the uniform: police colours, cap and tie, and the lime hi-vis vest
    p.setColors('#0a3463', '#0a3463'); dressOfficer(p.model); hiVis(p.model);
    p.car = this.car;
    this._hookCar();
  }

  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.car; }
  get tune() { return this.normal ? TUNE.normal : TUNE.easy; }
  get helper() { return (this.game.assist || 1) > 1 || (this.snap && this.snap.fails >= 2); }

  _seat() {
    const g = this.game, p = g.player;
    if (!this.driving) { p.enterCar(this.car); g.ui.setDriving(true); }
    g.cam.yaw = this.car.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
  }

  // The car moves inside the hero car's update, so it has moved before the player sits in it each frame.
  _hookCar() {
    const car = this.game.car, prev = car.update, mine = this.car;
    const hook = function (dt, input) { prev.call(this, dt, input); if (hook.on) mine.update(dt, input); };
    hook.on = true; car.update = hook; this.hook = { car, prev, fn: hook };
  }
  _unhookCar() {
    const h = this.hook; if (!h) return;
    h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev;
    this.hook = null;
  }

  // ---------------------------------------------------------------- talking
  say(who, text, now = false) {
    text = text.replace('{name}', this.game.save.name || 'friend');
    if (now) { this.queue.length = 0; this._speak(who, text, true); }
    else if (this.sayT > 0 || this.queue.length) { if (this.queue.length < 4) this.queue.push([who, text]); }
    else this._speak(who, text);
  }
  _speak(who, text, now = false) {
    const secs = 1.4 + text.length * 0.062;
    this.sayT = secs; this.hud.say(who, text, secs + 0.6);
    if (who.actor && who.actor.visible) who.actor.talk(secs * 0.85);
    this.game.audio.speak(text, who.pitch, 1, now);
  }

  _stage(name) { this.stage = name; this.st = 0; }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, car = this.car;
    this.st += dt;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    this._vehicleKey(input);
    this._sirenKey(input);
    if (this.driving) g.audio.engine(true, car.speed, car.turbo);
    this.siren.update(dt, car.siren);
    if (car.siren) makeWay(g, car, dt);
    this['_' + this.stage](dt, input);
    if (!this.hud) return; // the stage ended the mission
    this._barrier();
    g.landmarks.policeStation.update(dt); g.landmarks.prison.update(dt);
    this.chief.update(dt); this.ring.update(dt); this.bags.update(dt, this.driving ? car : null);
    if (this.bridges) this.bridges.update(dt);
    const chase = this.stage === 'chase';
    this.guide.update(dt, car.pos.x, car.pos.z, this.driving && (this.stage === 'patrol' || chase));
    this.hud.dash(this.driving && this.stage !== 'ceremony' && this.stage !== 'results', Math.hypot(car.vel.x, car.vel.z) * 3.6, car.siren);
    this.hud.update(dt, this._marks(), input.keys.has('Tab') && (this.stage === 'patrol' || chase || this.stage === 'failed'));
    this.wasDriving = this.driving;
  }

  // C next to the patrol car gets in (main.js only knows the hero's own car); getting out is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, car = this.car;
    if (p.state === 'drive' && p.car !== car) { p.exitCar(); g.ui.setDriving(false); g.ui.showBanner('USE YOUR POLICE CAR!', '', 2, BLUE); }
    if (p.state === 'drive' || !(this.stage === 'patrol' || this.stage === 'chase' || this.stage === 'choose')) return;
    if ((p.state === 'ground' || p.state === 'air') && car.inReach(p.pos)) {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(car); g.cam.yaw = car.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
        g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
      } else g.ui.setPrompt('🚓 Press <b>C</b> to drive the police car!');
    }
  }

  // R, or the left shoulder button of a gamepad
  _sirenKey(input) {
    let pad = false;
    for (const gp of navigator.getGamepads ? navigator.getGamepads() : []) if (gp && gp.connected && gp.mapping === 'standard') pad = !!(gp.buttons[4] && gp.buttons[4].pressed);
    const pressed = input.pressed.has('KeyR') || (pad && !this.padLb);
    this.padLb = pad;
    if (!pressed || !this.driving || this.car.frozen) return;
    this.car.setSiren(!this.car.siren); this.game.audio.tone(this.car.siren ? 620 : 440, 0.1, { vol: 0.15 });
    if (this.car.siren && !this.sirenTried) { this.sirenTried = true; if (this.stage === 'patrol') this.game.fx.pop('WEE-WOO!', _v.copy(this.car.pos).setY(4), '#4f86ff', 3); }
  }

  // the station's barrier lifts for the car and drops behind it
  _barrier() {
    const b = this.game.landmarks.policeStation.barrier, v = this.car.pos, d = Math.hypot(v.x - STATION.gate.x, v.z - STATION.gate.z);
    if (this.driving && d < 16) b.open(); else if (d > 18) b.close();
  }

  // ---------------------------------------------------------------- part 1: the patrol
  // any input can pick: 1 or 2; A / D (or the stick) to light one up, then F, a click or a pad button; or a click on a box
  _choose(dt, input) {
    const H = this.hud, p = input.pressed, x = input.moveX;
    if (Math.abs(x) > 0.5) H.choiceHi(x > 0 ? 2 : 1);
    const pick = p.has('Digit1') || p.has('Numpad1') ? 1 : p.has('Digit2') || p.has('Numpad2') ? 2 : H.picked || (input.actionPressed ? H.hi : 0);
    if (!pick) return;
    this.normal = pick === 2; this.game.audio.coin(pick * 3);
    this._go();
  }

  _patrol(dt) {
    const g = this.game, car = this.car, c = PATROL[this.k];
    this.ring.set(c.x, c.z); this.guide.set(c);
    this.hud.objective(this.k === 1 && !this.sirenTried ? `Patrol: ${c.label} — try your siren (R)!` : `Patrol: drive to ${c.label}`);
    g.ui.setWaypoint({ pos: this.wpPos.set(c.x, 1.5, c.z), label: c.label, color: '#ffd21f' });
    // rules are watched on patrol: a red light gets a word from Sparky, nothing more
    this.rules.update(dt); this.redT -= dt;
    for (const e of this.rules.events) if (e.type === 'redLight' && this.redT <= 0) { this.redT = 6; this.say(SPARKY, 'Officer, set a good example! Red means stop.', true); }
    if (!this.driving || Math.hypot(car.pos.x - c.x, car.pos.z - c.z) > TUNE.ring) return;
    if (this.k === 1 && !this.sirenTried) {
      g.ui.setPrompt('🚨 Press <b>R</b> to try your siren!');
      if (!this.sirenAsked) { this.sirenAsked = true; this.say(SPARKY, 'Try your siren! Press R.', true); }
      return;
    }
    g.audio.coin(4 + this.k * 2); g.fx.pop(this.k === 2 ? 'ALL CLEAR?' : 'ALL CLEAR!', _v.copy(car.pos).setY(4.5), '#8fe39f', 3);
    this.k++;
    if (this.k === 1) this.say(SPARKY, 'Lovely driving! Now the Car Wash corner, and try your siren on the way. Press R!', true);
    else if (this.k === 2) this.say(SPARKY, 'Wee-woo! Great siren. Last stop: the Park North gate.', true);
    else this._alarm();
  }

  // ---------------------------------------------------------------- the alarm (a 3 s cut-scene)
  _alarm() {
    const g = this.game, L = g.landmarks;
    this.cp = 'alarm';
    this.ring.hide(); this.guide.set(null); g.ui.setWaypoint(null); g.ui.setPrompt('');
    this.hud.objective(''); this.hud.alarm(true); this.chief.show(false);
    this.car.frozen = true; this.camPos.copy(g.camera.position);
    L.prison.gate.open();
    this._startChase();
    // the villains climb over the south wall of the prison
    const defs = this.vs.map((v) => v.def), wall = PRISON.gate.z - 1;
    this.climbers = defs.map((d, i) => {
      const a = new Actor(g, d.look), x = PRISON.gate.x - 20 + i * (40 / Math.max(1, defs.length - 1));
      a.place(x, wall - 4, 0); a.act('cheer'); a.cx = x; a.delay = i * 0.25; return a;
    });
    this._stage('alarming');
    this.say(CHIEF, 'JAILBREAK! The villains are heading for the bridges to get out of town. Catch them all before they reach the bridges!', true);
  }

  _alarming(dt) {
    const g = this.game, t = this.st, wall = PRISON.gate.z - 1;
    if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) g.audio.tone(Math.floor(t * 4) % 2 ? 880 : 660, 0.2, { type: 'square', vol: 0.07 });
    for (const a of this.climbers) {
      const u = Math.max(0, t - a.delay);
      let y = 0, z = wall - 4;
      if (u < 1.1) { y = (u / 1.1) * 6.6; z = wall - 4 + (u / 1.1) * 3.4; }
      else if (u < 1.9) { const k = (u - 1.1) / 0.8; y = 6.6 + Math.sin(k * Math.PI) * 1.2 - k * 6.6; z = wall - 0.6 + k * 5; }
      else { z = wall + 4.4 + (u - 1.9) * 6; }
      a.pos.set(a.cx, y, z); a.update(dt); a.root.position.set(a.cx, y + 0.2, z);
    }
    // the camera looks at the prison wall from the street
    const cam = g.camera;
    _v.set(PRISON.gate.x + 16, 9, wall + 30); cam.position.copy(_v); cam.lookAt(_w.set(PRISON.gate.x, 4.5, wall));
    if (t > 3) this._endAlarm();
  }

  _endAlarm() {
    const g = this.game;
    for (const a of this.climbers) a.dispose(); this.climbers = [];
    this.hud.alarm(false); this.car.frozen = false; g.cam.first = true; g.cam.yaw = this.car.yaw + Math.PI;
    this.car.setSiren(true); this.sirenTried = true; // an emergency now: siren on, the rules are off for the police
    this._takeSnapshot();
    this._stage('chase');
    this.say(SPARKY, this.normal ? 'Five villains are out! Watch the timers on your map.' : 'Four villains are out! Watch the timers on your map. Catch the smallest number first!');
  }

  // ---------------------------------------------------------------- part 2: catch them all
  _startChase() {
    const g = this.game;
    this._clearChase();
    const defs = VILLAINS.filter((d) => this.normal || !d.normalOnly);
    this.vs = defs.map((d) => new Villain(g, d, { normal: this.normal, rnd: this.rnd }));
    this.bridges = new Bridges(g);
    this.arrows = this.vs.map(() => { const s = emojiSprite('🔻', 2.4); s.visible = false; g.scene.add(s); return s; });
    this.clock = 0; this.caught = 0; this.saveUsed = false; this.urgent = null; this.callT = 0; this.snap = null;
    this.hud.strip(this._stripList(), 0, this.vs.length);
  }

  _clearChase() {
    const g = this.game;
    for (const v of this.vs || []) v.dispose();
    for (const a of this.arrows || []) g.scene.remove(a);
    for (const a of this.climbers || []) a.dispose();
    if (this.bridges) this.bridges.dispose();
    this.vs = []; this.arrows = []; this.climbers = []; this.bridges = null;
    if (this.bags) this.bags.clear();
  }

  _chase(dt, input) {
    const g = this.game, car = this.car, T = this.tune;
    this.clock += dt;
    let free = 0;
    for (const v of this.vs) {
      if (v.state === 'waiting' && this.clock >= v.def.release) { v.release(); this.say(SPARKY, v.def.call); }
      // slower when far away (Easy), and in Helper mode
      const far = T.rubber && v.out && Math.hypot(v.pos.x - car.pos.x, v.pos.z - car.pos.z) > TUNE.rubberAt;
      v.mult = damp(v.mult, (far ? TUNE.rubberMul : 1) * (this.helper ? TUNE.helperMul : 1), 1.5, dt);
      if (v.id === 'raven') v.weave(dt, v.out && Math.hypot(v.pos.x - car.pos.x, v.pos.z - car.pos.z) < 20);
      // the first time the police get close, a cheeky shout
      if (v.out && !v.taunted && Math.hypot(v.pos.x - car.pos.x, v.pos.z - car.pos.z) < 30) {
        v.taunted = true; v.actor.bubble("Can't catch me!", 2.2);
        this.say({ name: v.def.name, face: v.def.face, color: v.def.color, pitch: v.def.pitch }, "Can't catch me!");
      }
      // the bridge guard save: the first villain to get near a bridge finds the barrier coming down
      if (T.save && !this.saveUsed && v.state === 'running' && !v.foot && v.route.length - v.s < TUNE.saveAt) this._guardSave(v);
      else if (T.save && !this.saveUsed && v.foot && v.state === 'running' && v.route.length - v.s < 18) this._guardSave(v);
      v.update(dt, this.bags);
      if (v.out && !v.foot) makeWay(g, v, dt);
      if (v.state === 'running' && v.holdAt == null && v.heldBy) { v.heldBy.open(); v.heldBy = null; }
      if (v.state === 'escaped') { this._escaped(v); return; }
      if (v.free) free++;
    }
    this._catches(dt, input);
    if (this.stage !== 'chase') return;
    this._jingle(dt);
    // who is most urgent: the pointer, the GPS and Sparky follow them, and stay on them until they are caught
    let best = this.urgent && this.urgent.out ? this.urgent : null;
    if (!best) for (const v of this.vs) if (v.out && (!best || v.eta() < best.eta())) best = v;
    if (!best) for (const v of this.vs) if (v.state === 'waiting' && (!best || v.def.release < best.def.release)) best = v;
    if (best !== this.urgent) {
      const was = this.urgent; this.urgent = best;
      if (best && was && best.out && this.callT <= 0) { this.callT = 10; this.say(SPARKY, `${best.name} is racing to the ${best.bridge.name}!`); }
    }
    this.callT -= dt;
    const u = this.urgent;
    if (u) {
      this.wpPos.set(u.pos.x, u.pos.y + 2, u.pos.z);
      if (!u.out) this.wpPos.set(PRISON.stop.x, 2, PRISON.stop.z);
      g.ui.setWaypoint({ pos: this.wpPos, label: `🦹 ${u.name} ${u.out ? fmt(u.eta()) : ''}`.trim(), color: RED });
      this.guide.set(u.out ? u.pos : PRISON.stop);
    }
    const how = u && u.foot ? 'Roll up slowly next to her with your siren on, or get out and tag her' : 'Bump them, or stay close behind with your siren on';
    this.hud.objective(this.driving ? `Catch ${u ? u.name : 'them'}! ${how}` : u && u.foot ? `Catch ${u.name}! Run up to her and press F` : 'Back in the police car — press C');
    this.hud.strip(this._stripList(), this.caught, this.vs.length);
    this.vs.forEach((v, i) => { const a = this.arrows[i]; a.visible = v.out; if (a.visible) a.position.set(v.pos.x, v.pos.y + (v.foot ? 4 : 6) + Math.sin(this.clock * 4) * 0.3, v.pos.z); });
    if (!free) this._allCaught();
  }

  _guardSave(v) {
    const gate = this.bridges.gates[v.bridge.id];
    this.saveUsed = true; this.saveEver = true;
    v.holdAt = v.route.length - (v.foot ? 6 : TUNE.saveStop); v.holdFor(TUNE.saveHold); v.heldBy = gate;
    gate.close();
    this.say(GUARD, 'Stop right there!', true);
    this.say(SPARKY, `The bridge guard closed the gate! Quick, catch ${v.name}!`);
  }

  _escaped(v) {
    v.vanish();
    this._fail(`Oh no, ${v.name} got away over the bridge!`, 'Look at the timers on the map — catch the one with the smallest number first!');
  }

  _catches(dt, input) {
    const g = this.game, car = this.car, T = this.tune, p = g.player, drive = this.driving;
    const sp = Math.hypot(car.vel.x, car.vel.z), fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
    let tagging = null;
    for (const v of this.vs) {
      if (!v.out) { v.tagT = 0; continue; }
      const dx = car.pos.x - v.pos.x, dz = car.pos.z - v.pos.z, d = Math.hypot(dx, dz);
      if (v.foot) {
        // Flo gives up to a slow police car with its siren on, or a tag on foot
        if (drive && car.siren && d < T.floR && sp < TUNE.floSpeed) { this._caught(v, 'siren'); continue; }
        if (drive && d < 16) g.ui.setPrompt(car.siren ? '🐢 Slow down next to Flo, and she will give up!' : '🚨 Siren on (<b>R</b>), then roll up slowly next to Flo!');
        if (!drive && p.state !== 'drive') {
          const pd = Math.hypot(p.pos.x - v.pos.x, p.pos.z - v.pos.z);
          if (pd < 2.8) { g.ui.setPrompt(`✋ Press <b>F</b> to catch ${v.name}!`); if (input.actionPressed || pd < 1.2) { g.ui.setPrompt(''); this._caught(v, 'foot'); } }
        }
        continue;
      }
      // a bump: the car's middle, nose or tail touches the villain's vehicle
      if (d < 9 && (v.touches(car.pos.x, car.pos.z, TUNE.bump) || v.touches(car.pos.x + fx * 1.7, car.pos.z + fz * 1.7, 1.1) || v.touches(car.pos.x - fx * 1.7, car.pos.z - fz * 1.7, 1.1))) {
        car.vel.x *= 0.35; car.vel.z *= 0.35; car.speed *= 0.35; g.fx.shake = Math.max(g.fx.shake, 0.4); g.audio.wham();
        g.fx.pop('BUMP!', _v.copy(v.pos).setY(3.2), '#ffe14d', 2.6);
        this._caught(v, 'bump'); continue;
      }
      // siren tag: close behind with the siren on
      const behind = dx * Math.sin(v.yaw) + dz * Math.cos(v.yaw) < 1;
      if (drive && car.siren && d < T.tagR && behind) {
        v.tagT += dt; tagging = v;
        if (v.tagT >= T.tagSecs) { this._caught(v, 'tag'); tagging = null; }
      } else v.tagT = Math.max(0, v.tagT - dt * 0.7);
    }
    this.tagging = tagging;
    this.hud.tag(tagging ? tagging.name : null, tagging ? tagging.tagT / T.tagSecs : 0);
  }

  _caught(v, how) {
    const g = this.game;
    v.catchMe(); v.how = how; this.caught++;
    if (v.heldBy) { v.heldBy.open(); v.heldBy = null; }
    g.audio.coin(6 + this.caught); g.audio.cheer();
    g.ui.showBanner(`🦹 ${this.caught}/${this.vs.length}`, this.caught === this.vs.length ? 'ALL CAUGHT!' : how === 'tag' ? 'SIREN TAG!' : 'GOTCHA!', 2.2, '#8fe39f');
    this.say({ name: v.def.name, face: v.def.face, color: v.def.color, pitch: v.def.pitch }, ['Okay, okay, you got me!', 'Aw, not again!', 'No fair! You were too quick!'][this.caught % 3], true);
    const left = this.vs.length - this.caught;
    if (left > 0) this.say(SPARKY, left === 1 ? 'One to go!' : `${left} to go!`);
    this.hud.tag(null);
    this._takeSnapshot();
  }

  // Burt's jingle: loud, so you can hear where he is
  _jingle(dt) {
    const b = this.vs.find((v) => v.id === 'burt'), a = this.game.audio;
    if (!b || !b.out || (this.jingleT -= dt) > 0) return;
    this.jingleT = 1.6;
    const d = Math.hypot(b.pos.x - this.game.player.pos.x, b.pos.z - this.game.player.pos.z), vol = 0.11 * Math.max(0, 1 - d / 260);
    if (vol > 0.004 && a.ctx) JINGLE.forEach((n, i) => a.tone(midi(n), 0.18, { type: 'triangle', vol, delay: i * 0.16 }));
  }

  _stripList() {
    return this.vs.map((v) => ({ id: v.id, face: v.def.face, name: v.name, state: v.state, eta: v.eta(), urgent: v === this.urgent && v.out }));
  }

  // what the minimap shows on top of the city
  _marks() {
    const pins = [], trails = [], s = this.stage;
    if (s === 'patrol') { const c = PATROL[this.k]; if (c) pins.push({ x: c.x, z: c.z, color: '#ffd21f', icon: '⭐' }); }
    if (this.bridges) for (const k in this.bridges.gates) { const b = this.bridges.gates[k].b; pins.push({ x: b.gateX, z: b.z, color: '#2f7bff', icon: '🌉' }); }
    if (s === 'chase' || s === 'failed') {
      for (const v of this.vs) {
        if (!v.out) continue;
        trails.push(v.route.slice(v.s, 300));
        pins.push({ kind: 'villain', x: v.pos.x, z: v.pos.z, color: '#ff4a3d', label: `${v.name} ${fmt(v.eta())}`, blink: v === this.urgent, ring: v.tagT / this.tune.tagSecs });
      }
    }
    if (!this.driving && (s === 'patrol' || s === 'chase')) pins.push({ x: this.car.pos.x, z: this.car.pos.z, color: '#4f86ff', icon: '🚓' });
    const route = this.driving && (s === 'patrol' || s === 'chase') && this.guide.target ? this.guide.points : null;
    return { route, trails, pins };
  }

  // ---------------------------------------------------------------- snapshots, fail and retry
  _takeSnapshot() {
    const c = this.car;
    this.snap = { car: { x: c.pos.x, z: c.pos.z, yaw: c.yaw, vx: c.vel.x, vz: c.vel.z }, clock: this.clock, caught: this.caught, villains: this.vs.map((v) => v.snap()), fails: 0 };
  }

  _restore() {
    const g = this.game, sn = this.snap, c = this.car;
    c.place(sn.car.x, sn.car.z, sn.car.yaw); c.vel.set(sn.car.vx, 0, sn.car.vz); c.speed = sn.car.vx * Math.sin(sn.car.yaw) + sn.car.vz * Math.cos(sn.car.yaw);
    this._seat(); c.frozen = false; c.setSiren(true);
    this.clock = sn.clock; this.caught = sn.caught; this.saveUsed = false; this.urgent = null; this.callT = 0;
    this.bridges.reset(); this.bags.clear();
    this.vs.forEach((v, i) => v.restore(sn.villains[i]));
    for (const v of this.vs) v.heldBy = null;
  }

  _fail(why, hint) {
    const g = this.game;
    this.stage = 'failed'; this.st = 0; this.failWhy = why;
    this.car.frozen = true; this.snap.fails++;
    if (this.snap.fails >= 2 && !((g.assist || 1) > 1)) hint += ' Helper mode is on: the villains will be a little slower.';
    this.hud.failCard(why, hint); this.hud.tag(null);
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    this.say(SPARKY, `${why} Let's try again ${this.snap.caught ? 'from your last catch' : 'from the start of the chase'}.`, true);
  }

  _failed(dt, input) {
    if (this.st < 0.6 || !input.actionPressed) return;
    this.retries++;
    this.hud.hideCard(); this._restore();
    this._stage('chase');
    this.say(SPARKY, this.helper ? 'Helper mode is on! Back on the road, Officer!' : 'Back on the road, Officer! You can do it!', true);
  }

  // ---------------------------------------------------------------- the win
  _allCaught() {
    const g = this.game;
    this._stage('cheer');
    g.ui.setWaypoint(null); this.guide.set(null); this.hud.tag(null); this.hud.objective('');
    g.ui.showBanner(`🦹 ${this.caught}/${this.vs.length} ALL CAUGHT!`, 'Brick City is safe!', 3, '#8fe39f');
    g.audio.fanfare();
    this.say(CHIEF, 'You did it! Hero of Brick City! Come back to the station.', true);
  }

  // a moment for the last catch, then off to the station
  _cheer() { if (this.st > 3.2) this._ceremonyStart(); }

  _ceremonyStart() {
    const g = this.game, p = g.player, car = this.car, S = STATION;
    // everyone to the station, at sunset
    for (const v of this.vs) v.vanish();
    for (const a of this.arrows) a.visible = false;
    if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
    car.place(S.car.x, S.car.z + 6, S.car.yaw); car.setSiren(false); car.frozen = true;
    this.hero = { x: S.chief.x + 2.6, z: S.chief.z };
    p.teleport(_v.set(this.hero.x, 0.5, this.hero.z)); p.yaw = -Math.PI / 2;
    this.chief.show(true); this.chief.place(S.chief.x, S.chief.z, Math.PI / 2); this.chief.act('idle');
    g.landmarks.policeStation.cell.snap(false);
    // the villains in the jail cell, waving sheepishly
    const c = S.cell;
    this.jail = this.vs.map((v, i) => { const a = new Actor(g, v.def.look); a.place(c.x0 + 1.4 + (i % 3) * 2.2, c.z0 + 2.4 + Math.floor(i / 3) * 2.6, Math.PI / 2); a.act('wave'); a.t = i; return a; });
    this.medal = null; this.fireT = 0.4;
    this.hud.strip(null); this.hud.dash(false);
    this._stage('ceremony');
  }

  _ceremony(dt) { this._ceremonyFrame(dt); if (this.st > 6.5) this._showResults(); }
  _ceremonyFrame(dt) {
    const g = this.game, p = g.player, t = this.st, S = STATION;
    p.pos.set(this.hero.x, p.pos.y, this.hero.z); p.vel.set(0, Math.min(0, p.vel.y), 0); p.yaw = -Math.PI / 2;
    if (g.save.time !== 'Always Day') g.sky.tod = 0.55;
    this.chief.face(p.pos.x, p.pos.z);
    for (const a of this.jail) { a.update(dt); if (a.pose === 'idle') a.act('wave'); }
    if (t > 1.6 && !this.medal) {
      this.chief.act('salute', 1.5);
      const m = (this.medal = new THREE.Group());
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.03), new THREE.MeshStandardMaterial({ color: 0x2c5fd6 }));
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 16).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffd21f, metalness: 0.6, roughness: 0.25 }));
      ribbon.position.y = 0.14; m.add(ribbon, disc); m.position.set(-0.12, 0.36, 0.3); p.model.body.add(m);
      g.fx.sparkle(_v.copy(p.pos).setY(p.pos.y + 1.6), 0xffd21f, 30); g.fx.pop('HERO MEDAL!', _v.setY(p.pos.y + 3.4), '#ffd21f', 3.2);
      g.audio.fanfare();
      this.say(CHIEF, 'Officer {name}, for catching every villain: the Hero of Brick City medal!', true);
      this.say(CHIEF, 'Brick Rock is too easy to break out of. Off to Prison Island!');
    }
    if ((this.fireT -= dt) <= 0) { this.fireT = 0.7; g.fx.firework(_v.set(S.chief.x - 18 + Math.random() * 36, 34 + Math.random() * 14, S.chief.z - 30 + Math.random() * 20)); g.audio.firework(); }
    // the camera: in the yard, looking at the Chief, the hero and the jail cell
    const cam = g.camera, k = 1 - Math.exp(-2 * dt);
    _v.set(S.chief.x + 12, 4.2, S.chief.z + 6); this.camPos.lerp(_v, t < 0.1 ? 1 : k);
    _w.set(S.chief.x - 1, 1.6, S.chief.z - 6); this.camLook.lerp(_w, t < 0.1 ? 1 : k);
    cam.position.copy(this.camPos); cam.lookAt(this.camLook);
  }

  _showResults() {
    this.stars = !this.saveEver && this.retries === 0 ? 3 : this.retries <= 1 ? 2 : 1;
    this.coins = 30 + 5 * this.stars;
    const note = this.stars === 3 ? 'Every villain caught, no help needed!' : this.retries ? `Caught them all after ${this.retries === 1 ? 'one try' : this.retries + ' tries'} again!` : 'The bridge guard helped a little — great job!';
    this.hud.winCard({ stars: this.stars, coins: this.coins, note });
    this._stage('results');
  }

  _results(dt, input) {
    this._ceremonyFrame(dt);
    if (this.st < 1 || !input.actionPressed) return;
    const s = this.game.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('heroMedal')) s.stickers.push('heroMedal');
    this.won = true;
    this.win({ stars: this.stars, coins: this.coins });
  }

  cleanup() {
    const g = this.game, p = g.player, L = g.landmarks;
    if (!this.hud) return;
    this._unhookCar();
    if (p.state === 'drive' && p.car === this.car) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car;
    p.setColors(g.save.shirt, g.save.pants); // out of the uniform (the medal goes with it)
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    L.policeStation.barrier.snap(false); L.prison.gate.snap(false); L.policeStation.cell.snap(false);
    this._clearChase();
    for (const a of this.jail || []) a.dispose();
    this.hud.dispose(); this.guide.dispose(); this.ring.dispose(); this.car.dispose(); this.chief.dispose(); this.bags.dispose();
    this.hud = null;
  }
}
