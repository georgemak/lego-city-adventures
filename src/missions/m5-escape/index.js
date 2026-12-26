// Mission 5, The Great Escape (adventures/missions/05-the-great-escape.md).
// The kid plays Raven on a dark-red motorbike. Part 1: the police van takes Rusty from the station to Brick Rock Prison
// along Mission 4's route, stopping at red lights; ride up behind it (a ring on the road shows where), throw the hook
// (F), brake hard (S) to rip the back door off, and Rusty leaps onto the pillion. Part 2: police cars patrol the
// south-east, each looking ahead through a cone (on the road and on the minimap); stay out of sight and ride to Rusty's
// Secret Garage. Its door only opens when nobody is chasing. Easy by default; ?m5=normal plays the Normal tuning.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { ax, sz, bx, bz, NX, NZ, BLOCK, PARK } from '../../world.js';
import { clamp, angleDiff, smooth } from '../../util.js';
import { PLACES, ROUTES } from '../../city/places.js';
import { STATION } from '../../city/landmarks/police-station.js';
import { PRISON } from '../../city/landmarks/prison.js';
import { buildSafehouse, SAFEHOUSE } from '../../city/landmarks/safehouse.js';
import { buildPoliceVan } from '../../vehicles/models/police-van.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Actor } from '../m4-transport/cast.js';
import { lane } from '../m4-transport/gps.js';
import { groundRing } from '../sq-kit/bits.js';
import { LANE as WASH_X, TUNNEL } from '../sq-carwash/building.js';
import { RavenBike, dressRaven } from './bike.js';
import { AiCar, Path, TrafficGuard } from './ai.js';
import { ChainHook, LooseDoor } from './hook.js';
import { Police } from './police.js';
import { Hud } from './hud.js';

const DEG = Math.PI / 180;
// the brief's tuning table; speeds in m/s, times in s, distances in m
export const LEVELS = {
  easy: { van: 13, vanAlert: 16, hookMax: 10, hookSide: 2.2, cars: ['A', 'B', 'C'], len: 40, half: 28 * DEG, spot: 1.6, chase: 19, giveUp: 20, bumps: 2 },
  normal: { van: 14, vanAlert: 17, hookMax: 9, hookSide: 1.8, cars: ['A', 'B', 'C', 'D', 'E'], len: 50, half: 32 * DEG, spot: 1.2, chase: 21, giveUp: 25, bumps: 1 },
};
const TUNE = { hookMin: 3, hookSpeed: 4, catchDist: 9, wedge: 30 * DEG, snap: 14, corner: 0.6, yank: 4, alert: 6, swerve: 1, grace: 8, patrol: 11, ring: 4.2, turnSpeed: 6 };
const ZONE = 3.5; // the hook zone ring's radius, before it is stretched over the hook window

const RUSTY = { name: 'Rusty', face: '📻', color: '#ff8a1f', pitch: 1.2 };       // on the walkie-talkie
const RUSTY_HERE = { name: 'Rusty', face: '🦹‍♀️', color: '#ff8a1f', pitch: 1.2 };   // on the pillion
const OFFICER = { name: 'Officer', face: '👮', color: '#4f86ff', pitch: 0.85 };
const POLICE = { name: 'Police', face: '🚓', color: '#2f7bff', pitch: 0.8 };
const RADIO = { name: 'Police radio', face: '📻', color: '#9aa3b2', pitch: 0.75 };
const BURT = { name: 'Big Burt', face: '🧔', color: '#ff5fa2', pitch: 0.75 };      // waiting in the garage (Mission 6's looks)
const FLO = { name: 'Sticky Flo', face: '👩‍🦰', color: '#35b85a', pitch: 1.35 };
const BLUE = '#2f9bff', GARAGE = '#b0243a';
const DINER = { x: PLACES.diner.pos.x, z: PLACES.diner.pos.z, yaw: Math.PI }; // the kerb in front of the Rocket Diner
const LATE = { x: ax(1), z: sz(3) };                                           // prisonApproach: past here it is too late
// where the 'rescued' checkpoint starts when there is no saved spot (a retry straight from the select screen, checks)
const RESCUE = { van: { x: ax(6) + 4.6, z: -214, yaw: Math.PI }, bike: { x: ax(6) + 4.6, z: -200, yaw: Math.PI } };
const ACTIVE = new Set(['call', 'catch', 'hook', 'throw', 'yank']); // Rusty is still in the van
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Vector3();

