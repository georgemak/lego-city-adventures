// Everyone on foot in Mission 3: the hero's medic uniform, partner Sam, nurses, Dr. Patch and the patients, plus the
// stretcher. Figures walk, wave, sit on the ground and lie down. REQUEST(WP-D): becomes npc/NPC + costumes.dress.
import * as THREE from 'three';
import { buildCitizen, M, part, box, sphere, cyl, addOutline } from '../../models.js';

const WHITE = 0xf6f8fb, TEAL = 0x069d9f, LIME = 0xbbe90b, SILVER = 0xdfe6ee;
const mats = new Map();
const mat = (c, o) => { const k = c + JSON.stringify(o || 0); if (!mats.has(k)) mats.set(k, M(c, o)); return mats.get(k); };
const outlined = (m) => { addOutline(m, 0.03); return m; };

// hi-vis vest: lime front and back with two silver stripes
function vest(body, color = LIME) {
  for (const z of [0.2, -0.22]) {
    outlined(part(body, box(0.5, 0.5, 0.08), mat(color), 0, 0.3, z));
    for (const y of [0.18, 0.36]) { const b = part(body, box(0.5, 0.06, 0.1), mat(SILVER), 0, y, z); b.userData.noOutline = true; }
  }
}
function redCross(parent, x, y, z) {
  const b = part(parent, box(0.18, 0.06, 0.02), mat(0xe8352c), x, y, z); b.userData.noOutline = true;
  const c = part(parent, box(0.06, 0.18, 0.02), mat(0xe8352c), x, y, z); c.userData.noOutline = true;
}

// look: shirt, pants, skin, hair, vest, hat ('helmet'|'cap'|'chefHat'), helmetColor, glasses, scale, kid
export function dress(f, look) {
  const [, cap, brim] = f.head.children; // head sphere, cap, brim (see buildCitizen)
  if (look.hair !== undefined) { cap.material = M(look.hair, { roughness: 0.8 }); brim.visible = false; }
  if (look.hat === 'helmet') outlined(part(f.head, sphere(0.43, 18, 12), mat(look.helmetColor || 0xe8352c), 0, 0.12, -0.02, 1, 0.9, 1.02));
  if (look.hat === 'chefHat') outlined(part(f.head, cyl(0.3, 0.26, 0.42, 14), mat(WHITE), 0, 0.5, 0));
  if (look.hat === 'cap') { cap.material = mat(look.capColor || WHITE); brim.material = mat(look.capColor || WHITE); brim.visible = true; redCross(cap, 0, 0.18, 0.33); }
  if (look.bun) outlined(part(f.head, sphere(0.17, 12, 10), cap.material, 0, 0.18, -0.32));
  if (look.glasses) { const r = part(f.head, box(0.46, 0.1, 0.05), mat(0x1d1530, { roughness: 0.2 }), 0, 0.02, 0.35); r.userData.noOutline = true; }
  if (look.vest) vest(f.body, look.vest === true ? LIME : look.vest);
  if (look.coat) { outlined(part(f.body, box(0.56, 0.62, 0.5), mat(0xffffff), 0, 0.2, 0)); redCross(f.body, 0.14, 0.4, 0.26); }
  if (look.apron) outlined(part(f.body, box(0.46, 0.5, 0.08), mat(look.apron), 0, 0.18, 0.22));
}

const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _qx = new THREE.Quaternion();

export class Person {
  constructor(game, look) {
    this.game = game; this.look = look;
    this.fig = buildCitizen(look.shirt, look.pants, look.skin || 0xf2c296);
    dress(this.fig, look);
    this.scale = (look.kid ? 0.68 : 0.88) * (look.scale || 1);
    this.fig.root.scale.setScalar(this.scale);
    game.scene.add(this.fig.root);
    this.pos = new THREE.Vector3(); this.yaw = 0; this.target = null; this.speed = 2.8; this.ph = Math.random() * 6; this.t = Math.random() * 10;
    this.pose = 'stand'; this.visible = true; this.y = null; // y set = fixed height (on a stretcher), null = follow the ground
    this.seat = null;        // an ambulance to sit in (passenger seat)
    this.onTop = null;       // a stretcher to lie on
  }

  place(x, z, yaw) { this.pos.set(x, 0, z); this.yaw = yaw; this.target = null; this.seat = null; this.onTop = null; this._groundY(); this._put(); }
  walkTo(x, z, speed = 2.8) { this.target = { x, z }; this.speed = speed; this.pose = 'walk'; }
  stop() { this.target = null; if (this.pose === 'walk') this.pose = 'stand'; }
  get arrived() { return !this.target; }
  show(on) { this.visible = on; this.fig.root.visible = on; }
  face(x, z) { this.yaw = Math.atan2(x - this.pos.x, z - this.pos.z); }
  sitIn(veh, dx = -0.42, dz = 1.35) { this.seat = { veh, dx, dz }; this.target = null; this.pose = 'ride'; this.show(true); }
  leaveSeat() { this.seat = null; }

