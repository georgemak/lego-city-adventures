// The prisoner van the hero drives: PlayerCar's driving under the policeVan model, heavier and slower (21 m/s, turbo
// 27), with a siren on R and a back door that can burst open. REQUEST(WP-B): becomes a Vehicle with the 'policeVan' profile.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp } from '../../util.js';
import { buildPoliceVan } from '../../vehicles/models/police-van.js';

const TOP = 21, TURBO = 27, ACCEL = 0.68;  // m/s, m/s, and how much of the car's acceleration the heavy van has
const HALF = [1.25, 2.75], HEIGHT = 2.8;   // the solid box people on foot bump into
const ENDS = 1.55;                         // extra collision spheres at the nose and tail, so they don't poke into walls
const OPEN = 1.9;                          // radians the back door swings
const _c = new THREE.Vector3();

export class PoliceVan extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.siren = false; this.flashT = 0; this.door = 0; this.doorWant = 0; this.rattleT = 0;
    this.before = 0;  // speed just before this frame's bumps, for judging how hard a crash was
    this.ctl = { moveX: 0, moveY: 0, sprint: false, jumpPressed: false, hornPressed: false, handbrake: false };
  }

  // Same fields as PlayerCar._build, so its driving code works unchanged.
  _build() {
    const m = (this.model = buildPoliceVan());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels;
    this.mA = { color: new THREE.Color(0xffffff) }; this.mB = { color: new THREE.Color(0xffffff) };
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.8, 3.3, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  // a point in the van's own space (z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }
  backDoor(out) { return this.local(0, -4.1, out); }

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

  // the kerb side first (right), then the left, then ahead
  exitSpot(out) {
    const w = this.world;
    for (const [x, z] of [[-2.6, 0.4], [2.6, 0.4], [0, 4.2], [0, -4.2]]) {
      this.local(x, z, out); out.y = this.pos.y + 0.3;
      if (!w.pointInside(out.x, out.y + 0.9, out.z)) return out;
    }
    return out.set(this.pos.x, this.pos.y + 3.2, this.pos.z);
  }

  update(dt, input) {
    const c = this.ctl;
    this.before = Math.hypot(this.vel.x, this.vel.z);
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
    this._lights(dt); this._door(dt);
  }

  setSiren(on) { this.siren = on; this.flashT = 0; if (!on) this._lamps(true, true); }
  _lights(dt) {
    if (!this.siren) return;
    this.flashT += dt; const a = Math.floor(this.flashT * 5) % 2 === 0;
    this._lamps(a, !a);
  }
  _lamps(red, blue) { this.model.lights.red[0].color.set(red ? 0xff3030 : 0x4a1212); this.model.lights.blue[0].color.set(blue ? 0x2f7bff : 0x122a5a); }

  // ---- the back door
  openDoor() { this.doorWant = 1; }
  shutDoor() { this.doorWant = 0; }
  burst() { this.door = 0.5; this.doorWant = 1; this.model.parts.tape.visible = false; }
  tape(on) { this.model.parts.tape.visible = on; }
  // Rusty is kicking the door: it jumps about for a moment
  kick(secs = 0.6) { this.rattleT = secs; }
  _door(dt) {
    this.door = damp(this.door, this.doorWant, 9, dt); this.rattleT -= dt;
    const hinge = this.model.parts.rearDoor;
    hinge.rotation.y = -(this.door * OPEN + (this.rattleT > 0 ? Math.abs(Math.sin(this.rattleT * 40)) * 0.14 : 0));
  }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
    this.root.traverse((o) => { if (o.isMesh && o.material && o.material.map) o.material.map.dispose(); });
  }
}