export default class GreatEscape extends Mission {
  static checkpoints = ['start', 'rescued'];

  // the garage is part of the city, mission or not
  static decorate(game) {
    const L = game.landmarks || (game.landmarks = {});
    L.safehouse = buildSafehouse(game);
  }

  begin(checkpoint, data) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player, L = g.landmarks;
    this.level = this._level();
    this.hud.hideCard(); this.hud.grace(null); this.hud.pull(null); this.hud.eye(null); this.ring.hide();
    this.queue.length = 0; this.sayT = 0; this.outT = 0; this.talkCd = 0; this.st = 0;
    this.chain.reset(); this.bike.frozen = false; this.alertT = 0; this.outWedge = 0; this.leap = null; this.landed = false;
    if (this.police) { this.police.dispose(); this.police = null; }
    L.safehouse.door.snap(false); L.policeStation.barrier.snap(false);
    if (p.state === 'drive' && p.car !== this.bike) p.exitCar();
    p.car = this.bike;

    if (!checkpoint || checkpoint === 'start') {
      this.cp = 'start';
      this._door(true);
      this.van.place(STATION.van.x, STATION.van.z, STATION.van.yaw); this.van.follow(this.vanPath, { s: 0, cruise: this.T.van, turnSpeed: TUNE.turnSpeed, lights: true });
      this.van.stopped = false; this.van.swerve = 0; this.van.setFlash(false); this.van._lamps(true, true);
      this.hooked = false; this.rusty.detach(); this.rusty.show(false); this.officer.show(false);
      this._mount(DINER);
      this._stage('call');
      g.ui.showBanner('THE GREAT ESCAPE', 'Free Rusty!', 3.2, GARAGE);
      this.say(RUSTY, "Psst… Raven! It's me, Rusty!");
      this.say(RUSTY, "They're driving me back to Brick Rock Prison in the police van. Get me out before we reach the prison!");
      this.say(RUSTY, 'Then take me to the secret garage on the other side of town. And watch out for the police cars!');
    } else {
      this.cp = 'rescued';
      const at = data || this.rescue || RESCUE;
      this._door(false);
      this.van.place(at.van.x, at.van.z, at.van.yaw); this.van.path = null; this.van.stopped = true; this.van.swerve = 0;
      this._mount(at.bike);
      this._onPillion();
      this._startEscape(true);
    }
  }

  _setup() {
    const g = this.game, S = g.scene, p = g.player;
    this.hud = new Hud(g); this.queue = []; this.sayT = 0;
    this.bike = new RavenBike(g);
    this.van = new AiCar(g, buildPoliceVan(), { half: [1.25, 2.75], radius: 1.3, blob: [1.8, 3.3] });
    this.van.avoid = [this.bike]; this.bike.gap = 8;
    const n = ROUTES.m4Transport, Sg = STATION.gate;
    this.vanPath = new Path([{ x: STATION.van.x, z: STATION.van.z }, { x: Sg.x + 4, z: Sg.z },
      ...lane([{ x: ax(n[0][0]), z: Sg.z }, ...n.map(([a, s]) => ({ x: ax(a), z: sz(s) })), { x: PRISON.stop.x - 4, z: sz(n[n.length - 1][1]) }])]);
    this.sLate = this.vanPath.project(LATE.x, LATE.z).s;
    this.chain = new ChainHook(g, this.bike);
    this.rusty = new Actor(g, 'rusty'); RUSTY_HERE.actor = this.rusty;
    this.officer = new Actor(g, 'guard'); this.officer.fig.mA.color.set(0x0a3463); this.officer.fig.mB.color.set(0x0a3463); OFFICER.actor = this.officer;
    this.ring = new Beacon(S, '#ffd21f', TUNE.ring);
    this.zone = groundRing(S, ZONE); this.zone.visible = false;
    this.guard = new TrafficGuard(g, [this.van]);
    this.wpPos = new THREE.Vector3(); this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    this.wasDriving = false; this.won = false; this.fails = {}; this.helper = false; this.rescue = null; this.loose = null;
    p.setColors('#20242e', '#20242e'); dressRaven(p.model); // Raven's look
    this._hookCar();
  }

  get riding() { const p = this.game.player; return p.state === 'drive' && p.car === this.bike; }
  get assist() { return this.game.assist || 1; }
  // Easy unless asked for Normal; Helper mode after two fails at the same checkpoint makes it gentler still
  _level() { return (this.game.m5Level || (/[?&]m5=normal\b/.test(location.search) ? 'normal' : 'easy')) === 'normal' && !this.helper ? 'normal' : 'easy'; }
  get T() {
    const L = LEVELS[this.level], a = this.assist * (this.helper && this.level === 'easy' ? 1.2 : 1);
    return { ...L, van: L.van / a, vanAlert: L.vanAlert / a, chase: L.chase / a, len: L.len / Math.sqrt(a), spot: L.spot * a };
  }

  // the bike moves inside the hero car's update, so it has moved before the player sits on it each frame (chain-safe)
  _hookCar() {
    const car = this.game.car, prev = car.update, self = this;
    const fn = function (dt, input) { prev.call(this, dt, input); if (fn.on) self._ride(dt, input); };
    fn.on = true; car.update = fn; this.carHook = { car, prev, fn };
  }
  _unhookCar() {
    const h = this.carHook; if (!h) return;
    h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev;
    this.carHook = null;
  }

  // the bike drives, then bounces off the van and the police cars (a chasing car's bump counts)
  _ride(dt, input) {
    const b = this.bike;
    b.update(dt, input);
    const cars = [this.van, ...(this.police ? this.police.cops.map((c) => c.car) : [])];
    for (const car of cars) {
      _v.set(b.pos.x, b.pos.y + 1, b.pos.z);
      const n = car.pushOut(_v, 0.9);
      if (!n) continue;
      b.pos.x = _v.x; b.pos.z = _v.z;
      const vn = (b.vel.x - car.vel.x) * n.nx + (b.vel.z - car.vel.z) * n.nz;
      if (vn < 0) { b.vel.x -= 1.3 * vn * n.nx; b.vel.z -= 1.3 * vn * n.nz; }
      const cop = this.police && this.police.cops.find((c) => c.car === car);
      if (cop && cop.state === 'chase' && car.stun <= 0 && this.stage === 'escape') this._bumped(cop, n, Math.max(-vn, car.speed));
      b._place();
    }
  }

  // ---------------------------------------------------------------- talking
  say(who, text, now = false) {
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
  // a quick line that doesn't wait in the queue, at most every few seconds
  _shout(who, text, cd = 3.5) { if (this.talkCd > 0) return; this.talkCd = cd; this.say(who, text, true); }

  // ---------------------------------------------------------------- stages
  _stage(name) {
    this.stage = name; this.st = 0;
    switch (name) {
      case 'call': case 'catch': this._obj('Catch up with the police van!'); this._wp(this.van.pos, '🚓 Van', BLUE); break;
      case 'hook': this._obj('Throw the hook — press F!'); break;
      case 'yank': this._obj('PULL! Press S to brake hard!'); break;
      case 'jump': this._obj(''); this._wp(null); break;
      case 'escape': this._obj('Ride to the secret garage! Keep out of the police triangles!'); this._wp(this.wpPos.set(SAFEHOUSE.door.x, 1.5, SAFEHOUSE.door.z - 6), "🏚️ Rusty's garage", GARAGE); break;
      case 'arrive': this._obj(''); this._wp(null); break;
    }
  }
  _obj(text) { this.objText = text; this.hud.objective(text); }
  _wp(pos, label, color) { this.game.ui.setWaypoint(pos ? { pos, label, color } : null); }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, L = g.landmarks;
    this.st += dt; this.talkCd -= dt;
    if ((this.sayT -= dt) <= 0 && this.queue.length) this._speak(...this.queue.shift());
    this._vehicleKey(input);
    if (this.riding) g.audio.engine(true, this.bike.speed, this.bike.turbo);
    if (ACTIVE.has(this.stage)) this._vanDrive(dt);
    else this.van.update(dt);

    this['_' + this.stage](dt, input);
    if (!this.hud) return; // the stage ended the mission

    this._barrier();
    L.safehouse.update(dt); L.policeStation.update(dt);
    this.chain.update(dt);
    if (this.loose) this.loose.update(dt);
    this.rusty.update(dt); this.officer.update(dt);
    this.ring.update(dt); this._zone();
    this.hud.update(dt, this._marks());
    this.wasDriving = this.riding;
  }

  // C next to the bike gets on (main.js only knows the hero's own car); getting off is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, b = this.bike;
    if (p.state === 'drive' || this.stage === 'failed' || this.stage === 'results' || this.stage === 'arrive') return;
    if (!this.outT) { this._wp(b.pos, '🏍️ Bike', GARAGE); this.hud.objective('Get back on the bike — press C'); }
    this.outT += 1;
    if ((p.state === 'ground' || p.state === 'air') && b.inReach(p.pos)) {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(b); g.cam.yaw = b.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1;
        g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt(''); this.outT = 0; this._stage(this.stage);
      } else g.ui.setPrompt('🏍️ Press <b>C</b> to ride!');
    }
  }

  // the station's barrier lifts for the van and the patrol car leaving the yard, and drops behind them
  _barrier() {
    const b = this.game.landmarks.policeStation.barrier, G = STATION.gate;
    const cars = [this.van, ...(this.police ? this.police.cops.filter((c) => c.id === 'station').map((c) => c.car) : [])];
    let d = Infinity;
    for (const c of cars) d = Math.min(d, Math.hypot(c.pos.x - G.x, c.pos.z - G.z));
    if (d < 16) b.open(); else if (d > 18) b.close();
  }

  // the van on its way: calm, or dodging about for a while after the first hook; too late at the prison road
  _vanDrive(dt) {
    const v = this.van;
    if (this.alertT > 0) {
      this.alertT -= dt; v.cruise = this.T.vanAlert; v.swerve = Math.sin(this.alertT * 2.6) * TUNE.swerve;
      if (this.alertT <= 0) { v.cruise = this.T.van; v.swerve = 0; }
    }
    v.update(dt);
    if (v.s >= this.sLate) this._fail('Too late! Rusty is back in prison.', 'The van stops at red lights — catch up then! Ride behind it and press F.');
  }

  // where the bike is in the van's own space: side (m off its middle line), back (m behind its back door), angle off its back
  _behind() {
    const v = this.van, b = this.bike.pos, dx = b.x - v.pos.x, dz = b.z - v.pos.z, s = Math.sin(v.yaw), c = Math.cos(v.yaw);
    const side = dx * c - dz * s, back = -(dx * s + dz * c) - 2.7;
    return { side, back, dist: Math.hypot(side, Math.max(0, back)), ang: Math.atan2(Math.abs(side), Math.max(0.01, back)) };
  }
  _inWedge(r) { return r.back > 0 && r.dist < TUNE.catchDist && r.ang < TUNE.wedge; }
  // riding along behind it, or waiting behind it at a red light
  _inWindow(r) { return r.back >= TUNE.hookMin && r.back <= this.T.hookMax && Math.abs(r.side) <= this.T.hookSide && (this.bike.speed > TUNE.hookSpeed || this.van.speed < TUNE.hookSpeed); }

  // the hook window drawn on the road behind the van while the hook is ready: yellow, green when F will catch the door
  _zone() {
    const z = this.zone, T = this.T, v = this.van;
    z.visible = (this.stage === 'call' || this.stage === 'catch' || this.stage === 'hook') && this.riding && !this.chain.busy;
    if (!z.visible) return;
    v.local(0, -2.7 - (TUNE.hookMin + T.hookMax) / 2, z.position); z.position.y += 0.12; z.rotation.y = v.yaw;
    z.scale.set(T.hookSide / ZONE, 1, (T.hookMax - TUNE.hookMin) / 2 / ZONE);
    z.material.color.set(this.stage === 'hook' && this._inWindow(this._behind()) ? 0x35e06a : 0xffe14d);
  }

  // ---------------------------------------------------------------- Part 1: free Rusty
  _call(dt, input) {
    this._catch(dt, input);
    if (this.stage === 'call' && !this.queue.length && this.sayT < 0.6) this._stage('catch');
  }

  _catch(dt, input) {
    if (!this.riding || this.stage === 'failed') return;
    const r = this._behind();
    if (this._inWedge(r)) {
      if (!this.toldHook) { this.toldHook = true; this.say(RUSTY, 'Ride behind the van and throw the hook!', true); }
      this._stage('hook'); return;
    }
    if (input.actionPressed) this._shout(RUSTY, 'Get right behind the van first!');
  }

  _hook(dt, input) {
    if (!this.riding) return;
    const g = this.game, r = this._behind();
    this.outWedge = this._inWedge(r) || this._inWindow(r) ? 0 : this.outWedge + dt;
    if (this.outWedge > 1.2) { this.outWedge = 0; this._stage('catch'); return; }
    const ok = this._inWindow(r);
    g.ui.setPrompt(ok ? '🪝 Press <b>F</b> to throw the hook!' : '');
    if (!input.actionPressed) return;
    g.ui.setPrompt('');
    if (ok) { this.chain.throw((out) => this._doorPoint(out)); this._stage('throw'); return; }
    this.chain.throw(null); // a miss: it falls short and comes back
    this._shout(RUSTY, r.back < TUNE.hookMin ? 'Too close! Drop back a little.' : r.back > this.T.hookMax ? 'Too far! Get closer to the van.' : Math.abs(r.side) > this.T.hookSide ? 'Get right behind the van!' : 'Keep riding, then throw!', 2.5);
  }

  // a point on the van's back door, where the hook grabs
  _doorPoint(out) { const p = this.van.model.parts.panel; p.updateMatrixWorld(true); return p.localToWorld(out.set(-1.0, 0.2, -0.16)); }

  _throw() {
    if (this.chain.attached) {
      this.hookYaw = this.van.yaw; this._stage('yank');
      this.say(RUSTY, 'Now BRAKE! Pull the door off!', true);
      if (!this.hooked) { this.hooked = true; this.alertT = TUNE.alert; this.say(OFFICER, 'Hey! What was that?'); } // the officer notices
    } else if (!this.chain.busy) this._stage('hook');
  }

  _yank(dt, input) {
    const g = this.game, r = this._behind(), left = 1 - this.st / TUNE.yank;
    this.hud.pull(Math.max(0, left));
    const corner = Math.abs(angleDiff(this.hookYaw, this.van.yaw)) > TUNE.corner;
    if (r.back > TUNE.snap || corner || left <= 0 || !this.riding) {
      this.chain.release(true); this.hud.pull(null);
      g.fx.pop('CLINK!', this.chain.pos, '#dfe6ee', 2.4);
      this._shout(RUSTY, corner ? 'The van turned! Try again!' : left <= 0 ? 'Too slow! Hook it again and press S!' : 'The chain snapped! Try again!', 2);
      this._stage('catch'); return;
    }
    if (input.moveY < -0.5 || input.handbrake) this._rip();
  }

  // BANG: the door comes off, the van stops, Rusty jumps out
  _rip() {
    const g = this.game, v = this.van, b = this.bike;
    v.local(0, -3, _v);
    const dx = b.pos.x - _v.x, dz = b.pos.z - _v.z, d = Math.hypot(dx, dz) || 1;
    this.loose = new LooseDoor(g, v.model.parts.panel, (dx / d) * 9 + v.vel.x * 0.5, (dz / d) * 9 + v.vel.z * 0.5);
    this.chain.release(); this.hud.pull(null);
    g.audio.boom(); g.fx.shake = 0.8; g.fx.pop('BANG!', _w.copy(_v).setY(3.2), '#ff5a1f', 4); g.fx.dust(_v, 22);
    v.stopped = true; v.swerve = 0; v.setFlash(true); this.alertT = 0;
    b.frozen = true; this.leap = null; this.landed = false;
    this.camPos.copy(g.camera.position); this.camLook.copy(b.pos).setY(1.5);
    this._stage('jump');
  }

  _jump(dt) {
    const g = this.game, v = this.van, b = this.bike, R = this.rusty, t = this.st;
    if (!R.visible && t > 0.6) { v.local(0, -3.6, _v); R.place(_v.x, _v.z, v.yaw + Math.PI); R.show(true); R.act('cheer'); R.bubble('Woo-hoo!', 1.6); this.say(RUSTY_HERE, 'Woo-hoo! Go go go!', true); }
    if (R.visible && !this.landed) {
      // the leap: Rusty is held by the scene (not walking) so the arc is all ours
      if (!this.leap && t > 1.1) { this.leap = { from: R.pos.clone(), t: 0, dur: clamp(R.pos.distanceTo(b.pos) / 14, 0.7, 1.3) }; R.attach(g.scene, R.pos.x, R.pos.y, R.pos.z, b.yaw); g.audio.jump(); }
      if (this.leap) {
        const L = this.leap; L.t += dt;
        const u = Math.min(1, L.t / L.dur), to = b.local(b.model.pillion, _w);
        R.pos.lerpVectors(L.from, to, u); R.pos.y += Math.sin(u * Math.PI) * 3.2;
        R.root.position.copy(R.pos); R.root.rotation.set(0, b.yaw, 0);
        if (u >= 1) { this.leap = null; this.landed = true; R.detach(); this._onPillion(); g.audio.land(false); g.fx.sparkle(_w, 0xffe14d, 16); }
      }
    }
    // the camera swings round from behind the bike to its side
    const a = b.yaw + Math.PI + smooth(clamp(t / 2.2, 0, 1)) * Math.PI * 0.55;
    this._cutCam(dt, _q.set(b.pos.x + Math.sin(a) * 9, b.pos.y + 3.6, b.pos.z + Math.cos(a) * 9), _w.set((b.pos.x + v.pos.x) / 2, 1.6, (b.pos.z + v.pos.z) / 2));
    if (this.landed && t > 2.4) {
      b.frozen = false; g.cam.yaw = b.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this.rescue = { bike: { x: b.pos.x, z: b.pos.z, yaw: b.yaw }, van: { x: v.pos.x, z: v.pos.z, yaw: v.yaw } };
      this.cp = 'rescued';
      this._startEscape(false);
    }
  }

  _cutCam(dt, at, look) {
    const cam = this.game.camera, k = 1 - Math.exp(-3 * dt);
    this.camPos.lerp(at, k); this.camLook.lerp(look, k);
    cam.position.copy(this.camPos); cam.lookAt(this.camLook);
  }

  // Rusty sits behind Raven
  _onPillion() {
    const R = this.rusty, b = this.bike, s = b.model.pillion;
    R.show(true); R.cuff(false); R.attach(b.model.root, s.x, s.y, s.z); R.act('ride');
  }

  // ---------------------------------------------------------------- Part 2: to the secret garage
  _startEscape(retry) {
    const g = this.game, v = this.van;
    v.stopped = true; v.setFlash(true);
    // the officer jumps out of the van, shouting
    v.local(2.4, 1.2, _v); this.officer.place(_v.x, _v.z, v.yaw); this.officer.show(true); this.officer.act('point', 4);
    this.officer.face(this.bike.pos.x, this.bike.pos.z); this.officer.bubble('Hey! Come back!', 3);
    this.say(OFFICER, 'Hey! Come back!', true);
    if (retry) this.say(RUSTY_HERE, "Let's go, Raven! Go go go!");
    // the alarm, and the police start looking (after a head start)
    for (let k = 0; k < 4; k++) g.audio.tone(880, 0.22, { to: 520, type: 'sawtooth', vol: 0.08, delay: k * 0.3 });
    if (this.police) this.police.dispose();
    this.police = new Police(g, this.bike, { ...this.T, patrol: TUNE.patrol });
    this.police.extraAvoid = [v];
    this.police.start({ station: true });
    this.guard.cars = [v, ...this.police.cops.map((c) => c.car)];
    this.graceT = TUNE.grace; this.toldDoor = false; this.wasChased = false;
    this.ring.set(SAFEHOUSE.inside.x, SAFEHOUSE.inside.z);
    this._stage('escape');
  }

  // what hides Raven: 'hidden' (the car-wash tunnel, the garage) or 'shadow' (the park, the alleys between buildings)
  cover(p) {
    if (Math.abs(p.x - WASH_X) < 6 && p.z > TUNNEL.z0 && p.z < TUNNEL.z1) return 'hidden';
    const H = SAFEHOUSE.hall;
    if (p.x > H.x0 && p.x < H.x1 && p.z > H.z0 && p.z < H.z1) return 'hidden';
    if (p.x > PARK.x0 && p.x < PARK.x1 && p.z > PARK.z0 && p.z < PARK.z1) return 'shadow';
    const i = Math.floor((p.x - bx(0)) / 84), j = Math.floor((p.z - bz(0)) / 84), x0 = bx(i), z0 = bz(j), m = 3.5;
    if (i >= 0 && i < NX && j >= 0 && j < NZ && p.x - x0 > m && x0 + BLOCK - p.x > m && p.z - z0 > m && z0 + BLOCK - p.z > m) return 'shadow';
    return null;
  }

  _escape(dt) {
    const g = this.game, b = this.bike, P = this.police, door = g.landmarks.safehouse.door;
    if (this.graceT > 0) { this.graceT -= dt; this.hud.grace(this.graceT > 0 ? this.graceT : null); }
    const cov = this.cover(b.pos);
    P.update(dt, { grace: this.graceT > 0, hidden: cov === 'hidden', shadow: cov === 'shadow' });
    for (const e of P.events) this._policeSays(e);
    const chased = P.chasing > 0;
    this.hud.eye(P.alarm, chased);
    if (chased) this.wasChased = true;
    if (P.caught) { this._fail('Caught!', "Keep away from the triangles on the map — that's where the police are looking."); return; }

    // the garage door: open for Raven when nobody is chasing, shut in a chase (unless she is already inside)
    const S = SAFEHOUSE, dDoor = Math.hypot(b.pos.x - S.door.x, b.pos.z - S.door.z), inside = cov === 'hidden' && b.pos.z > S.door.z;
    if (chased && !inside) {
      door.close();
      if (dDoor < 70 && !this.toldDoor) { this.toldDoor = true; this.say(RUSTY_HERE, "They're chasing us! Lose them first, then come back!", true); }
    } else if (dDoor < 60) { if (!door.isOpen) { door.open(); g.audio.tone(110, 0.8, { to: 160, type: 'sawtooth', vol: 0.1 }); } }
    if (!chased) this.toldDoor = false;

    // into the ring inside the garage: safe!
    if (door.isOpen && Math.hypot(b.pos.x - S.inside.x, b.pos.z - S.inside.z) < TUNE.ring && this.riding) this._reachGarage();
  }

  // the police and Rusty react to what the patrols do
  _policeSays(e) {
    const b = this.bike, c = e.cop && e.cop.car;
    if (e.type === 'suspicious') {
      const rel = angleDiff(b.yaw, Math.atan2(c.pos.x - b.pos.x, c.pos.z - b.pos.z));
      this._shout(RUSTY_HERE, Math.abs(rel) > 1.9 ? 'Police behind us! Go go go!' : rel > 0 ? 'Police! Turn right!' : 'Police! Turn left!');
      this.game.fx.pop('?', _v.copy(c.pos).setY(5), '#ffb31f', 3);
    } else if (e.type === 'chase') { this.say(POLICE, 'There they are!', true); this.game.audio.tone(990, 0.12, { type: 'square', vol: 0.1 }); }
    else if (e.type === 'lost') this.say(POLICE, 'Where did they go?', true);
    else if (e.type === 'clear') this.say(RUSTY_HERE, 'Phew, we lost them.');
  }

  // a chasing police car bumped the bike
  _bumped(cop, n, impact) {
    const g = this.game, b = this.bike;
    this.police.bump(cop);
    b.shove(n.nx, n.nz, impact + 3);
    g.audio.land(true); g.fx.shake = Math.max(g.fx.shake, 0.4); g.fx.pop('BUMP!', _v.copy(b.pos).setY(2.8), '#ff5a1f', 3);
    if (!this.police.caught) this.say(RUSTY_HERE, 'Faster, Raven!', true);
  }

  // ---------------------------------------------------------------- safe!
  _reachGarage() {
    const g = this.game, b = this.bike;
    b.frozen = true; this.police.halt(); this.hud.eye(null); this.hud.grace(null); this.ring.hide();
    g.landmarks.safehouse.door.close(); g.audio.tone(160, 0.9, { to: 100, type: 'sawtooth', vol: 0.1 });
    this.camPos.copy(g.camera.position); this.camLook.copy(b.pos).setY(1.4);
    this._stage('arrive');
  }

  // Rusty hops off and dances; then the results
  _arrive(dt) {
    const g = this.game, b = this.bike, R = this.rusty, t = this.st;
    this._garageCam(dt);
    if (t > 0.9 && R.seat) {
      R.detach(); b.local(_q.set(-1.5, 0, -0.4), _v); R.place(_v.x, _v.z, b.yaw - Math.PI / 2); R.act('cheer');
      g.audio.cheer(); g.fx.confetti(_v.setY(2.5), 60);
      this.say(RUSTY_HERE, "Thanks, Raven! Now let's lie low…", true);
      this.say(BURT, "Woo-hoo! Rusty's back!"); this.say(FLO, 'Hooray! Now look at all our bricks!');
    }
    if (t > 3.4) this._showResults();
  }

  _results(dt, input) {
    this._garageCam(dt);
    if (this.st < 1 || !input.actionPressed) return;
    const s = this.game.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('ravensHelmet')) s.stickers.push('ravensHelmet');
    this.won = true;
    this.win({ stars: this.stars, coins: this.coins });
  }

  _garageCam(dt) {
    const S = SAFEHOUSE.inside;
    this._cutCam(dt, _q.set(S.x + 9, 4.4, S.z + 10), _w.set(S.x - 0.5, 1.4, S.z - 1));
  }

  _showResults() {
    const n = this.police.spotted;
    this.stars = n === 0 ? 3 : n <= 2 ? 2 : 1;
    this.coins = 20 + 5 * this.stars;
    this.hud.winCard({ stars: this.stars, coins: this.coins, note: n === 0 ? 'Not one police car saw you. Super sneaky!' : `The police spotted you ${n === 1 ? 'once' : n + ' times'}, but you got away!` });
    this.stage = 'results'; this.st = 0; this.game.ui.setWaypoint(null);
    this.say(RADIO, 'All units, the police van is empty! We need a detective…');
  }

  // ---------------------------------------------------------------- fail and retry
  _fail(why, hint) {
    const g = this.game;
    this.stage = 'failed'; this.st = 0;
    this.van.stopped = true; this.bike.frozen = true; if (this.police) this.police.halt();
    this.chain.release(); this.hud.pull(null); this.hud.grace(null); this.hud.eye(null);
    this.hud.failCard(why, hint); g.ui.setWaypoint(null); g.ui.setPrompt('');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 });
    const n = (this.fails[this.cp] = (this.fails[this.cp] || 0) + 1);
    this.say(this.cp === 'start' ? RUSTY : RUSTY_HERE, why.startsWith('Caught') ? 'Aw, man! Let\'s try that again.' : 'Oh no! Try again, Raven!', true);
    if (n >= 2 && !this.helper) { this.helper = true; this.say(RADIO, 'Helper mode is on: the police look less hard now.'); }
  }

  _failed(dt, input) { if (this.st > 0.6 && input.actionPressed) this.begin(this.cp, this.cp === 'rescued' ? this.rescue : null); }

  // ---------------------------------------------------------------- helpers
  // the bike at a spot, the hero on it
  _mount(at) {
    const g = this.game, p = g.player, b = this.bike;
    b.place(at.x, at.z, at.yaw); b.frozen = false;
    if (!this.riding) { p.enterCar(b); g.ui.setDriving(true); }
    g.cam.yaw = at.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
    this.wasDriving = true;
  }

  // the van's back door: on it (start), or gone (rescued)
  _door(on) {
    const parts = this.van.model.parts, panel = parts.panel;
    if (on) {
      if (this.loose) { this.loose.restore(); this.loose = null; }
      else if (panel.parent !== parts.rearDoor) { parts.rearDoor.add(panel); panel.position.set(0, 0, 0); panel.rotation.set(0, 0, 0); }
      panel.visible = true;
    } else if (!this.loose) panel.visible = false; // (a door already lying on the road stays there)
  }

  // what the minimap shows on top of the city
  _marks() {
    const s = this.stage, pins = [], v = this.van;
    let route = null, late = null, cones = null;
    if (ACTIVE.has(s)) {
      const P = this.vanPath; route = [{ x: v.pos.x, z: v.pos.z }];
      for (let i = 0; i < P.pts.length; i++) if (P.cum[i] > v.s) route.push(P.pts[i]);
      late = LATE;
      pins.push({ x: v.pos.x, z: v.pos.z, color: '#4f86ff', icon: '🚓' });
    }
    if (s === 'escape' || (s === 'failed' && this.cp === 'rescued')) {
      pins.push({ x: SAFEHOUSE.door.x, z: SAFEHOUSE.door.z, color: GARAGE, icon: '🏚️' });
      if (this.police) cones = this.police.cones();
    }
    if (!this.riding) pins.push({ x: this.bike.pos.x, z: this.bike.pos.z, color: GARAGE, icon: '🏍️', blink: true });
    return { route, late, cones, pins };
  }

  cleanup() {
    const g = this.game, p = g.player, L = g.landmarks;
    if (!this.hud) return;
    this._unhookCar(); this.guard.dispose();
    if (p.state === 'drive' && p.car === this.bike) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car;
    p.setColors(g.save.shirt, g.save.pants); // out of Raven's clothes
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; } // home from the garage
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    L.safehouse.door.snap(false); L.policeStation.barrier.snap(false);
    if (this.police) this.police.dispose();
    if (this.loose) this.loose.dispose();
    this.hud.dispose(); this.ring.dispose(); this.chain.dispose(); this.van.dispose(); this.bike.dispose();
    g.scene.remove(this.zone); this.zone.geometry.dispose(); this.zone.material.dispose();
    this.rusty.dispose(); this.officer.dispose();
    this.hud = null;
  }
}
