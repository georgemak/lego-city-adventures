// The tour bus the hero drives: PlayerCar's driving under the double-decker model, slow, long and steady. No turbo, no
// drift, gentle steering (a big turning circle), extra collision spheres along its 10.5 m so the nose and tail stay
// out of walls and traffic, folding doors that only open when it is stopped (and while they are open it will not
// move), and a body that kneels at the kerb.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { clamp, damp } from '../../util.js';
import { buildTourBus, BUS } from '../../vehicles/models/tour-bus.js';

const SPHERES = [-4.0, -2.65, 2.65, 4.0]; // extra collision spheres along the bus (the car's own sits in the middle)
const _c = new THREE.Vector3(), _v = new THREE.Vector3();

export class TourBus extends PlayerCar {
  constructor(game, { top = 17 } = {}) {
    super(game.scene, game.world, game.props, game.fx, game.audio, 0xffffff, 0xffffff);
    this.game = game; this.top = top;
    this.allowTurbo = false; this.drift = 0;
    this.halfLength = 5.2; // traffic queues this far behind the bus's centre (props.js)
    this.ctl = { moveX: 0, moveY: 0, sprint: false, jumpPressed: false, hornPressed: false, handbrake: false };
    this.doors = 0; this.doorsWant = 0; this.kneel = 0; this.smoothX = 0;
    this.lateral = 0; this.decel = 0; this.knocks = 0; // what the tourists feel: sideways push, braking, bumps this frame
  }

  _build() {
    const m = (this.model = buildTourBus());
    this.root = m.root; this.body = m.body; this.wheels = m.wheels;
    this.mA = { color: new THREE.Color(0xffffff) }; this.mB = { color: new THREE.Color(0xffffff) };
    this.flames = [];
    this.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.9, 5.8, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }
  setColors() {}

  get doorsOpen() { return this.doorsWant === 1; }
  get still() { return Math.hypot(this.vel.x, this.vel.z) < 0.3; }
  openDoors() { if (!this.still) return false; this.doorsWant = 1; this.audio.noise(0.4, { f: 2200, to: 600, vol: 0.12 }); return true; }
  closeDoors() { this.doorsWant = 0; this.audio.noise(0.35, { f: 1600, to: 500, vol: 0.1 }); }

  // a point in the bus's own space (x to its left, z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }
  frontDoor(out) { return this.local(-1.9, 3.9, out); }
  midDoor(out) { return this.local(-1.9, 0.1, out); }
  nose(out) { return this.local(0, BUS.half[1], out); }

  inReach(p) { _v.copy(p); const l = this.toLocal(_v); return Math.abs(l.x) < 3.4 && l.z > 1 && l.z < 6.5 && Math.abs(p.y - this.pos.y) < 3; }
  toLocal(p) { const dx = p.x - this.pos.x, dz = p.z - this.pos.z, s = Math.sin(this.yaw), c = Math.cos(this.yaw); return { x: dx * c - dz * s, z: dx * s + dz * c }; }
  seat(out) { const s = this.model.seat; return out.set(s.x, s.y + this.heave - this.kneel, s.z).applyQuaternion(this.root.quaternion).add(this.pos); }
  exitSpot(out) {
    for (const [x, z] of [[-2.3, 3.9], [2.3, 3.9], [0, 6.6]]) { this.local(x, z, out); out.y = this.pos.y + 0.3; if (!this.world.pointInside(out.x, out.y + 0.9, out.z)) return out; }
    return out.set(this.pos.x, this.pos.y + BUS.height + 0.5, this.pos.z);
  }
  pushOut(c, r) {
    const l = this.toLocal(c), ly = c.y - this.pos.y, [hx, hz] = BUS.half;
    const qx = clamp(l.x, -hx, hx), qz = clamp(l.z, -hz, hz), qy = clamp(ly, 0, BUS.height);
    if ((l.x - qx) ** 2 + (ly - qy) ** 2 + (l.z - qz) ** 2 >= r * r) return null;
    let ox = l.x, oz = l.z;
    if (hx + r - Math.abs(l.x) < hz + r - Math.abs(l.z)) ox = (l.x < 0 ? -1 : 1) * (hx + r); else oz = (l.z < 0 ? -1 : 1) * (hz + r);
    const s = Math.sin(this.yaw), co = Math.cos(this.yaw);
    c.x = this.pos.x + ox * co + oz * s; c.z = this.pos.z - ox * s + oz * co;
    return { kind: 'bus' };
  }

