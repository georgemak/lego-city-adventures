// Mission 4, Prisoner Transport (adventures/missions/04-prisoner-transport.md).
// Fetch Rusty Rivers from the jail cell, put her in the prisoner van and drive her to Brick Rock Prison. Every bump
// (crashes, kerbs taken fast, red lights) shakes a bolt out of the back door; when the last one goes, Rusty is off down
// the street and has to be caught on foot. Halfway a rider on a dark-red motorbike waves: see Mission 5.
// The police station and the prison are city landmarks; the van, people, rules, GPS and HUD live in this folder.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { ax, sz, bx, bz, NX, NZ, inPark } from '../../world.js';
import { makeCanvas, canvasTex } from '../../textures.js';
import { clamp } from '../../util.js';
import { ROUTES } from '../../city/places.js';
import { buildPoliceStation, STATION } from '../../city/landmarks/police-station.js';
import { buildPrison, PRISON } from '../../city/landmarks/prison.js';
import { Beacon } from '../m2-taxi/hud.js';
import { PoliceVan } from './van.js';
import { Actor, dressOfficer } from './cast.js';
import { VanRules, SirenSound, makeWay } from './rules.js';
import { Gps } from './gps.js';
import { Hud } from './hud.js';
import { RavenCameo } from './raven-cameo.js';

// Easy tuning from the brief (a 7-year-old is driving). Speeds in m/s, times in s, distances in m.
const TUNE = { bolts: 4, crash: 8, kerb: 12, calm: 30, sirenPass: 14, rustySpeed: 6, chaseTime: 60, lostAt: 120, catchR: 2.6, ring: 9, yardRing: 7, leftVan: 150 };

const CHIEF = { name: 'Chief Marlow', face: '👮', color: '#4f86ff', pitch: 0.8 };
const RUSTY = { name: 'Rusty Rivers', face: '🦹‍♀️', color: '#ff8a1f', pitch: 1.2 };
const GUARD = { name: 'Prison guard', face: '💂', color: '#9aa3b2', pitch: 0.92 };
const BLUE = '#2f9bff', ORANGE = '#ff8a1f';
const HERO = { x: STATION.chief.x + 4.5, z: STATION.chief.z, yaw: -Math.PI / 2 };
const CELL = { x: (STATION.cell.doorX0 + STATION.cell.doorX1) / 2, z: STATION.cell.z1 + 2.4 };  // in front of the cell door
const BUNK = { x: STATION.cell.x0 + 2, z: STATION.cell.z0 + 3.4, yaw: Math.PI / 2 };
const ENTRY = { x: PRISON.stop.x, z: PRISON.stop.z };                                         // outside the prison gate
const RESTART = {
  drive: { x: ax(3) + 4.6, z: STATION.gate.z - 20, yaw: Math.PI },        // on avenue 3, just north of the station
  halfway: { x: ax(6) - 18, z: sz(5) - 4.6, yaw: -Math.PI / 2 },          // on street 5, by the park's north-east corner
};
const CHATTER = ["You'll never keep me locked up!", "Is it far? I'm bored.", 'Are we there yet?', 'Nice van. Can I have it?', 'I only took a few thousand bricks!', 'Ooh, is that the duck pond?'];
const TAUNTS = ["Can't catch me!", 'Too slow!', 'La la la!', 'Freedom!'];
const CAN_DRIVE = new Set(['board', 'drive', 'gate']);
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _look = new THREE.Vector3();

export default class PrisonerTransport extends Mission {
  static checkpoints = ['start', 'drive', 'halfway'];

  // the station and the prison are part of the city, mission or not
  static decorate(game) {
    const L = game.landmarks || (game.landmarks = {});
    L.policeStation = buildPoliceStation(game); L.prison = buildPrison(game);
  }

  begin(checkpoint) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player, { policeStation, prison } = g.landmarks;
    this.hud.hideCard(); this.hud.clock(null); this.hud.light(null); this.ring.hide(); this.spot.hide();
    this.queue.length = 0; this.sayT = 0; this.loose = 0; this.calmT = 0; this.outT = 0;
    this.resume = this.unlocking = this.climbing = false;
    if (this.raven) { this.raven.dispose(); this.raven = null; }
    this.van.frozen = false; this.van.shutDoor(); this.van.door = 0; this.van.setSiren(false);
    prison.gate.snap(false); policeStation.barrier.snap(false);
    this.guards.forEach((gd, i) => { const at = PRISON.guards[i]; gd.place(at.x, at.z, at.yaw); gd.act('idle'); gd.show(true); });

