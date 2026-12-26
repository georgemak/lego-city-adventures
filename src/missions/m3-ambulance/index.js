// Mission 3, Ambulance Rescue (adventures/missions/03-ambulance-rescue.md): four calls from Dr. Patch. Drive with the
// siren on, stop at the scene, check and treat the patient, let Sam wheel the stretcher, then bring them smoothly to
// the hospital. A heart meter slowly drains (treating adds to it); bumps cost comfort smileys. With the siren on you may
// cross a red light, slowly. While Sam gets the stretcher the hero may give a little present (F) for a bit more heart.
// The last call is at night. H stops the mission.
// Helpers borrowed from earlier missions: roads (Taxi Dash), red lights (Driving Lessons), beacons (Taxi Dash).
import * as THREE from 'three';
import { Mission } from '../mission.js';
import { clamp, lerp, mulberry32, pick, smooth } from '../../util.js';
import { HOSPITAL, buildHospital } from '../../city/landmarks/hospital.js';
import { field } from '../m2-taxi/roads.js';
import { CityRules } from '../m1-driving/rules.js';
import { Beacon } from '../m2-taxi/hud.js';
import { emojiSprite } from '../sq-kit/bits.js';
import { Ambulance } from './ambulance.js';
import { Person, Stretcher, CAST, dressHero } from './people.js';
import { Traffic } from './traffic.js';
import { CALLS } from './scenes.js';
import { Hud } from './hud.js';