  update(dt, input) {
    const c = this.ctl, before = this.speed, vx0 = this.vel.x, vz0 = this.vel.z;
    this.smoothX = input ? damp(this.smoothX, input.moveX, 5, dt) : 0;
    if (input) {
      c.moveX = this.smoothX * 0.5;                                      // a big turning circle
      c.moveY = input.moveY > 0 && this.speed >= 0 ? input.moveY * 0.55 : input.moveY; // heavy: slow to pull away
      c.hornPressed = input.hornPressed; c.handbrake = false; c.sprint = false;
    }
    if (this.doorsOpen && input && input.moveY > 0.3 && (this.beepT = (this.beepT || 0) - dt) <= 0) { this.beepT = 0.8; this.audio.tone(990, 0.12, { type: 'square', vol: 0.07 }); this.doorBeep = true; }
    this.frozen = this.doorsOpen; // door interlock: the bus will not move with its doors open
    super.update(dt, input ? c : null);
    const sp = Math.hypot(this.vel.x, this.vel.z);
    if (sp > this.top) { const k = damp(sp, this.top, 10, dt) / sp; this.vel.x *= k; this.vel.z *= k; this.speed *= k; }
    // the long nose and tail: keep them out of walls and traffic
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let moved = false; this.knocks = 0;
    for (const k of SPHERES) {
      _c.set(this.pos.x + fx * k, this.pos.y + 1.4, this.pos.z + fz * k);
      const ox = _c.x, oz = _c.z, r = this.world.collideSphere(_c, 1.3);
      if (r.wall) {
        this.pos.x += _c.x - ox; this.pos.z += _c.z - oz; moved = true;
        const vn = this.vel.x * r.nx + this.vel.z * r.nz;
        if (vn < 0) { if (vn < -4) { this._bonk(-vn); this.knocks++; } this.vel.x -= 1.2 * vn * r.nx; this.vel.z -= 1.2 * vn * r.nz; this.speed = this.vel.x * fx + this.vel.z * fz; }
      }
      _c.set(this.pos.x + fx * k, this.pos.y + 1.4, this.pos.z + fz * k); _v.set(this.vel.x, 0, this.vel.z);
      const ox2 = _c.x, oz2 = _c.z, hit = this.props.dynamic(_c, 1.3, _v);
      if (hit) { this.pos.x += _c.x - ox2; this.pos.z += _c.z - oz2; moved = true; if (sp > 3) { this.events.push({ type: 'hit', what: hit.kind === 'car' ? 'traffic' : hit.kind, impact: sp }); this.knocks++; } if (hit.honk) this.audio.honk(); }
    }
    if (moved) this._place();
    // what the passengers feel
    this.lateral = Math.abs(this.yawRate * sp);
    this.decel = dt > 0 ? Math.max(0, (before - this.speed) / dt) : 0;
    if (this.events.some((e) => e.type === 'bonk' || (e.type === 'hit' && e.impact > 3))) this.knocks = Math.max(1, this.knocks);
    void vx0; void vz0;
    // doors fold, the body kneels while they are open
    this.doors = damp(this.doors, this.doorsWant, 7, dt);
    this.kneel = damp(this.kneel, this.doorsWant * 0.15, 5, dt);
    this.model.parts.doorFront.rotation.y = -this.doors * 1.4; this.model.parts.doorMid.rotation.y = -this.doors * 1.4;
    this.body.position.y = this.heave - this.kneel;
  }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
    for (const t of this.model.textures) t.dispose();
  }
}