    if (!checkpoint || checkpoint === 'start') {
      this.escapes = 0; this.maxLoose = 0; this.ravenSeen = false; this.cp = 'start';
      if (p.state === 'drive') p.exitCar();
      p.car = this.van; // people on foot bump into the van
      p.teleport(_v.set(HERO.x, 0.5, HERO.z)); p.yaw = HERO.yaw;
      g.cam.yaw = HERO.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this.van.place(STATION.van.x, STATION.van.z, STATION.van.yaw); this.van.tape(false);
      policeStation.cell.snap(false);
      this.chief.place(STATION.chief.x, STATION.chief.z, STATION.chief.yaw); this.chief.show(true);
      this.rusty.show(true); this.rusty.cuff(false); this.rusty.place(BUNK.x, BUNK.z, BUNK.yaw); this.rusty.act('sit');
      this.hud.rattle(false); this.hud.dash(false);
      this._stage('brief');
      g.ui.showBanner('PRISONER TRANSPORT', 'Talk to the Chief!', 3.2, '#4f86ff');
      this.say(CHIEF, 'Officer {name}! Over here!');
    } else {
      const at = RESTART[checkpoint];
      this.cp = checkpoint;
      if (this.mark && this.mark.cp === checkpoint) { this.escapes = this.mark.escapes; this.maxLoose = this.mark.maxLoose; } // a retry forgets the failed try
      else this._keepScore(); // started at this checkpoint (pause menu, saved progress)
      this.rusty.stop(); this.rusty.cuff(true); this.rusty.show(false);
      policeStation.cell.snap(true);
      this.van.tape(this.escapes > 0);
      this.van.place(at.x, at.z, at.yaw); this.rules.reset(); this.gps.t = 0;
      if (p.state === 'drive' && p.car !== this.van) p.exitCar();
      if (!this.driving) { p.enterCar(this.van); g.ui.setDriving(true); }
      g.cam.yaw = at.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this._stage('drive');
      this.say(CHIEF, 'Rusty is back in the van. Drive smoothly, Officer!');
    }
  }

  // the score a retry from the current checkpoint goes back to
  _keepScore() { this.mark = { cp: this.cp, escapes: this.escapes, maxLoose: this.maxLoose }; }

  _setup() {
    const g = this.game, p = g.player, S = g.scene;
    this.hud = new Hud(g, TUNE.bolts); this.queue = []; this.sayT = 0;
    this.van = new PoliceVan(g);
    this.rules = new VanRules(g, this.van, { crashSpeed: TUNE.crash, kerbSpeed: TUNE.kerb, sirenPass: TUNE.sirenPass });
    this.siren = new SirenSound(g.audio);
    this.gps = new Gps(S, ROUTES.m4Transport, STATION.gate, ENTRY);
    this.ring = new Beacon(S, '#ffd21f', TUNE.ring); this.spot = new Beacon(S, BLUE, 2.4);
    this.chief = new Actor(g, 'chief'); this.rusty = new Actor(g, 'rusty');
    this.guards = PRISON.guards.map((at) => new Actor(g, 'guard', at));
    CHIEF.actor = this.chief; RUSTY.actor = this.rusty; GUARD.actor = this.guards[0];
    this.poster = wantedPoster(); this.poster.position.set(STATION.poster.x, STATION.poster.y, STATION.poster.z); this.poster.rotation.y = Math.PI / 2; S.add(this.poster);
    this.wpPos = new THREE.Vector3(); this.camPos = new THREE.Vector3();
    this.wasDriving = false; this.padLb = false; this.outT = 0; this.escapes = 0; this.maxLoose = 0; this.chatT = 9; this.won = false;
    p.setColors('#0a3463', '#0a3463'); dressOfficer(p.model); // the hero's uniform
    this._hookCar();
  }

  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.van; }
  get assist() { return this.game.assist || 1; }

  // The van moves inside the hero car's update, so it has moved before the player sits in it each frame.
  // Chain-safe: other code wraps car.update too.
  _hookCar() {
    const car = this.game.car, prev = car.update, van = this.van;
    const hook = function (dt, input) { prev.call(this, dt, input); if (hook.on) van.update(dt, input); };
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
    else if (this.sayT > 0 || this.queue.length) this.queue.push([who, text]);
    else this._speak(who, text);
  }
  _speak(who, text, now = false) {
    const secs = 1.4 + text.length * 0.062;
    this.sayT = secs; this.hud.say(who, text, secs + 0.6);
    if (who.actor && who.actor.visible) who.actor.talk(secs * 0.85);
    this.game.audio.speak(text, who.pitch, 1, now);
  }

  // ---------------------------------------------------------------- stages
  _stage(name) {
    this.stage = name; this.st = 0;
    this.spot.hide(); this._wp(null);
    switch (name) {
      case 'brief': this._obj('Talk to Chief Marlow'); this._go(STATION.chief, '👮 Chief', BLUE); break;
      case 'cell': this._obj('Fetch Rusty from the jail cell'); this._go(CELL, '🔒 Jail cell', BLUE); break;
      case 'load': this._obj("Put Rusty in the van's back door"); this._go(this.van.backDoor(_v), '🚪 Back door', BLUE); break;
      case 'board': this._obj('Get in the van — press C'); this._wp(this.van.pos, '🚓 Van', BLUE); break;
      case 'drive': this._obj('Drive Rusty to Brick Rock Prison'); this._wp(this.wpPos.set(ENTRY.x, 1.5, ENTRY.z), '🔒 Prison', BLUE); this.ring.set(ENTRY.x, ENTRY.z); this.hud.rattle(true, this.loose); break;
      case 'chase': this._obj('Catch Rusty! Run with Shift'); this.hud.rattle(false); this._wp(this.rusty.pos, '🏃 Rusty', ORANGE); break;
      case 'reload': this._obj('Take Rusty back to the van'); this._go(this.van.backDoor(_v), '🚪 Back door', BLUE); break;
      case 'gate': this._obj('Drive into the prison yard'); this._wp(this.wpPos.set(PRISON.yard.x, 1.5, PRISON.yard.z), '🅿️ Park here', '#ffd21f'); this.ring.set(PRISON.yard.x, PRISON.yard.z); break;
      case 'handover': this._obj(''); this.ring.hide(); break;
    }
  }
  _obj(text) { this.objText = text; this.hud.objective(text); }
  _wp(pos, label, color) { this.game.ui.setWaypoint(pos ? { pos, label, color } : null); }
  // somewhere to walk to: a blue light and the screen pointer
  _go(at, label, color) { this.spot.set(at.x, at.z); this._wp(this.wpPos.set(at.x, 1.8, at.z), label, color); }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, van = this.van, L = g.landmarks;
    this.st += dt;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    this._vehicleKey(input);
    this._sirenKey(input);
    if (this.driving) g.audio.engine(true, van.speed, van.turbo);
    this.siren.update(dt, van.siren);
    if (van.siren) makeWay(g, van, dt);
    this.rules.update(dt);

    this['_' + this.stage](dt, input);
    if (!this.hud) return; // the stage ended the mission

    this._barrier();
    L.policeStation.update(dt); L.prison.update(dt);
    this.chief.update(dt); this.rusty.update(dt); for (const gd of this.guards) gd.update(dt);
    if (this.raven) { this.raven.update(dt); if (this.raven.done) this.raven = null; }
    this.ring.update(dt); this.spot.update(dt);
    const onRoad = this.stage === 'drive' && this.driving;
    this.gps.update(dt, van.pos.x, van.pos.z, onRoad);
    this._dash();
    this.hud.update(dt, this._marks());
    this.wasDriving = this.driving;
  }

  // C next to the van gets in (main.js only knows the hero's own car); getting out is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, van = this.van;
    if (p.state === 'drive' || !CAN_DRIVE.has(this.stage)) return;
    if ((p.state === 'ground' || p.state === 'air') && van.inReach(p.pos)) {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(van); g.cam.yaw = van.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
        g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
      } else g.ui.setPrompt('🚓 Press <b>C</b> to drive the van!');
    }
  }

  // R, or the left shoulder button of a gamepad
  _sirenKey(input) {
    let pad = false;
    for (const gp of navigator.getGamepads ? navigator.getGamepads() : []) if (gp && gp.connected && gp.mapping === 'standard') pad = !!(gp.buttons[4] && gp.buttons[4].pressed);
    const pressed = input.pressed.has('KeyR') || (pad && !this.padLb);
    this.padLb = pad;
    if (pressed && this.driving && !this.van.frozen) { this.van.setSiren(!this.van.siren); this.game.audio.tone(this.van.siren ? 620 : 440, 0.1, { vol: 0.15 }); }
  }

  // the station's barrier lifts for the van and drops behind it
  _barrier() {
    const b = this.game.landmarks.policeStation.barrier, v = this.van.pos, d = Math.hypot(v.x - STATION.gate.x, v.z - STATION.gate.z);
    if (this.driving && d < 14) b.open(); else if (d > 16) b.close();
  }

  _dash() {
    const van = this.van, on = this.driving && (this.stage === 'drive' || this.stage === 'gate' || this.stage === 'board'), sp = Math.hypot(van.vel.x, van.vel.z);
    const a = on && this.stage === 'drive' ? this.rules.ahead() : null, tooFast = !!a && a.state === 'R' && a.dist < 35 && sp > (van.siren ? TUNE.sirenPass : 4 + a.dist * 0.6);
    this.hud.dash(on, sp * 3.6, tooFast, van.siren);
    this.hud.light(a && a.state, a ? a.dist : 0, a && a.state === 'R' && a.dist < 35 ? (van.siren ? (tooFast ? 'SLOW!' : 'Go slowly') : 'STOP!') : null);
  }

  // what the minimap shows on top of the city
  _marks() {
    const s = this.stage, pins = [];
    if (s === 'drive' || s === 'gate') pins.push({ x: ENTRY.x, z: ENTRY.z, color: '#ffd21f', icon: '🔒' });
    if (s === 'chase' || s === 'reload') { pins.push({ x: this.rusty.pos.x, z: this.rusty.pos.z, color: ORANGE, icon: '🏃', blink: s === 'chase' }); }
    if (!this.driving && s !== 'handover') pins.push({ x: this.van.pos.x, z: this.van.pos.z, color: '#4f86ff', icon: '🚓' });
    return { route: s === 'drive' ? this.gps.points : null, pins };
  }

  // ---------------------------------------------------------------- at the station
  _brief(dt, input) {
    const g = this.game;
    this.chief.face(g.player.pos.x, g.player.pos.z);
    if (this.chief.distTo(g.player.pos) > 3.4 || g.player.state === 'drive') return;
    g.ui.setPrompt('👮 Press <b>F</b> to talk to the Chief');
    if (!input.actionPressed) return;
    g.ui.setPrompt('');
    this.say(CHIEF, 'We caught Rusty Rivers, the sneakiest brick thief in town! Take Rusty to Brick Rock Prison.', true);
    this.say(CHIEF, 'Rusty is in the cell. Go and get her!');
    this._stage('cell');
  }

  _cell(dt, input) {
    const g = this.game, p = g.player.pos, L = g.landmarks.policeStation;
    if (!this.unlocking) {
      if (g.player.state === 'drive' || Math.hypot(p.x - CELL.x, p.z - CELL.z) > 2.8) return;
      g.ui.setPrompt('🔑 Press <b>F</b> to open the cell');
      if (!input.actionPressed) return;
      g.ui.setPrompt('');
      this.unlocking = true; this.st = 0; this.spot.hide();
      L.cell.open(); g.audio.tone(900, 0.06, { type: 'square', vol: 0.12 }); g.audio.door();
      this.say(RUSTY, "Hmph! You'll never keep me locked up!", true);
      this.rusty.act('idle'); this.rusty.walkTo([{ x: BUNK.x + 1.2, z: BUNK.z }, { x: CELL.x, z: STATION.cell.z1 - 1.5 }, { x: CELL.x, z: CELL.z - 0.6 }], 2.8);
      return;
    }
    if (this.rusty.arrived && this.st > 0.5) {
      this.unlocking = false;
      this.rusty.cuff(true); this.rusty.follow(g.player, 1.8);
      g.audio.coin(2); g.audio.tone(1500, 0.05, { type: 'square', vol: 0.1 }); g.fx.pop('CLICK!', _v.copy(this.rusty.pos).setY(2.6), '#dfe6ee', 2.2);
      this.say(CHIEF, "Now walk her to the van's back door.");
      this._stage('load');
    }
  }

  _load(dt, input) { this._atBackDoor(dt, input, 'board'); }

  // hero and Rusty at the van's back door: F opens it, she climbs in, it slams
  _atBackDoor(dt, input, next) {
    const g = this.game, van = this.van, back = van.backDoor(_v);
    if (this.climbing) {
      this.climbT += dt;
      if (this.rusty.arrived && this.climbT > 0.5 && this.rusty.visible) { this.rusty.show(false); van.shutDoor(); g.fx.pop('HOP!', _w.copy(van.pos).setY(3.6), '#ffe14d', 2.2); }
      if (!this.rusty.visible && this.climbT > 1.6) {
        this.climbing = false; g.audio.land(true);
        if (next === 'resume') { van.tape(true); van.frozen = false; this.loose = 0; this.calmT = 0; this.hud.rattle(true, 0); this.resume = true; this.say(CHIEF, 'Good catch! We taped the door. Off you go!', true); this._stage('board'); }
        else { this.say(CHIEF, 'Drive carefully. Rusty is very good at escaping!', true); this._stage('board'); }
      }
      return;
    }
    if (g.player.state === 'drive' || Math.hypot(g.player.pos.x - back.x, g.player.pos.z - back.z) > 3.4) return;
    if (this.rusty.distTo(back) > 6) { g.ui.setPrompt('Wait for Rusty…'); return; }
    g.ui.setPrompt('🚪 Press <b>F</b> to put Rusty in the van');
    if (!input.actionPressed) return;
    g.ui.setPrompt('');
    this.climbing = true; this.climbT = 0; this.spot.hide();
    van.openDoor(); g.audio.door();
    this.rusty.walkTo(van.local(0, -3.3, _w), 3.2);
  }

  _board() {
    if (!this.driving) return;
    if (this.resume) { this.resume = false; this.rules.reset(); this._stage('drive'); return; }
    this.cp = 'drive'; this.chatT = 9; this.rules.reset(); this._keepScore();
    this._stage('drive');
    this.say(CHIEF, 'Follow the blue line to the prison. Bumps shake the bolts out of the back door, so drive smoothly!', true);
    this.say(CHIEF, 'It is not an emergency, but you may use the siren. Press R, and slow down at red lights!');
  }

  // ---------------------------------------------------------------- the drive
  _drive(dt, input) {
    const g = this.game, van = this.van, p = van.pos, d = Math.hypot(p.x - ENTRY.x, p.z - ENTRY.z);
    if (!this._inVan(dt)) return;

    for (const e of this.rules.events) { this._bump(e.type); if (this.stage !== 'drive') return; }
    // half a minute without a bump and Rusty gives up on one bolt
    this.calmT += dt;
    if (this.calmT > TUNE.calm && this.loose > 0) { this.calmT = 0; this.loose--; this.hud.rattle(true, this.loose); this.say(RUSTY, 'Aw, this is too smooth. Boring!'); }
    if ((this.chatT -= dt) <= 0) { this.chatT = 24 + Math.random() * 10; if (this.sayT <= 0) this.say(RUSTY, CHATTER[(Math.random() * CHATTER.length) | 0]); }

    if (this.cp === 'drive' && (Math.hypot(p.x - ax(6), p.z - sz(5)) < 34 || this.gps.remaining < 840)) {
      this.cp = 'halfway'; this._keepScore(); g.audio.coin(6); g.ui.showBanner('HALFWAY!', 'Keep it smooth!', 2, '#8fe39f');
    }
    if (!this.ravenSeen && van.speed > 6 && (Math.hypot(p.x - ax(6), p.z - sz(8)) < 45 || (this.cp === 'halfway' && this.gps.remaining < 780))) this._raven();

    if (d < TUNE.ring && Math.hypot(van.vel.x, van.vel.z) < 1.5) {
      this.hud.rattle(false); this.say(GUARD, 'Open the gate!', true); this.guards.forEach((gd) => gd.act('wave', 3));
      g.landmarks.prison.gate.open(); g.audio.tone(120, 0.6, { to: 90, type: 'sawtooth', vol: 0.12 });
      this._stage('gate');
    }
  }

  // reminds a hero who got out; true while driving
  _inVan(dt) {
    const g = this.game;
    if (this.driving) { if (this.outT > 0) { this.outT = 0; this._stage(this.stage); } return true; }
    if (this.outT === 0) { this._wp(this.van.pos, '🚓 Van', BLUE); this.hud.objective('Get back in the van — press C'); }
    this.outT += dt;
    if (this.van.siren) this.van.setSiren(false);
    if (Math.hypot(g.player.pos.x - this.van.pos.x, g.player.pos.z - this.van.pos.z) > TUNE.leftVan) this._fail("Don't leave the van!", 'Stay with the van. Rusty is still inside!');
    return false;
  }

  _bump(type) {
    const g = this.game, van = this.van;
    this.calmT = 0; this.loose++; this.maxLoose = Math.max(this.maxLoose, this.loose);
    this.hud.rattle(true, this.loose); this.hud.rattleHit(); van.kick();
    g.fx.pop('RATTLE!', _v.copy(van.pos).setY(van.pos.y + 4), '#ff8a1f', 2.8);
    g.audio.tone(190, 0.1, { to: 90, type: 'square', vol: 0.16 }); g.audio.tone(170, 0.1, { to: 80, type: 'square', vol: 0.16, delay: 0.13 });
    if (this.loose >= TUNE.bolts) { this._burst(); return; }
    if (type === 'redLight') this.say(CHIEF, 'Officer! Red lights! Stop, or use the siren.', true);
    else if (type === 'sirenTooFast') this.say(CHIEF, 'Slow down at red lights, even with the siren!', true);
    else this.say(RUSTY, ['Ooh, bumpy!', 'Hee hee, the door is wobbling…', 'One more bump and I am out of here!'][Math.min(this.loose, 3) - 1], true);
  }

  _raven() {
    this.ravenSeen = true;
    this.raven = new RavenCameo(this.game, this.van);
    this.raven.onWave = () => { this.say(RUSTY, 'See you soon, Raven!', true); this.say(CHIEF, 'Who was that?!'); };
  }

  // ---------------------------------------------------------------- Rusty gets out
  _burst() {
    const g = this.game, van = this.van, R = this.rusty;
    this.escapes++;
    van.burst(); van.frozen = true; van.setSiren(false);
    g.fx.shake = 0.7; g.audio.boom(); g.fx.pop('BANG!', van.backDoor(_v).setY(3), '#ff5a1f', 4); g.fx.dust(van.backDoor(_v), 20);
    van.local(0, -4.4, _w);
    R.cuff(false); R.place(_w.x, _w.z, van.yaw + Math.PI); R.show(true); R.act('idle');
    R.walkTo(this._getaway(_w.x, _w.z), TUNE.rustySpeed / this.assist);
    this.clockT = TUNE.chaseTime * this.assist; this.tauntT = 1.2; this.hud.light(null); this.ring.hide();
    this._stage('chase');
    this.say(RUSTY, 'Ha ha! Bye bye!', true);
    this.say(CHIEF, 'Rusty is escaping! Get out with C and run after her with Shift!');
  }

  // round the pavement of the nearest block, starting away from the van
  _getaway(x, z) {
    let best = null, bd = Infinity;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (inPark(i, j)) continue;
      const r = { x0: bx(i) + 2.6, z0: bz(j) + 2.6, x1: bx(i) + 61.4, z1: bz(j) + 61.4 };
      const qx = clamp(x, r.x0, r.x1), qz = clamp(z, r.z0, r.z1), d = Math.hypot(qx - x, qz - z);
      if (d < bd) { bd = d; best = { r, qx, qz }; }
    }
    const { r, qx, qz } = best, van = this.van.pos;
    const corners = [{ x: r.x0, z: r.z0 }, { x: r.x1, z: r.z0 }, { x: r.x1, z: r.z1 }, { x: r.x0, z: r.z1 }];
    // which side of the block she joins it on: side k runs from corner k to corner k + 1
    const gaps = [Math.abs(qz - r.z0), Math.abs(qx - r.x1), Math.abs(qz - r.z1), Math.abs(qx - r.x0)], side = gaps.indexOf(Math.min(...gaps));
    const on = [{ x: qx, z: r.z0 }, { x: r.x1, z: qz }, { x: qx, z: r.z1 }, { x: r.x0, z: qz }][side];
    const far = (c) => Math.hypot(c.x - van.x, c.z - van.z), next = corners[(side + 1) % 4], prev = corners[side];
    const step = far(next) >= far(prev) ? 1 : -1, first = step > 0 ? side + 1 : side;
    const path = [on];
    for (let k = 0; k < 10; k++) path.push(corners[(((first + step * k) % 4) + 4) % 4]);
    return path;
  }

  _chase(dt, input) {
    const g = this.game, R = this.rusty, p = g.player, d = R.distTo(p.pos);
    this.clockT -= dt; this.hud.clock(this.clockT);
    if ((this.tauntT -= dt) <= 0) { this.tauntT = 4.5; R.bubble(TAUNTS[(Math.random() * TAUNTS.length) | 0]); }
    if (this.clockT <= 0 || d > TUNE.lostAt) { this._fail('Rusty got away!', 'Drive smoothly: bumps break the door. If Rusty runs, get out with C and chase her with Shift!'); return; }
    if (p.state === 'drive') { g.ui.setPrompt('🏃 Press <b>C</b> to get out!'); return; }
    if (d > TUNE.catchR) return;
    g.ui.setPrompt('✋ Press <b>F</b> to catch Rusty!');
    if (!input.actionPressed && d > 1.3) return;
    g.ui.setPrompt(''); this.hud.clock(null);
    R.stop(); R.cuff(true); R.bubble('Aw, man!'); R.follow(p, 1.8);
    g.fx.pop('GOTCHA!', _v.copy(R.pos).setY(3), '#8fe39f', 3.2); g.fx.sparkle(_v, 0xffe14d, 24); g.audio.coin(8); g.audio.cheer();
    this.say(RUSTY, 'Aw, man!', true);
    this.say(CHIEF, 'Got her! Walk Rusty back to the van.');
    this._stage('reload');
  }

  _reload(dt, input) { this._atBackDoor(dt, input, 'resume'); }

  // ---------------------------------------------------------------- at the prison
  _gate(dt) {
    const van = this.van;
    if (!this._inVan(dt)) return;
    if (Math.hypot(van.pos.x - PRISON.yard.x, van.pos.z - PRISON.yard.z) < TUNE.yardRing && Math.hypot(van.vel.x, van.vel.z) < 1) {
      van.frozen = true; van.setSiren(false);
      this.camPos.copy(this.game.camera.position); this.camLook = null; this.step = 0;
      this._stage('handover');
    }
  }

  // the guards fetch Rusty and walk her inside, seen from the corner of the yard
  _handover(dt) {
    const g = this.game, van = this.van, R = this.rusty, t = this.st, prison = g.landmarks.prison, [a, b] = this.guards;
    switch (this.step) {
      case 0:
        van.local(-2.2, -6, _v); a.walkTo([{ x: PRISON.gate.x - 2.5, z: PRISON.gate.z + 1 }, { x: PRISON.gate.x - 2.5, z: PRISON.gate.z - 4 }, { x: _v.x, z: _v.z }], 6.5);
        van.local(2.2, -6, _v); b.walkTo([{ x: PRISON.gate.x + 2.5, z: PRISON.gate.z + 1 }, { x: PRISON.gate.x + 2.5, z: PRISON.gate.z - 4 }, { x: _v.x, z: _v.z }], 6.5);
        this.step = 1; break;
      case 1:
        if (!((a.arrived && b.arrived && t > 1) || t > 6)) break;
        van.openDoor(); g.audio.door(); van.local(0, -3.6, _v);
        R.place(_v.x, _v.z, van.yaw + Math.PI); R.cuff(true); R.show(true); R.act('sulk'); R.walkTo(van.local(0, -5.4, _w), 2.4);
        this.say(GUARD, 'Welcome back, Rusty.', true); this.say(RUSTY, 'I hope the soup is better this time.');
        this.step = 2; this.st = 0; break;
      case 2: {
        if (t < 2.2) break;
        // past the van and in through the cell block's door, a guard on each side
        const side = van.pos.x <= PRISON.yard.x ? 1 : -1, x = van.pos.x + side * 5.4, z0 = R.pos.z, door = PRISON.door;
        const way = (off) => [{ x: x + off, z: z0 }, { x: x + off, z: door.z + 7 }, { x: door.x + off * 0.6, z: door.z + 1.2 }];
        R.walkTo(way(0), 4.6); a.walkTo(way(-1.5), 4.6); b.walkTo(way(1.5), 4.6);
        van.shutDoor(); this.step = 3; this.st = 0; break;
      }
      case 3:
        if (!(R.arrived && t > 1) && t < 12) break;
        R.show(false); a.show(false); b.show(false); g.audio.land(true); prison.gate.close();
        g.fx.confetti(_v.copy(van.pos).setY(4)); g.audio.fanfare(); for (let k = 0; k < 3; k++) g.fx.firework(_v.set(PRISON.yard.x - 14 + k * 14, 26 + k * 4, PRISON.yard.z - 12));
        this.say(CHIEF, 'Great job, Officer {name}! Brick City is safe… for now.', true);
        this._showResults();
        break;
    }
    this._yardCamera(dt);
  }

  _yardCamera(dt) {
    const cam = this.game.camera, R = this.rusty, van = this.van;
    const k = 1 - Math.exp(-2.2 * dt);
    _v.set(PRISON.yard.x + 19, 10.5, PRISON.yard.z + 11);
    this.camPos.lerp(_v, k);
    _w.copy(R.visible ? R.pos : van.pos); _w.y = 1.6;
    if (!this.camLook) { this.camLook = new THREE.Vector3().copy(_w); }
    this.camLook.lerp(_w, k);
    cam.position.copy(this.camPos); cam.lookAt(_look.copy(this.camLook));
  }

  _showResults() {
    this.stars = this.escapes === 0 ? (this.maxLoose < 2 ? 3 : 2) : 1;
    this.coins = 15 + 5 * this.stars;
    this.hud.winCard({ stars: this.stars, coins: this.coins, note: this.escapes ? `Rusty ran ${this.escapes === 1 ? 'once' : this.escapes + ' times'}, but you caught her!` : this.maxLoose < 2 ? 'A perfectly smooth ride!' : 'Rusty never got out!' });
    this.stage = 'results'; this.st = 0; this.game.ui.setWaypoint(null);
  }

  _results(dt, input) {
    this._yardCamera(dt);
    if (this.st < 1 || !input.actionPressed) return;
    const s = this.game.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('policeBadge')) s.stickers.push('policeBadge');
    this.won = true;
    this.win({ stars: this.stars, coins: this.coins });
  }

  _fail(why, hint) {
    const g = this.game;
    this.stage = 'failed'; this.st = 0;
    this.van.frozen = true; this.van.setSiren(false); this.rusty.stop();
    this.hud.failCard(why, hint); this.hud.clock(null); this.hud.light(null); this.ring.hide(); this.spot.hide();
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    this.say(CHIEF, `Oops! ${why} Let's try that again.`, true);
  }

  _failed(dt, input) { if (this.st > 0.6 && input.actionPressed) this.begin(this.cp); }

  cleanup() {
    const g = this.game, p = g.player, L = g.landmarks;
    if (!this.hud) return;
    this._unhookCar();
    if (p.state === 'drive' && p.car === this.van) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car;
    p.setColors(g.save.shirt, g.save.pants); // out of the uniform
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; } // home from the prison
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    L.policeStation.barrier.snap(false); L.policeStation.cell.snap(false); L.prison.gate.snap(false);
    this.hud.dispose(); this.gps.dispose(); this.ring.dispose(); this.spot.dispose(); this.van.dispose();
    this.chief.dispose(); this.rusty.dispose(); for (const gd of this.guards) gd.dispose();
    if (this.raven) this.raven.dispose();
    g.scene.remove(this.poster); this.poster.material.map.dispose();
    this.hud = null;
  }
}

