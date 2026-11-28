// The player's car. It starts parked by the kerb outside the start building: hop in with the special key and drive it around town.
import * as THREE from 'three';
import { clamp, damp } from './util.js';
import { M, part, group, sphere, box, cyl, cone, torus, addOutline } from './models.js';
import { HW, HL, SHORE, WATER_Y } from './world.js';

// where the car waits at the start: north kerb of the street south of the start building, nose pointing west with the traffic
export const PARKING = { x: -4, z: 33.6, yaw: -Math.PI / 2 };

const CR = 1.3; // collision sphere radius
const _c = new THREE.Vector3(), _v = new THREE.Vector3(), _e = new THREE.Euler();

export class PlayerCar {
  constructor(scene, world, props, fx, audio, colA, colB) {
    this.scene = scene; this.world = world; this.props = props; this.fx = fx; this.audio = audio;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.yaw = 0; this.speed = 0; this.vy = 0; this.steer = 0; this.pitch = 0; this.roll = 0;
    this.grounded = true; this.driven = false; this.turbo = false; this.bonkT = 0; this.puffT = 0;
    this._build(colA, colB);
    this.reset();
  }

  // Faces +Z, wheels on y = 0.
  _build(colA, colB) {
    const root = (this.root = new THREE.Group());
    const mA = (this.mA = M(colA, { roughness: 0.35 })), mB = (this.mB = M(colB, { roughness: 0.4 }));
    const dark = M(0x20242e), chrome = M(0xdfe6ee, { metalness: 0.8, roughness: 0.25 });
    const body = (this.body = group(root, 0, 0, 0));
    part(body, box(2.0, 0.5, 4.5), mA, 0, 0.62, 0);
    part(body, box(2.04, 0.14, 4.3), mB, 0, 0.5, 0);
    part(body, box(1.8, 0.3, 1.5), mA, 0, 0.93, 1.45).rotation.x = 0.12;
    part(body, box(1.9, 0.38, 1.2), mA, 0, 1.02, -1.6);
    part(body, box(0.5, 0.06, 1.3), mB, 0, 1.1, 1.45).rotation.x = 0.12; // bonnet stripe
    part(body, box(1.5, 0.3, 1.7), dark, 0, 0.9, -0.2);
    part(body, box(1.3, 0.75, 0.2), dark, 0, 1.22, -1.0);
    const glass = part(body, box(1.6, 0.55, 0.06), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.4, roughness: 0.1 }), 0, 1.27, 0.72);
    glass.rotation.x = -0.45; glass.userData.noOutline = true; glass.castShadow = false;
    part(body, box(1.7, 0.07, 0.08), mB, 0, 1.53, 0.6);
    part(body, torus(0.2, 0.04, 6, 14), dark, 0, 1.15, 0.36).rotation.x = -0.5;
    for (const s of [-1, 1]) {
      part(body, box(0.08, 0.42, 0.1), mB, s * 0.8, 1.38, -2.0);
      part(body, sphere(0.17), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.65, 0.78, 2.24).userData.noOutline = true;
      part(body, box(0.42, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.6, 0.86, -2.26).userData.noOutline = true;
      part(body, cyl(0.09, 0.09, 0.4, 8), chrome, s * 0.45, 0.5, -2.35).rotation.x = Math.PI / 2;
    }
    part(body, box(2.1, 0.08, 0.5), mB, 0, 1.6, -2.05); // spoiler
    this.flames = [];
    for (const s of [-1, 1]) { const f = part(body, cone(0.14, 0.9, 8), new THREE.MeshBasicMaterial({ color: 0xffa01f }), s * 0.45, 0.5, -3.0); f.rotation.x = -Math.PI / 2; f.castShadow = false; f.userData.noOutline = true; f.visible = false; this.flames.push(f); }
    this.wheels = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const w = group(root, x * 1.08, 0.5, z * 1.45), spin = group(w, 0, 0, 0);
      part(spin, cyl(0.5, 0.5, 0.42, 16), dark).rotation.z = Math.PI / 2;
      part(spin, cyl(0.26, 0.26, 0.46, 10), mB).rotation.z = Math.PI / 2;
      part(spin, box(0.48, 0.12, 0.7), chrome);
      this.wheels.push({ w, spin, front: z > 0 });
    }
    addOutline(root, 0.04);
    this.scene.add(root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.5, 2.7, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }

  setColors(colA, colB) { this.mA.color.set(colA); this.mB.color.set(colB); }

  // back to its parking spot
  reset() {
    this.pos.set(PARKING.x, 0, PARKING.z); this.yaw = PARKING.yaw;
    this.speed = this.vy = this.steer = this.pitch = this.roll = 0; this.vel.set(0, 0, 0); this.grounded = true; this.driven = false;
    this._place();
  }

  groundAt(x, z) { return Math.max(0, this.world.groundHeight(x, z)); }
  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6 && Math.abs(p.y - this.pos.y) < 3.6; }
  seat(out) { return out.set(0, 0.5, -0.5).applyQuaternion(this.root.quaternion).add(this.pos); }

  // Keeps the player on foot from walking through the car.
  pushOut(c, r, vel) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y; // car space: lz along the car, lx across it
    const qx = clamp(lx, -1, 1), qz = clamp(lz, -2.3, 2.3), qy = clamp(ly, 0, 1.5);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (1 + r - Math.abs(lx) < 2.3 + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (1 + r); else oz = (lz < 0 ? -1 : 1) * (2.3 + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'playercar' };
  }

  // a free spot beside the car for the player to hop out to (the side with more room wins)
  exitSpot(out) {
    const p = this.pos, w = this.world, lx = Math.cos(this.yaw), lz = -Math.sin(this.yaw), y = p.y + 0.3;
    const free = (dx, dz, d) => !w.pointInside(p.x + dx * d, y + 0.9, p.z + dz * d);
    let best = null, score = -1;
    for (const [dx, dz] of [[lx, lz], [-lx, -lz], [-lz, lx], [lz, -lx]]) {
      if (!free(dx, dz, 2.3)) continue;
      const sc = free(dx, dz, 4.3) ? 2 : 1;
      if (sc > score) { score = sc; best = [dx, dz]; }
    }
    return best ? out.set(p.x + best[0] * 2.3, y, p.z + best[1] * 2.3) : out.set(p.x, p.y + 2.2, p.z);
  }

  _bonk() {
    if (this.bonkT > 0) return;
    this.bonkT = 0.6; this.fx.shake = Math.max(this.fx.shake, 0.35);
    this.fx.pop('BONK!', _v.copy(this.pos).setY(this.pos.y + 3), '#ffe14d', 3); this.audio.land(true);
  }

  // input: the player's controls while someone is driving, or null when the car is just rolling to a stop
  update(dt, input) {
    const p = this.pos, w = this.world, drive = this.driven && input ? input : null;
    const thr = drive ? drive.moveY : 0;
    this.turbo = !!(drive && drive.sprint && thr > 0);
    this.bonkT -= dt;
    let s = this.speed;
    const max = this.turbo ? 34 : 24;
    if (thr > 0.05) s = s < max ? Math.min(max, s + thr * (s < 0 ? 40 : this.turbo ? 28 : 18) * dt) : damp(s, max, 3, dt);
    else if (thr < -0.05) s = Math.max(-10, s + thr * (s > 0 ? 40 : 14) * dt);
    else s = damp(s, 0, drive ? 0.8 : 3, dt);
    this.steer = damp(this.steer, drive ? drive.moveX : 0, 10, dt);
    if (this.grounded) this.yaw -= this.steer * (2.6 / (1 + Math.abs(s) / 26)) * clamp(Math.abs(s) / 5, 0, 1) * Math.sign(s) * dt;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    if (drive && drive.jumpPressed && this.grounded) { this.vy = 10.5; this.grounded = false; this.audio.boing(); }
    if (drive && drive.hornPressed) { this.audio.honk(); this.fx.pop('BEEP BEEP!', _v.copy(p).setY(p.y + 3), '#ffe14d', 2.6); }

    // move in small steps so thin walls are never skipped
    const steps = clamp(Math.ceil((Math.abs(s) * dt) / 0.45), 1, 6), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      p.x += fx * s * h; p.z += fz * s * h;
      _c.set(p.x, p.y + CR + 0.05, p.z);
      const r = w.collideSphere(_c, CR);
      p.x = _c.x; p.z = _c.z;
      if (r.wall) { const vn = (fx * r.nx + fz * r.nz) * s; if (vn < -6) { s *= -0.35; this._bonk(); } else if (vn < 0) s *= 1 - 2.5 * h; }
    }
    // traffic and the big duck
    _c.set(p.x, p.y + CR + 0.05, p.z); _v.set(fx * s, this.vy, fz * s);
    const hit = this.props.dynamic(_c, CR, _v);
    if (hit) {
      p.x = _c.x; p.z = _c.z; s = clamp(_v.x * fx + _v.z * fz, -12, 20);
      if (hit.honk) this.audio.honk();
    }
    // stay on the island
    const mx = HW + SHORE - 1.6, mz = HL + SHORE - 1.6;
    if (Math.abs(p.x) > mx || Math.abs(p.z) > mz) { p.x = clamp(p.x, -mx, mx); p.z = clamp(p.z, -mz, mz); s *= 1 - 3 * dt; }
    // height: road and pavement
    const g = this.groundAt(p.x, p.z);
    if (this.grounded) { if (g < p.y - 0.7) this.grounded = false; else { p.y = damp(p.y, g, 30, dt); this.vy = 0; } }
    if (!this.grounded) {
      this.vy -= 30 * dt; p.y += this.vy * dt;
      if (p.y <= g) { p.y = g; if (this.vy < -7) { this.fx.dust(p, 14); this.audio.land(false); } this.vy = 0; this.grounded = true; }
    }
    this.speed = s; this.vel.set(fx * s, this.vy, fz * s);

    // body language: follow the slope, lean in turns, puff when boosting
    const tp = this.grounded ? Math.atan2(this.groundAt(p.x - fx * 1.5, p.z - fz * 1.5) - this.groundAt(p.x + fx * 1.5, p.z + fz * 1.5), 3) : clamp(-this.vy * 0.03, -0.35, 0.35);
    this.pitch = damp(this.pitch, tp, 12, dt);
    this.roll = damp(this.roll, clamp(-this.steer * s * 0.012, -0.22, 0.22), 8, dt);
    for (const wh of this.wheels) { wh.spin.rotation.x += (s * dt) / 0.5; if (wh.front) wh.w.rotation.y = -this.steer * 0.45; }
    for (const f of this.flames) { f.visible = this.turbo; f.scale.y = 0.7 + Math.random() * 0.6; }
    this.puffT -= dt;
    if (this.turbo && this.puffT <= 0) { this.puffT = 0.05; this.fx.burst(_v.set(p.x - fx * 2.6, p.y + 0.5, p.z - fz * 2.6), 2, { colors: [0xffffff, 0xffc56e], speed: 2, grav: -2, life: 0.4, size: 0.5, grow: 1.5 }); }
    this._place();
  }

  _place() {
    const p = this.pos;
    this.root.position.copy(p); _e.set(this.pitch, this.yaw, this.roll, 'YXZ'); this.root.quaternion.setFromEuler(_e);
    this.root.updateMatrixWorld(true);
    const fy = this.grounded ? p.y : this.world.floorBelow(p.x, p.y + 0.5, p.z);
    this.blob.position.set(p.x, fy + 0.07, p.z); this.blob.rotation.z = this.yaw; this.blob.visible = fy > WATER_Y + 0.1;
  }
}
