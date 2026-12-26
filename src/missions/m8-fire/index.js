// Mission 8, Fire Rescue (adventures/missions/08-fire-rescue.md).
// Five calls come in one after another. Each time: the alarm bell, the call on the radio, lights and siren, drive there
// and put out every fire before it grows too big. Call 1 teaches the extinguisher, call 2 the water cannon, call 3 the
// ladder, call 4 the hydrant (and a ladder rescue), call 5 everything at once, at night, with fireworks at the end.
// Fire Station 1 and the Rocket Diner are city landmarks; the truck, fires, hose, people, scenes and HUD live here.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { clamp, damp, lerp, smooth } from '../../util.js';
import { buildFireStation, FIRE_STATION } from '../../city/landmarks/fire-station.js';
import { buildDiner } from '../../city/landmarks/diner.js';
import { LADDER } from '../../vehicles/models/fire-truck.js';
import { getKit } from '../sq-kit/index.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Traffic } from '../m3-ambulance/traffic.js';
import { Person } from '../m3-ambulance/people.js';
import { VanRules } from '../m4-transport/rules.js';
import { FireTruck, PITCH_MAX, TILT } from './truck.js';
import { Fires } from './fire.js';
import { Cannon, Tank, Hydrants, HoseLine, launchPitch } from './hose.js';
import { Extinguisher } from './extinguisher.js';
import { Rescue } from './rescue.js';
import { CAST, dressFirefighter } from './cast.js';
import { CALLS, buildScene, hutFrank } from './scenes.js';
import { Guide } from './guide.js';
import { Hud } from './hud.js';

// Easy is the default (a 7-year-old is driving); ?level=normal (or FireRescue.level = 'normal') for the spec's numbers.
const LEVELS = {
  easy: { grow: 2, spreadAfter: 15, water: 30, foam: 20, tank: 120, assist: 8, assistUp: 30, failAfter: 8, reach: 2.2, magnet: true, turnTo: true },
  normal: { grow: 3, spreadAfter: 10, water: 25, foam: 20, tank: 100, assist: 3, assistUp: 3, failAfter: 5, reach: 1.5, magnet: false, turnTo: false },
};
// metres, seconds, units per second
const T = { active: 150, hoseRange: 30, hydrantTruck: 8, hydrantReach: 2.4, lockerReach: 2.0, leftTruck: 150, sirenPass: 12, fill: 25, use: 5, clearSecs: 4.5, rescueStar: 20 };
const STATION = FIRE_STATION;
const HERO = { x: STATION.truck.x - 1.5, z: STATION.truck.z + 5.5, yaw: Math.PI / 2 }; // in the bay, beside the truck
const KEYS_TRUCK = '<b>W/S</b> drive · <b>A/D</b> steer · <b>R</b> siren · <b>F</b> water cannon · <b>C</b> get out · <b>H</b> stop · <b>P</b> pause';
const RADIO = { ...CAST.captain, face: '📻' };
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _o = new THREE.Vector3(), _d = new THREE.Vector3();
const named = (text, name) => text.replace('{name}', name);

export default class FireRescue extends Mission {
  static checkpoints = ['call1', 'call2', 'call3', 'call4', 'call5'];
  static level = null;

  // the station and the diner are part of the city, mission or not; the station's red button works in free play too
  static decorate(game) {
    const L = game.landmarks || (game.landmarks = {});
    const st = (L.fireStation = buildFireStation(game)); L.diner = buildDiner(game);
    const B = STATION.button;
    getKit(game).ambient.add((dt) => {
      st.update(dt);
      const p = game.player;
      if ((p.state !== 'ground' && p.state !== 'air') || Math.hypot(p.pos.x - B.x, p.pos.z - B.z) > 1.9) return;
      game.ui.setPrompt(st.isOpen ? '🔴 Press <b>F</b> to close the doors' : '🔴 Press <b>F</b> to open the doors');
      if (game.input.actionPressed) { st.press(); game.audio.tone(st.isOpen ? 520 : 380, 0.12, { type: 'square', vol: 0.1 }); game.audio.noise(1.2, { f: 300, to: 160, type: 'lowpass', vol: 0.12 }); }
    });
  }