function wantedPoster() {
  const [c, g] = makeCanvas(256, 340);
  g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, 256, 340); g.strokeStyle = '#8a6b3d'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 330);
  g.fillStyle = '#1d1530'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 52px Impact, "Arial Black", sans-serif'; g.fillText('WANTED!', 128, 46);
  g.fillStyle = '#9c4a22'; g.beginPath(); g.arc(128, 150, 70, 0, 7); g.fill();
  g.fillStyle = '#ffd9b8'; g.beginPath(); g.arc(128, 164, 56, 0, 7); g.fill();
  g.fillStyle = '#1d1530'; for (const x of [106, 150]) { g.beginPath(); g.arc(x, 158, 7, 0, 7); g.fill(); }
  g.lineWidth = 6; g.strokeStyle = '#9c4a22'; g.beginPath(); g.moveTo(92, 136); g.lineTo(118, 144); g.moveTo(164, 136); g.lineTo(138, 144); g.stroke();
  g.strokeStyle = '#1d1530'; g.beginPath(); g.arc(128, 172, 24, 0.3, 2.6); g.stroke();
  g.fillStyle = '#fe8a18'; g.fillRect(62, 220, 132, 26);
  g.fillStyle = '#1d1530'; g.font = '900 34px Impact, "Arial Black", sans-serif'; g.fillText('RUSTY RIVERS', 128, 272);
  g.font = '900 20px "Arial Black", sans-serif'; g.fillText('brick thief', 128, 308);
  return new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2), new THREE.MeshBasicMaterial({ map: canvasTex(c, { repeat: false }) }));
}
