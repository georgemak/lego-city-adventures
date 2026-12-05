// AI drivers for Mission 5: the prisoner van on its way to the prison and the police patrol cars. A car follows a path
// (a line of points in the right-hand lane) by steering at a point a little ahead of itself, slows for corners, stops
// at red lights, keeps its distance behind traffic, and can chase a target along the roads. It moves on its own (no
// tyre physics) but is kept out of walls, and traffic waits behind it.
// REQUEST(WP-E): city/ai.js (AIDriver route / patrol / chase) and roads.polyline should replace this file.
import * as THREE from 'three';
import { ax, sz } from '../../world.js';
import { clamp, damp, angleDiff } from '../../util.js';
import { lightFor } from '../m1-driving/rules.js';
import { crossingAt, field } from '../m2-taxi/roads.js';
import { lane } from '../m4-transport/gps.js';

const LANE = 4.6, ROUND = 7;
const _c = new THREE.Vector3();

// crossings [[avenue, street], …] → road centre points
export const nodes = (list) => list.map(([a, s]) => ({ x: ax(a), z: sz(s) }));

// A closed loop of crossings → lane points all the way round, every corner rounded (same shape as gps.lane()).
export function loopLane(list) {
  const p = nodes(list), n = p.length, out = [];
  for (let i = 0; i < n; i++) {
    const q = p[i], pa = p[(i + n - 1) % n], pb = p[(i + 1) % n];
    const da = Math.hypot(q.x - pa.x, q.z - pa.z), db = Math.hypot(pb.x - q.x, pb.z - q.z);
    const a = { x: (q.x - pa.x) / da, z: (q.z - pa.z) / da }, b = { x: (pb.x - q.x) / db, z: (pb.z - q.z) / db };
    const ra = { x: -a.z * LANE, z: a.x * LANE }, rb = { x: -b.z * LANE, z: b.x * LANE };
    if (Math.abs(a.x * b.z - a.z * b.x) < 0.5) { out.push({ x: q.x + ra.x, z: q.z + ra.z }); continue; }
    const c = { x: q.x + ra.x + rb.x, z: q.z + ra.z + rb.z }, k = Math.min(ROUND, da / 2, db / 2);
    for (let m = 0; m <= 4; m++) {
      const t = m / 4, u = 1 - t, w0 = u * u, w1 = 2 * u * t, w2 = t * t;
      out.push({ x: (c.x - a.x * k) * w0 + c.x * w1 + (c.x + b.x * k) * w2, z: (c.z - a.z * k) * w0 + c.z * w1 + (c.z + b.z * k) * w2 });
    }
  }
  return out;
}