  _groundY() { const w = this.game.world, h = w.groundHeight(this.pos.x, this.pos.z); this.pos.y = this.y !== null ? this.y : Math.max(0, h); }

  // target angles for each joint, per pose
  _goal(dt) {
    const f = this.fig, t = this.t, k = 1 - Math.exp(-12 * dt);
    let aLx = Math.sin(t * 1.6) * 0.05, aRx = -aLx, aLz = 0.12, aRz = -0.12, eL = -0.2, eR = -0.2, lL = 0, lR = 0, kL = 0, kR = 0, bodyY = 0.8, headX = 0, lean = 0;
    const p = this.pose;
    if (p === 'walk' || (p === 'push' && this.moving)) {
      const s = Math.sin(this.ph);
      lL = s * 0.8; lR = -s * 0.8; kL = Math.max(0, -Math.cos(this.ph)) * 0.9; kR = Math.max(0, Math.cos(this.ph)) * 0.9;
      aLx = -s * 0.6; aRx = s * 0.6; bodyY = 0.8 + Math.abs(s) * 0.05;
    }
    if (p === 'push') { aLx = aRx = -1.3; eL = eR = -0.35; aLz = 0.25; aRz = -0.25; }
    if (p === 'wave') { aRz = -2.6 + Math.sin(t * 9) * 0.35; aRx = 0; eR = -0.3; }
    if (p === 'cheer') { aLz = 2.5; aRz = -2.5; bodyY = 0.8 + Math.abs(Math.sin(t * 7)) * 0.3; }
    if (p === 'sit') { bodyY = 0.42; lL = lR = -1.5; kL = kR = 0.9; aLx = aRx = -0.4; eL = eR = -0.9; headX = Math.sin(t * 0.9) * 0.06; }
    if (p === 'belly') { bodyY = 0.42; lL = lR = -1.5; kL = kR = 0.9; aLx = -0.9; aRx = -0.9; aLz = 0.35; aRz = -0.35; eL = eR = -1.5; headX = 0.12; }
    if (p === 'dizzy') { bodyY = 0.42; lL = lR = -1.5; kL = kR = 0.9; aLx = -0.5; aRx = -0.5; headX = Math.sin(t * 2.2) * 0.25; }
    if (p === 'ride' || p === 'lie') { if (p === 'ride') { lL = lR = -1.45; kL = kR = 1.15; aLx = aRx = -0.8; eL = eR = -0.7; } else { aLz = 0.25; aRz = -0.25; } }
    if (p === 'kneel') { bodyY = 0.5; lL = -1.6; kL = 1.6; lR = -0.4; kR = 1.9; aLx = aRx = -0.9; eL = eR = -0.8; lean = 0.25; }
    const set = (o, x, z = null) => { o.rotation.x += (x - o.rotation.x) * k; if (z !== null) o.rotation.z += (z - o.rotation.z) * k; };
    set(f.armL, aLx, aLz); set(f.armR, aRx, aRz); set(f.elbowL, eL); set(f.elbowR, eR);
    set(f.legL, lL); set(f.legR, lR); set(f.kneeL, kL); set(f.kneeR, kR);
    f.body.position.y += (bodyY - f.body.position.y) * k; f.body.rotation.x += (lean - f.body.rotation.x) * k; f.head.rotation.x += (headX - f.head.rotation.x) * k;
    const blink = (t % 3.4) < 0.12 ? 0.15 : 1.12; for (const e of f.eyes) e.scale.y += (blink - e.scale.y) * 0.5;
  }

  update(dt) {
    this.t += dt; this.moving = !!this.rolling; this.rolling = false; // rolling: something else walks them along (pushing a stretcher)
    if (this.target) {
      const dx = this.target.x - this.pos.x, dz = this.target.z - this.pos.z, d = Math.hypot(dx, dz), step = this.speed * dt;
      if (d <= step) { this.pos.x = this.target.x; this.pos.z = this.target.z; this.target = null; if (this.pose === 'walk') this.pose = 'stand'; }
      else { this.pos.x += (dx / d) * step; this.pos.z += (dz / d) * step; this.yaw = Math.atan2(dx, dz); this.moving = true; }
    }
    this.ph += (this.moving ? this.speed : 0) * dt * 2.4;
    this._groundY(); this._goal(dt); this._put();
  }

