// Mission 11, Air Ambulance (adventures/missions/11-air-ambulance.md).
// Fly the hospital's air ambulance from its roof helipad to four calls: land in the park, winch a sailor off a boat,
// land on the Red Bridge between two bumped cars, and land on Prison Island's roof helipad. Dr. Ada rides along and
// walks each patient to the helicopter; fly them back gently (bumps and hard landings hurt) and land on the hospital
// roof, where Nurse Noor takes over. A maths moment after the first and third patients.
// Easy by default (nothing fails); ?m11=normal for Normal (3 minutes for each call, retry from that call).
import * as THREE from 'three';
import { SideQuest } from '../sq-kit/index.js';
import { mapIcon, groundRing } from '../sq-kit/bits.js';
import { HeliVehicle } from '../../vehicles/heli.js';
import { Actor } from '../m4-transport/cast.js';
import { Beacon } from '../m2-taxi/hud.js';
import { clamp } from '../../util.js';
import { WATER_Y } from '../../world.js';
import { CALLS, PAD, ROOF_DOOR, HOSPITAL, buildScene } from './scenes.js';

const NORMAL = /[?&]m11=normal\b/.test(location.search);
const LIMIT = 180;                                  // Normal: seconds from a call to landing back at the hospital
const ADA = { name: 'Dr. Ada', face: '👩🏾‍⚕️', color: '#1fb8a6', pitch: 1.15 };
const NOOR = { name: 'Nurse Noor', face: '🧑‍⚕️', color: '#069d9f', pitch: 1.3 };
const DISPATCH = { name: 'Dispatch', face: '📻', color: '#e8352c', pitch: 1.0 };
const MATHS_AFTER = new Set([1, 3]);               // a question after this many patients are safe
const TILT = 0.85;                                 // the camera's tilt (radians) coming in to land or winch
const SAVED = new Map();                           // comfort scores so far, kept for a retry from a checkpoint
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class AirAmbulance extends SideQuest {
  static checkpoints = ['start', 'call2', 'call3', 'call4'];

  start(cp = 'start') {
    const g = this.game, p = g.player, kit = this.kit;
    this.k = cp === 'start' ? 0 : clamp(Number(cp.slice(4)) - 1, 0, CALLS.length - 1);
    this.scores = this.k ? (SAVED.get(this.k) || new Array(this.k).fill(100)).slice(0, this.k) : [];
    if (p.state === 'drive') p.exitCar(); p.car = g.car;
    this.heli = kit.addVehicle(new HeliVehicle(g, { x: PAD.x, z: PAD.z, yaw: -Math.PI / 2, look: 'medic' }));
    this.roofY = this.heli.pos.y;
    this.winch = this.heli.model.winch; this.extras = [];
    // the flight doctor and the nurse on the roof
    this.ada = this._actor('medic', PAD.x - 3, PAD.z + 4.5, this.roofY);
    this.noor = this._actor('nurse', ROOF_DOOR.x, ROOF_DOOR.z, this.roofY); this.noor.face(PAD.x, PAD.z);
    this.beacon = new Beacon(g.scene, '#ffd21f', 6); this.own(this.beacon);
    this.ring = groundRing(g.scene, 6, 0x35e06a); this.ring.visible = false;
    this.scene = null; this.patient = null; this.parent = null; this.comfort = 100; this.callT = 0; this.look = 0;
    this.mapDraw((ctx, ui) => {
      const c = CALLS[this.k];
      if (c && this.stage === 'call') mapIcon(ctx, ui, c.x, c.z, c.icon, '#ffd21f', 7);
      mapIcon(ctx, ui, PAD.x, PAD.z, '🏥', '#ffffff', 6);
    });
    if (cp === 'start') {
      p.teleport(_v.set(PAD.x - 4.5, this.roofY + 0.6, PAD.z + 1.5)); p.yaw = Math.PI / 2; g.cam.yaw = p.yaw + Math.PI; g.cam.first = true;
      this.ada.face(p.pos.x, p.pos.z);
      g.ui.showBanner('AIR AMBULANCE', 'Hop in the air ambulance!', 3.2, '#069d9f');
      this.say(ADA, 'Hello, {name}! I am Dr. Ada, the flight doctor. Hop in the air ambulance and we will help people all over town!');
      this.go('board');
    } else {
      kit.enter(this.heli); this._adaIn();
      this._call();
    }
    this._meters();
  }

  get checkpoint() { const k = Math.min(this.k, CALLS.length - 1); return k > 0 ? 'call' + (k + 1) : 'start'; }
  get flying() { const p = this.game.player; return p.state === 'drive' && p.car === this.heli; }

  _actor(look, x, z, y) { const a = new Actor(this.game, look, { x, z }); if (y != null) { a._ground = () => y; a.place(x, z); } this.extras.push(a); return a; }
  _adaIn() { this.ada.attach(this.heli.root, 0.5, 0.85, -0.55); this.ada.act('sit'); }
  _meters() {
    this.hud.meter('saved', { icon: '🚑', text: `${this.scores.length}/${CALLS.length} patients` });
    this.hud.meter('comfort', this.patientAboard ? { icon: '❤️', label: 'Comfort', value: this.comfort / 100, color: this.comfort > 60 ? '#35b85a' : this.comfort > 30 ? '#ffc91f' : '#e8352c' } : null);
  }

  update(dt) {
    const g = this.game, h = this.heli;
    for (const a of this.extras) a.update(dt);
    if (this.patient) this.patient.update(dt);
    // coming in to land or winch, the camera tilts down so the ring shows round the helicopter (mouse-look still wins);
    // over the boat it also looks further down, past the tail, at the boat
    const to = this.stage === 'toHospital' ? { x: PAD.x, y: this.roofY, z: PAD.z } : this.stage === 'call' || this.stage.startsWith('winch') ? CALLS[this.k] : null;
    const near = !!to && this.flying && !h.landed && Math.hypot(h.pos.x - to.x, h.pos.z - to.z) < 40 && h.pos.y - to.y < 30, k = 1 - Math.exp(-2 * dt);
    if (near && g.cam.idle > 0.6) g.cam.pitch += (TILT - g.cam.pitch) * k;
    this.look += ((near && to.kind === 'winch' ? 6 : 0) - this.look) * k;
    if (this.look > 0.05) { const t = g.cam.target; g.camera.lookAt(t.x, t.y + 0.4 - this.look, t.z); }
    if (this.scene && this.scene.boat) { const b = this.scene.boat; b.rotation.z = Math.sin(this.t * 1.7) * 0.05; b.position.y = Math.sin(this.t * 1.3) * 0.1; }
    // bumps hurt the patient
    if (this.patientAboard || this.stage === 'winchUp') {
      for (const e of h.events) {
        if (e.type === 'bonk') this._ouch(10, 'BONK! Ouch!');
        else if (e.type === 'land') this._ouch(8, 'Bumpy landing!');
      }
    }
    if (this.timed) {
      this.callT += dt;
      this.hud.meter('time', { icon: '⏱️', text: `${Math.max(0, Math.ceil(LIMIT - this.callT))} s` });
      if (this.callT > LIMIT) { this._fail(); return; }
    }
    switch (this.stage) {
      case 'board':
        this.objective('🚁 Hop in the air ambulance (C)');
        this.waypoint(h.pos, '🚁 Air ambulance', '#069d9f');
        if (this.flying) { this._adaIn(); this.say(ADA, 'Buckle up! Space goes up, W flies forward.'); this._call(); }
        break;
      case 'call': this._toCall(); break;
      case 'treat': this._treat(); break;
      case 'winchDown': case 'winchWait': case 'winchUp': this._winch(dt); break;
      case 'toHospital': this._toHospital(); break;
      case 'handover': this._handover(); break;
      case 'handback': this._handback(); break;
      case 'failed': if (this.st > 0.8 && this.input.actionPressed) { g.missions.start(this.meta.id, this.k ? `call${this.k + 1}` : 'start'); return; } break;
    }
  }

  // ---------------------------------------------------------------- a call comes in
  _call() {
    const g = this.game, c = CALLS[this.k];
    SAVED.set(this.k, this.scores.slice());
    this.scene = buildScene(g.scene, c);
    const at = this.scene.patientAt;
    this.patient = new Actor(g, c.look, { x: at.x, z: at.z });
    if (c.look === 'kid') this.patient.root.scale.setScalar(0.68);
    if (c.kind === 'winch') { this.patient.attach(this.scene.boat, 0.3, this.scene.deck, -1.2); this.patient.act('sit'); }
    else { this.patient._ground = () => c.y; this.patient.place(at.x, at.z); this.patient.act('sit'); this.patient.face(c.x, c.z); }
    if (this.scene.parentAt) { const pa = this._actor('parent', this.scene.parentAt.x, this.scene.parentAt.z); pa.act('wave'); this.parent = pa; }
    this.comfort = 100; this.patientAboard = false; this.callT = 0; this.timed = NORMAL;
    this.beacon.set(c.x, c.z); this.beacon.group.position.y = c.y;
    if (c.kind === 'land') { this.ring.scale.setScalar(c.ring / 6); this.ring.position.set(c.x, c.y + 0.12, c.z); this.ring.visible = true; } else this.ring.visible = false;
    this.waypoint({ x: c.x, y: c.y, z: c.z }, `${c.icon} ${c.name}`, '#ffd21f');
    this.hud.card(`🚨 CALL ${this.k + 1} OF ${CALLS.length}`, `<p style="font-size:20px">${c.icon} <b>${c.name}</b></p><p>${c.call}</p>`);
    this.say(DISPATCH, c.call);
    this._meters();
    this.go('call');
  }

  _toCall() {
    const h = this.heli, c = CALLS[this.k];
    if (!this.flying) { this.objective('🚁 Get back in the air ambulance (C)'); return; }
    const d = Math.hypot(h.pos.x - c.x, h.pos.z - c.z);
    if (c.kind === 'land') {
      this.objective(d < 40 ? `🛬 Land inside the ring (Shift to go down)` : `${c.icon} Fly to ${c.name}`);
      if (h.landed && d < c.ring && Math.abs(h.pos.y - c.y) < 2) {
        this.hud.card(null); this.ring.visible = false; this.beacon.hide();
        // Dr. Ada hops out and goes to the patient
        this.ada.detach(); this.ada._ground = () => c.y;
        const ex = h.exitSpot(_v); this.ada.place(ex.x, ex.z); this.ada.walkTo(this.scene.patientAt, 3.2); this.ada.act('idle');
        this.say(ADA, 'Good landing! I will go and help.');
        this.go('treat'); this.treat = 0;
      }
      return;
    }
    // the winch: hover low over the boat
    const pul = this._pulley(_w), off = Math.hypot(pul.x - c.x, pul.z - c.z), alt = h.pos.y - WATER_Y;
    const over = !h.landed && off < 5, low = alt > 6 && alt < 26;
    this.objective(d > 60 ? `${c.icon} Fly to the ${c.name.toLowerCase()} past the pier` : !over ? '⛵ Hover with the winch (on your right) over the boat' : !low ? (alt >= 26 ? '⬇️ Lower! Under 25 m over the water' : '⬆️ A little higher!') : '🪝 Press F to lower the basket');
    this.game.ui.setPrompt(over && low ? '🪝 Press <b>F</b> to lower the basket' : '');
    if (over && low && this.input.actionPressed) {
      this.game.ui.setPrompt(''); this.hud.card(null); this.beacon.hide(); this.waypoint(null); // its label would cover the boat
      this.say(ADA, 'Lowering the basket. Hold steady!');
      this.go('winchDown');
    }
  }

  // the winch's pulley in the world
  _pulley(out) { return this.winch.root.localToWorld(out.set(-0.8, -0.1, 0)); }

  _winch(dt) {
    const g = this.game, h = this.heli, c = CALLS[this.k], w = this.winch;
    const pul = this._pulley(_w), off = Math.hypot(pul.x - c.x, pul.z - c.z), steady = off < 7 && this.flying;
    const deckY = c.y + this.scene.deck + (this.scene.boat ? this.scene.boat.position.y : 0), want = Math.max(0.5, pul.y - 0.6 - deckY);
    g.ui.setPrompt('');
    if (!steady) { this.objective('✋ Hold steady over the boat!'); return; }
    if (this.stage === 'winchDown') {
      this.objective('🪝 The basket is going down…');
      w.set(Math.min(want, w.len + 3.5 * dt));
      if (w.len >= want - 0.05) { // the sailor climbs in
        this.patient.detach(); this.patient.attach(w.basket, 0, -0.45, 0); this.patient.act('sit');
        this.say({ name: c.patient, face: '🧑‍✈️', color: '#14325c', pitch: 0.9 }, 'Ahoy! Coming up!');
        this.go('winchWait');
      }
    } else if (this.stage === 'winchWait') {
      this.objective('🧑‍✈️ The sailor climbs into the basket…'); w.set(want);
      if (this.st > 1.2) this.go('winchUp');
    } else {
      this.objective('🪝 Bringing the basket up…');
      w.set(Math.max(0.5, w.len - 3.5 * dt));
      if (w.len <= 0.55) {
        this.patient.detach(); this.patient.show(false); this._aboard();
      }
    }
  }

  // landing scenes: Ada walks to the patient, helps them up, they walk back together
  _treat() {
    const h = this.heli, c = CALLS[this.k], a = this.ada, pt = this.patient;
    if (this.treat === 0) {
      this.objective('🩺 Dr. Ada is going to the patient…');
      if (a.distTo(this.scene.patientAt) < 1.8 || this.st > 8) { this.treat = 1; this.st = 0; a.face(pt.pos.x, pt.pos.z); a.act('point', 2.2); pt.talk(2); this.say(ADA, 'Let me have a look. You will be fine!'); }
    } else if (this.treat === 1) {
      this.objective('🩺 Dr. Ada is checking the patient…');
      if (this.st > 2.4) { this.treat = 2; this.st = 0; pt.act('idle'); const ex = h.exitSpot(_v); a.walkTo({ x: ex.x, z: ex.z }, 2.4); pt.follow(a, 1.4); }
    } else {
      this.objective('🚶 Walking back to the helicopter…');
      if (a.arrived && (pt.distTo(a.pos) < 2.6 || this.st > 6)) {
        this._adaIn(); pt.stop(); pt.show(false); this._aboard();
      }
    }
  }

  _aboard() {
    this.patientAboard = true; this.comfort = 100;
    if (this.parent) { this.parent.act('wave'); }
    this.waypoint({ x: PAD.x, y: this.roofY, z: PAD.z }, '🏥 Hospital roof', '#35e06a');
    this.beacon.set(PAD.x, PAD.z); this.beacon.group.position.y = this.roofY;
    this.ring.scale.setScalar(1); this.ring.position.set(PAD.x, this.roofY + 0.12, PAD.z); this.ring.visible = true;
    this.say(ADA, 'Patient aboard! Fly smoothly to the hospital roof, and land gently.');
    this._meters();
    this.go('toHospital');
  }

  _ouch(n, text) {
    const g = this.game;
    this.comfort = Math.max(0, this.comfort - n); this._meters();
    g.fx.pop(text, _v.set(this.heli.pos.x, this.heli.pos.y + 4.5, this.heli.pos.z), '#ff7a5a', 2.6);
    if (this.comfort > 0) this.say(ADA, n >= 10 ? 'Careful! Our patient felt that!' : 'Gently does it!');
  }

  _toHospital() {
    const h = this.heli;
    if (!this.flying) { this.objective('🚁 Get back in the air ambulance (C)'); return; }
    const d = Math.hypot(h.pos.x - PAD.x, h.pos.z - PAD.z);
    this.objective(d < 40 ? '🛬 Land gently on the H on the hospital roof' : '🏥 Fly to the hospital roof (the big H)');
    if (h.landed && d < 6 && Math.abs(h.pos.y - this.roofY) < 2) {
      const c = CALLS[this.k], ex = h.exitSpot(_v);
      this.ring.visible = false; this.beacon.hide(); this.timed = false; this.hud.meter('time', null);
      this.ada.detach(); this.ada._ground = () => this.roofY; this.ada.place(ex.x, ex.z);
      const pt = this.patient; pt.show(true); pt._ground = () => this.roofY; pt.place(ex.x + 1.2, ex.z + 0.6); pt.act('idle');
      pt.walkTo(ROOF_DOOR, 1.8); this.ada.follow(pt, 1.6);
      this.say(NOOR, `Hello ${c.patient}! I will take you inside.`);
      this.go('handover');
    }
  }

  _handover() {
    const g = this.game, pt = this.patient, c = CALLS[this.k];
    this.objective('🏥 Nurse Noor is taking the patient in…');
    if (pt.distTo(ROOF_DOOR) < 1.9 || this.st > 8) {
      pt.stop(); pt.act('wave', 2); this.say({ name: c.patient, face: '🙂', color: '#ffc91f', pitch: 1.1 }, c.thanks);
      const fee = 5 + Math.round(this.comfort / 25);
      this.kit.give(fee); this.scores.push(this.comfort); this.patientAboard = false;
      g.fx.confetti(_v.set(ROOF_DOOR.x, this.roofY + 2, ROOF_DOOR.z), 50); g.audio.cheer();
      const ex = this.heli.exitSpot(_v); this.ada.walkTo({ x: ex.x, z: ex.z }, 3.2);
      this._meters();
      this.go('handback');
    }
  }

  _handback() {
    this.objective('🚶 Dr. Ada is going back to the helicopter…');
    if (this.ada.arrived || this.st > 5) {
      this._adaIn();
      this._clearScene();
      this.k++;
      if (this.k >= CALLS.length) { this._win(); return; }
      if (MATHS_AFTER.has(this.scores.length)) {
        this.go('maths'); this.say(NOOR, 'Before the next call, a quick question!');
        this.game.quiz.ask({ title: '🚑 Medic maths' }, (res) => { if (res && res.right) this.kit.give(2); if (this.stage === 'maths') this._call(); });
      } else this._call();
    }
  }

  _clearScene() {
    if (this.patient) { this.patient.dispose(); this.patient = null; }
    if (this.parent) { this.parent.dispose(); this.extras.splice(this.extras.indexOf(this.parent), 1); this.parent = null; }
    if (this.scene) { this.game.scene.remove(this.scene.group); this.scene = null; }
    this.winch.set(0.5);
  }

  _win() {
    const kit = this.kit, avg = this.scores.reduce((a, b) => a + b, 0) / Math.max(1, this.scores.length);
    this.go('done');
    const stars = avg >= 85 ? 3 : avg >= 60 ? 2 : 1, first = kit.sticker('flyingDoctor');
    kit.celebrate('FLYING DOCTOR!', `All ${CALLS.length} patients safe · comfort ${Math.round(avg)}%${first ? ' · Sticker: Flying Doctor 🚁' : ''}`, '#069d9f', this.heli.pos);
    this.say(ADA, 'Everyone is safe and sound. What a team, {name}!');
    SAVED.clear();
    this.win({ stars, coins: 20, note: `Comfort ${Math.round(avg)}%${stars < 3 ? ` · Fly gently for ${stars === 2 ? '85' : '60'}% and ${'⭐'.repeat(stars + 1)}` : ''}` });
  }

  _fail() {
    this.timed = false; this.go('failed');
    this.hud.card('⏰ TOO SLOW', '<p>The patient needed us sooner.</p><p>Fly straight there, and back to the hospital roof!</p><p>Press <b>F</b> to try this call again.</p>');
    this.objective('⏰ Too slow! Press F to try again');
    this.game.audio.tone(300, 0.4, { to: 150, vol: 0.2 });
  }

  end() {
    const g = this.game, p = g.player;
    this._clearScene();
    for (const a of this.extras) a.dispose(); this.extras.length = 0;
    if (this.ring) g.scene.remove(this.ring);
    if (this.hud) this.hud.card(null);
    g.ui.setPrompt('');
    if (this.heli) { this.kit.removeVehicle(this.heli); this.heli.dispose(); }
    p.car = g.car;
    // don't leave the hero stranded on the hospital roof or in the air
    if (p.pos.y > 3) { p.teleport(_v.set(HOSPITAL.front.x, 0.6, HOSPITAL.front.z)); p.yaw = -Math.PI / 2; g.cam.first = true; }
  }
}
