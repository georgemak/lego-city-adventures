// The road network as a graph of intersections, for road distances (fare timers, picking stops) and the
// suggested route on the minimap. Avenues 4–5 and streets 6–9 stop at the park.
// REQUEST(WP-E): this is a small local version of city/roads.js; switch to it once it exists.
import { ax, sz, NX, NZ } from '../../world.js';
import { clamp } from '../../util.js';

const NA = NX + 1, NS = NZ + 1, N = NA * NS; // 10 avenues, 22 streets
const parkAve = (a) => a === 4 || a === 5, parkSt = (s) => s >= 6 && s <= 9;
const id = (a, s) => a * NS + s;
// road between (a, s) and (a, s + 1) along avenue a / between (a, s) and (a + 1, s) along street s
export const aveEdge = (a, s) => a >= 0 && a < NA && s >= 0 && s < NS - 1 && !(parkAve(a) && s >= 5 && s <= 9);
export const stEdge = (a, s) => a >= 0 && a < NA - 1 && s >= 0 && s < NS && !(parkSt(s) && a >= 3 && a <= 5);
export const nodeOk = (a, s) => a >= 0 && a < NA && s >= 0 && s < NS && !(parkAve(a) && parkSt(s));

// the intersection box (20 × 20 m) a point is in, or null
export function crossingAt(x, z) {
  const a = Math.round((x - ax(0)) / 84), s = Math.round((z - sz(0)) / 84);
  return nodeOk(a, s) && Math.abs(x - ax(a)) < 10 && Math.abs(z - sz(s)) < 10 ? { a, s } : null;
}

// where a point joins the network: the nearest piece of road centre line and the two intersections at its ends
function attach(x, z) {
  let best = null, bd = Infinity;
  for (let a = 0; a < NA; a++) for (let s = 0; s < NS - 1; s++) {
    if (!aveEdge(a, s)) continue;
    const zc = clamp(z, sz(s), sz(s + 1)), d = Math.hypot(x - ax(a), z - zc);
    if (d < bd) { bd = d; best = { kind: 'a', a, s, px: ax(a), pz: zc }; }
  }
  for (let s = 0; s < NS; s++) for (let a = 0; a < NA - 1; a++) {
    if (!stEdge(a, s)) continue;
    const xc = clamp(x, ax(a), ax(a + 1)), d = Math.hypot(x - xc, z - sz(s));
    if (d < bd) { bd = d; best = { kind: 's', a, s, px: xc, pz: sz(s) }; }
  }
  const b = best;
  return b.kind === 'a'
    ? { x, z, px: b.px, pz: b.pz, perp: bd, seg: `a${b.a}:${b.s}`, along: b.pz, ends: [{ n: id(b.a, b.s), d: b.pz - sz(b.s) }, { n: id(b.a, b.s + 1), d: sz(b.s + 1) - b.pz }] }
    : { x, z, px: b.px, pz: b.pz, perp: bd, seg: `s${b.s}:${b.a}`, along: b.px, ends: [{ n: id(b.a, b.s), d: b.px - ax(b.a) }, { n: id(b.a + 1, b.s), d: ax(b.a + 1) - b.px }] };
}

function neighbours(n, f) {
  const a = (n / NS) | 0, s = n % NS;
  if (aveEdge(a, s)) f(id(a, s + 1));
  if (aveEdge(a, s - 1)) f(id(a, s - 1));
  if (stEdge(a, s)) f(id(a + 1, s));
  if (stEdge(a - 1, s)) f(id(a - 1, s));
}

function dijkstra(sources) {
  const dist = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  for (const [n, d] of sources) if (d < dist[n]) dist[n] = d;
  for (;;) {
    let u = -1, du = Infinity;
    for (let i = 0; i < N; i++) if (!done[i] && dist[i] < du) { du = dist[i]; u = i; }
    if (u < 0) break;
    done[u] = 1;
    neighbours(u, (v) => { const dv = du + 84; if (dv < dist[v]) { dist[v] = dv; prev[v] = u; } });
  }
  return { dist, prev };
}

const nodePos = (n) => ({ x: ax((n / NS) | 0), z: sz(n % NS) });

// Distances and routes from one point to anywhere: one search, then cheap lookups.
export function field(fx, fz) {
  const A = attach(fx, fz);
  const { dist, prev } = dijkstra(A.ends.map((e) => [e.n, A.perp + e.d]));
  const direct = (B) => (A.seg === B.seg ? A.perp + B.perp + Math.abs(A.along - B.along) : Infinity);
  const bestEnd = (B) => {
    let end = null, d = Infinity;
    for (const e of B.ends) { const v = dist[e.n] + e.d + B.perp; if (v < d) { d = v; end = e; } }
    return { end, d };
  };
  return {
    distTo(x, z) { const B = attach(x, z); return Math.min(direct(B), bestEnd(B).d); },
    // points along road centre lines: from → onto the road → intersections → off the road → to
    pathTo(x, z) {
      const B = attach(x, z), { end, d } = bestEnd(B), pts = [{ x: fx, z: fz }, { x: A.px, z: A.pz }];
      if (direct(B) <= d) return pts.concat([{ x: B.px, z: B.pz }, { x, z }]);
      const chain = [];
      for (let n = end.n; n >= 0; n = prev[n]) chain.push(nodePos(n));
      return pts.concat(chain.reverse(), [{ x: B.px, z: B.pz }, { x, z }]);
    },
  };
}

export const roadDistance = (a, b) => field(a.x, a.z).distTo(b.x, b.z);
