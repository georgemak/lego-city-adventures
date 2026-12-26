// Mission 9, City Sights Tour (adventures/missions/09-city-tour.md): two adventures on the menu, City Tour North
// (this class) and City Tour South (the subclass at the end), each a loop of three stops from Tower Square.
// Drive the open-top double-decker round the tour stops. At each stop tourists with that stop on their ticket hop
// off and new ones hop on; slow down at the sights and press F for a photo for the album, keep to the timetable on the
// tour clock, and drive smoothly: crashes, fast corners, hard braking and red lights make the tourists less happy.
// Easy by default (nothing fails); ?m9=normal for Normal.
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { clamp, angleDiff, mulberry32 } from '../../util.js';
import { crossingAt } from '../m2-taxi/roads.js';
import { lightFor } from '../m2-taxi/rules.js';
import { Beacon } from '../m2-taxi/hud.js';
import { plus, minus, times, timeWords } from '../../quiz/questions.js';
import { TourBus } from './bus.js';
import { LOOPS, StopProps, legLine, legLength } from './stops.js';
import { Tourist, buildGigi, LOOKS } from './tourists.js';
import { Hud, words, hm } from './hud.js';
import { BUS } from '../../vehicles/models/tour-bus.js';

const NORMAL = /[?&]m9=normal\b/.test(location.search);
const TUNE = NORMAL
  ? { top: 17, bay: 14, lat: 1.6, yaw: 15, photo: 30 / 3.6, onTime: 2, floor: 0 }
  : { top: 19, bay: 16, lat: 2.2, yaw: 20, photo: 35 / 3.6, onTime: 4, floor: 20 };
