// A getaway route: a lane-centred line through the city and how fast a villain can take each part of it.
// Villains slow down to `turn` m/s in corners, brake before them and speed up after them, and cruise at most at
// `cruise` in between. The speed profile is worked out once, so the time left to the bridge (the ETA on the map) is
// exact, and the same numbers drive the villain and the feasibility bot in tools/checks/m6.js.
// REQUEST(WP-E): ai.AIDriver({ mode: 'route' }) with eta() should replace this.
import { ax, sz } from '../../world.js';
import { lane } from '../m4-transport/gps.js';

const STEP = 1;          // metres between samples of the speed profile
const ACC = 3, DEC = 4;  // m/s² speeding up after a corner, braking before one
const START = 2;         // m/s the villain "starts" at (a standing start would never move)

export const node = ([a, s]) => ({ x: ax(a), z: sz(s) });

export class Route {
  // pts: the line to follow [{x, z}, …]; turn: corner speed
  constructor(pts, turn = 5) {
    this.pts = pts; this.turn = turn;
    this.cum = [0];
    for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
    this.length = this.cum[this.cum.length - 1];
    // corners: where the line bends; the points of one rounded corner are taken together
    const raw = [];
    for (let i = 1; i + 1 < pts.length; i++) {
      const a = Math.atan2(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z), b = Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
      const d = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)));
      if (d > 0.12) raw.push({ s: this.cum[i], d });
    }
    this.corners = [];
    for (const c of raw) {
      const last = this.corners[this.corners.length - 1];
      if (last && c.s - last.s1 < 12) { last.s1 = c.s; last.d += c.d; } else this.corners.push({ s0: c.s, s1: c.s, d: c.d });
    }
    for (const c of this.corners) c.s = (c.s0 + c.s1) / 2;
    this.corners = this.corners.filter((c) => c.d > 0.5); // gentle bends (lane joins) don't need slowing for
    // the speed limit at every sample: corners and the standing start
    const n = Math.ceil(this.length / STEP) + 1;
    this.lim = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const s = k * STEP;
      let v = Math.sqrt(START * START + 2 * ACC * s);
      for (const c of this.corners) {
        const vc = this.turn;
        if (s <= c.s0) v = Math.min(v, Math.sqrt(vc * vc + 2 * DEC * (c.s0 - s)));
        else if (s <= c.s1) v = Math.min(v, vc);
        else v = Math.min(v, Math.sqrt(vc * vc + 2 * ACC * (s - c.s1)));
      }
      this.lim[k] = v;
    }
    this._times = new Map();
  }

  // speed limit at distance s along the route
  limit(s) { const k = Math.max(0, Math.min(this.lim.length - 1, Math.round(s / STEP))); return this.lim[k]; }

  // seconds from s to the end at this cruising speed (cached per speed)
  timeLeft(s, cruise) {
    let t = this._times.get(cruise);
    if (!t) {
      t = new Float32Array(this.lim.length);
      for (let k = this.lim.length - 2; k >= 0; k--) t[k] = t[k + 1] + STEP / Math.min(cruise, (this.lim[k] + this.lim[k + 1]) / 2);
      this._times.set(cruise, t);
    }
    const f = Math.max(0, Math.min(this.lim.length - 1, s / STEP)), k = Math.floor(f), u = f - k;
    return k + 1 < t.length ? t[k] * (1 - u) + t[k + 1] * u : 0;
  }

  // the point at s: { x, z, yaw } (yaw along the line)
  at(s, out = {}) {
    const P = this.pts, C = this.cum;
    s = Math.max(0, Math.min(this.length, s));
    let lo = 0, hi = C.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (C[m] <= s) lo = m; else hi = m; }
    const a = P[lo], b = P[hi], l = C[hi] - C[lo] || 1, u = (s - C[lo]) / l;
    out.x = a.x + (b.x - a.x) * u; out.z = a.z + (b.z - a.z) * u; out.yaw = Math.atan2(b.x - a.x, b.z - a.z);
    return out;
  }

  // the line from s on, for `ahead` metres (the dotted red line on the map)
  slice(s, ahead) {
    const out = [this.at(s, {})], end = Math.min(this.length, s + ahead);
    for (let i = 0; i < this.pts.length; i++) if (this.cum[i] > s && this.cum[i] < end) out.push(this.pts[i]);
    out.push(this.at(end, {}));
    return out;
  }

  // nearest distance along the route to a point (searches the whole line)
  project(x, z) {
    let best = 0, bd = Infinity;
    for (let i = 0; i + 1 < this.pts.length; i++) {
      const a = this.pts[i], b = this.pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)), d = Math.hypot(a.x + dx * t - x, a.z + dz * t - z);
      if (d < bd) { bd = d; best = this.cum[i] + t * Math.sqrt(l2); }
    }
    return { s: best, d: bd };
  }
}

// A road route: out of the prison yard, through the gate, then along crossings [[a, s], …] in the right-hand lane,
// ending at `end` {x, z} (a bridge gate).
export function roadRoute(start, gate, nodes, end, turn) {
  const centre = [{ x: gate.x, z: sz(1) }, ...nodes.map(node), end];
  const lanePts = lane(centre);
  // straight down the middle of the gate, then a gentle swing into the eastbound lane of street 1
  const first = lanePts[0];
  const pts = [start, { x: gate.x, z: gate.z - 2 }, { x: gate.x + 1.2, z: first.z - 4 }, { x: gate.x + 5, z: first.z }, ...lanePts.filter((p) => p.x > gate.x + 6 || Math.abs(p.z - first.z) > 1)];
  return new Route(pts, turn);
}