  get L() { return LEVELS[this.levelName]; }
  get assist() { return this.game.assist || 1; }
  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.truck; }
  get onFoot() { const s = this.game.player.state; return s === 'ground' || s === 'air' || s === 'mantle'; }

  begin(checkpoint) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player, st = g.landmarks.fireStation, truck = this.truck;
    const i = Math.max(0, FireRescue.checkpoints.indexOf(checkpoint || 'call1'));
    this.hud.hideCard(); this.hud.hold(null); this.hud.cross(null); this.hud.keys(null); this.hud.danger(null);
    this._leaveHose(false); this.ext.stow(); this._stopFill(); this.cannon.clear();
    this.queue.length = 0; this.sayT = 0; this.cp = FireRescue.checkpoints[i]; this.saidBest = false;
    this._clearCall();
    truck.frozen = false; truck.stow(); truck.snapLadder(); truck.openLocker(false);
    this.tank.fill(); this.rules.reset();
    for (let k = i; k < 5; k++) { this.spreads[k] = 0; this.rescueTimes[k] = null; }
    this.captain.place(STATION.captain.x, STATION.captain.z, Math.PI / 2); this.captain.pose = 'stand'; this.captain.show(true);
    if (i === 0) {
      if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
      truck.place(STATION.truck.x, STATION.truck.z, STATION.truck.yaw); truck.setSiren(false);
      p.car = truck;
      p.teleport(_v.set(HERO.x, 0.5, HERO.z)); p.yaw = HERO.yaw;
      g.cam.yaw = HERO.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      st.snap(false);
    } else {
      const c = CALLS[i].start;
      truck.place(c.x, c.z, c.yaw);
      if (p.state === 'drive' && p.car !== truck) p.exitCar();
      if (!this.driving) { p.enterCar(truck); g.ui.setDriving(true); }
      g.cam.yaw = c.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      truck.setSiren(true); st.snap(false);
    }
    this._startCall(i, i > 0);
  }

  _setup() {
    const g = this.game, p = g.player, S = g.scene;
    const lv = (location.search.match(/[?&]level=(easy|normal)\b/) || [])[1];
    this.levelName = lv || FireRescue.level || 'easy';
    this.hud = new Hud(g); this.queue = []; this.sayT = 0; this.lines = new Set();
    this.truck = new FireTruck(g); this.truck.keys = KEYS_TRUCK;
    this.rules = new VanRules(g, this.truck, { crashSpeed: 99, kerbSpeed: 99, sirenPass: T.sirenPass });
    const self = this;
    this.traffic = new Traffic(g, { get siren() { return self.truck.siren; }, get driving() { return self.driving; }, get yaw() { return self.truck.yaw; }, get pos() { return self.truck.pos; } });
    this.traffic.active = true;
    this.fires = new Fires(g); this.cannon = new Cannon(g, this.fires); this.tank = new Tank(this.L.tank);
    this.hydrants = new Hydrants(g); this.hoseLine = new HoseLine(g); this.ext = new Extinguisher(g);
    this.guide = new Guide(S); this.ring = new Beacon(S, '#ffd21f', 9); this.spot = new Beacon(S, '#2f9bff', 2.2);
    this.captain = new Person(g, CAST.captain.look); RADIO.actor = this.captain;
    this.npcs = []; this.rescue = null; this.sc = null; this.spreads = [0, 0, 0, 0, 0]; this.rescueTimes = [null, null, null, null, null];
    this.hoseOn = false; this.filling = null; this.wail = { t: 0, up: false }; this.padLb = false; this.wasDriving = false;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3(); this.aim = { yaw: 0, pitch: 0.3, ext: 0, tilt: 0 }; this.won = false; this.lockerT = -2; this.saidBest = false;
    this.undress = dressFirefighter(p);
    this._hookCar();
  }

  // The truck moves inside the hero car's update, so it has moved before the player sits in it (or rides its ladder).
  // Chain-safe: other code wraps car.update too.
  _hookCar() {
    const car = this.game.car, prev = car.update, self = this;
    const hook = function (dt, input) { prev.call(this, dt, input); if (hook.on) self._truckTick(dt, input); };
    hook.on = true; car.update = hook; this.hook = { car, prev, fn: hook };
  }
  _unhookCar() {
    const h = this.hook; if (!h) return;
    h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev;
    this.hook = null;
  }
  _truckTick(dt, input) {
    const t = this.truck, p = this.game.player;
    if (this.hoseOn) this._aimInput(dt, input);
    t.update(dt, this.driving ? input : null);
    this.aim.yaw = t.aim.yaw; this.aim.pitch = t.aim.pitch; // the truck may have moved the ladder clear of a wall
    if (this.hoseOn) { t.riderPos(p.pos); p.vel.set(0, 0, 0); p.yaw = t.aimYaw; }
  }

  // ---------------------------------------------------------------- talking
  say(who, text, now = false) {
    text = named(text, this.game.save.name || 'friend');
    if (now) { this.queue.length = 0; this._speak(who, text, true); }
    else if (this.sayT > 0 || this.queue.length) this.queue.push([who, text]);
    else this._speak(who, text);
  }
  // say something only once per call
  once(key, who, text) { if (this.lines.has(key)) return; this.lines.add(key); this.say(who, text); }
  _speak(who, text, now = false) {
    const secs = 1.3 + text.length * 0.06;
    this.sayT = secs; this.hud.say(who, text, secs + 0.6);
    this.game.audio.speak(text, who.pitch, 1, now);
  }

  // ---------------------------------------------------------------- calls
  _startCall(i, retry) {
    const g = this.game, c = (this.call = CALLS[i]), sc = (this.sc = buildScene(g, c.n));
    this.ci = i; this.lines.clear(); this.dangerT = 0; this.clearT = 0; this.boards = 0;
    for (const d of sc.slots) this.fires.add(d);
    this.npcs = sc.people.map((o) => { const n = new Person(g, CAST[o.who].look); n.place(o.x, o.z, o.yaw); n.pose = o.pose || 'stand'; n.who = o.who; return n; });
    for (const h of sc.hydrants) this.hydrants.add(h.x, h.z, h.own);
    if (sc.rescue) this.rescue = new Rescue(g, { kind: sc.rescue.kind, at: sc.rescue.at, look: CAST[sc.rescue.who].look, reach: this.L.reach, normal: sc.rescue.normal });
    if (sc.block) this.traffic.block(sc.block.x, sc.block.z, sc.block.r);
    if (sc.hideFrank) { this.frank = hutFrank(g); if (this.frank) this.frank.visible = false; }
    if (c.night) this._nightOn(); else this._nightOff();
    if (sc.lowTank && !retry) this.tank.level = Math.min(this.tank.level, 0.25 * this.tank.max);
    this._stage('alarm');
  }

  _clearCall() {
    const g = this.game;
    this.fires.clear(); this.hydrants.clear(); this.traffic.unblock(); this._stopFill();
    for (const n of this.npcs) n.dispose(); this.npcs = [];
    if (this.rescue) { this.rescue.dispose(); this.rescue = null; }
    if (this.sc) { this.sc.dispose(); this.sc = null; }
    if (this.frank) { this.frank.visible = true; this.frank = null; }
    g.ui.setWaypoint(null); this.guide.set(null); this.ring.hide(); this.spot.hide();
  }

  _stage(name) {
    this.stage = name; this.st = 0;
    const c = this.call, g = this.game;
    switch (name) {
      case 'alarm': {
        this.hud.call(`🔔 CALL ${c.n} of 5 · ${c.icon} ${c.what}`, true);
        g.ui.showBanner(`CALL ${c.n}!`, `${c.what} at ${c.place}!`, 3.4, '#ff5a3c');
        this._bell(1.8);
        if (c.n === 1) this.say(RADIO, 'Fire Station 1, this is real! Firefighter {name}, jump in the fire truck. Lights, siren, GO! Put out the fires and keep everyone safe.', true);
        this.say(RADIO, `Call ${c.n}: ${c.what} at ${c.place}!`, c.n !== 1);
        if (this._nearStation()) g.landmarks.fireStation.open();
        break;
      }
      case 'board': this._obj('Get in the fire truck — press C'); this._wp(this.truck.pos, '🚒 Fire truck', '#e8352c'); break;
      case 'drive':
        this._obj(`Drive to ${c.place}`); this.guide.set(c.stop); this.ring.set(c.stop.x, c.stop.z);
        this._wp(_v.set(c.stop.x, 1.5, c.stop.z), `${c.icon} ${c.place}`, '#ff5a3c');
        break;
      case 'fight': this.guide.set(null); this.ring.hide(); g.ui.setWaypoint(null); this._arrive(); break;
      case 'clear': {
        this.hud.danger(null); this._obj(''); this.ring.hide(); this.spot.hide(); g.ui.setWaypoint(null);
        g.ui.showBanner('ALL CLEAR!', c.n < 5 ? 'Great job, firefighter!' : 'Every fire is out!', 3.2, '#47e36a');
        g.audio.fanfare(); g.fx.confetti(_v.copy(this.truck.pos).setY(4));
        for (const n of this.npcs) { n.pose = 'cheer'; }
        this.say(this._npcWho() || CAST.people, 'Thank you, firefighter!');
        this.say(RADIO, c.n < 5 ? 'All clear! Great job. Stay in the truck — the next call is coming!' : 'All clear! Look up at the sky!');
        break;
      }
    }
  }
  _obj(text) { this.objText = text; this.hud.objective(text); }
  _wp(pos, label, color) { this.game.ui.setWaypoint(pos ? { pos, label, color } : null); }
  _go(at, label, color) { this.spot.set(at.x, at.z); this._wp(_w.set(at.x, 1.8, at.z), label, color); }
  _nearStation() { const t = this.truck.pos; return Math.hypot(t.x - STATION.truck.x, t.z - STATION.truck.z) < 40; }
  _npcWho() { const n = this.npcs[0]; return n ? CAST[n.who] : null; }
  _bell(secs) {
    const a = this.game.audio, n = Math.round(secs / 0.12);
    for (let k = 0; k < n; k++) a.tone(k % 2 ? 1250 : 1500, 0.1, { type: 'square', vol: 0.07, delay: k * 0.12 });
    if (this._nearStation()) this.game.landmarks.fireStation.ring(secs);
  }

  // what to say on arriving at each call
  _arrive() {
    const c = this.call;
    if (c.n === 1) { this.say(CAST.frank, 'My bin is smoking! Too many hot-dog wrappers!'); this.say(RADIO, 'Get out with C and take the extinguisher from the side locker.'); }
    if (c.n === 2) { this.say(CAST.owner, 'My car! Help!'); this.say(RADIO, 'Stop the truck and press F to use the water cannon.'); }
    if (c.n === 3) { this.say(CAST.cook, 'The kitchen is on fire! Upstairs!'); this.say(RADIO, 'The fire is up high! Raise the ladder with W, and stretch it out with Space.'); }
    if (c.n === 4) { this.say(CAST.bea, 'Oh no, my warehouse! Please hurry!'); } // the hydrant line comes from _fight, after the rescue
    if (c.n === 5) { this.say(CAST.vendor, 'The fireworks went off too early! Our stalls are burning!'); this.say(RADIO, 'Use everything you learned, firefighter!'); }
  }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, t = this.truck;
    this.st += dt;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    this._vehicleKey(input);
    this._sirenKey(input);
    this._siren(dt);
    this.rules.update(dt); this._rules();

    // the water cannon and the extinguisher mark the fires they touch; then the fires burn, grow and go out
    const fighting = this.stage === 'fight' || this.stage === 'drive' || this.stage === 'alarm' || this.stage === 'board';
    this._hose(dt, input, fighting);
    this.ext.update(dt, input.action && this.onFoot && !this._nearHydrant(), this.fires, this.L.turnTo);
    if (this.ext.has && !this.onFoot && this.game.player.state === 'drive') this.ext.stow();
    const near = this.call && Math.hypot(t.pos.x - this.call.stop.x, t.pos.z - this.call.stop.z) < T.active;
    // call 1 is practice: the bin waits for the extinguisher, and never grows big enough to lose
    const grow = fighting && near && !this.filling && this.stage !== 'alarm' && (this.ci > 0 || (this.ext.has && this.fires.danger < 0.9));
    this.fires.update(dt, g.camera, { grow, rate: this.L.grow, spreadAfter: this.L.spreadAfter, water: this.L.water, foam: this.L.foam });
    for (const e of this.fires.events) this._fireEvent(e);
    this._fill(dt, input);
    this.hydrants.glow(this.tank.low && this.ci > 0 && this.stage === 'fight'); this.hydrants.update(dt);

    this['_' + this.stage](dt, input);
    if (!this.hud) return; // the stage ended the mission

    this.captain.update(dt); for (const n of this.npcs) n.update(dt);
    const st = g.landmarks.fireStation;
    if (st.isOpen && this.stage !== 'finale' && this.stage !== 'results' && Math.hypot(t.pos.x - STATION.truck.x, t.pos.z - STATION.truck.z) > 70) st.close();
    if (this.rescue) this.rescue.update(dt, t);
    this.ring.update(dt); this.spot.update(dt);
    this.guide.update(dt, t.pos.x, t.pos.z, this.stage === 'drive' && this.driving);
    this._dash();
    this.hud.tank(this.ci > 0 && !['results', 'failed', 'finale'].includes(this.stage) ? this.tank.frac : null, this.tank.low, !!this.filling);
    this.hud.update(dt, this._marks());
    if (this.hoseOn) this._hoseCamera(dt);
    this.wasDriving = this.driving;
  }

  // C next to the truck gets in (main.js only knows the hero's own car); getting out is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, t = this.truck;
    if (this.hoseOn) { if (input.vehiclePressed) this._leaveHose(true); return; }
    if (p.state === 'drive' || !['alarm', 'board', 'drive', 'fight', 'clear'].includes(this.stage)) return;
    if ((p.state === 'ground' || p.state === 'air') && t.inReach(p.pos)) {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(t); g.cam.yaw = t.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
        g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
        if (this.ext.has) { this.ext.stow(); t.openLocker(true); this.lockerT = 0.8; }
      } else if (!this._nearHydrant() && !this._nearLocker()) g.ui.setPrompt('🚒 Press <b>C</b> to drive the fire truck!');
    }
  }

  // R, or the left shoulder button of a gamepad
  _sirenKey(input) {
    let pad = false;
    for (const gp of navigator.getGamepads ? navigator.getGamepads() : []) if (gp && gp.connected && gp.mapping === 'standard') pad = !!(gp.buttons[4] && gp.buttons[4].pressed);
    const pressed = input.pressed.has('KeyR') || (pad && !this.padLb);
    this.padLb = pad;
    if (pressed && this.driving) { this.truck.setSiren(!this.truck.siren); this.game.audio.tone(this.truck.siren ? 620 : 440, 0.1, { vol: 0.15 }); }
  }

  // the fire-truck wail: up and down
  _siren(dt) {
    const w = this.wail, on = this.truck.siren;
    if (!on) { w.t = 0; return; }
    if ((w.t -= dt) > 0) return;
    w.t = 0.75; w.up = !w.up;
    this.game.audio.tone(w.up ? 560 : 960, 0.78, { to: w.up ? 960 : 560, type: 'triangle', vol: 0.075, attack: 0.05 });
  }

  _rules() {
    for (const e of this.rules.events) {
      if (e.type === 'sirenTooFast') this._nag('fast', 'Slow down at red lights, even with the siren!');
      if (e.type === 'redLight') this._nag('red', 'Red light! Switch on the siren with R, or stop.');
    }
  }
  _nag(key, text) { const now = this.t; if ((this['nag_' + key] || -99) > now - 12) return; this['nag_' + key] = now; this.say(RADIO, text); }

  _dash() {
    const t = this.truck, on = this.driving && !this.hoseOn, sp = Math.hypot(t.vel.x, t.vel.z);
    const a = on ? this.rules.ahead() : null, slow = !!a && a.state === 'R' && a.dist < 35 && sp > (t.siren ? T.sirenPass : 4 + a.dist * 0.6);
    this.hud.dash(on, sp * 3.6, slow, t.siren);
  }

  // what the minimap shows on top of the city
  _marks() {
    const s = this.stage, pins = [], c = this.call;
    if (s === 'drive' || s === 'alarm' || s === 'board') pins.push({ x: c.stop.x, z: c.stop.z, color: '#ff5a3c', icon: c.icon });
    if (s === 'fight') for (const f of this.fires.slots) if (f.burning) pins.push({ x: f.pos.x, z: f.pos.z, color: '#ff7a1a', icon: '🔥', blink: true });
    if (this.tank.low && s === 'fight') for (const h of this.hydrants.list) pins.push({ x: h.x, z: h.z, color: '#2f9bff', icon: '🚰' });
    if (!this.driving && !this.hoseOn && s !== 'finale' && s !== 'results') pins.push({ x: this.truck.pos.x, z: this.truck.pos.z, color: '#e8352c', icon: '🚒' });
    return { route: s === 'drive' && this.guide.points ? this.guide.points : null, pins };
  }

  // ---------------------------------------------------------------- stages
  _alarm(dt) {
    this.hud.call(this.hud._last.call, this.st < 2.2);
    if (this.st < 2.4) return;
    this.hud.call(this.hud._last.call, false);
    if (this.driving) this._go2drive(); else this._stage('board');
  }
  _board() {
    const p = this.game.player;
    if (!this.driving) { if (this.onFoot) this.spot.set(this.truck.pos.x, this.truck.pos.z); return; }
    this.spot.hide(); this._go2drive();
  }
  _go2drive() {
    if (!this.truck.siren) { this.truck.setSiren(true); this.once('go', RADIO, 'Lights, siren, GO!'); }
    this._stage('drive');
  }

  _drive(dt) {
    const t = this.truck, c = this.call, p = this.game.player;
    if (this._leftTruck()) return;
    const d = Math.hypot(t.pos.x - c.stop.x, t.pos.z - c.stop.z);
    if (this.driving && d < c.ring && t.stopped) { this._stage('fight'); return; }
    if (!this.driving && this.onFoot && Math.hypot(p.pos.x - c.stop.x, p.pos.z - c.stop.z) < 30 && d < 30) { this._stage('fight'); return; }
    if (this.driving && d < c.ring + 6 && !t.stopped) this._obj('Stop the truck here');
    else if (this.driving) this._obj(`Drive to ${c.place}`);
    else this._obj('Get back in the fire truck — press C');
  }

  _fight(dt, input) {
    const g = this.game, c = this.call, t = this.truck, f = this.fires;
    if (this._leftTruck()) return;
    // danger: everything burning at full size for too long
    const hot = f.danger >= 0.999;
    this.dangerT = hot && !this.filling ? this.dangerT + dt : 0;
    this.hud.danger(f.danger, hot);
    if (this.dangerT > this.L.failAfter * this.assist) { this._fail('The fire got too big!', 'Spray the biggest flames first. Fill up at a hydrant when the water runs low!'); return; }
    // the rescue: they call for help when the truck is close
    const r = this.rescue;
    if (r && !r.calling && !r.saved && r.state === 'waiting' && Math.hypot(t.pos.x - r.at.x, t.pos.z - r.at.z) < 45) {
      r.call();
      if (r.kind === 'cat') { this.say(CAST.cat, 'Meow! Meow!'); this.say(RADIO, 'A kitty is stuck up the palm tree! Raise the ladder!'); }
      else { this.say(CAST.worker, 'Help! Up here!'); this.say(RADIO, "Someone's at the window! Raise the ladder!"); }
    }
    // one instruction at a time: the hydrant waits while someone calls for help ("Rescue first!"), and is moot once all is out
    if (this.tank.low && c.n > 1 && f.burning && !(r && r.calling)) this.once('low', RADIO, "Water's low — find a blue hydrant!");
    this._objective();
    // done?
    if (f.allOut && (!r || r.saved)) { this.clearT += dt; if (this.clearT > 0.8) this._stage('clear'); } else this.clearT = 0;
  }

  // what to do right now, in a few words
  _objective() {
    const c = this.call, r = this.rescue, p = this.game.player, help = r && r.calling && r.state === 'waiting'; // the rescue clock is running
    let o;
    if (r && r.state === 'riding') o = 'Lower the ladder all the way — S and Shift';
    else if (help) o = this.hoseOn ? `Bring the basket to the ${r.kind === 'cat' ? 'kitty' : 'window'}` : `${r.kind === 'cat' ? '🐱' : '🙋'} Rescue first!`;
    else if (this.fires.allOut && r && !r.saved) o = r.kind === 'cat' ? 'Get the kitty down with the ladder' : 'Rescue the worker with the ladder';
    else if (this.filling) o = 'Filling the tank…';
    else if (this.tank.empty && c.hose) o = 'Fill up at the blue hydrant';
    else if (c.n === 1) o = this.ext.has ? 'Hold F to spray the fire' : 'Take the extinguisher from the side locker';
    else if (this.hoseOn) o = 'Hold F to spray the fire';
    else if (this.driving) o = 'Press F for the water cannon';
    else if (this.ext.has) o = 'Hold F to spray the fire';
    else o = 'Get in the truck and use the water cannon';
    this._obj(o); this._wp(help ? r.pos : null, r && r.kind === 'cat' ? '🐱 Kitty' : '🙋 Help!', '#ffd21f');
    if (c.n === 1 && !this.ext.has && this.onFoot) this.spot.set(...this._lockerXZ()); else if (!help && !this.filling && this.tank.low && this.onFoot && c.hose) { const h = this.hydrants.nearest(p.pos); if (h) this.spot.set(h.x, h.z); else this.spot.hide(); } else this.spot.hide();
  }
  _lockerXZ() { this.truck.lockerSpot(_o); return [_o.x, _o.z]; }

  _clear(dt) {
    if (this.st < T.clearSecs) return;
    if (this.ci < 4) { this._leaveHose(true); this._clearCall(); this._startCall(this.ci + 1, false); return; }
    // call 5 done: the fireworks show over the Ferris wheel
    this.stage = 'fireworks'; this.st = 0; this.fwT = 0;
    this.say(RADIO, 'Look at the fireworks — and every fire is out!');
  }

  _fireworks(dt) {
    const g = this.game, at = this.sc && this.sc.fireworks ? this.sc.fireworks : { x: 0, z: 984 };
    if ((this.fwT -= dt) <= 0 && this.st < 7) {
      this.fwT = 0.35 + Math.random() * 0.3;
      g.fx.firework(_v.set(at.x + (Math.random() - 0.5) * 60, 70 + Math.random() * 25, at.z + (Math.random() - 0.5) * 20)); g.audio.firework();
    }
    if (this.st > 8) this._goHome();
  }

  // back at the station: the Captain rings the bell three times
  _goHome() {
    const g = this.game, p = g.player, t = this.truck;
    this._leaveHose(false); this.ext.stow(); this._stopFill();
    this._clearCall(); this._nightOff(); t.setSiren(false);
    if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
    t.place(STATION.truck.x, STATION.truck.z, STATION.truck.yaw); t.frozen = true;
    g.landmarks.fireStation.snap(true);
    p.teleport(_v.set(STATION.captain.x + 1.6, 0.5, STATION.captain.z + 3.2)); p.yaw = -Math.PI / 2 - 0.5;
    this.captain.face(p.pos.x, p.pos.z);
    g.cam.yaw = Math.PI / 2 + 0.2; g.cam.pitch = 0.25; g.cam.first = true;
    g.ui.showBanner('BACK AT THE STATION', 'Fire Station 1', 2.6, '#ff5a3c'); g.audio.whoosh();
    this.hud.call(null); this._obj('');
    this.stage = 'finale'; this.st = 0; this.rings = 0;
  }

  _finale(dt) {
    const g = this.game, st = g.landmarks.fireStation;
    if (this.rings < 3 && this.st > 1.2 + this.rings * 1.1) { this.rings++; st.ring(0.8); this._ring(); this.captain.pose = 'wave'; }
    if (this.rings === 3 && !this.saidBest) { this.saidBest = true; this.captain.pose = 'cheer'; this.say(CAST.captain, 'Best firefighter in Brick City!', true); g.fx.confetti(_v.set(STATION.captain.x, 4, STATION.captain.z)); g.audio.cheer(); }
    if (this.st > 6.5) this._showResults();
  }
  _ring() { const a = this.game.audio; for (let k = 0; k < 6; k++) a.tone(k % 2 ? 1250 : 1500, 0.11, { type: 'square', vol: 0.09, delay: k * 0.12 }); }

  _showResults() {
    const spreads = this.spreads.reduce((a, b) => a + b, 0), times = this.rescueTimes.filter((x) => x != null);
    const quick = times.every((x) => x < T.rescueStar);
    this.stars = spreads === 0 && quick ? 3 : spreads <= 2 ? 2 : 1;
    this.coins = 25 + 5 * this.stars;
    const note = spreads === 0 ? (quick ? 'No fire ever spread, and super-fast rescues!' : 'No fire ever spread!') : `The fire spread ${spreads === 1 ? 'once' : spreads + ' times'}, but you put it all out!`;
    this.hud.winCard({ stars: this.stars, coins: this.coins, note });
    this.stage = 'results'; this.st = 0; this.game.ui.setWaypoint(null);
  }
  _results(dt, input) {
    if (this.st < 1 || !input.actionPressed) return;
    const s = this.game.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('goldenHelmet')) s.stickers.push('goldenHelmet');
    this.won = true;
    this.win({ stars: this.stars, coins: this.coins });
  }

  _fail(why, hint) {
    const g = this.game;
    this._leaveHose(true); this._stopFill();
    this.stage = 'failed'; this.st = 0;
    this.truck.frozen = true;
    this.hud.failCard(why, hint); this.hud.danger(null); this.hud.hold(null); this.ring.hide(); this.spot.hide(); this.guide.set(null);
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    this.say(RADIO, `Oops! ${why} Let's try that call again.`, true);
  }
  _failed(dt, input) { if (this.st > 0.6 && input.actionPressed) this.begin(this.call ? this.call.id : this.cp); }

  _leftTruck() {
    const g = this.game, p = g.player, t = this.truck;
    if (this.driving || this.hoseOn) return false;
    if (Math.hypot(p.pos.x - t.pos.x, p.pos.z - t.pos.z) < T.leftTruck) return false;
    // call 1 is practice: no fail, the hero is brought back to the truck (out of the hero car, if they took it)
    if (this.ci === 0) {
      if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
      p.teleport(t.exitSpot(_v)); p.yaw = Math.atan2(t.pos.x - p.pos.x, t.pos.z - p.pos.z); g.cam.yaw = p.yaw + Math.PI; g.cam.first = true;
      g.audio.whoosh(); this.say(RADIO, "Too far, firefighter! Here's your fire truck. Stay close to it!", true);
      return false;
    }
    this._fail("Don't forget your fire truck!", 'Stay close to the fire truck. Press C next to it to get in.');
    return true;
  }

  _fireEvent(e) {
    const g = this.game;
    if (e.type === 'spread') {
      this.spreads[this.ci]++;
      g.fx.pop('IT SPREAD!', _v.copy(e.to.pos).setY(e.to.pos.y + 2), '#ff7a1a', 3);
      this.once('spread', RADIO, 'Oh no, it spread! Spray the biggest flames first!');
    }
    if (e.type === 'out') {
      g.fx.pop('OUT!', _v.copy(e.slot.pos).setY(e.slot.pos.y + 1.6), '#8fe3ff', 3); g.audio.coin(4);
      if (this.call.n === 1) this.once('frank', CAST.frank, 'Phew! Thank you, firefighter!');
    }
  }

  // ---------------------------------------------------------------- the water cannon
  _canHose() {
    const t = this.truck;
    if (!this.call || !this.call.hose || !this.driving || !t.stopped) return false;
    return !!this.fires.nearest(t.pos, T.hoseRange) || !!(this.rescue && this.rescue.calling && !this.rescue.saved && this.rescue.pos.distanceTo(t.pos) < T.hoseRange);
  }

  _hose(dt, input, fighting) {
    const g = this.game, t = this.truck;
    if (!this.hoseOn && fighting && this._canHose()) {
      g.ui.setPrompt('💦 Press <b>F</b> for the water cannon');
      if (input.actionPressed) this._enterHose();
    }
    let spray = false;
    const r = this.rescue;
    if (this.hoseOn) {
      t.tipPos(_v);
      const near = r && r.near(_v) && r.calling;
      if (near) {
        g.ui.setPrompt('✋ Hold <b>F</b> to help them into the basket');
        this.hud.hold(r.progress, r.kind === 'cat' ? '🐱' : '🙋');
        if (r.tryBoard(dt, _v, input.action)) this._boarded();
      } else {
        this.hud.hold(null);
        if (r && r.state === 'waiting') r.tryBoard(dt, _v, false);
        spray = input.action && !this.tank.empty;
        if (input.action && this.tank.empty) { g.ui.setPrompt('💧 The tank is empty! Press <b>C</b>, then fill up at a hydrant'); this.once('empty', RADIO, "Water's low — find a blue hydrant!"); }
      }
      if (spray) this.tank.use(dt, T.use);
      if (r && r.state === 'riding' && t.lowered) this._landRescue();
      // the magnet (Easy): close to someone waiting, the ladder finds its own way the last bit
      if (this.L.magnet && r && r.calling && r.state === 'waiting') this._magnet(dt);
      this.once('aim', RADIO, 'Aim at the bottom of the flames!');
    }
    if (r && r.state === 'riding' && !this.hoseOn && t.lowered) this._landRescue();
    t.mouthPos(_o);
    this.cannon.update(dt, { on: this.hoseOn, spray, origin: _o, yaw: t.aimYaw, pitch: t.waterPitch, assist: this.L.assist, assistUp: this.L.assistUp });
    this._crosshair();
  }

  _enterHose() {
    const g = this.game, p = g.player, t = this.truck;
    this.hoseOn = true; p.state = 'hose'; t.driven = false; t.frozen = true; t.noPush = true;
    // face the nearest fire with a good arc to start with
    const f = this.fires.nearest(t.pos, 45);
    t.turntablePos(_v);
    if (f) {
      this.fires.centre(f, _w);
      const dx = _w.x - _v.x, dz = _w.z - _v.z, d = Math.hypot(dx, dz), pt = launchPitch(d, _w.y - _v.y - 1);
      // the ladder goes up a little (higher for fires up high); the nozzle tips to the arc that lands on the fire
      this.aim.yaw = Math.atan2(dx, dz) - t.yaw; this.aim.pitch = clamp(Math.atan2(_w.y - _v.y, d + 4), 0.15, 0.8); this.aim.ext = 0;
      this.aim.tilt = clamp((pt == null ? 0.5 : pt) - this.aim.pitch, TILT[0], TILT[1]);
    } else { this.aim.yaw = -Math.PI / 2; this.aim.pitch = 0.4; this.aim.ext = 0; this.aim.tilt = 0; }
    this.aim.yaw = Math.atan2(Math.sin(this.aim.yaw), Math.cos(this.aim.yaw));
    t.setAim(this.aim.yaw, this.aim.pitch, this.aim.ext, this.aim.tilt);
    this.camPos.copy(g.camera.position); t.mouthPos(this.camLook);
    g.ui.setPrompt(''); g.audio.tone(300, 0.25, { to: 520, type: 'triangle', vol: 0.12 });
    this.hud.keys(this._hoseKeys());
  }
  // only the keys taught so far: aim and spray (call 2), the ladder (call 3), Shift once someone rides it down (call 4)
  _hoseKeys() {
    const n = this.call.n, r = this.rescue, list = [['Mouse', 'aim'], ['A/D', 'turn']];
    if (n >= 3) list.push(['W/S', 'ladder up/down'], ['Space', 'longer']);
    if (n >= 5 || (r && r.state !== 'waiting')) list.push(['Shift', 'shorter']);
    return list.concat([['F', 'spray'], ['C', 'back to driving']]);
  }

  // back to the driver's seat (drive: sit back in; otherwise just stop riding the ladder)
  _leaveHose(drive) {
    if (!this.hoseOn) return;
    const g = this.game, p = g.player, t = this.truck;
    this.hoseOn = false; t.noPush = false; t.frozen = false; t.stow();
    this.hud.keys(null); this.hud.cross(null); this.hud.hold(null);
    if (drive) { p.enterCar(t); g.ui.setDriving(true); g.cam.yaw = t.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true; }
    else { t.exitSpot(p.pos); p.vel.set(0, 0, 0); p.state = 'air'; p.airTime = 0; }
  }

  // mouse (aims the nozzle), A/D (turns), W/S (raises the ladder), Space and Shift (longer, shorter): the ladder follows
  // at its own steady pace
  _aimInput(dt, input) {
    const a = this.aim, t = this.truck;
    a.yaw -= input.mouseDX * 0.0035 + input.moveX * 1.1 * dt;
    a.pitch = clamp(a.pitch + input.moveY * 0.7 * dt, 0, PITCH_MAX);
    // the mouse tips the nozzle; past the nozzle's stop it keeps going by lifting (or lowering) the whole ladder
    const tilt = a.tilt - input.mouseDY * 0.003;
    if (tilt > TILT[1]) a.pitch = clamp(a.pitch + tilt - TILT[1], 0, PITCH_MAX);
    else if (tilt < TILT[0]) a.pitch = clamp(a.pitch + tilt - TILT[0], 0, PITCH_MAX);
    a.tilt = clamp(tilt, TILT[0], TILT[1]);
    if (input.jump) a.ext = Math.min(LADDER.ext, a.ext + 3.5 * dt);
    if (input.sprint) a.ext = Math.max(0, a.ext - 3.5 * dt);
    a.yaw = Math.atan2(Math.sin(a.yaw), Math.cos(a.yaw));
    t.setAim(a.yaw, a.pitch, a.ext, a.tilt);
  }

  // Easy: within 4.5 m of the window, ease the ladder onto the exact spot
  _magnet(dt) {
    const t = this.truck, r = this.rescue, a = this.aim;
    t.tipPos(_v); r.spot(_w);
    if (_v.distanceTo(_w) > 4.5) return;
    t.turntablePos(_o);
    const dx = _w.x - _o.x, dz = _w.z - _o.z, dh = _w.y - _o.y - 0.12, hd = Math.hypot(dx, dz);
    const want = { yaw: Math.atan2(dx, dz) - t.yaw, pitch: clamp(Math.atan2(dh, hd), 0, PITCH_MAX), ext: clamp(Math.hypot(hd, dh) - LADDER.base, 0, LADDER.ext) };
    const k = 1 - Math.exp(-1.6 * dt);
    let dy = want.yaw - a.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    a.yaw += dy * k; a.pitch += (want.pitch - a.pitch) * k; a.ext += (want.ext - a.ext) * k;
    t.setAim(a.yaw, a.pitch, a.ext);
  }

  _boarded() {
    const r = this.rescue, g = this.game;
    g.audio.hup(); this.hud.hold(null); this.hud.keys(this._hoseKeys()); // now with Shift for the way down
    this.say(r.kind === 'cat' ? CAST.cat : CAST.worker, r.kind === 'cat' ? 'Purrr!' : 'Thank you!', true);
    this.say(RADIO, 'Now lower the ladder all the way down — S and Shift!');
  }
  _landRescue() {
    const r = this.rescue, g = this.game, t = this.truck;
    t.local(-2.8, -1.5, _v);
    r.land(_v.x, _v.z, t.yaw - Math.PI / 2);
    this.rescueTimes[this.ci] = r.time;
    g.fx.sparkle(_v.setY(_v.y + 1.5), 0xffe14d, 24); g.audio.cheer();
    this.say(r.kind === 'cat' ? CAST.cat : CAST.worker, r.kind === 'cat' ? 'Meow! (My hero!)' : 'My hero!', true);
  }

  _hoseCamera(dt) {
    const g = this.game, cam = g.camera, t = this.truck, yaw = t.aimYaw, pitch = t.lad.pitch;
    t.turntablePos(_v);
    _w.set(_v.x - Math.sin(yaw) * 10.5, _v.y + 5.5 + Math.sin(pitch) * 6, _v.z - Math.cos(yaw) * 10.5);
    // look between straight along the stream and where it lands, so the fire stays in the middle of the screen
    t.mouthPos(_o); this.cannon.dir(_d); _o.addScaledVector(_d, 12);
    if (this.cannon.marker.visible) _o.lerp(this.cannon.marker.position, 0.55);
    const k = 1 - Math.exp(-6 * dt);
    this.camPos.lerp(_w, k); this.camLook.lerp(_o, k);
    cam.position.copy(this.camPos); cam.lookAt(this.camLook);
    g.cam.yaw = yaw + Math.PI;
  }

  _crosshair() {
    const c = this.cannon, g = this.game;
    if (!this.hoseOn || !c.marker.visible) { this.hud.cross(null); return; }
    _v.copy(c.marker.position).project(g.camera);
    if (_v.z > 1 || Math.abs(_v.x) > 1.1 || Math.abs(_v.y) > 1.1) { this.hud.cross(null); return; }
    const el = g.renderer.domElement, rect = el.getBoundingClientRect();
    this.hud.cross(rect.left + ((_v.x + 1) / 2) * rect.width, rect.top + ((1 - _v.y) / 2) * rect.height, c.onFire);
  }

  // ---------------------------------------------------------------- the extinguisher locker and the hydrants
  _nearLocker() { if (!this.onFoot) return false; this.truck.lockerSpot(_o); return Math.hypot(this.game.player.pos.x - _o.x, this.game.player.pos.z - _o.z) < T.lockerReach; }
  _nearHydrant() {
    if (!this.onFoot) return null;
    const h = this.hydrants.nearest(this.game.player.pos, T.hydrantReach);
    return h;
  }

  _fill(dt, input) {
    const g = this.game, t = this.truck, p = g.player;
    if ((this.lockerT -= dt) <= 0 && this.lockerT > -1) t.openLocker(false);
    if (!['fight', 'drive', 'clear'].includes(this.stage)) return;
    // the extinguisher from the locker
    if (!this.ext.has && this._nearLocker() && !this._nearHydrant()) {
      g.ui.setPrompt('🧯 Press <b>F</b> to take the extinguisher');
      if (input.actionPressed) { this.ext.take(p); t.openLocker(true); this.lockerT = 1.2; g.audio.door(); this.once('ext', RADIO, 'Hold F to spray the fire! Aim at the bottom of the flames!'); }
    }
    // the hydrant
    const h = this._nearHydrant();
    if (this.filling) {
      const f = this.filling;
      this.tank.add(dt, T.fill);
      if (t.pos.distanceTo(f.at) > 1.2 || this.driving && !t.stopped) { this._stopFill(); this.say(RADIO, 'The hose came off! Park by the hydrant again.'); return; }
      if (this.tank.level >= this.tank.max) { this._stopFill(); g.fx.pop('FULL!', _v.copy(t.pos).setY(4), '#57c4ff', 3); g.audio.coin(6); return; }
      if (h === f.h) { g.ui.setPrompt('🚰 Filling up… press <b>F</b> to stop'); if (input.actionPressed) this._stopFill(); }
      return;
    }
    if (!h) return;
    const dTruck = Math.hypot(h.x - t.pos.x, h.z - t.pos.z);
    if (dTruck > T.hydrantTruck) { g.ui.setPrompt('🚒 Park the fire truck next to this hydrant first'); return; }
    if (this.tank.level >= this.tank.max - 0.5) { g.ui.setPrompt('💧 The tank is full!'); return; }
    g.ui.setPrompt('🚰 Press <b>F</b> to fill the tank');
    if (input.actionPressed) {
      this.filling = { h, at: t.pos.clone() };
      this.hoseLine.connect(h.out, t.inlet(_v));
      g.audio.tone(200, 0.2, { to: 140, vol: 0.2 }); g.audio.splash();
      this.say(RADIO, 'Good! The water is flowing into the tank.');
    }
  }
  _stopFill() { this.filling = null; if (this.hoseLine) this.hoseLine.disconnect(); }

  // ---------------------------------------------------------------- night for call 5
  _nightOn() {
    if (this.nightOn) return;
    const g = this.game, orig = g.sky.update; this.nightOn = true; this.nightT = 0; this.todBefore = g.sky.tod;
    g.sky.update = (dt, ...rest) => {
      this.nightT = Math.min(1, this.nightT + dt / 5);
      g.sky.tod = lerp(this.todBefore, 0.72, smooth(this.nightT));
      orig.call(g.sky, dt, ...rest);
    };
  }
  _nightOff() {
    if (!this.nightOn) return;
    const g = this.game; delete g.sky.update; g.sky.tod = this.todBefore; this.nightOn = false;
  }

  cleanup() {
    const g = this.game, p = g.player;
    if (!this.hud) return;
    this._unhookCar(); this._nightOff();
    if (this.hoseOn) this._leaveHose(false);
    if (p.state === 'drive' && p.car === this.truck) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car;
    this.ext.stow();
    p.setColors(g.save.shirt, g.save.pants); // out of the firefighter suit
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    this._clearCall();
    g.landmarks.fireStation.snap(false);
    this.fires.dispose(); this.cannon.dispose(); this.ext.dispose(); this.hoseLine.dispose(); this.hydrants.dispose();
    this.guide.dispose(); this.ring.dispose(); this.spot.dispose(); this.traffic.dispose(); this.truck.dispose(); this.captain.dispose();
    this.hud.dispose();
    this.hud = null;
  }
}