const CAP = 20, START = 600, SECS_PER_MIN = 6, PLAN_SPEED = 11, DWELL = 8, LEFT_BUS = 120;
const EARLY = 6; // tour minutes early that still count as on time (the timetable rounds up to 5 minutes)
const GIGI = { name: 'Gigi the guide', face: '🗺️', color: '#1fb8a6', pitch: 1.25 };
const TOURIST = { name: 'Tourists', face: '📸', color: '#ff7eb6', pitch: 1.15 };
const TIME = ['oclock', 'half', 'quarter', 'five']; // the clock skills in the order they are learnt (src/quiz/questions.js)
const SNAPS = { north: {}, south: {} }; // the bus as it left each stop of each loop, kept for the session so a fresh start (pause menu, saved progress) can use them
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class CitySightsTour extends Mission {
  static checkpoints = ['start', 'stop1', 'stop2', 'stop3', 'stop4']; // the start, then leaving each stop
  static loop = 'north';
  static seed = null; // tests set this (or the page uses ?seed=n); ?test plays the same tour every time

  // ---------------------------------------------------------------- set-up and checkpoints
  begin(checkpoint) {
    if (!this.hud) this._setup();
    const g = this.game, p = g.player;
    for (const t of this.all) t.dispose(); this.all = []; this.waiting = []; this.serving = null;
    this.hud.hideCard(); this.cards = null; this.queue.length = 0; this.sayT = 0;
    this.bus.doorsWant = 0; this.bus.doors = 0; this.bus.frozen = false; this.topView = false;
    const snap = this.snaps[checkpoint];
    if (!snap) { // from the start, at Tower Square
      for (const k in this.snaps) delete this.snaps[k];
      this.cp = 'start'; this.leg = 0; this.clock = START; this.happy = 70; this.fares = 0; this.done = new Set(); this.fast = new Set();
      this.perfect = 0; this.onTime = 0; this.album = []; this.missed = 0; this.started = false; this.camTold = false;
      const q = new URLSearchParams(location.search); // new tourists and new maths each tour
      this.seed = this.constructor.seed ?? (Number(q.get('seed')) || (q.has('test') ? 9009 : (Math.random() * 1e9) | 0)); this.rnd = mulberry32(this.seed);
      const s0 = this.stops[0];
      this.bus.place(s0.x, s0.z, s0.yaw);
      if (p.state === 'drive') p.exitCar();
      p.car = this.bus;
      const at = s0.out(-4, 4.2); p.teleport(_v.set(at.x, 0.5, at.z)); p.yaw = s0.yaw + Math.PI / 2;
      g.cam.yaw = p.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this.gigi.position.set(s0.pole.x - s0.fx * 1.5, 0.2, s0.pole.z - s0.fz * 1.5); this.gigi.rotation.y = s0.yaw - Math.PI / 2; g.scene.add(this.gigi);
      this._spawnWaiting(0, 6);
      this._stage('meet');
      g.ui.showBanner(this.meta.title.toUpperCase(), 'Meet Gigi at the tour stop!', 3.2, '#d63a26');
      this.say(GIGI, 'Hello, driver {name}! Over here, by the tour stop!');
    } else { // back at the stop the bus last left, the same tourists aboard
      this.cp = checkpoint; Object.assign(this, { leg: snap.leg, clock: snap.clock, happy: snap.happy, fares: snap.fares, perfect: snap.perfect, onTime: snap.onTime, album: [...snap.album], missed: snap.missed, started: true });
      this.done = new Set(snap.done); this.fast = new Set(); this.seed = snap.seed; this.rnd = mulberry32(snap.seed + snap.leg * 17);
      const s = this.stops[snap.leg];
      this.bus.place(s.x, s.z, s.yaw);
      if (p.state === 'drive' && p.car !== this.bus) p.exitCar();
      p.car = this.bus; if (!this.driving) { p.enterCar(this.bus); g.ui.setDriving(true); }
      g.cam.yaw = s.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
      this._gigiAboard();
      for (const a of snap.aboard) { const t = this._tourist(a.look, a.dest); t.grumpy = a.grumpy; this._seat(t); }
      this._nextLeg();
      this.say(GIGI, 'Here we go again! Drive smoothly, driver!');
    }
    this.hud.top(this.stage !== 'meet');
  }

  _setup() {
    const g = this.game;
    this.L = LOOPS[this.constructor.loop]; this.stops = this.L.stops; this.snaps = SNAPS[this.constructor.loop];
    this.hud = new Hud(g, this.stops); this.queue = []; this.sayT = 0; this.all = []; this.waiting = [];
    this.bus = new TourBus(g, { top: TUNE.top });
    this.props = new StopProps(g.scene, this.stops);
    this.gigi = buildGigi();
    this.ring = new Beacon(g.scene, '#ffd21f', 4);
    this.chev = chevrons(g.scene);
    this.cd = { crash: 0, corner: 0, brake: 0, door: 0, pave: 0 };
    g.player.setColors('#d63a26', '#20242e'); // the driver's red jacket
    this._hookCar();
  }

  get driving() { const p = this.game.player; return p.state === 'drive' && p.car === this.bus; }
  get aboard() { return this.all.filter((t) => t.state === 'aboard'); }
  get target() { return (this.leg + 1) % this.stops.length; }

  // the bus moves inside the hero car's update, before the player sits in it (as Mission 4's van)
  _hookCar() {
    const car = this.game.car, prev = car.update, bus = this.bus;
    const hook = function (dt, input) { prev.call(this, dt, input); if (hook.on) bus.update(dt, input); };
    hook.on = true; car.update = hook; this.hook = { car, prev, fn: hook };
  }
  _unhookCar() { const h = this.hook; if (!h) return; h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev; this.hook = null; }

  // ---------------------------------------------------------------- talking
  say(who, text, now = false) {
    text = text.replace('{name}', this.game.save.name || 'friend');
    if (now) { this.queue.length = 0; this._speak(who, text, true); } else if (this.sayT > 0 || this.queue.length) this.queue.push([who, text]); else this._speak(who, text);
  }
  _speak(who, text, now = false) { const secs = 1.4 + text.length * 0.062; this.sayT = secs; this.hud.say(who, text, secs + 0.6); this.game.audio.speak(text, who.pitch, 1, now); }

  _stage(name) { this.stage = name; this.st = 0; }

  // ---------------------------------------------------------------- tourists
  _tourist(look, dest) { const t = new Tourist(this.game.scene, look, dest, this.stops[dest].icon); this.all.push(t); return t; }
  // n tourists queue at stop s, each going to a stop later on the tour (or home to Tower Square)
  _spawnWaiting(s, n) {
    const N = this.stops.length, s0 = this.stops[s], later = []; for (let k = s + 1; k < N; k++) later.push(k); later.push(0);
    if (s === 0) later.pop(); // nobody boards at the start just to go home
    for (let i = 0; i < n; i++) {
      const dest = s === 0 ? 1 + (i % (N - 1)) : later[Math.min(later.length - 1, Math.floor(this.rnd() * this.rnd() * later.length))];
      const t = this._tourist(Math.floor(this.rnd() * LOOKS.length), dest), q = s0.queue[i % s0.queue.length];
      t.place(q.x, q.z, s0.yaw - Math.PI / 2); t.state = 'queue'; this.waiting.push(t);
    }
  }
  _seat(t) {
    const m = this.bus.model, used = new Set(this.aboard.map((a) => a.seat.spot));
    const top = m.seatsTop.find((s) => !used.has(s)), low = m.seatsLow.find((s) => !used.has(s));
    const spot = top || low; if (!spot) return false;
    t.sit(this.bus, spot, !!top); return true;
  }
  _gigiAboard() { this.bus.root.add(this.gigi); this.gigi.position.set(0.6, BUS.deck, 4.55); this.gigi.rotation.set(0, Math.PI, 0); }

  // ---------------------------------------------------------------- the tour
  _nextLeg() {
    const s = this.target;
    this.line = legLine(this.L, this.leg); this.chev.set(this.line);
    const room = CAP - this.aboard.length + this.aboard.filter((t) => t.dest === s).length;
    this._spawnWaiting(s, s === 0 ? 0 : Math.min(room, 2 + Math.floor(this.rnd() * 3)));
    this.due = this.timetable()[s === 0 ? this.stops.length : s].due;
    this._stage('drive');
    const st = this.stops[s];
    this.say(GIGI, s === 0 ? 'And now, back to Tower Square to finish our tour!' : `Next stop: ${st.name}! ${st.icon}`);
  }
  // when the bus is due at each stop: the road distance at an easy pace, plus time at each stop, in tour minutes
  timetable() {
    if (this._tt) return this._tt;
    const rows = [{ i: 0, due: START }]; let secs = 0;
    for (let k = 0; k < this.stops.length; k++) { secs += legLength(this.L, k) / PLAN_SPEED + (k ? DWELL : 0); rows.push({ i: (k + 1) % this.stops.length, due: START + Math.ceil(secs / SECS_PER_MIN / 5) * 5 }); }
    return (this._tt = rows);
  }
  _rows() { return this.timetable().slice(1).map((r, k) => { const s = this.stops[r.i]; return { icon: s.icon, name: s.name, due: r.due, done: k < this.leg, next: k === this.leg }; }); }

  // how the bus sits in a stop's bay
  _bay(s) {
    const b = this.bus, st = this.stops[s], dx = b.pos.x - st.x, dz = b.pos.z - st.z;
    const along = dx * st.fx + dz * st.fz, lat = dx * -st.fz + dz * st.fx, turn = Math.abs(angleDiff(b.yaw, st.yaw)) * 180 / Math.PI;
    return { along, lat, turn, in: Math.abs(along) <= (TUNE.bay - BUS.len) / 2 + 0.6 && Math.abs(lat) <= TUNE.lat && turn <= TUNE.yaw, dist: Math.hypot(dx, dz) };
  }

  update(dt, input = this.game.input) {
    const g = this.game, b = this.bus, p = g.player;
    if (this.sayT > 0) this.sayT -= dt; else if (this.queue.length) this._speak(...this.queue.shift());
    this.st += dt; this.ring.update(dt);
    for (const t of this.all) t.update(dt, g.world);
    if (input.pressed.has('Tab') && this.stage !== 'results' && this.stage !== 'failed') {
      if (this.hud.cardOpen) this.hud.hideCard(); else this.hud.timetable(this._rows());
    }
    switch (this.stage) {
      case 'meet': this._meet(input); break;
      case 'getIn': this._getIn(input); break;
      case 'drive': this._drive(dt, input); break;
      case 'serve': this._serve(dt, input); break;
      case 'maths': break;
      case 'results': if (this.st > 1 && input.actionPressed) { this._finish(); return; } break;
      case 'failed': if (this.st > 0.6 && input.actionPressed) { this.begin(this.cp); return; } break;
    }
    if (this.started && this.stage !== 'results' && this.stage !== 'failed' && this.stage !== 'maths') this.clock += dt / SECS_PER_MIN;
    // the hero walked off and left the bus
    if (this.started && this.stage !== 'failed' && this.stage !== 'results' && !this.driving && Math.hypot(p.pos.x - b.pos.x, p.pos.z - b.pos.z) > LEFT_BUS) this._fail("Don't leave the bus!", 'The tourists are waiting for you. Walk back and get in with C.');
    this._camera();
    // the HUD
    const kmh = Math.hypot(b.vel.x, b.vel.z) * 3.6, near = this._nearSight();
    this.hud.dash(this.driving, kmh, near && near.name, near && kmh > TUNE.photo * 3.6 + 1, b.doorsOpen, Math.round(TUNE.photo * 3.6));
    this.hud.clock(this.clock, this.started ? this.due : null, this.stops[this.target].short);
    this.hud.happiness(this.happy, false); this.hud.board(this.aboard, CAP);
    const marks = { route: this.stage === 'drive' ? this.line : null, pins: [] };
    this.stops.forEach((s, i) => marks.pins.push({ x: s.x, z: s.z, icon: s.icon, color: i === this.target ? '#ffd21f' : '#ff8a7a', blink: i === this.target && this.stage === 'drive', small: i !== this.target }));
    this.hud.update(dt, marks);
    this.chev.update(dt, b.pos, this.stage === 'drive' && this.driving);
  }

  _meet(input) {
    const g = this.game, p = g.player;
    const d = Math.hypot(p.pos.x - this.gigi.position.x, p.pos.z - this.gigi.position.z);
    this.hud.objective('🗺️ Walk to Gigi at the tour stop');
    g.ui.setPrompt(d < 3 ? '🗺️ Press <b>F</b> to talk to Gigi' : '');
    if (d >= 3 || !input.actionPressed) return;
    g.ui.setPrompt(''); this._gigiAboard(); g.audio.hello(2);
    this.say(GIGI, 'Welcome to the Brick City Sights Tour! I will ride on the top deck. You drive, and stop at every tour stop so our visitors can hop on and hop off.', true);
    this.hud.top(true); this._stage('getIn');
  }

  _getIn(input) {
    const g = this.game, p = g.player, b = this.bus;
    if (!this.driving) {
      this.hud.objective('🚌 Get in the driver\'s seat (C)');
      const near = b.inReach(p.pos);
      g.ui.setPrompt(near ? '🔑 Press <b>C</b> to drive the tour bus!' : '');
      if (near && input.vehiclePressed && p.state !== 'drive') {
        p.enterCar(b); g.cam.yaw = b.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1; g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
        this.say(GIGI, 'Now press F to open the doors. Our first visitors are waiting!');
      }
      return;
    }
    this.hud.objective('🚪 Press F to open the doors');
    if (input.actionPressed) { b.openDoors(); this.at = 0; this.serving = { t: 0, offs: [], boarding: [] }; this._stage('serve'); }
  }

  _drive(dt, input) {
    const g = this.game, b = this.bus, s = this.target, st = this.stops[s], bay = this._bay(s);
    if (!this.driving) { this.hud.objective('🚌 Get back in the bus (C)'); const near = b.inReach(g.player.pos); g.ui.setPrompt(near ? '🔑 Press <b>C</b> to drive' : ''); if (near && input.vehiclePressed && g.player.state !== 'drive') { g.player.enterCar(b); g.ui.setDriving(true); g.ui.setPrompt(''); } return; }
    const late = Math.floor(this.clock) - this.due;
    this.hud.objective(`${st.icon} Drive to <b>${st.name}</b> · by ${words(this.due)}${late > TUNE.onTime ? ' ⏰' : ''}`);
    if (bay.dist < 70) { this.ring.set(st.x, st.z); } else this.ring.hide();
    // F is the doors when the bus stands in the bay, else the camera when a sight is near and the bus slow enough
    const near = this._nearSight(), snap = near && this.aboard.length && Math.hypot(b.vel.x, b.vel.z) <= TUNE.photo && !(bay.in && b.still) ? near : null, what = snap && snap.name.replace(/^The /, 'the ');
    if (snap) g.ui.setPrompt(`📸 Press <b>F</b> for a photo of ${what}!`);
    else if (bay.dist < 40) g.ui.setPrompt(bay.in && b.still ? '🚪 Press <b>F</b> to open the doors' : bay.in ? '🛑 Stop in the bay' : '🟨 Pull into the yellow bay');
    else g.ui.setPrompt('');
    if (snap && !this.camTold) { this.camTold = true; this.say(GIGI, `Look, ${what}! Press F to take a photo!`); }
    this._rules(dt);
    this._sights();
    if (input.actionPressed && snap) this._photo(snap);
    else if (input.actionPressed && b.still) {
      if (bay.in) { this._arrive(s, bay); return; }
      this.hud.objective('🟨 Stop inside the yellow bay to open the doors'); g.audio.tone(330, 0.12, { type: 'square', vol: 0.06 });
    }
    // drove past a stop where someone wanted to get off
    if (bay.along > 40 && Math.abs(bay.lat) < 25 && s !== 0) {
      const wanted = this.aboard.filter((t) => t.dest === s);
      if (wanted.length) { for (const t of wanted) { t.dest = (s + 1) % this.stops.length; t.grumpy = true; } this._mood(-10, 'That was our stop!'); this.say(TOURIST, 'Hey! That was our stop!', true); }
      for (const t of this.waiting) { t.dispose(); this.all.splice(this.all.indexOf(t), 1); } this.waiting = [];
      this.missed++; this.leg++; this.ring.hide(); g.ui.setPrompt(''); this._nextLeg();
    }
  }

  _arrive(s, bay) {
    const g = this.game, b = this.bus, st = this.stops[s];
    b.openDoors(); this.ring.hide(); g.ui.setPrompt('');
    const late = Math.floor(this.clock) - this.due;
    const noseAlong = bay.along + BUS.half[1];
    if (Math.abs(noseAlong - 7.2) <= 1.5) { this.perfect++; this._mood(3); g.fx.pop('PERFECT STOP!', _v.copy(b.pos).setY(5.5), '#8fe39f', 3); g.audio.coin(6); }
    if (late <= TUNE.onTime && late >= -EARLY) { this.onTime++; this._mood(5); this.hud.objective(`✅ On time at ${st.name}!`); }
    else if (late > 0) this._mood(-Math.min(10, late - TUNE.onTime));
    this.at = s; this.serving = { t: 0.6, offs: this.aboard.filter((t) => s === 0 || t.dest === s), boarding: [] };
    this.lastCounts = { before: this.aboard.length, off: this.serving.offs.length, on: Math.min(this.waiting.length, CAP - this.aboard.length + this.serving.offs.length) };
    this.say(GIGI, s === 0 ? 'Tower Square! Thank you for touring Brick City, everybody!' : `${st.name}! ${this.serving.offs.length ? 'Hop off here for the sights!' : 'Anyone for this stop?'}`);
    this._stage('serve');
  }

  // doors open: tourists hop off, then the waiting ones hop on, one after another
  _serve(dt, input) {
    const g = this.game, b = this.bus, sv = this.serving, st = this.stops[this.at];
    sv.t -= dt;
    if (sv.t <= 0 && sv.offs.length) {
      const t = sv.offs.shift(); b.midDoor(_v); t.stand(_v.x, _v.z); t.state = 'off'; t.walkTo(st.off.x + (this.rnd() - 0.5) * 3, st.off.z + (this.rnd() - 0.5) * 3, 3);
      t.icon.visible = false; t.leaveT = 9; g.audio.tone(660, 0.08, { type: 'triangle', vol: 0.08 }); sv.t = 0.55;
    } else if (sv.t <= 0 && this.waiting.length && this.aboard.length + sv.boarding.length < CAP) {
      const t = this.waiting.shift(); b.frontDoor(_v); t.walkTo(_v.x, _v.z, 3.2); t.state = 'boarding'; sv.boarding.push(t); sv.t = 0.55;
    }
    for (const t of sv.boarding.slice()) if (t.arrived) {
      sv.boarding.splice(sv.boarding.indexOf(t), 1);
      if (this._seat(t)) { this.fares += 2; g.save.coins = (g.save.coins || 0) + 2; g.persist(); g.fx.pop('+2 🪙', _w.copy(b.pos).setY(4.6), '#ffd21f', 2); g.audio.coin(3); }
      else { t.dispose(); this.all.splice(this.all.indexOf(t), 1); }
    }
    for (const t of this.all) if (t.state === 'off' && (t.leaveT -= dt) <= 0) { t.state = 'gone'; t.mesh.visible = false; }
    const busy = sv.offs.length || sv.boarding.length || (this.waiting.length && this.aboard.length < CAP);
    if (busy) { this.hud.objective(sv.offs.length ? '🧍 Tourists are hopping off…' : '🧍 Tourists are hopping on…'); return; }
    if (this.at === 0 && this.started) { this._results(); return; }
    // early: wait for the departure time on the clock
    const due = this.at === 0 ? START : this.due;
    if (this.started && Math.floor(this.clock) < due) {
      if (!sv.early) { sv.early = true; this.say(GIGI, `We are early! We leave at ${words(due)}. Watch the clock!`); }
      this.hud.objective(`⏰ We leave at ${words(due)} — watch the clock!`); return;
    }
    this.hud.objective('🚪 All aboard! Press F to close the doors');
    if (this.st > 0.4 && input.actionPressed) this._depart();
  }

  _depart() {
    const g = this.game, b = this.bus, s = this.at;
    b.closeDoors(); g.ui.setPrompt('');
    for (const t of this.all.slice()) if (t.state === 'gone') { t.dispose(); this.all.splice(this.all.indexOf(t), 1); }
    if (s === 0) { this.started = true; this.clock = START; this.say(GIGI, `All aboard! The tour begins. Our first stop is the ${this.stops[1].name}!`); }
    this.leg = s; // the leg that starts here
    // a checkpoint as the bus leaves each stop: a retry puts it back here with the same tourists
    const go = () => { this.snaps['stop' + (s + 1)] = this._snap(); this.cp = 'stop' + (s + 1); this._nextLeg(); };
    if (this.L.maths.has(s) && this.lastCounts) { this._stage('maths'); this._maths(s, this.lastCounts, (res) => { if (res.right) this._mood(3); go(); }); }
    else go();
  }
  _snap() { return { seed: this.seed, leg: this.leg, clock: this.clock, happy: this.happy, fares: this.fares, perfect: this.perfect, onTime: this.onTime, album: [...this.album], missed: this.missed, done: [...this.done], aboard: this.aboard.map((t) => ({ look: t.look, dest: t.dest, grumpy: t.grumpy })) }; }

  // a counting question about this stop (game.quiz), fitted to what the player has learnt
  _maths(s, c, done) {
    const Q = this.game.quiz, id = this.stops[s].id;
    let q;
    // the clock at the child's level: when we are back if they can read that time yet, else when the tour started
    let lv = -1; TIME.forEach((k, i) => { if (Q.knows(k) || Q.skill.id === k) lv = i; });
    if (id === 'tourDiner' && lv >= 0) {
      const back = hm(this.timetable()[this.stops.length].due), need = back.m === 0 ? 0 : back.m === 30 ? 1 : back.m % 15 === 0 ? 2 : 3, ok = need <= lv;
      const { h, m } = ok ? back : hm(START), skill = TIME[ok ? need : 0];
      const set = new Set([timeWords(h, m)]); for (const [hh, mm] of [[h % 12 + 1, m], skill === 'oclock' ? [(h + 5) % 12 + 1, m] : [h, (m + 30) % 60], [(h + 10) % 12 + 1, m]]) set.add(timeWords(hh, mm));
      q = { kind: 'time', skill, a: h, b: m, answer: timeWords(h, m), clock: { h, m }, choices: [...set], text: ok ? 'When are we back?' : 'When did we start?',
        speech: ok ? 'Look at the timetable clock. When will we be back at Tower Square?' : 'Look at the clock. Our tour started at this time. What time is it?' };
    }
    if (!q && id === 'tourBlueBridge' && c.on > 0 && Q.knows('mul2510')) q = { ...times(c.on, 2), skill: 'mul2510', text: `${c.on} × 2 = ?`, speech: `${c.on} tourists got on and each paid 2 coins. How many coins is that?` };
    if (!q && c.off > 0) { const k = c.before <= 10 ? 'sub10' : c.before <= 18 ? 'sub18' : 'sub20'; q = { ...minus(c.before, c.off), skill: k, speech: `There were ${c.before} tourists on the bus. ${c.off} got off. How many were left?` }; }
    if (!q) { const n = c.before - c.off; const k = n + c.on <= 10 ? 'add10' : n + c.on <= 18 ? 'add18' : 'add20'; q = { ...plus(n, Math.max(1, c.on)), skill: k, speech: `${n} tourists were on the bus and ${Math.max(1, c.on)} got on. How many now?` }; }
    this.say(GIGI, 'Quick question, driver!', true);
    Q.ask({ q, title: '🚌 Bus maths' }, done);
  }

  _results() {
    const g = this.game, b = this.bus;
    this.started = false;
    const stars = this.happy >= 85 ? 3 : this.happy >= 60 ? 2 : 1, tip = Math.round(this.happy / 10);
    this.stars = stars; this.tip = tip; this.won = true;
    const note = `${this.perfect} perfect stops · ${this.onTime} on time`, sights = this.L.sights;
    this.hud.winCard({ stars, coins: tip, fares: this.fares, note, album: this.album.map((id) => sights.find((x) => x.id === id)), total: sights.length });
    g.fx.confetti(_v.copy(b.pos).setY(4.5), 140); g.audio.fanfare(); g.audio.cheer();
    this.hud.objective('🎉 Tour complete!'); this._stage('results');
  }
  _finish() {
    const g = this.game, s = g.save;
    s.stickers = s.stickers || []; if (!s.stickers.includes('tourGuide')) s.stickers.push('tourGuide');
    this.win({ stars: this.stars, coins: this.tip });
  }
  _fail(why, hint) {
    const g = this.game; g.ui.setPrompt(''); this.ring.hide();
    if (this.bus.doorsOpen) this.bus.closeDoors();
    this.hud.failCard(why, hint); this._stage('failed'); g.audio.tone(300, 0.4, { to: 150, vol: 0.2 });
  }

  // ---------------------------------------------------------------- how happy the tourists are
  _mood(d, pop) {
    const g = this.game, b = this.bus;
    this.happy = clamp(this.happy + d, TUNE.floor, 100);
    if (d < 0) this.hud.happiness(this.happy, true);
    if (pop) g.fx.pop(pop, _v.copy(b.pos).setY(5.2), d < 0 ? '#ff7a5a' : '#8fe39f', 2.6);
    if (this.happy <= 0 && NORMAL) this._fail('The tourists want to walk!', 'Drive gently: slow down before corners, brake early and wait for green lights.');
  }
  _rules(dt) {
    const g = this.game, b = this.bus, cd = this.cd, aboard = this.aboard.length, sp = Math.hypot(b.vel.x, b.vel.z);
    for (const k in cd) cd[k] -= dt;
    // door interlock reminder
    if (b.doorBeep) { b.doorBeep = false; if (cd.door <= 0) { cd.door = 4; this.say(GIGI, 'Close the doors first, driver! Press F.', true); } }
    if (!aboard) return;
    if (b.knocks && cd.crash <= 0) { cd.crash = 1.5; this._mood(-8, 'BUMP!'); this.say(TOURIST, 'Ouch! Careful!', true); }
    if (b.lateral > 6 && sp > 5 && cd.corner <= 0) { cd.corner = 3; this._mood(-4, 'WHOA!'); this._hats(); this.say(GIGI, 'Hold on to your hats!', true); }
    if (b.decel > 12 && cd.brake <= 0) { cd.brake = 3; this._mood(-3, 'MY ICE CREAM!'); }
    const box = crossingAt(b.pos.x, b.pos.z);
    if (box && !this.inBox && sp > 2) {
      const axis = Math.abs(b.vel.z) >= Math.abs(b.vel.x) ? 'a' : 's';
      if (lightFor(g.props.phase, axis) === 'R') { this._mood(-10, 'RED LIGHT!'); this.say(TOURIST, 'Eek! That light was red!', true); }
    }
    this.inBox = !!box;
    const pave = !box && g.world.groundHeight(b.pos.x, b.pos.z) > 0.1 && sp > 1;
    if (pave) { this.paveT = (this.paveT || 0) + dt; if (this.paveT > 0.5 && cd.pave <= 0) { cd.pave = 1; this._mood(-2, 'SIDEWALK!'); } } else this.paveT = 0;
  }
  // hats fly off the top deck
  _hats() {
    const g = this.game;
    for (const t of this.aboard) if (t.seat.top && Math.random() < 0.5) { t.head(_v); g.fx.burst(_v, 3, { colors: [0xff7eb6, 0xffd21f, 0x2c9be8, 0xffffff], speed: 5, up: 6, grav: 9, life: 1.2, size: 0.35 }); }
  }

  // ---------------------------------------------------------------- sights and photos
  _nearSight() {
    if (this.stage !== 'drive' && this.stage !== 'serve') return null;
    const b = this.bus;
    for (const s of this.L.sights) if (!this.done.has(s.id) && (!s.home || this.target === 0) && Math.hypot(b.pos.x - s.x, b.pos.z - s.z) < s.r) return s;
    return null;
  }
  // a sight left behind at speed is missed
  _sights() {
    const g = this.game, b = this.bus, sp = Math.hypot(b.vel.x, b.vel.z);
    if (!this.aboard.length) return;
    for (const s of this.L.sights) {
      if (this.done.has(s.id) || (s.home && this.target !== 0)) continue;
      const d = Math.hypot(b.pos.x - s.x, b.pos.z - s.z);
      if (d < s.r) { if (sp > TUNE.photo) this.fast.add(s.id); else this.fast.delete(s.id); }
      else if (d > s.r + 15 && this.fast.has(s.id)) { this.done.add(s.id); this.fast.delete(s.id); g.fx.pop('TOO FAST FOR PHOTOS!', _v.copy(b.pos).setY(5.5), '#ff7a5a', 2.4); this.say(TOURIST, `Aww, we missed ${s.name}!`, true); }
    }
  }
  // F near a sight: the flash, the shutter's click, and the photo goes in the album
  _photo(s) {
    const g = this.game;
    this.done.add(s.id); this.fast.delete(s.id); this.album.push(s.id); this._mood(5); g.ui.setPrompt('');
    for (const t of this.aboard) if (t.seat.top) { t.head(_v); _v.y += 0.4; g.fx.sparkle(_v, 0xffffff, 4); }
    this.hud.flash(); g.audio.noise(0.04, { f: 5200, type: 'highpass', vol: 0.35 }); g.audio.noise(0.05, { f: 2400, q: 2, vol: 0.25, delay: 0.08 });
    g.fx.pop(`📸 ${s.icon} Say cheese!`, _v.copy(this.bus.pos).setY(5.6), '#7fd4ff', 2.6);
    this.say(GIGI, s.fact);
  }

  // ---------------------------------------------------------------- the camera: further back for a big bus, or up on the top deck (V)
  _camera() {
    const g = this.game, b = this.bus, cam = g.camera;
    if (!this.driving) { this.topView = false; return; }
    if (g.input.pressed.has('KeyV')) this.topView = !this.topView;
    cam.getWorldDirection(_w);
    if (this.topView) {
      b.local(0, -4.6, _v); _v.y += BUS.deck + 2.2; // the back of the top deck, over everyone's heads
      cam.position.copy(_v); _w.y = Math.min(_w.y, 0.1); cam.lookAt(_v.x + _w.x * 10, _v.y + _w.y * 10 - 1.2, _v.z + _w.z * 10);
      return;
    }
    // pull the chase camera back and up so the whole bus fits
    const t = g.cam.target, dx = cam.position.x - t.x, dz = cam.position.z - t.z, d = Math.hypot(dx, dz) || 1, want = 17;
    cam.position.set(t.x + (dx / d) * want, Math.max(cam.position.y, t.y + 5.5), t.z + (dz / d) * want);
    cam.lookAt(t.x, t.y + 1.5, t.z);
  }

  cleanup() {
    const g = this.game, p = g.player;
    if (!this.hud) return;
    this._unhookCar();
    if (p.state === 'drive' && p.car === this.bus) { p.exitCar(); g.ui.setDriving(false); }
    p.car = g.car; p.setColors(g.save.shirt, g.save.pants);
    if (this.won) { p.teleport(g.world.spawn); p.yaw = 0; g.car.reset(); g.cam.yaw = Math.PI; g.cam.first = true; }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    for (const t of this.all) t.dispose(); this.all = [];
    if (this.gigi.parent) this.gigi.parent.remove(this.gigi);
    this.hud.dispose(); this.bus.dispose(); this.props.dispose(); this.ring.dispose(); this.chev.dispose();
    this.hud = null;
  }
}

