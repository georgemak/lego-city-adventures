// The rules of the road for the city lap: red lights, staying off the pavement, not bumping into things, and the
// 30 zone by the park. It reads the city's one traffic-light cycle (props.phase, 16 s): avenues (north–south) are
// green 0–7, yellow 7–8, red 8–16; streets (east–west) red 0–8, green 8–15, yellow 15–16.
// REQUEST(WP-E): this is the core of src/city/rules.js (TrafficRules); lift it there for M2, M3, M4 and M6.
import { ax, sz, NX, NZ, CELL } from '../../world.js';

export const lightFor = (phase, axis) => (axis === 'a' ? (phase < 7 ? 'G' : phase < 8 ? 'Y' : 'R') : phase < 8 ? 'R' : phase < 15 ? 'G' : 'Y');
// the park covers these crossings: avenues 4–5 meet streets 6–9 nowhere
export const crossingExists = (a, s) => a >= 0 && a <= NX && s >= 0 && s <= NZ && !((a === 4 || a === 5) && s >= 6 && s <= 9);
// the phase that starts each axis's yellow, and the one that makes it red with most of the red still to come
export const YELLOW_AT = { a: 7, s: 15 }, RED_AT = { a: 9, s: 1 };

const HALF = 10; // a crossing is the 20 × 20 m square where the roads meet

export class CityRules {
  // tol: how far (m) the front may poke into the crossing on red before it counts
  // zone: { x0, x1, z0, z1, limit } speed limit in m/s; skip(x, z): places that are not "the pavement" (the school yard)
  constructor(game, { tol = 1.5, zone = null, skip = null } = {}) {
    this.game = game; this.tol = tol; this.zone = zone; this.skip = skip;
    this.inKey = null; this.paveT = 0; this.roadT = 0; this.paved = false; this.crashCd = 0; this.overT = 0; this.speedCd = 0;
    this.events = [];
  }

  reset() { this.inKey = null; this.paveT = this.roadT = this.overT = 0; this.paved = false; this.crashCd = this.speedCd = 0; }

  inZone(x, z) { const Z = this.zone; return !!Z && x > Z.x0 && x < Z.x1 && z > Z.z0 && z < Z.z1; }

  update(dt) {
    const g = this.game, car = g.car, p = car.pos, ev = this.events; ev.length = 0;
    const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw), speed = Math.hypot(car.vel.x, car.vel.z);

    // red lights: the front of the car entering a crossing while the light for its direction is red
    const sgn = car.speed >= 0 ? 1 : -1, frx = p.x + fx * 2.0 * sgn, frz = p.z + fz * 2.0 * sgn;
    const a = Math.round((frx - ax(0)) / CELL), s = Math.round((frz - sz(0)) / CELL);
    let key = null;
    if (crossingExists(a, s)) {
      // which light applies: the way the car points when it is clearly driving along a road (so cutting the corner
      // over the pavement still counts), else the edge it comes in through (north/south edge = the avenue's light)
      const cx = ax(a), cz = sz(s), dx = Math.abs(frx - cx), dz = Math.abs(frz - cz);
      const axis = Math.abs(fz) > 0.85 ? 'a' : Math.abs(fx) > 0.85 ? 's' : dz > dx ? 'a' : 's';
      const along = axis === 'a' ? dz : dx, side = axis === 'a' ? dx : dz;
      if (along < HALF - this.tol && side < HALF) {
        key = a + ',' + s;
        if (key !== this.inKey && speed > 2 && lightFor(g.props.phase, axis) === 'R') ev.push({ type: 'redLight', a, s });
      } else if (this.inKey === a + ',' + s && along < HALF + 1 && side < HALF + 1) key = this.inKey; // still at the edge: no re-entry
    }
    this.inKey = key;

    // the pavement (not the crossings, not the school yard): more than half a second counts once
    const onPave = g.world.groundHeight(p.x, p.z) > 0.1 && !(this.skip && this.skip(p.x, p.z));
    if (onPave) { this.paveT += dt; this.roadT = 0; if (this.paveT > 0.5 && !this.paved) { this.paved = true; ev.push({ type: 'pavement' }); } }
    else { this.roadT += dt; if (this.roadT > 1) { this.paved = false; this.paveT = 0; } }

    // crashes: hitting a wall or a car
    this.crashCd -= dt;
    for (const e of car.events) {
      if ((e.type === 'bonk' || e.type === 'hit') && e.impact > 3 && this.crashCd <= 0) { this.crashCd = 2; ev.push({ type: 'crash', what: e.what || 'wall' }); }
    }

    // the speed limit zone
    this.speedCd -= dt;
    if (this.inZone(p.x, p.z) && speed > this.zone.limit) { this.overT += dt; if (this.overT > 1 && this.speedCd <= 0) { this.speedCd = 5; ev.push({ type: 'speeding' }); } }
    else this.overT = 0;
    return ev;
  }

  // the light the car is driving towards (within 60 m): { state, dist (to the stop line), a, s, axis }
  ahead() {
    const g = this.game, car = g.car, p = car.pos, fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
    const axis = Math.abs(fz) >= Math.abs(fx) ? 'a' : 's';
    let best = null;
    if (axis === 'a') {
      const a = Math.round((p.x - ax(0)) / CELL), dir = Math.sign(fz);
      if (Math.abs(p.x - ax(a)) > HALF) return null;
      for (let s = 0; s <= NZ; s++) { const rel = (sz(s) - p.z) * dir; if (rel > HALF - 1 && rel < 75 && crossingExists(a, s) && (!best || rel < best.rel)) best = { a, s, rel }; }
    } else {
      const s = Math.round((p.z - sz(0)) / CELL), dir = Math.sign(fx);
      if (Math.abs(p.z - sz(s)) > HALF) return null;
      for (let a = 0; a <= NX; a++) { const rel = (ax(a) - p.x) * dir; if (rel > HALF - 1 && rel < 75 && crossingExists(a, s) && (!best || rel < best.rel)) best = { a, s, rel }; }
    }
    if (!best) return null;
    const dist = best.rel - HALF - 2.2;
    return dist > 60 ? null : { state: lightFor(g.props.phase, axis), dist, a: best.a, s: best.s, axis };
  }
}
