// The police boat of Harbour Patrol (adventures/missions/14-harbour-patrol.md): Mission 10's boat model, driven like the
// hero's car on a flat sea. W pulls hardest from rest, S brakes and backs up, A/D steer, but the nose answers more
// lazily, the turns are about twice as wide, the tail drifts out in a turn and the hull bobs. It floats at WATER_Y.
// Land stops it wherever the ground is above the water (the shore, the causeway, Prison Island, the mission's pier),
// and so do walls in the water (the jetty, bridge piers) and floating things (buoys, boats, the shark): a soft bump.
// It works like a car for the rest of the game (player.enterCar / exitCar, seat, exitSpot, pushOut, vel, yaw …).
import * as THREE from 'three';
import { clamp, damp } from '../../util.js';
import { HW, HL, SHORE, WATER_Y } from '../../world.js';
import { boatModel } from '../m10-breakout/fugitives.js';
import { flashPoliceLights } from '../../vehicles/models/police-car.js';

const TOP = 16, PULL = 8, BRAKE = 9, BACK = 5;   // m/s and m/s²: the car's curve, a bit over half as fast
const TURN = 1.5, ANSWER = 5;                     // rad/s at full lock, how fast the nose answers (the car: 2.6 and 12)
const GRIP = 3.5;                                 // how fast a sideways slide dies away (the car: 12), so it drifts
const BOUNCE = 0.35;                              // how much of a bump's speed comes back
const HULL = [[2.2, 1.15], [0.3, 1.3], [-1.7, 1.2]]; // collision circles along the keel: [ahead of the middle, radius]
const _c = new THREE.Vector3(), _e = new THREE.Euler(), _v = new THREE.Vector3();

// Everything that stands above the water: the island with its promenade, and the extra land (Prison Island, the
// causeway) that World.groundHeight also counts. `extra`: more boxes {x0, z0, x1, z1} (the mission's pier).
export function landRects(world, extra = []) { return [{ x0: -HW - SHORE, z0: -HL - SHORE, x1: HW + SHORE, z1: HL + SHORE }, ...world.lands, ...extra]; }

// Push a circle (centre p, radius r) out of the land boxes; returns the push as { x, z } (0, 0 when it was clear).
export function offLand(p, r, rects, out = { x: 0, z: 0 }) {
  out.x = out.z = 0;
  for (const b of rects) {
    const qx = clamp(p.x, b.x0, b.x1), qz = clamp(p.z, b.z0, b.z1), dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    let nx = 0, nz = 0, push;
    if (d2 > 1e-9) { const d = Math.sqrt(d2); nx = dx / d; nz = dz / d; push = r - d; }
    else { // the middle is on land: out the nearest side
      const m = Math.min(p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z);
      if (m === p.x - b.x0) nx = -1; else if (m === b.x1 - p.x) nx = 1; else if (m === p.z - b.z0) nz = -1; else nz = 1;
      push = m + r;
    }
    p.x += nx * push; p.z += nz * push; out.x += nx * push; out.z += nz * push;
  }
  return out;
}

export class PoliceBoat {
  constructor(game, { x, z, yaw = 0 }) {
    this.game = game; this.world = game.world; this.fx = game.fx; this.audio = game.audio;
    this.model = boatModel(0xf6f8fb, 0x0055bf, true); this.root = this.model.root; game.scene.add(this.root);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.events = [];
    this.label = 'police boat'; this.verb = 'drive'; this.mapIcon = '🚤'; this.keys = '';
    this.noExitText = 'Stay in the boat! You can hop out at the jetty.';
    this.rects = landRects(game.world); // the mission adds its pier
    this.obstacles = [];  // floating things to bump: { x, z, r, what, own } (own: the mission shows the bump itself)
    this.dock = null;     // { x, y, z }: the jetty spot to hop out to
    this.load = 0;        // 1 = towing: slower to speed up, lower top speed
    this.lights = false;  // the light bar flashing
    this.driven = false;
    this.place(x, z, yaw);
  }