// blue-orange chevrons flowing along the road ahead of the bus
function chevrons(scene) {
  const sh = new THREE.Shape();
  [[-1.5, -0.9], [0, 0.6], [1.5, -0.9], [1.5, 0.3], [0, 1.8], [-1.5, 0.3]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  const geo = new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2), N = 10, GAP = 7;
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xff7a5a, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }), N);
  mesh.frustumCulled = false; mesh.renderOrder = 2; mesh.visible = false; scene.add(mesh);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pp = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let pts = [], flow = 0;
  return {
    set(line) { pts = line; },
    update(dt, at, show) {
      mesh.visible = show && pts.length > 1; if (!mesh.visible) return;
      // the nearest point of the line, then chevrons from there on
      let bi = 0, bt = 0, bd = Infinity;
      for (let i = 0; i + 1 < pts.length; i++) {
        const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1, t = clamp(((at.x - a.x) * dx + (at.z - a.z) * dz) / l2, 0, 1);
        const d = Math.hypot(a.x + dx * t - at.x, a.z + dz * t - at.z); if (d < bd) { bd = d; bi = i; bt = t; }
      }
      const rest = [{ x: pts[bi].x + (pts[bi + 1].x - pts[bi].x) * bt, z: pts[bi].z + (pts[bi + 1].z - pts[bi].z) * bt }, ...pts.slice(bi + 1)];
      flow = (flow + dt * 5) % GAP;
      let want = 12 + flow, n = 0, d = 0;
      for (let i = 0; i + 1 < rest.length && n < N; i++) {
        const a = rest[i], b = rest[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z);
        while (n < N && l > 0.01 && want <= d + l) {
          const t = (want - d) / l; q.setFromAxisAngle(up, Math.atan2(b.x - a.x, b.z - a.z));
          mesh.setMatrixAt(n++, m.compose(pp.set(a.x + (b.x - a.x) * t, 0.09, a.z + (b.z - a.z) * t), q, sc)); want += GAP;
        }
        d += l;
      }
      for (; n < N; n++) mesh.setMatrixAt(n, m.makeScale(0, 0, 0));
      mesh.instanceMatrix.needsUpdate = true;
    },
    dispose() { scene.remove(mesh); geo.dispose(); mesh.material.dispose(); },
  };
}

// City Tour South: the same tour round the southern stops
export class CityTourSouth extends CitySightsTour {
  static loop = 'south';
  static seed = null;
}