// A way to drive: points, their distance along the way, where it bends, and the crossings it goes through.
export class Path {
  constructor(points, loop = false) {
    const p = points.filter((q, i) => !i || Math.hypot(q.x - points[i - 1].x, q.z - points[i - 1].z) > 0.3).map((q) => ({ x: q.x, z: q.z }));
    if (loop) p.push({ ...p[0] });
    this.pts = p; this.loop = loop; this.cum = [0];
    for (let i = 1; i < p.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z));
    this.len = this.cum[this.cum.length - 1] || 0.001;
    // bends: where the heading changes, slow down
    this.bends = [];
    for (let i = 1; i + 1 < p.length; i++) {
      const h0 = Math.atan2(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z), h1 = Math.atan2(p[i + 1].x - p[i].x, p[i + 1].z - p[i].z);
      const turn = Math.abs(angleDiff(h0, h1));
      if (turn > 0.1) this.bends.push({ s: this.cum[i], turn });
    }
    // crossings: where the way goes into a 20 × 20 m crossing box, and which light (avenue / street) applies there
    this.crossings = [];
    let was = null;
    for (let s = 0; s <= this.len; s += 1) {
      const q = this.at(s), c = crossingAt(q.x, q.z), key = c && c.a + ',' + c.s;
      if (key && key !== was && s > 0) { // (starting inside a crossing: a loop meets it again at its end)
        const b = this.at(s - 3), d = this.at(s);
        this.crossings.push({ s, a: c.a, st: c.s, axis: Math.abs(d.z - b.z) >= Math.abs(d.x - b.x) ? 'a' : 's' });
      }
      was = key;
    }
  }

  wrap(s) { return this.loop ? ((s % this.len) + this.len) % this.len : clamp(s, 0, this.len); }
  // the point s metres along (and the segment it is on)
  at(s, out = {}) {
    s = this.wrap(s);
    const c = this.cum, p = this.pts;
    let lo = 0, hi = c.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= s) lo = m; else hi = m; }
    const a = p[lo], b = p[hi] || a, l = c[hi] - c[lo] || 1, t = clamp((s - c[lo]) / l, 0, 1);
    out.x = a.x + (b.x - a.x) * t; out.z = a.z + (b.z - a.z) * t; out.dx = (b.x - a.x) / l; out.dz = (b.z - a.z) / l;
    return out;
  }
  // nearest place on the way: { s, d }; near: search around this distance only (so loops and crossings don't confuse it)
  project(x, z, near = null) {
    const c = this.cum, p = this.pts, from = near == null ? 0 : near - 30, span = 90;
    let best = { s: 0, d: Infinity };
    for (let i = 0; i + 1 < p.length; i++) {
      if (near != null) {
        if (this.loop) { const r0 = this.wrap(c[i] - from); if (r0 > span && r0 + (c[i + 1] - c[i]) < this.len) continue; }
        else if (c[i + 1] < from || c[i] > from + span) continue;
      }
      const a = p[i], b = p[i + 1], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1;
      const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / l2, 0, 1), d = Math.hypot(a.x + dx * t - x, a.z + dz * t - z);
      if (d < best.d) best = { s: c[i] + t * (c[i + 1] - c[i]), d };
    }
    if (near != null && best.d > 25) return this.project(x, z); // moved far (a restart): look everywhere
    return best;
  }
  // how far ahead of s a place at distance t along is (going round a loop)
  ahead(s, t) { return this.loop ? this.wrap(t - s) : t - s; }
}

// From where a car is to a place, along the roads (centre lines with a lane offset), as a Path.
export function roadPath(from, to) {
  const way = field(from.x, from.z).pathTo(to.x, to.z);
  const mid = lane(way.slice(1, -1));
  return new Path([{ x: from.x, z: from.z }, ...mid, { x: to.x, z: to.z }]);
}

