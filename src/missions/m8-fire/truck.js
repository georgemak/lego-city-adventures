// The fire truck the hero drives: PlayerCar's driving under the fireTruck model, heavy and long (20 m/s, turbo 25),
// with blue flashers and a siren on R, and a turntable ladder that turns, tilts and slides out. The mission sets the
// ladder's goal (aim) and the truck moves it there at a steady pace. REQUEST(WP-B): becomes a Vehicle ('fireTruck').
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp } from '../../util.js';
import { buildFireTruck, LADDER } from '../../vehicles/models/fire-truck.js';

const TOP = 20, TURBO = 25, ACCEL = 0.66;   // m/s, m/s, and how much of the car's acceleration the heavy truck has
const HALF = [1.3, 2.95], HEIGHT = 2.9;    // the solid box people on foot bump into
const ENDS = 1.75;                         // extra collision spheres at the nose and tail
export const PITCH_MAX = (70 * Math.PI) / 180;
const RATE = { yaw: 1.6, pitch: 0.9, ext: 3.5, tilt: 1.6 }; // how fast the ladder moves (rad/s, rad/s, m/s, rad/s)
export const TILT = [(-60 * Math.PI) / 180, (25 * Math.PI) / 180]; // the nozzle tips down or up from the ladder
const _c = new THREE.Vector3(), _bump = new THREE.Vector3(), _bump2 = new THREE.Vector3();
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class FireTruck extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.siren = false; this.noPush = false; this.flashT = 0; this.before = 0; this.locker = 0; this.lockerWant = 0;
    this.lad = { yaw: 0, pitch: 0, ext: 0, tilt: 0 };   // where the ladder is (yaw relative to the truck; tilt: the nozzle on the ladder)
    this.aim = { yaw: 0, pitch: 0, ext: 0, tilt: 0 };   // where it is going
    this.ctl = { moveX: 0, moveY: 0, sprint: false, jumpPressed: false, hornPressed: false, handbrake: false };
  }

  _build() {
    const m = (this.model = buildFireTruck());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels; this.parts = m.parts;
    this.mA = { color: new THREE.Color(0xffffff) }; this.mB = { color: new THREE.Color(0xffffff) };
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.8, 3.4, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  get stopped() { return Math.hypot(this.vel.x, this.vel.z) < 0.5; }
  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6.5 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  // a point in the truck's own space (z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }
  // where to stand to take the extinguisher out of the clear locker (kerb side), and where the hydrant hose plugs in
  lockerSpot(out) { return this.local(-2.0, -0.6, out); }
  inlet(out) { this.local(-1.3, -2.3, out); out.y += 0.9; return out; }

  pushOut(c, r) {
    if (this.noPush) return null; // the firefighter rides the ladder: nothing to bump into
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -HALF[0], HALF[0]), qz = clamp(lz, -HALF[1], HALF[1]), qy = clamp(ly, 0, HEIGHT);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (HALF[0] + r - Math.abs(lx) < HALF[1] + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (HALF[0] + r); else oz = (lz < 0 ? -1 : 1) * (HALF[1] + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'truck' };
  }

  // the kerb side first (right), then the left, then ahead and behind
  exitSpot(out) {
    const w = this.world;
    for (const [x, z] of [[-2.7, 1.2], [2.7, 1.2], [0, 4.4], [0, -4.4]]) {
      this.local(x, z, out); out.y = this.pos.y + 0.3;
      if (!w.pointInside(out.x, out.y + 0.9, out.z)) return out;
    }
    return out.set(this.pos.x, this.pos.y + 3.4, this.pos.z);
  }

  update(dt, input) {
    const c = this.ctl;
    this.before = Math.hypot(this.vel.x, this.vel.z);
    this._ladder(dt); this._locker(dt);
    if (input) {
      c.moveX = input.moveX; c.moveY = input.moveY > 0 && this.speed > 0 ? input.moveY * ACCEL : input.moveY;
      c.sprint = input.sprint; c.jumpPressed = input.jumpPressed; c.hornPressed = input.hornPressed; c.handbrake = input.handbrake;
    }
    super.update(dt, input ? c : null);
    const top = this.turbo ? TURBO : TOP, sp = Math.hypot(this.vel.x, this.vel.z);
    if (sp > top) { const k = damp(sp, top, 14, dt) / sp; this.vel.x *= k; this.vel.z *= k; this.speed *= k; }
    // the long nose and tail: keep them out of walls, and stop for what they touch
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let moved = false;
    for (const k of [ENDS, -ENDS]) {
      _c.set(this.pos.x + fx * k, this.pos.y + 1.35, this.pos.z + fz * k);
      const ox = _c.x, oz = _c.z, r = this.world.collideSphere(_c, 1.25);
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
    this._lights(dt);
  }

  // ---- the ladder: yaw relative to the truck, pitch 0…70°, extra length 0…7 m
  setAim(yaw, pitch, ext, tilt = this.aim.tilt) {
    const a = this.aim;
    a.yaw = yaw; a.pitch = clamp(pitch, 0, PITCH_MAX); a.ext = clamp(ext, 0, LADDER.ext); a.tilt = clamp(tilt, TILT[0], TILT[1]);
  }
  stow() { this.setAim(0, 0, 0, 0); }
  // the way the water leaves the nozzle: up from level
  get waterPitch() { return this.lad.pitch + this.lad.tilt; }
  snapLadder() { Object.assign(this.lad, this.aim); this._pose(); }
  get stowed() { const l = this.lad; return Math.abs(l.yaw) < 0.02 && l.pitch < 0.02 && l.ext < 0.05 && Math.abs(l.tilt) < 0.02; }
  get lowered() { return this.lad.pitch < (3 * Math.PI) / 180 && this.lad.ext < 0.3; }
  _ladder(dt) {
    const l = this.lad, a = this.aim;
    // the turntable takes the short way round
    const dy = wrap(a.yaw - l.yaw);
    const step = { yaw: clamp(dy, -RATE.yaw * dt, RATE.yaw * dt), pitch: clamp(a.pitch - l.pitch, -RATE.pitch * dt, RATE.pitch * dt), ext: clamp(a.ext - l.ext, -RATE.ext * dt, RATE.ext * dt) };
    l.tilt += clamp(a.tilt - l.tilt, -RATE.tilt * dt, RATE.tilt * dt);
    // the ladder bumps into walls and stops there, one movement at a time so it can slide along (if it was already
    // stuck it moves freely, so it can always back out)
    const stuck = (step.yaw || step.pitch || step.ext) && this._bumps();
    const held = {};
    for (const k of ['yaw', 'pitch', 'ext']) {
      if (!step[k]) continue;
      l[k] += step[k];
      if (!stuck) { this._pose(); if (this._bumps()) { l[k] -= step[k]; held[k] = true; } }
    }
    // turning into a wall: the ladder lifts up over it instead (and stays up)
    if (held.yaw && l.pitch < PITCH_MAX) {
      const up = Math.min(RATE.pitch * dt, PITCH_MAX - l.pitch);
      l.pitch += up; this._pose();
      if (this._bumps()) l.pitch -= up; else a.pitch = Math.max(a.pitch, l.pitch);
    }
    // coming down by a wall: the turntable swings the ladder round to lie along the truck (front or back, whichever
    // is nearer) so it can always be lowered (and stays turned)
    else if (held.pitch && step.pitch < 0) {
      const y = wrap(l.yaw), to = Math.abs(y) < Math.PI / 2 ? 0 : Math.sign(y || 1) * Math.PI;
      const turn = clamp(to - y, -RATE.yaw * dt, RATE.yaw * dt);
      l.yaw += turn; this._pose(); if (this._bumps()) l.yaw -= turn; else a.yaw = l.yaw;
    }
    l.yaw = wrap(l.yaw);
    this._pose();
  }
  // is the basket end of the ladder (with a little room in front) inside a building?
  _bumps() {
    if (!this.game || !this.game.world) return false;
    this.root.updateMatrixWorld(true);
    const w = this.game.world, h = this.yaw + this.lad.yaw, fx = Math.sin(h) * 0.7, fz = Math.cos(h) * 0.7;
    for (const p of [this.tipPos(_bump), this.mouthPos(_bump2)]) if (w.pointInside(p.x + fx, p.y, p.z + fz)) return true;
    return false;
  }
  _pose() {
    const P = this.parts, l = this.lad;
    P.turntable.rotation.y = l.yaw; P.ladderPivot.rotation.x = -l.pitch; P.ladderExt.position.z = l.ext; P.basket.rotation.x = l.pitch; P.nozzle.rotation.x = -l.tilt;
  }
  // world positions of ladder parts (call after update, which refreshes the matrices)
  tipPos(out) { return this.parts.tip.getWorldPosition(out); }
  riderPos(out) { return this.parts.rider.getWorldPosition(out); }
  mouthPos(out) { return this.parts.mouth.getWorldPosition(out); }
  // the ladder's direction in the world: yaw (0 = +z) and pitch
  get aimYaw() { return this.yaw + this.lad.yaw; }
  turntablePos(out) { this.local(0, LADDER.pivotZ, out); out.y += LADDER.pivotY; return out; }

  // ---- the clear locker's door swings up while the extinguisher is out
  openLocker(on) { this.lockerWant = on ? 1 : 0; }
  _locker(dt) { this.locker = damp(this.locker, this.lockerWant, 8, dt); this.parts.lockerDoor.rotation.z = -this.locker * 1.4; }

  // ---- the siren: the two blue flashers take turns
  setSiren(on) { this.siren = on; this.flashT = 0; if (!on) this._lamps(false, false); }
  _lights(dt) {
    if (!this.siren) return;
    this.flashT += dt; const a = Math.floor(this.flashT * 6) % 2 === 0;
    this._lamps(a, !a);
  }
  _lamps(a, b) { const [l, r] = this.model.lights.blue; l.color.set(a ? 0x2f7bff : 0x1b3a7a); r.color.set(b ? 0x2f7bff : 0x1b3a7a); }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
    for (const t of this.model.tex) t.dispose();
  }
}