// Easy tuning from the brief (a 7-year-old is driving)
const TUNE = { sceneR: 14, bayR: 9, stopSpeed: 1, heartBase: 40, heartDiv: 9, treat: 30, gift: 10, careMul: 0.35, slowSiren: 14, crash: 6, crashHeart: 8, leftDist: 120 };
const RED = '#ff4d3f', GREEN = '#35e06a', TEAL = '#069d9f';
const BAY = HOSPITAL.bay, BAY_POS = new THREE.Vector3(BAY.x, 1.5, BAY.z);
const STAGES_DRIVE = new Set(['toScene', 'toHospital']);
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class AmbulanceRescue extends Mission {
  static checkpoints = ['start', 'call2', 'call3', 'call4']; // an old save's 'call5' (five calls once) is not one: it starts afresh
  static seed = null; // tests set this (or the page uses ?seed=n) for the same places every time

  static decorate(game) { (game.landmarks || (game.landmarks = {})).hospital = buildHospital(game.scene, game.world); }

  begin(checkpoint) {
    const g = this.game, q = new URLSearchParams(location.search);
    const seed = AmbulanceRescue.seed ?? (Number(q.get('seed')) || ((Math.random() * 1e9) | 0));
    this.rnd = mulberry32(seed);
    this.amb = new Ambulance(g); this.amb.place(BAY.x, BAY.z, BAY.yaw);
    this.traffic = new Traffic(g, this.amb);
    this.rules = new CityRules({ car: this.amb, props: g.props, world: g.world }, { tol: 1.5 });
    this.hud = new Hud(g);
    this.beacon = new Beacon(g.scene, RED, TUNE.sceneR - 3); this.bayBeacon = new Beacon(g.scene, GREEN, TUNE.bayR - 1);
    this.sam = new Person(g, CAST.sam.look); this.sam.sitIn(this.amb); this.sam.show(true);
    this.nurses = [new Person(g, CAST.nurse.look), new Person(g, CAST.nurse2.look)];
    this.nurses.forEach((n, i) => { const s = HOSPITAL.nurses[i]; n.place(s.x, s.z, -Math.PI / 2); });
    this.patch = new Person(g, CAST.patch.look); this.patch.place(HOSPITAL.front.x + 1.8, HOSPITAL.front.z, -Math.PI / 2);
    this.undress = dressHero(g.player);
    this._hookCar();
    this.records = []; this.pats = []; this.stretchers = []; this.decor = []; this.seq = null; this.route = null; this.routeT = 0;
    this.heart = 100; this.heartRate = 0; this.comfort = 3; this.aboard = false; this.crashT = 0; this.lineCD = 0; this.sirenTold = 0;
    this.wasDriving = false; this.heli = null; this.nightOn = false; this.retries = 0; this.grab = null; this.loadAsk = null; this.giftOpen = false;
    const i = checkpoint && checkpoint.startsWith('call') ? clamp(parseInt(checkpoint.slice(4), 10) - 1, 0, CALLS.length - 1) : 0;
    this.callIdx = i;
    this.hud.heart(null);
    if (i > 0) { this._seatHero(); this._startCall(i); return; }
    // the hero stands on the pavement beside the ambulance, facing it
    const p = g.player;
    if (p.state === 'drive') p.exitCar();
    p.teleport(_v.set(BAY.x + 4.2, 0.4, BAY.z - 0.5)); p.yaw = -Math.PI / 2;
    g.cam.yaw = Math.PI / 2 + 0.5; g.cam.pitch = 0.3; g.cam.first = true;
    this.stage = 'getIn';
    g.ui.showBanner('AMBULANCE RESCUE', 'Siren on, Medic!', 3.2, TEAL);
    g.ui.setWaypoint({ pos: this.amb.pos, label: '🚑 Ambulance', color: TEAL });
    this.hud.objective('Get in the ambulance (C)');
    this.hud.say(CAST.patch, `Medic ${g.save.name || 'friend'}, Brick City needs you! When someone gets hurt, you help them feel better and bring them here. Hop in!`, 7);
  }

  get driving() { return this.amb.driving; }
  get checkpoint() { return this.callIdx ? 'call' + (this.callIdx + 1) : 'start'; }
  get assist() { return this.game.assist || 1; }

  // The ambulance moves inside the hero car's update, so it has moved before the player sits in it each frame.
  // Chain-safe: other code may wrap car.update too.
  _hookCar() {
    const car = this.game.car, prev = car.update, amb = this.amb;
    const fn = function (dt, input) { prev.call(this, dt, input); if (fn.on) amb.update(dt, input); };
    fn.on = true; car.update = fn; this.hook = { car, prev, fn };
  }
  _unhookCar() {
    const h = this.hook; if (!h) return;
    h.fn.on = false; if (h.car.update === h.fn) h.car.update = h.prev;
    this.hook = null;
  }

  _seatHero() {
    const g = this.game, p = g.player, a = this.amb;
    if (p.state === 'drive') p.exitCar();
    p.enterCar(a); g.ui.setDriving(true); g.ui.setPrompt('');
    g.cam.yaw = a.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.first = true;
    this.sam.sitIn(a); a.frozen = false;
  }

  // ---------------------------------------------------------------- every frame
  update(dt) {
    const g = this.game, input = g.input, a = this.amb;
    this._vehicleKey(input);
    if (this.driving) g.audio.engine(true, a.speed, a.turbo);
    this.lineCD -= dt; this.crashT -= dt; this.sirenTold -= dt;
    if (input.pressed && input.pressed.has('KeyR') && this.driving && this.stage !== 'failed') {
      const on = a.toggleSiren(); g.audio.tone(on ? 880 : 520, 0.12, { vol: 0.15 });
      this.hud.toast(on ? 'SIREN ON!' : 'Siren off', on ? '#2c7be8' : '#5a6270', 1.4);
    }
    this.hud.siren(a.siren);
    this.traffic.active = a.siren;
    if (STAGES_DRIVE.has(this.stage) && this.driving) this._road(dt);
    else { this.hud.light(null); this.hud.speed(this.driving ? Math.abs(a.speed) * 3.6 : null); }
    this['_' + this.stage](dt, input);
    if (this.seq) { const r = this.seq.next(dt); if (r.done) this.seq = null; }
    if (this.heli) this._flyHeli(dt);
    for (const n of this.nurses) n.update(dt);
    this.sam.update(dt); this.patch.update(dt);
    for (const pt of this.pats) pt.person.update(dt);
    this.beacon.update(dt); this.bayBeacon.update(dt);
    this._updateRoute(dt);
    this.hud.update(dt, this._marks());
    this.wasDriving = this.driving;
  }

  // C next to the ambulance gets in; getting out is main's usual C
  _vehicleKey(input) {
    const g = this.game, p = g.player, a = this.amb;
    if (p.state === 'drive') return;
    if ((p.state === 'ground' || p.state === 'air') && a.inReach(p.pos) && this.stage !== 'failed' && this.stage !== 'results') {
      if (input.vehiclePressed && !this.wasDriving) {
        p.enterCar(a); g.cam.yaw = a.yaw + Math.PI; g.cam.pitch = 0.3; g.cam.idle = 1; g.audio.door(); g.ui.setDriving(true); g.ui.setPrompt('');
      } else if (!['care', 'wheel', 'handover', 'finale'].includes(this.stage)) g.ui.setPrompt('🚑 Press <b>C</b> to get in the ambulance!');
    }
  }

  // ---------------------------------------------------------------- driving: siren, lights, crashes
  _road(dt) {
    const g = this.game, a = this.amb, kmh = Math.hypot(a.vel.x, a.vel.z) * 3.6, light = this.rules.ahead();
    const slowLimit = a.siren && light && light.state !== 'G' && light.dist < 45 ? TUNE.slowSiren * 3.6 : 0;
    this.hud.light(light, a.siren); this.hud.speed(kmh, slowLimit);
    for (const e of this.rules.update(dt)) {
      if (e.type === 'redLight') {
        if (a.siren) {
          if (kmh / 3.6 > TUNE.slowSiren) this._bump('Slow down at red lights, even with the siren!', 'tooFast');
        } else if (this.sirenTold <= 0) {
          this.sirenTold = 8;
          this._radio(this.aboard ? 'Turn the siren on! Press R. Then you may go carefully through a red light.' : 'Press R for your siren, Medic!');
        }
      }
    }
    for (const e of a.events) {
      if ((e.type === 'bonk' || e.type === 'hit') && e.impact > TUNE.crash && this.crashT <= 0) {
        this.crashT = 1.6;
        if (this.aboard) { this.heart = Math.max(0, this.heart - TUNE.crashHeart); this._bump('Ouch! Careful with the patient!', 'crash'); } else this.hud.toast('OOPS!', '#ff5a1f', 1.2);
      } else if (e.type === 'land' && e.vy < -7 && this.aboard && this.crashT <= 0) { this.crashT = 1.2; this._bump('Soft landings, please!', 'land'); }
    }
  }

  // a rough moment with a patient on board: one smiley fewer
  _bump(text, kind) {
    this.hud.toast(text, '#ff5a1f');
    if (!this.aboard) return;
    this.comfort = Math.max(0, this.comfort - 1);
    this.game.audio.tone(330, 0.25, { to: 200, type: 'triangle', vol: 0.16 });
    if (kind === 'tooFast') this.lineCD = Math.max(this.lineCD, 3);
    if (this.lineCD <= 0) { this.lineCD = 5; this.hud.say(CAST.sam, pick(this.rnd, ['Easy does it, partner!', 'Whoa, gently!', 'Bumpy ride!']), 3); }
  }
  _radio(text, secs = 5) { if (this.lineCD > 0 && text.length > 60) return; this.hud.say(CAST.patch, text, secs); this.lineCD = 3; }

  // the heart drains; true when it is empty
  _drain(dt, mul = 1) {
    this.heart -= this.heartRate * mul * dt;
    if (this.heart <= 0) { this.heart = 0; this._fail('empty'); return true; }
    return false;
  }

  // ---------------------------------------------------------------- stages
  _getIn() { if (this.driving) this._startCall(this.callIdx); }

  // Start call i: the places (seeded), the patients, the heart budget. retry = the ambulance goes back to the bay.
  _startCall(i, retry = false) {
    const g = this.game, c = CALLS[i], a = this.amb;
    this.callIdx = i; this.call = c;
    if (retry) this._clearScene();
    if (retry) { a.place(BAY.x, BAY.z, BAY.yaw); this._seatHero(); }
    this.place = pick(this.rnd, c.places);
    this.stop = this.place.stop;
    const f = field(BAY.x, BAY.z), out = f.distTo(this.stop.x, this.stop.z);
    this.heartT = (TUNE.heartBase + (c.extraTime || 0) + (2 * out) / TUNE.heartDiv) * this.assist; // a child at about 9 m/s still makes it
    this.heart = 100; this.heartRate = 100 / this.heartT; this.comfort = 3; this.aboard = false;
    this.pats = c.patients.map((p, k) => {
      const spot = this.place.spot[k] || this.place.spot[0], person = new Person(g, p.look);
      person.place(spot.x, spot.z, Math.atan2(this.stop.x - spot.x, this.stop.z - spot.z)); person.pose = p.pose;
      return { def: p, person, phase: 'check', k: 0, beat: 0, given: false, mark: emojiSprite(p.gift.icon, 1.3) };
    });
    this.stretchers = this.pats.map(() => new Stretcher(g));
    this.decor = (this.place.decor ? this.place.decor(g.scene) : []).filter(Boolean);
    for (const pt of this.pats) { pt.mark.visible = false; g.scene.add(pt.mark); this.decor.push(pt.mark); } // the present, over their head
    this.traffic.unblock();
    if (this.place.block) { const b = this.place.block; this.traffic.block(b.x, b.z, b.r); }
    this.beacon.set(this.stop.x, this.stop.z); this.bayBeacon.hide();
    a.openDoors(false); a.frozen = false; a.setSiren(true); this.traffic.active = true;
    this.pi = 0; this.grab = null; this.seq = null; this.giftOpen = false;
    g.ui.setWaypoint({ pos: this._stopV(), label: `✚ ${c.icon} ${c.title}`, color: RED });
    this.route = null; this.routeT = 0;
    this.hud.objective(`Drive to ${this.place.label}`); this.hud.counter(`🚑 Call ${i + 1}/${CALLS.length}`);
    this.hud.heart(this.heart, c.patients.length > 1 ? `${c.patients.length} patients` : c.patients[0].who, null);
    this.stage = this.driving ? 'toScene' : 'boardFirst';
    if (c.night && !this.nightOn) this._nightOn();
    if (c.night) this.traffic.busier(1.4); else this.traffic.calm();
    this.hud.say(CAST.patch, c.intro.replace('{place}', this.place.label) + (i === 0 ? ' Turn on the siren with R, and follow the red arrow!' : ' Off you go!'), 6.5);
    g.audio.tone(880, 0.16, { vol: 0.12 }); g.audio.tone(1170, 0.22, { vol: 0.12, delay: 0.16 });
  }
  _stopV() { return this._stopVec ? this._stopVec.set(this.stop.x, 1.5, this.stop.z) : (this._stopVec = new THREE.Vector3(this.stop.x, 1.5, this.stop.z)); }

  // the player is outside the ambulance at the start of a call (after a retry it is always inside)
  _boardFirst(dt) { this.hud.objective('Get in the ambulance (C)'); if (this._drain(dt, 0.2)) return; if (this.driving) { this.stage = 'toScene'; this.hud.objective(`Drive to ${this.place.label}`); } }

  _toScene(dt) {
    const a = this.amb, d = Math.hypot(a.pos.x - this.stop.x, a.pos.z - this.stop.z);
    if (this._drain(dt)) return;
    this.hud.heart(this.heart, this._whoText(), null);
    if (this.driving) this.hud.objective(d < 40 ? 'Stop in the red ring' : `Drive to ${this.place.label}`);
    else if (this._leftBehind()) return;
    else this.hud.objective('Get back in the ambulance (C)');
    if (d < TUNE.sceneR && Math.hypot(a.vel.x, a.vel.z) < TUNE.stopSpeed) this._arrive();
  }
  _whoText() { return this.pats.length > 1 ? `${this.pats.length} patients` : this.pats[0].def.who; }

  _arrive() {
    const g = this.game, a = this.amb;
    a.frozen = true; this.beacon.hide(); g.ui.setWaypoint(null); this.route = null;
    this.stage = 'getOut';
    g.audio.land(false);
    this.hud.say(CAST.sam, 'We\'re here! Get out with C. I\'ll get the stretcher ready.', 4);
    this._objGetOut();
  }
  _objGetOut() { this.hud.objective('Get out (C) and go to the patient'); }

  _getOut(dt) {
    if (this._drain(dt, TUNE.careMul)) return;
    this._stageHeart();
    if (!this.driving) { this._samOut(); this.stage = 'care'; }
  }
  _stageHeart() { this.hud.heart(this.heart, this._whoText(), null); }

  _samOut() {
    const s = this.sam, a = this.amb;
    if (!s.seat) return;
    s.leaveSeat(); a.side(_v); s.place(_v.x, _v.z, 0); s.walkTo(this.pats[0].person.pos.x + 1.5, this.pats[0].person.pos.z + 1.1, 3.4);
  }

  // ---------------------------------------------------------------- helping the patients
  _care(dt, input) {
    if (this._drain(dt, TUNE.careMul)) return;
    if (this._leftBehind()) return;
    this._stageHeart();
    const p = this.game.player.pos, pt = this.pats[this.pi];
    if (!pt) return;
    if (this.driving) { this.hud.objective('Get out and help the patient (C)'); this.hud.act(null); return; }
    const per = pt.person, d = Math.hypot(p.x - per.pos.x, p.z - per.pos.z);
    const T = pt.def.treat;
    if (pt.phase === 'check') {
      this.hud.objective(`Check on ${pt.def.who}`);
      if (d < 3.4) {
        this.hud.act({ icon: '🩺', label: 'Press <b>F</b> to check', p: 0 });
        if (input.actionPressed) {
          pt.phase = 'treat'; per.face(p.x, p.z);
          this.game.fx.pop('👂', _v.set(per.pos.x, per.pos.y + 2.4, per.pos.z), '#ffffff', 2.4);
          this.hud.say({ name: pt.def.who, icon: '🩹', color: '#e8352c', pitch: pt.def.pitch }, pt.def.hurt, 4.5);
        }
      } else { this.hud.act(null); this._pointTo(per.pos); }
      return;
    }
    // treat
    this.hud.objective(T.label);
    if (d > 4.2) { this.hud.act(null); this._pointTo(per.pos); pt.k = Math.max(0, pt.k - dt * 0.5); return; }
    if (T.type === 'hold') {
      pt.k = clamp(pt.k + (input.action ? dt / T.secs : -dt * 0.7), 0, 1);
      this.hud.act({ icon: T.icon, label: `Hold <b>F</b>: ${T.label}`, p: pt.k });
    } else if (T.type === 'press') {
      if (input.actionPressed) { pt.k = Math.min(1, pt.k + 1 / T.times); this.game.audio.tone(520 + pt.k * 300, 0.1, { vol: 0.16 }); }
      this.hud.act({ icon: T.icon, label: `Press <b>F</b>: ${T.label}`, p: pt.k });
    } else {
      // breathe in… and out…: press when the circle is green (it grows and shrinks)
      pt.beat += dt;
      const cyc = pt.beat % 2.2, size = 0.75 + 0.35 * Math.sin(Math.PI * Math.min(1, cyc / 1.1)), go = cyc > 0.75 && cyc < 1.45;
      if (input.actionPressed) { if (go) { pt.k = Math.min(1, pt.k + 1 / T.times); this.game.audio.tone(660, 0.2, { vol: 0.16 }); this.game.fx.sparkle(_v.set(per.pos.x, per.pos.y + 1.6, per.pos.z), 0x9fe3ee, 8); } else this.hud.toast('Wait for the green circle…', '#2c7be8', 1.2); }
      this.hud.act({ icon: go ? '🫁' : '🌬️', label: go ? 'Now! Press <b>F</b>' : 'Breathe in… and out…', p: pt.k, mode: 'beat', s: size, go });
    }
    if (pt.k >= 1) this._treated(pt);
  }

  _pointTo(pos) { this.game.ui.setWaypoint({ pos: _w.set(pos.x, 1.5, pos.z).clone(), label: '🤕', color: RED }); }

  _treated(pt) {
    const g = this.game;
    pt.phase = 'done'; this.heart = Math.min(100, this.heart + TUNE.treat);
    g.ui.setWaypoint(null); this.hud.act(null);
    g.audio.coin(8);
    g.fx.sparkle(_v.set(pt.person.pos.x, pt.person.pos.y + 1.6, pt.person.pos.z), 0xff8fb3, 14);
    g.fx.pop('❤️ +', _v.set(pt.person.pos.x, pt.person.pos.y + 2.6, pt.person.pos.z), '#ff8fb3', 2.6);
    if (pt.def.burp) { g.audio.tone(130, 0.5, { to: 60, type: 'sawtooth', vol: 0.16 }); g.fx.pop('BUUURP!', _v.set(pt.person.pos.x, pt.person.pos.y + 3, pt.person.pos.z), '#b8f0c8', 3); }
    this.hud.say({ name: pt.def.who, icon: '😊', color: '#2c9b5a', pitch: pt.def.pitch }, pt.def.thanks, 3.5);
    this.pi++;
    if (this.pi >= this.pats.length) { this.seq = this._wheelSeq(); this.stage = 'wheel'; this.giftOpen = true; this.hud.objective('Sam is getting the stretcher'); }
  }

  // While Sam fetches the stretcher: a present for each patient, one F each. Never needed; it only adds a bit of heart.
  // It ends when the hero's own stretcher job starts (grab it, or push it in), so it never makes the wait longer.
  _gift(input) {
    const pl = this.game.player, open = this.giftOpen && pl.state !== 'drive';
    let near = null, nd = 4.2;
    for (const pt of this.pats) {
      const r = pt.person.fig.root.position, on = open && !pt.given && pt.person.visible, d = Math.hypot(pl.pos.x - r.x, pl.pos.z - r.z);
      pt.mark.visible = on;
      if (on) pt.mark.position.set(r.x, r.y + (pt.person.onTop ? 1.3 : 2.3) + Math.sin(this.t * 4) * 0.12, r.z);
      if (on && d < nd) { near = pt; nd = d; }
    }
    if (!this.giftOpen) return;
    const left = near || (open && this.pats.find((pt) => !pt.given && pt.person.visible));
    this.hud.objective(left ? left.def.gift.label + '!' : 'Sam is getting the stretcher');
    this.hud.act(near && { icon: near.def.gift.icon, label: `Press <b>F</b>: ${near.def.gift.label}`, p: 0 });
    if (near && input.actionPressed) this._gave(near);
  }
  _gave(pt) {
    const g = this.game, gf = pt.def.gift, r = pt.person.fig.root.position;
    pt.given = true; pt.mark.visible = false; this.heart = Math.min(100, this.heart + TUNE.gift);
    this.hud.act(null); g.audio.coin(4);
    g.fx.sparkle(_v.set(r.x, r.y + 1.4, r.z), 0xff8fb3, 10);
    g.fx.pop(`${gf.icon} ❤️ +`, _v.set(r.x, r.y + 2.4, r.z), '#ff8fb3', 2.4);
    this.hud.say({ name: pt.def.who, icon: '😊', color: '#2c9b5a', pitch: pt.def.pitch }, gf.line, 3.5);
  }

  // ---------------------------------------------------------------- the stretcher (Sam does the walking)
  _wheel(dt, input) {
    if (this._drain(dt, TUNE.careMul) || this._leftBehind()) return;
    this._stageHeart();
    if (this.loadAsk || this.grab) this.giftOpen = false; // the hero's stretcher job is next: presents are over
    if (this.loadAsk) this._askLoad();
    this._gift(input);
  }

  *_wheelSeq() {
    const a = this.amb, sam = this.sam, n = this.pats.length;
    a.openDoors(true);
    for (let k = 0; k < n; k++) {
      const pt = this.pats[k], st = this.stretchers[k], hero = n > 1 && k === n - 1; // the hero takes the last one
      const rear = a.rear(new THREE.Vector3(), 3.9);
      sam.walkTo(rear.x, rear.z, 4.2); while (!sam.arrived) yield;
      st.lift = 0; st.show(true); st.set(rear.x, rear.z, Math.atan2(pt.person.pos.x - rear.x, pt.person.pos.z - rear.z));
      if (k === 0) { const w = this.pats.filter((p) => !p.given).map((p) => p.def.gift.what).join(' and '); this.hud.say(CAST.sam, 'I\'ll get the stretcher!' + (w && this.giftOpen ? ` You can give them ${w}.` : ''), 4); }
      yield* this._roll(st, sam, pt.person.pos.x, pt.person.pos.z, 3, 1.5);
      pt.person.onTop = st; pt.person.pose = 'lie'; yield* this._wait(0.6);
      sam.pose = 'stand';
      if (hero) { this.grab = { st, pt }; yield* this._heroPush(st, pt, rear); }
      else { const back = a.rear(new THREE.Vector3(), 3.9); yield* this._roll(st, sam, back.x, back.z, 3, 0); }
      if (k < n - 1) { yield* this._slideIn(st, pt); }
      else { yield* this._waitLoad(st, pt); }
    }
    a.openDoors(false);
    this.hud.act(null);
    sam.walkTo(...this._sideXZ(), 3.4); yield* this._wait(0.6);
    this.aboard = true; this.stage = 'getBack'; this.hud.heart(this.heart, this._whoText(), this.comfort);
    this.hud.objective('Get back in the ambulance (C)');
    this.hud.say(CAST.sam, 'All aboard! Let\'s go to the hospital!', 3);
    if (this.driving) { a.frozen = false; this._depart(); }
  }

  _sideXZ() { this.amb.side(_v); return [_v.x, _v.z]; }
  *_wait(secs) { let t = 0; while (t < secs) t += yield; }

  // move a stretcher towards (tx, tz) at `speed`, stopping `gap` short, with the pusher walking behind it
  *_roll(st, who, tx, tz, speed, gap) {
    for (;;) {
      const dt = yield;
      const dx = tx - st.pos.x, dz = tz - st.pos.z, d = Math.hypot(dx, dz);
      if (d <= gap + 0.02) { who.pose = 'stand'; return; }
      const step = Math.min(d - gap, speed * dt), yaw = Math.atan2(dx, dz);
      st.set(st.pos.x + (dx / d) * step, st.pos.z + (dz / d) * step, yaw);
      who.pos.set(st.pos.x - Math.sin(yaw) * 1.5, 0, st.pos.z - Math.cos(yaw) * 1.5); who.yaw = yaw; who.target = null; who.pose = 'push'; who.rolling = true;
    }
  }

  // the hero pushes the last stretcher: grab it, then walk it to the back doors
  *_heroPush(st, pt, rear) {
    const g = this.game, a = this.amb, p = g.player;
    this.hud.objective('Grab the stretcher and push it to the ambulance');
    let held = false;
    for (;;) {
      const dt = yield;
      if (!held) {
        const d = Math.hypot(p.pos.x - st.pos.x, p.pos.z - st.pos.z);
        if (p.state !== 'drive' && d < 3.2) { this.hud.act({ icon: '🛏️', label: 'Press <b>F</b> to grab the stretcher', p: 0 }); if (g.input.actionPressed) { held = this.grab.held = true; this.hud.act(null); g.audio.door(); } }
        else this.hud.act(null);
      } else {
        const yaw = Math.abs(p.vel.x) + Math.abs(p.vel.z) > 0.5 ? Math.atan2(p.vel.x, p.vel.z) : p.yaw;
        st.set(p.pos.x + Math.sin(yaw) * 1.6, p.pos.z + Math.cos(yaw) * 1.6, yaw);
        const r = a.rear(new THREE.Vector3(), 3.9);
        this.game.ui.setWaypoint({ pos: new THREE.Vector3(r.x, 1.5, r.z), label: '🚪 back doors', color: TEAL });
        if (Math.hypot(st.pos.x - r.x, st.pos.z - r.z) < 4) { st.set(r.x, r.z, Math.atan2(a.pos.x - r.x, a.pos.z - r.z)); this.game.ui.setWaypoint(null); return; }
      }
    }
  }

  // wait for the hero to push the stretcher in (F at the back doors), then slide it inside
  *_waitLoad(st, pt) {
    const g = this.game, a = this.amb;
    this.hud.objective('Push the stretcher into the ambulance');
    this.loadAsk = { st, pt };
    while (this.loadAsk) yield;
    yield* this._slideIn(st, pt);
  }
  _askLoad() {
    const g = this.game, p = g.player, a = this.amb, st = this.loadAsk.st;
    if (p.state === 'drive') { this.hud.act(null); return; }
    const r = a.rear(new THREE.Vector3(), 3.9), d = Math.hypot(p.pos.x - r.x, p.pos.z - r.z);
    if (d < 4.6) { this.hud.act({ icon: '🚑', label: 'Press <b>F</b> to push them in', p: 0 }); if (g.input.actionPressed) { this.loadAsk = null; this.hud.act(null); g.ui.setWaypoint(null); g.audio.door(); } }
    else { this.hud.act(null); this.game.ui.setWaypoint({ pos: r.setY(1.5), label: '🚑 back doors', color: TEAL }); }
  }

  *_slideIn(st, pt) {
    const a = this.amb, f0 = new THREE.Vector3(), start = a.rear(new THREE.Vector3(), 3.9), inside = new THREE.Vector3();
    f0.set(Math.sin(a.yaw), 0, Math.cos(a.yaw));
    inside.set(a.pos.x - f0.x * 0.7, 0, a.pos.z - f0.z * 0.7);
    let t = 0;
    while (t < 1) {
      const dt = yield; t = Math.min(1, t + dt / 1.0);
      const k = smooth(t);
      st.lift = 0.55 * k; st.set(lerp(start.x, inside.x, k), lerp(start.z, inside.z, k), Math.atan2(inside.x - start.x, inside.z - start.z));
    }
    st.show(false); pt.person.show(false); this.game.audio.land(false);
  }

  _getBack(dt) {
    if (this._drain(dt, TUNE.careMul)) return;
    this.hud.heart(this.heart, this._whoText(), this.comfort);
    if (this.driving) this._depart();
  }
  _depart() {
    const a = this.amb;
    a.frozen = false; this.sam.sitIn(a); this.hud.act(null);
    this.hud.objective('Take them to the hospital — smoothly!');
    this.bayBeacon.set(BAY.x, BAY.z); this.game.ui.setWaypoint({ pos: BAY_POS, label: '🏥 Hospital', color: GREEN });
    this.route = null; this.routeT = 0; this.stage = 'toHospital';
    this.traffic.unblock();
    this.hud.say(CAST.patch, 'Bring them to the hospital. Follow the green arrow!', 4);
  }

  _toHospital(dt) {
    const a = this.amb, d = Math.hypot(a.pos.x - BAY.x, a.pos.z - BAY.z);
    if (this._drain(dt)) return;
    this.hud.heart(this.heart, this._whoText(), this.comfort);
    if (!this.driving) { if (this._leftBehind()) return; this.hud.objective('Get back in the ambulance (C)'); }
    else this.hud.objective('Take them to the hospital — smoothly!');
    if (d < TUNE.bayR && Math.hypot(a.vel.x, a.vel.z) < TUNE.stopSpeed) this._handoverStart();
  }

  _handoverStart() {
    const g = this.game, a = this.amb;
    a.frozen = true; a.setSiren(false); this.aboard = false; this.bayBeacon.hide(); g.ui.setWaypoint(null); this.route = null; this.hud.objective('');
    this.records.push({ who: this._whoText(), heart: this.heart, comfort: this.comfort, icon: this.call.icon, gifts: this.pats.filter((pt) => pt.given).map((pt) => pt.def.gift.icon).join('') });
    a.openDoors(true);
    g.audio.fanfare(); g.fx.confetti(_v.set(BAY.x, 3, BAY.z), 60);
    this.stage = 'handover'; this.seq = this._handoverSeq();
  }

  _handover() { this.hud.heart(this.heart, this._whoText(), this.comfort); }

  *_handoverSeq() {
    const a = this.amb, door = HOSPITAL.door;
    this.hud.say(CAST.nurse, 'We\'ll take it from here. Thank you, Medic!', 4);
    for (let k = 0; k < this.pats.length; k++) {
      const st = this.stretchers[k], pt = this.pats[k], n = this.nurses[k % this.nurses.length];
      const rear = a.rear(new THREE.Vector3(), 3.9);
      n.walkTo(rear.x, rear.z, 4.5); while (!n.arrived) yield;
      st.lift = 0; st.set(rear.x, rear.z, Math.atan2(door.x - rear.x, door.z - rear.z)); st.show(true);
      pt.person.show(true); pt.person.onTop = st; pt.person.pose = 'lie';
      yield* this._wait(0.4);
      yield* this._roll(st, n, door.x, door.z, 3, 0.4);
      st.show(false); pt.person.show(false);
      const home = HOSPITAL.nurses[k % 2]; n.walkTo(home.x, home.z, 4);
    }
    a.openDoors(false);
    yield* this._wait(0.4);
    this._clearScene();
    if (this.callIdx < CALLS.length - 1) { a.frozen = false; this._startCall(this.callIdx + 1); }
    else this._finaleStart();
  }

  // ---------------------------------------------------------------- the end
  _finaleStart() {
    const g = this.game;
    this.stage = 'finale'; this.finT = 0; this.boomT = 0;
    this.hud.heart(null); this.hud.counter('');
    this.nurses.forEach((n) => { n.pose = 'cheer'; }); this.patch.pose = 'cheer'; this.patch.place(HOSPITAL.front.x, HOSPITAL.front.z, -Math.PI / 2); this.patch.pose = 'cheer';
    this.hud.say(CAST.patch, `You saved everybody! Brick City thanks you, Medic ${g.save.name || ''}!`, 5);
    g.ui.showBanner('LIFESAVER!', 'All patients are safe', 4, TEAL);
    g.audio.fanfare(); g.audio.cheer();
  }
  _finale(dt) {
    this.finT += dt; this.boomT -= dt;
    if (this.boomT <= 0) { this.boomT = 0.7; this.game.fx.firework(_v.set(HOSPITAL.door.x + (Math.random() - 0.5) * 30, 32 + Math.random() * 16, HOSPITAL.door.z + (Math.random() - 0.5) * 40)); this.game.audio.firework && this.game.audio.firework(); }
    if (this.finT > 4.5) this._showResults();
  }

  _showResults() {
    const r = this.records, g = this.game;
    const allGood = r.every((x) => x.heart >= 40 && x.comfort === 3), avg = r.reduce((s, x) => s + x.heart, 0) / Math.max(1, r.length);
    this.stars = allGood ? 3 : avg >= 25 ? 2 : 1;
    this.coins = 20 + 5 * this.stars;
    const rows = r.map((x) => `<tr><td>${x.icon} ${x.who} ${x.gifts}</td><td class="n">❤️ ${Math.round(x.heart)}%</td><td class="n">${'😊'.repeat(x.comfort)}${'😟'.repeat(3 - x.comfort)}</td></tr>`).join('');
    this.hud.card(`<h2>LIFESAVER!</h2><div class="stars">${'⭐'.repeat(this.stars)}${'☆'.repeat(3 - this.stars)}</div><table>${rows}</table><div class="coins">🪙 +${this.coins}</div><div class="keys">Press <b>F</b> to finish</div>`, TEAL);
    this.stage = 'results'; this.cardT = 0;
  }
  _results(dt, input) {
    this.cardT += dt;
    if (input.actionPressed && this.cardT > 0.8) {
      const s = this.game.save; s.stickers = s.stickers || [];
      if (!s.stickers.includes('lifesaver')) s.stickers.push('lifesaver');
      this.win({ stars: this.stars, coins: this.coins });
    }
  }

  // ---------------------------------------------------------------- failing
  _leftBehind() {
    const p = this.game.player.pos, a = this.amb;
    if (Math.hypot(p.x - a.pos.x, p.z - a.pos.z) > TUNE.leftDist) { this._fail('left'); return true; }
    return false;
  }
  _fail(kind) {
    if (this.stage === 'failed') return;
    const g = this.game, f = { empty: ['The air ambulance had to help this time.', 'Turn on the siren with R. Cars move out of your way!'], left: ['Don\'t forget your ambulance!', 'Stay close to it while you help the patient.'] }[kind];
    this.amb.frozen = true; this.seq = null; this.grab = null; this.loadAsk = null; this.aboard = false; this.giftOpen = false;
    for (const pt of this.pats) pt.mark.visible = false;
    this.hud.act(null); g.ui.setWaypoint(null); this.route = null; this.beacon.hide(); this.bayBeacon.hide();
    if (kind === 'empty') this._callHeli();
    this.hud.card(`<h2>OOPS!</h2><div>${f[0]}</div><div class="hint">💡 ${f[1]}</div><div class="keys">Press <b>F</b> to try again · <b>H</b> to stop</div>`, '#ff5a1f');
    g.audio.tone(330, 0.25, { to: 160, type: 'triangle', vol: 0.18 }); g.audio.speak('Oops! ' + f[0], 1.2, 1, true);
    this.stage = 'failed'; this.cardT = 0; this.retries++;
  }
  _failed(dt, input) {
    this.cardT += dt;
    if (input.actionPressed && this.cardT > 0.6) { this.hud.card(null); this._removeHeli(); this._startCall(this.callIdx, true); }
  }

  // a little rescue helicopter flies over the scene
  _callHeli() {
    const g = new THREE.Group(), m = (c) => new THREE.MeshLambertMaterial({ color: c });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 10), m(0xff4d3f)); body.scale.set(1, 0.8, 1.6); g.add(body);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 4), m(0xffffff)); tail.position.set(0, 0.2, -3.4); g.add(tail);
    const rotor = new THREE.Mesh(new THREE.BoxGeometry(8, 0.08, 0.4), m(0x20242e)); rotor.position.y = 1.5; g.add(rotor);
    const p = this.game.player.pos;
    g.position.set(p.x - 70, 30, p.z - 40); g.rotation.y = Math.atan2(70, 40); this.game.scene.add(g); this.heli = { g, rotor, t: 0 };
  }
  _flyHeli(dt) {
    const h = this.heli; h.t += dt; h.g.position.x += 22 * Math.sin(h.g.rotation.y) * dt; h.g.position.z += 22 * Math.cos(h.g.rotation.y) * dt; h.rotor.rotation.y += dt * 24;
    if (h.t > 9) this._removeHeli();
  }
  _removeHeli() { if (this.heli) { this.game.scene.remove(this.heli.g); this.heli = null; } }

  // ---------------------------------------------------------------- scene, night, map
  _clearScene() {
    for (const pt of this.pats) pt.person.dispose();
    for (const st of this.stretchers) st.dispose();
    for (const d of this.decor) if (d.parent) d.parent.remove(d);
    this.pats = []; this.stretchers = []; this.decor = []; this.grab = null; this.loadAsk = null; this.seq = null;
    this.traffic.unblock(); this.hud.act(null);
  }

  _nightOn() {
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

  _updateRoute(dt) {
    const s = this.stage, target = s === 'toScene' ? this.stop : s === 'toHospital' ? BAY : null;
    if (!target) { this.route = null; return; }
    if ((this.routeT -= dt) > 0 && this.route) return;
    this.routeT = 1;
    this.route = field(this.amb.pos.x, this.amb.pos.z).pathTo(target.x, target.z);
  }
  _marks() {
    const s = this.stage, pins = [];
    if (s === 'toScene' && this.stop) pins.push({ x: this.stop.x, z: this.stop.z, color: RED, icon: '✚' });
    if (s === 'toHospital') pins.push({ x: BAY.x, z: BAY.z, color: GREEN, icon: 'H' });
    return { route: this.route, color: s === 'toHospital' ? GREEN : RED, pins, amb: this.driving ? null : this.amb.pos };
  }

  cleanup() {
    const g = this.game, p = g.player;
    this._unhookCar(); this._nightOff(); this._removeHeli();
    this.traffic.dispose();
    if (p.car === this.amb) {
      if (p.state === 'drive') { p.exitCar(); g.ui.setDriving(false); }
      p.car = g.car;
    }
    g.ui.setWaypoint(null); g.ui.setPrompt('');
    this._clearScene();
    this.amb.dispose(); this.hud.dispose(); this.beacon.dispose(); this.bayBeacon.dispose();
    this.sam.dispose(); this.patch.dispose(); for (const n of this.nurses) n.dispose();
    this.undress(); p.setColors(g.save.shirt, g.save.pants);
  }
}