export class AiCar {
  // model: { root, wheels, lights }; half: the solid box [half width, half length]
  constructor(game, model, { half = [1, 2.3], radius = 1.2, blob = [1.5, 2.6] } = {}) {
    this.game = game; this.model = model; this.root = model.root; this.half = half; this.radius = radius;
    game.scene.add(this.root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(blob[0], blob[1], 1); this.blob.renderOrder = 2; game.scene.add(this.blob);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.yaw = 0; this.speed = 0;
    this.path = null; this.s = 0; this.off = 0; this.cruise = 12; this.turnSpeed = 6; this.lights = true;
    this.swerve = 0;        // metres to the side of the way (the van dodging about)
    this.stopped = false;   // brakes to a standstill and stays there
    this.stun = 0;          // seconds of backing off after bumping into something
    this.avoid = [];        // other things to keep a gap behind: objects with pos
    this.target = null;     // chase: something with pos (and vel)
    this.done = false; this.waiting = false; this.flashT = 0; this.flash = false; this.lastLight = null;
  }

  place(x, z, yaw) { this.pos.set(x, this._ground(x, z), z); this.yaw = yaw; this.speed = 0; this.vel.set(0, 0, 0); this._put(); }
  _ground(x, z) { return Math.max(0, this.game.world.groundHeight(x, z)); }

  // drive along a path (patrol loops go round and round); s: where to join it, else the nearest point
  follow(path, { s = null, cruise = this.cruise, turnSpeed = this.turnSpeed, lights = true } = {}) {
    this.path = path; this.cruise = cruise; this.turnSpeed = turnSpeed; this.lights = lights; this.target = null; this.done = false;
    const pr = path.project(this.pos.x, this.pos.z);
    this.s = s == null ? pr.s : s; this.off = pr.d;
  }
  // chase something along the roads, straight at it when it is close and in sight
  chase(target, speed) { this.target = target; this.cruise = speed; this.turnSpeed = 9; this.lights = false; this.repathT = 0; this.done = false; this._repath(); }

  _repath() {
    const t = this.target.pos;
    this.path = roadPath(this.pos, t); this.s = 0; this.repathT = 1;
  }

  // can it see the target straight down the road: close and nothing solid in between
  _direct(t) {
    const dx = t.x - this.pos.x, dz = t.z - this.pos.z, d = Math.hypot(dx, dz);
    if (d > 36) return false;
    return this.game.world.rayDist(this.pos.x, 1.4, this.pos.z, dx / d, 0, dz / d, d) >= d - 1.2;
  }

  update(dt) {
    const P = this.path, w = this.game.world;
    this.stun -= dt;
    let carrot = null, lim = this.cruise;
    if (this.target) {
      if ((this.repathT -= dt) <= 0) this._repath();
      if (this._direct(this.target.pos)) carrot = { x: this.target.pos.x, z: this.target.pos.z };
    }
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    if (P) {
      const pr = P.project(this.pos.x, this.pos.z, this.s);
      this.s = pr.s; this.off = pr.d;
      if (!P.loop && P.len - this.s < 1.5 && !this.target) this.done = true;
      if (!carrot) {
        const look = clamp(this.speed * 0.45, 3.5, 9), q = P.at(this.s + look);
        carrot = { x: q.x - q.dz * this.swerve, z: q.z + q.dx * this.swerve };
      }
      // bends ahead: slow down to turnSpeed by the time we get there
      for (const b of P.bends) {
        const d = P.ahead(this.s, b.s);
        if (d > -2 && d < 40) lim = Math.min(lim, this.turnSpeed + Math.max(0, d) * 0.75 + (b.turn < 0.25 ? 3 : 0));
      }
      // red lights: stop 13 m before the middle of the crossing
      this.lastLight = null;
      if (this.lights) {
        let next = null, nd = 45;
        for (const c of P.crossings) { const d = P.ahead(this.s, c.s) - 3; if (d >= -0.6 && d < nd) { nd = d; next = c; } } // d: to the stop line
        if (next) {
          const st = lightFor(this.game.props.phase, next.axis), d = nd;
          this.lastLight = { st, d, a: next.a, s: next.st };
          if (st === 'R' || (st === 'Y' && d > (this.speed * this.speed) / 12)) lim = Math.min(lim, d < 0.4 ? 0 : Math.sqrt(2 * 5 * (d - 0.4)));
        }
      }
      if (!P.loop && !this.target) lim = Math.min(lim, Math.sqrt(2 * 4 * Math.max(0, P.len - this.s - 1)));
    } else lim = 0;
    // keep a gap behind traffic and anything else ahead in the lane
    const gapTo = (x, z, gap) => {
      const dx = x - this.pos.x, dz = z - this.pos.z, along = dx * fx + dz * fz;
      if (along <= 0 || along > 30) return;
      if (Math.abs(dx * fz - dz * fx) > 2.3) return;
      lim = Math.min(lim, Math.max(0, (along - gap) * 1.3));
    };
    for (const c of this.game.props.cars) if (Math.abs(c.x - this.pos.x) < 30 && Math.abs(c.z - this.pos.z) < 30) gapTo(c.x, c.z, 7.5);
    for (const o of this.avoid) if (o !== this && o.pos) gapTo(o.pos.x, o.pos.z, o.gap || 7.5);
    if (this.stopped || this.stun > 0) lim = 0;
    this.waiting = lim < 0.5 && this.speed < 0.5;
    this.speed = this.speed < lim ? Math.min(lim, this.speed + 5 * dt) : Math.max(lim, this.speed - (this.stopped ? 7 : 11) * dt);

    // steer at the carrot, as fast as a car can turn at this speed
    if (carrot && this.speed > 0.05) {
      const want = Math.atan2(carrot.x - this.pos.x, carrot.z - this.pos.z), rate = 1.2 + this.speed / 5;
      this.yaw += clamp(angleDiff(this.yaw, want), -rate * dt, rate * dt);
    }
    const nx = Math.sin(this.yaw), nz = Math.cos(this.yaw);
    this.vel.set(nx * this.speed, 0, nz * this.speed);
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    _c.set(this.pos.x, this.pos.y + 1.3, this.pos.z);
    const r = w.collideSphere(_c, this.radius);
    if (r.wall) { this.pos.x = _c.x; this.pos.z = _c.z; this.speed *= 1 - 2 * dt; }
    w.keepOnLand(this.pos, 2);
    this.pos.y = damp(this.pos.y, this._ground(this.pos.x, this.pos.z), 20, dt);
    for (const wh of this.model.wheels) wh.spin.rotation.x += (this.speed * dt) / (wh.r || 0.5);
    this._lights(dt);
    this._put();
  }

  // red and blue lamps: steady when off, flashing when on
  setFlash(on) { this.flash = on; this.flashT = 0; if (!on) this._lamps(false, false); }
  _lights(dt) {
    if (!this.flash || !this.model.lights) return;
    this.flashT += dt; const a = Math.floor(this.flashT * 5) % 2 === 0;
    this._lamps(a, !a);
  }
  _lamps(red, blue) {
    const L = this.model.lights; if (!L) return;
    L.red[0].color.set(red ? 0xff3030 : 0x4a1212); L.blue[0].color.set(blue ? 0x2f7bff : 0x122a5a);
  }

  _put() {
    this.root.position.copy(this.pos); this.root.rotation.set(0, this.yaw, 0);
    this.root.updateMatrixWorld(true);
    this.blob.position.set(this.pos.x, this.pos.y + 0.07, this.pos.z); this.blob.rotation.z = this.yaw;
  }

  // a point in the car's own space (z along the nose), on the ground
  local(x, z, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + x * c + z * s, this.pos.y, this.pos.z - x * s + z * c); }