  place(x, z, yaw = 0) {
    this.pos.set(x, WATER_Y, z); this.vel.set(0, 0, 0); this.yaw = yaw;
    this.speed = this.steer = this.yawRate = this.slip = this.pitch = this.roll = this.bob = 0;
    this.t = 0; this.bumpT = 0; this.wakeT = 0; this.turbo = false; this.events.length = 0;
    this._place();
  }

  inReach(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 6.5 && Math.abs(p.y - this.pos.y) < 4; }
  get atDock() { const d = this.dock; return !!d && Math.hypot(d.x - this.pos.x, d.z - this.pos.z) < 9; }
  noExit() { return !this.atDock; }
  seat(out) { return out.set(0, 0.15, -0.1).applyQuaternion(this.root.quaternion).add(this.root.position); }
  exitSpot(out) { const d = this.dock; return d ? out.set(d.x, d.y, d.z) : out.set(this.pos.x, this.pos.y + 2.5, this.pos.z); }
  // a point on the boat, in the world (x left, y up, z forward)
  point(x, y, z, out) { return this.root.localToWorld(out.set(x, y, z)); }
  // keep figures out of the hull
  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ly = c.y - p.y;
    const qx = clamp(lx, -1.15, 1.15), qz = clamp(lz, -2.6, 3.3), qy = clamp(ly, 0, 2.2);
    if ((lx - qx) ** 2 + (ly - qy) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz;
    if (1.15 + r - Math.abs(lx) < 2.9 + r - Math.abs(lz)) ox = (lx < 0 ? -1 : 1) * (1.15 + r); else oz = lz < 0 ? -2.6 - r : 3.3 + r;
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { kind: 'vehicle' };
  }