  _put() {
    const r = this.fig.root, p = this.pos;
    if (this.seat) {
      const { veh, dx, dz } = this.seat;
      r.position.set(dx, 0.55, dz).applyQuaternion(veh.root.quaternion).add(veh.pos); r.quaternion.copy(veh.root.quaternion);
      return;
    }
    if (this.onTop) { // lying on a stretcher, head towards the handles
      const s = this.onTop;
      _e.set(-Math.PI / 2, 0, 0); _qx.setFromEuler(_e);
      r.position.copy(s.root.position); r.position.y += s.top + 0.22;
      _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, s.yaw); r.quaternion.copy(_q).multiply(_qx);
      r.position.x += Math.sin(s.yaw) * 0.8; r.position.z += Math.cos(s.yaw) * 0.8; // the feet are the figure's origin; the head lies on the pillow
      return;
    }
    r.position.set(p.x, p.y, p.z);
    if (this.pose === 'lie') { _e.set(-Math.PI / 2, this.yaw, 0, 'YXZ'); r.quaternion.setFromEuler(_e); r.position.y += 0.3; return; }
    _e.set(0, this.yaw, 0); r.quaternion.setFromEuler(_e);
  }

  dispose() { this.game.scene.remove(this.fig.root); }
}

// ---------------------------------------------------------------- the stretcher
export class Stretcher {
  constructor(game) {
    this.game = game;
    this.root = new THREE.Group();
    const white = mat(WHITE), teal = mat(TEAL), dark = mat(0x20242e);
    part(this.root, box(0.72, 0.12, 1.95), white, 0, 0.72, 0);                              // mattress
    part(this.root, box(0.6, 0.1, 0.4), mat(0xcfe8ff), 0, 0.82, -0.7);                       // pillow at the handles end (−Z = towards the handles)
    part(this.root, box(0.78, 0.08, 2.0), teal, 0, 0.62, 0);
    for (const x of [-0.34, 0.34]) for (const z of [-0.8, 0.8]) { part(this.root, box(0.05, 0.6, 0.05), teal, x, 0.32, z); part(this.root, cyl(0.1, 0.1, 0.06, 10), dark, x, 0.1, z).rotation.z = Math.PI / 2; }
    for (const s of [-1, 1]) part(this.root, box(0.05, 0.05, 0.5), teal, s * 0.36, 0.72, -1.2); // handles
    part(this.root, box(0.78, 0.05, 0.05), teal, 0, 0.72, -1.42);
    addOutline(this.root, 0.03);
    this.pos = new THREE.Vector3(); this.yaw = 0; this.top = 0.82; this.lift = 0; // lift: raised off the ground (into the ambulance)
    this.root.visible = false; game.scene.add(this.root);
  }
  show(on) { this.root.visible = on; }
  set(x, z, yaw) { this.pos.set(x, Math.max(0, this.game.world.groundHeight(x, z)), z); this.yaw = yaw; this._put(); }
  _put() { this.root.position.set(this.pos.x, this.pos.y + this.lift, this.pos.z); this.root.rotation.set(0, this.yaw, 0); }
  dispose() { this.game.scene.remove(this.root); }
}

// ---------------------------------------------------------------- who is who
export const CAST = {
  sam: { name: 'Sam', icon: '🚑', pitch: 1.05, color: '#069d9f', look: { shirt: TEAL, pants: 0x0a3463, skin: 0xd9a273, hair: 0x3a2418, vest: true } },
  patch: { name: 'Dr. Patch', icon: '👩‍⚕️', pitch: 0.95, color: '#e8352c', look: { shirt: 0xffffff, pants: 0x069d9f, skin: 0xf2c296, hair: 0x4a3426, coat: true, glasses: true } },
  nurse: { name: 'Nurse', icon: '💉', pitch: 1.2, color: '#069d9f', look: { shirt: 0x1fb8a6, pants: 0x1fb8a6, skin: 0xb07a4e, hair: 0x1d1530, hat: 'cap', capColor: WHITE } },
  nurse2: { name: 'Nurse', icon: '💉', pitch: 1.2, color: '#069d9f', look: { shirt: 0x1fb8a6, pants: 0x1fb8a6, skin: 0xffe2c8, hair: 0xd9a227, hat: 'cap', capColor: WHITE } },
};

// ---------------------------------------------------------------- the hero's medic uniform
export function dressHero(player) {
  const m = player.model;
  m.mA.color.set(TEAL); m.mB.color.set(0x0a3463);
  const extras = [];
  const g = new THREE.Group(); m.body.add(g); extras.push(g);
  // vest as an overlay on the body, and a red cross on the cap
  for (const z of [0.22, -0.24]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.08), mat(LIME)); b.position.set(0, 0.28, z); g.add(b); addOutline(b, 0.03);
    for (const y of [0.16, 0.34]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.1), mat(SILVER)); s.position.set(0, y, z); g.add(s); }
  }
  const cross = new THREE.Group(); redCross(cross, 0, 0, 0); cross.position.set(0, 0.2, 0.36); m.head.children[1].add(cross); extras.push(cross);
  return () => { for (const o of extras) if (o.parent) o.parent.remove(o); };
}