  // push a sphere (centre c, radius r) out of the car's box; → { nx, nz } (the way it was pushed) or null
  pushOut(c, r) {
    const p = this.pos, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), dx = c.x - p.x, dz = c.z - p.z, [hw, hl] = this.half;
    const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
    const qx = clamp(lx, -hw, hw), qz = clamp(lz, -hl, hl);
    if ((lx - qx) ** 2 + (lz - qz) ** 2 >= r * r) return null;
    let ox = lx, oz = lz, nlx = 0, nlz = 0;
    if (hw + r - Math.abs(lx) < hl + r - Math.abs(lz)) { nlx = lx < 0 ? -1 : 1; ox = nlx * (hw + r); } else { nlz = lz < 0 ? -1 : 1; oz = nlz * (hl + r); }
    c.x = p.x + ox * cs + oz * sn; c.z = p.z - ox * sn + oz * cs;
    return { nx: nlx * cs + nlz * sn, nz: -nlx * sn + nlz * cs };
  }

  dispose() { this.game.scene.remove(this.root); this.game.scene.remove(this.blob); }
}

// Traffic waits behind our cars instead of driving through them: wraps props._updateCars while the mission runs
// (chain-safe; props.js itself stays as it is). REQUEST(WP-E): props.yieldTo / a shared AI-aware traffic.
export class TrafficGuard {
  constructor(game, cars) {
    this.props = game.props; this.cars = cars; this.held = [];
    const self = this, prev = this.props._updateCars;
    const fn = function (dt) { if (fn.on) self._before(); prev.call(this, dt); if (fn.on) self._after(); };
    fn.on = true; this.prev = prev; this.fn = fn; this.own = Object.prototype.hasOwnProperty.call(this.props, '_updateCars');
    this.props._updateCars = fn;
  }
  _before() {
    for (const c of this.props.cars) {
      const fx = c.L.vert ? 0 : c.dir, fz = c.L.vert ? c.dir : 0;
      for (const v of this.cars) {
        if (!v.root.parent) continue;
        const dx = v.pos.x - c.x, dz = v.pos.z - c.z;
        if (Math.abs(dx) > 16 || Math.abs(dz) > 16) continue;
        const along = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx);
        if (along <= 0 || along > 14 || side > 2.6) continue;
        this.held.push([c, c.max]); c.max = 0;
        if (along < 8) c.v = 0;
        break;
      }
    }
  }
  _after() { for (const [c, max] of this.held) c.max = max; this.held.length = 0; }
  dispose() {
    this.fn.on = false;
    if (this.props._updateCars === this.fn) { if (this.own) this.props._updateCars = this.prev; else delete this.props._updateCars; }
  }
}