  update(dt, input) {
    const drive = this.driven && input ? input : null, ev = this.events; ev.length = 0;
    this.t += dt; this.bumpT -= dt;
    const thr = drive ? drive.moveY : 0, top = TOP * (1 - 0.38 * this.load), pull = PULL * (1 - 0.55 * this.load);
    // the velocity split into along the nose (s) and sideways (vs), as in the car
    const fx0 = Math.sin(this.yaw), fz0 = Math.cos(this.yaw);
    let s = this.vel.x * fx0 + this.vel.z * fz0, vs = this.vel.x * fz0 - this.vel.z * fx0;
    if (thr > 0.05) s = s < top ? Math.min(top, s + thr * (s < 0 ? BRAKE : pull * (1 - 0.7 * clamp(s / top, 0, 1) ** 2)) * dt) : damp(s, top, 2, dt);
    else if (thr < -0.05) s = Math.max(-BACK, s + thr * (s > 0 ? BRAKE : 3) * dt);
    else s = damp(s, 0, (drive ? 0.5 : 1.2) + this.load * 0.8, dt); // the water slows it, a boat on tow even more
    // steering: lazier than the car, and only with way on
    this.steer = damp(this.steer, drive ? drive.moveX : 0, 6, dt);
    const want = -this.steer * TURN * clamp(Math.abs(s) / 4, 0, 1) * Math.sign(s) / (1 + Math.abs(s) / 40);
    this.yawRate = damp(this.yawRate, want, ANSWER, dt); this.yaw += this.yawRate * dt;
    // it still moves the old way: turn that into along/sideways for the new heading; the water lets the slide go slowly
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let vx = fx0 * s + fz0 * vs, vz = fz0 * s - fx0 * vs;
    s = vx * fx + vz * fz; vs = damp(vx * fz - vz * fx, 0, GRIP, dt);
    vx = fx * s + fz * vs; vz = fz * s - fx * vs;
    const p = this.pos; p.x += vx * dt; p.z += vz * dt;
    // land, walls and floating things push the hull back out
    for (const [k, r] of HULL) {
      const cx = p.x + fx * k, cz = p.z + fz * k;
      _c.set(cx, 0, cz); const o = offLand(_c, r, this.rects);
      if (o.x || o.z) { p.x += o.x; p.z += o.z; [vx, vz] = this._bump(vx, vz, o.x, o.z, 'land'); }
      _c.set(p.x + fx * k, WATER_Y + 1.8, p.z + fz * k); const ox = _c.x, oz = _c.z, w = this.world.collideSphere(_c, r);
      if (w.wall) { p.x += _c.x - ox; p.z += _c.z - oz; [vx, vz] = this._bump(vx, vz, w.nx, w.nz, 'wall'); }
      for (const ob of this.obstacles) {
        const qx = p.x + fx * k, qz = p.z + fz * k, dx = qx - ob.x, dz = qz - ob.z, d = Math.hypot(dx, dz), m = ob.r + r;
        if (d >= m || d < 1e-6) continue;
        p.x += (dx / d) * (m - d); p.z += (dz / d) * (m - d);
        [vx, vz] = this._bump(vx, vz, dx, dz, ob.what, ob);
      }
    }
    this.vel.set(vx, 0, vz); this.speed = fx * vx + fz * vz; this.slip = fz * vx - fx * vz;
    // looks: the nose lifts with speed, it leans into turns, and it bobs on the waves
    this.pitch = damp(this.pitch, -clamp(this.speed / TOP, -0.3, 1) * 0.07 + Math.sin(this.t * 1.7) * 0.02, 3, dt);
    this.roll = damp(this.roll, clamp(-this.yawRate * this.speed * 0.012, -0.16, 0.16) + Math.sin(this.t * 1.3) * 0.025, 3, dt);
    this.bob = Math.sin(this.t * 2.1) * 0.06 + Math.sin(this.t * 3.3) * 0.025;
    // the wake: foam off the stern and a little spray off the bow
    const sp = Math.abs(this.speed);
    if (sp > 3 && (this.wakeT -= dt) <= 0) {
      this.wakeT = 0.09 - Math.min(sp, 16) * 0.003;
      this.fx.burst(_v.set(p.x - fx * 2.8, WATER_Y + 0.2, p.z - fz * 2.8), 2, { colors: [0xffffff, 0xd8f0ff], speed: 1.5, up: 1.5, grav: 6, life: 0.7, size: 0.6, grow: 1.4 });
      if (sp > 8) for (const sd of [-1, 1]) this.fx.burst(_v.set(p.x + fx * 2.6 + fz * sd * 1.1, WATER_Y + 0.4, p.z + fz * 2.6 - fx * sd * 1.1), 1, { colors: [0xffffff], speed: 3, up: 3, grav: 14, life: 0.5, size: 0.35 });
    }
    flashPoliceLights(this.model, this.lights, this.t);
    this._place();
  }

  // a soft bounce off whatever pushed us along (nx, nz)
  _bump(vx, vz, nx, nz, what, ob = null) {
    const n = Math.hypot(nx, nz); if (n < 1e-6) return [vx, vz];
    nx /= n; nz /= n;
    const vn = vx * nx + vz * nz; if (vn >= 0) return [vx, vz];
    vx -= (1 + BOUNCE) * vn * nx; vz -= (1 + BOUNCE) * vn * nz;
    const impact = -vn;
    if (impact > 1.5) {
      this.events.push({ type: 'bump', what, impact, ob });
      if (!(ob && ob.own) && this.bumpT <= 0 && impact > 3) {
        this.bumpT = 0.6; this.fx.shake = Math.max(this.fx.shake, 0.2);
        this.fx.splash(_v.set(this.pos.x - nx * 2, WATER_Y + 0.2, this.pos.z - nz * 2), 14);
        this.fx.pop('BUMP!', _v.set(this.pos.x, this.pos.y + 4, this.pos.z), '#7fd4ff', 2.6); this.audio.land(false);
      }
    }
    return [vx, vz];
  }

  _place() {
    const p = this.pos;
    this.root.position.set(p.x, WATER_Y + 0.05 + this.bob, p.z);
    _e.set(this.pitch, this.yaw, this.roll, 'YXZ'); this.root.quaternion.setFromEuler(_e);
    this.root.updateMatrixWorld(true);
  }

  dispose() { this.game.scene.remove(this.root); }
}
