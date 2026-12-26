// The delivery van the courier drives: PlayerCar's driving under the deliveryVan model, a little heavier and slower
// (22 m/s, turbo 28), with the side gate that lifts like a wing (worked by the big lever at the front corner) and the
// shelves full of picture boxes.
// REQUEST(WP-B): becomes a Vehicle with the 'deliveryVan' profile.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp, smooth } from '../../util.js';
import { buildDeliveryVan, GATE_OPEN, SLOT_COLUMNS, LEVER } from '../../vehicles/models/delivery-van.js';

const TOP = 22, TURBO = 28, ACCEL = 0.74;   // m/s, m/s, and how much of the car's pull the loaded van has
const HALF = [1.2, 2.55], HEIGHT = 2.7;     // the solid box people on foot bump into
const ENDS = 1.5;                           // extra collision spheres at the nose and tail
const GATE_SECS = 1.1;                      // the hydraulics take a moment
const _c = new THREE.Vector3();

export class DeliveryVan extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.gate = 0; this.gateWant = 0; this.gateK = 0;
    this.slots = new Array(8).fill(null); this.bigBox = null; // the Parcels on the shelves
    this.ctl = { moveX: 0, moveY: 0, sprint: false, jumpPressed: false, hornPressed: false, handbrake: false };
  }

  // Same fields as PlayerCar._build, so its driving code works unchanged.
  _build() {
    const m = (this.model = buildDeliveryVan());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels;
    this.mA = { color: new THREE.Color(0xffffff) }; this.mB = { color: new THREE.Color(0xffffff) };
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.75, 3.1, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  get still() { return Math.hypot(this.vel.x, this.vel.z) < 0.5; }
  get gateOpen() { return this.gateWant === 1; }
  get gateMoving() { return this.gateK !== this.gateWant; }

  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 5.5 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  // a point in the van's own space (x to the left, z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }
  // a world point in the van's own space: { x (+ left, − right), z (+ nose) }
  toLocal(p) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = p.x - this.pos.x, dz = p.z - this.pos.z; return { x: dx * c - dz * s, z: dx * s + dz * c }; }

  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -HALF[0], HALF[0]), qz = clamp(lz, -HALF[1], HALF[1]), qy = clamp(ly, 0, HEIGHT);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (HALF[0] + r - Math.abs(lx) < HALF[1] + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (HALF[0] + r); else oz = (lz < 0 ? -1 : 1) * (HALF[1] + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'van' };
  }

  // out on the kerb side (the right, where the gate is), else the left, else behind
  exitSpot(out) {
    const w = this.world;
    for (const [x, z] of [[-2.4, -0.6], [2.4, 0.4], [0, -4], [0, 4.2]]) {
      this.local(x, z, out); out.y = this.pos.y + 0.3;
      if (!w.pointInside(out.x, out.y + 0.9, out.z)) return out;
    }
    return out.set(this.pos.x, this.pos.y + 3.2, this.pos.z);
  }

  update(dt, input) {
    const c = this.ctl;
    if (input) {
      c.moveX = input.moveX; c.moveY = input.moveY > 0 && this.speed > 0 ? input.moveY * ACCEL : input.moveY;
      c.sprint = input.sprint; c.jumpPressed = input.jumpPressed; c.hornPressed = input.hornPressed; c.handbrake = input.handbrake;
    }
    super.update(dt, input ? c : null);
    const top = this.turbo ? TURBO : TOP, sp = Math.hypot(this.vel.x, this.vel.z);
    if (sp > top) { const k = damp(sp, top, 14, dt) / sp; this.vel.x *= k; this.vel.z *= k; this.speed *= k; }
    // the long nose and tail: keep them out of walls
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let moved = false;
    for (const k of [ENDS, -ENDS]) {
      _c.set(this.pos.x + fx * k, this.pos.y + 1.35, this.pos.z + fz * k);
      const ox = _c.x, oz = _c.z, r = this.world.collideSphere(_c, 1.2);
      if (!r.wall) continue;
      this.pos.x += _c.x - ox; this.pos.z += _c.z - oz; moved = true;
      const vn = this.vel.x * r.nx + this.vel.z * r.nz;
      if (vn < 0) {
        if (vn < -6) this._bonk(-vn);
        this.vel.x -= 1.25 * vn * r.nx; this.vel.z -= 1.25 * vn * r.nz;
        this.speed = this.vel.x * fx + this.vel.z * fz;
      }
    }
    if (moved) this._place();
    this._gate(dt);
  }

  // ---- the side gate
  setGate(open, snap = false) {
    const want = open ? 1 : 0;
    if (snap) { this.gateWant = this.gateK = want; this._poseGate(); return; }
    if (want === this.gateWant) return;
    this.gateWant = want;
    const a = this.game.audio; // a hydraulic hiss and a clunk
    a.tone(520, 0.5, { to: 260, type: 'sawtooth', vol: 0.05 }); a.tone(90, 0.12, { to: 60, vol: 0.14, delay: GATE_SECS * 0.9 });
  }
  _gate(dt) {
    if (this.gateK === this.gateWant) return;
    const step = dt / GATE_SECS;
    this.gateK = this.gateWant > this.gateK ? Math.min(1, this.gateK + step) : Math.max(0, this.gateK - step);
    this._poseGate();
  }
  // the lever snaps over in the first quarter of the gate's move
  _poseGate() {
    this.gate = smooth(this.gateK); this.model.parts.sideGate.rotation.z = -this.gate * GATE_OPEN;
    const f = smooth(this.gateWant ? Math.min(1, this.gateK * 4) : Math.max(0, 1 - (1 - this.gateK) * 4));
    this.model.parts.gateLever.rotation.x = LEVER.shut + (LEVER.open - LEVER.shut) * f;
  }

  // ---- the shelves
  putOnShelf(parcel, slot) {
    if (parcel.big) { this.bigBox = parcel; parcel.slot = 8; parcel.attach(this.model.parts.bigSlot, 0, 0, 0, 'shelf'); return; }
    this.slots[slot] = parcel; parcel.slot = slot; parcel.attach(this.model.parts.shelfSlots[slot], 0, 0, 0, 'shelf');
  }
  takeFromShelf(parcel) {
    if (parcel.big) this.bigBox = null; else if (parcel.slot >= 0 && this.slots[parcel.slot] === parcel) this.slots[parcel.slot] = null;
    parcel.slot = -1;
  }
  get shelfParcels() { return this.slots.filter(Boolean); }
  // the shelf column closest to a point beside the van (−1 when it is off the ends)
  columnAt(p) {
    const l = this.toLocal(p);
    let best = -1, bd = 0.55;
    SLOT_COLUMNS.forEach((z, i) => { const d = Math.abs(l.z - z); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  // what a hand reaching into a column takes first: the upper box, then the lower
  topOf(col) { return this.slots[col * 2 + 1] || this.slots[col * 2] || null; }
  // a free slot for a box put back: the column asked for if it has room (lower shelf first), else the nearest one
  freeSlot(col = 0) {
    const order = [col, col - 1, col + 1, col - 2, col + 2, col - 3, col + 3].filter((c) => c >= 0 && c < SLOT_COLUMNS.length);
    for (const shelf of [0, 1]) for (const c of order) if (!this.slots[c * 2 + shelf]) return c * 2 + shelf;
    return -1;
  }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
    // (the boxes and the hand truck must be taken off first: their materials are shared)
    this.root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m.map && !o.userData.keepMap) m.map.dispose();
    });
  }
}
