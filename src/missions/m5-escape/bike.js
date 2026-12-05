// Raven's dark-red motorbike: the hero car's driving (PlayerCar: 100 km/h, turbo, Space handbrake, drifts) under the
// motorbike model. It leans into turns, wobbles when a police car bumps it, and has a pillion seat for Rusty and a
// hook on the tail. Also: dressing the hero as Raven (black jacket, red tie, long black hair, helmet with a visor).
// REQUEST(WP-B): becomes a Vehicle with the 'motorbike' profile; REQUEST(WP-D): costumes.dress(figure, 'raven').
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp } from '../../util.js';
import { M, part, box, sphere, addOutline } from '../../models.js';
import { buildMotorbike } from '../../vehicles/models/motorbike.js';

const HALF = [0.45, 1.2], HEIGHT = 1.5; // the solid box people on foot bump into
const HOOK = new THREE.Vector3(0, 1.14, -1.3); // where the chain leaves the tail, in the bike's own space

export class RavenBike extends PlayerCar {
  constructor(game) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.lean = 0; this.wobble = 0; this.wobT = 0;
  }

  // Same fields as PlayerCar._build, so its driving code works unchanged.
  _build() {
    const m = (this.model = buildMotorbike());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels;
    this.mA = { color: new THREE.Color(0x720e0f) }; this.mB = { color: new THREE.Color(0x720e0f) };
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(0.6, 1.5, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 3.6 && Math.abs(p.y - this.pos.y) < 3; }
  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  // a point in the bike's own space (z along the nose), as it sits now
  local(v, out) { return out.copy(v).applyMatrix4(this.root.matrixWorld); }
  hookPoint(out) { return this.local(HOOK, out); }

  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -HALF[0], HALF[0]), qz = clamp(lz, -HALF[1], HALF[1]), qy = clamp(ly, 0, HEIGHT);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (HALF[0] + r - Math.abs(lx) < HALF[1] + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (HALF[0] + r); else oz = (lz < 0 ? -1 : 1) * (HALF[1] + r);
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'bike' };
  }

  // hop off to the side with more room
  exitSpot(out) {
    const p = this.pos, w = this.world, lx = Math.cos(this.yaw), lz = -Math.sin(this.yaw), y = p.y + 0.3;
    for (const s of [1, -1]) { out.set(p.x + lx * s * 1.6, y, p.z + lz * s * 1.6); if (!w.pointInside(out.x, y + 0.9, out.z)) return out; }
    return out.set(p.x, p.y + 2.2, p.z);
  }

  // a police car shoves the bike: a push away from it, speed lost, and a wobble
  shove(nx, nz, impact) {
    const k = clamp(impact, 3, 10);
    this.vel.x = this.vel.x * 0.55 + nx * k; this.vel.z = this.vel.z * 0.55 + nz * k;
    this.speed = this.vel.x * Math.sin(this.yaw) + this.vel.z * Math.cos(this.yaw);
    this.wobble = 0.32; this.wobT = 0;
  }

  update(dt, input) {
    super.update(dt, input);
    // a bike leans into the turn (the car's body leans out of it)
    const want = -clamp(this.yawRate * Math.abs(this.speed) * 0.045, -0.55, 0.55);
    this.lean = damp(this.lean, this.grounded ? want : 0, 7, dt);
    this.wobT += dt; this.wobble = damp(this.wobble, 0, 2.2, dt);
    this.roll = this.lean + Math.sin(this.wobT * 17) * this.wobble; this.rollV = 0;
    this._place();
  }

  dispose() { this.scene.remove(this.root); this.scene.remove(this.blob); }
}

// Raven's look on the hero's own figure (buildCitizen): no cap, a white collar and red tie, long black hair and a
// black helmet with a dark visor. Call after player.setColors(black, black).
export function dressRaven(f) {
  const plain = (m) => { m.userData.noOutline = true; return m; };
  const [, cap, brim] = f.head.children; cap.visible = brim.visible = false;
  plain(part(f.body, box(0.2, 0.2, 0.04), M(0xffffff), 0, 0.46, 0.23));
  plain(part(f.body, box(0.08, 0.34, 0.04), M(0xd3202a), 0, 0.38, 0.26));
  addOutline(part(f.head, box(0.6, 0.85, 0.2), M(0x14161c, { roughness: 0.5 }), 0, -0.22, -0.28), 0.03);
  addOutline(part(f.head, sphere(0.46, 18, 12), M(0x14161c, { roughness: 0.2 }), 0, 0.06, 0, 1, 0.95, 1.02), 0.03);
  plain(part(f.head, box(0.62, 0.24, 0.16), M(0x3a4152, { roughness: 0.1, metalness: 0.5 }), 0, 0.04, 0.38));
  return f;
}

