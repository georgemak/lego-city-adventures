// What counts as a bumpy ride for Rusty, and the siren. Each frame `events` lists what happened:
// { type: 'crash', speed } | { type: 'kerb' } (taken fast) | { type: 'redLight' } (no siren) | { type: 'sirenTooFast' } (over a red with it).
// REQUEST(WP-E): city/rules.js (sirenPass) and props.yieldTo should replace this; Mission 3 has the same siren rule.
import { ax, sz, CELL } from '../../world.js';
import { damp } from '../../util.js';
import { lightFor, crossingExists } from '../m1-driving/rules.js';

const HALF = 10;       // a crossing is the 20 × 20 m square where the roads meet
const FRONT = 2.6;     // the van's nose, ahead of its middle
const YIELD = 48;      // how far ahead the siren is heard

export class VanRules {
  constructor(game, van, { crashSpeed, kerbSpeed, sirenPass }) {
    this.game = game; this.van = van; this.crashSpeed = crashSpeed; this.kerbSpeed = kerbSpeed; this.sirenPass = sirenPass;
    this.events = []; this.reset();
  }
  // start again somewhere else: don't judge the crossing the van may be standing in
  reset() { this.inKey = 'start'; this.cd = 1; }

  update(dt) {
    const g = this.game, v = this.van, p = v.pos, ev = this.events; ev.length = 0;
    this.cd -= dt;
    const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw), speed = Math.hypot(v.vel.x, v.vel.z);

    // red lights: the nose entering a crossing while the light for its direction is red
    const dir = v.speed >= 0 ? 1 : -1, nx = p.x + fx * FRONT * dir, nz = p.z + fz * FRONT * dir;
    const a = Math.round((nx - ax(0)) / CELL), s = Math.round((nz - sz(0)) / CELL);
    let key = null;
    if (crossingExists(a, s)) {
      const dx = Math.abs(nx - ax(a)), dz = Math.abs(nz - sz(s));
      const axis = Math.abs(fz) > 0.85 ? 'a' : Math.abs(fx) > 0.85 ? 's' : dz > dx ? 'a' : 's';
      const along = axis === 'a' ? dz : dx, side = axis === 'a' ? dx : dz;
      if (along < HALF - 1.5 && side < HALF) {
        key = a + ',' + s;
        if (key !== this.inKey && this.inKey !== 'start' && speed > 2 && lightFor(g.props.phase, axis) === 'R') {
          if (!v.siren) ev.push({ type: 'redLight' });
          else if (speed > this.sirenPass) ev.push({ type: 'sirenTooFast' });
        }
      } else if (this.inKey === a + ',' + s && along < HALF + 1 && side < HALF + 1) key = this.inKey; // still at its edge
    }
    this.inKey = key;

    // crashes (into a wall, or driving into traffic) and kerbs taken fast; one accident counts once
    let hit = 0, kerb = false;
    for (const e of v.events) {
      if (e.type === 'bonk') hit = Math.max(hit, e.impact);
      else if (e.type === 'hit') hit = Math.max(hit, v.before);
      else if (e.type === 'land' || (e.type === 'kerb' && v.before > this.kerbSpeed)) kerb = true;
    }
    if (this.cd <= 0) {
      if (hit > this.crashSpeed) { ev.push({ type: 'crash', speed: hit }); this.cd = 2.5; }
      else if (kerb) { ev.push({ type: 'kerb' }); this.cd = 2.5; }
    }
    return ev;
  }

  // the light the van is driving towards (within 60 m): { state, dist (to the stop line), axis }
  ahead() {
    const p = this.van.pos, fx = Math.sin(this.van.yaw), fz = Math.cos(this.van.yaw), axis = Math.abs(fz) >= Math.abs(fx) ? 'a' : 's';
    let best = null;
    if (axis === 'a') {
      const a = Math.round((p.x - ax(0)) / CELL), d = Math.sign(fz);
      if (Math.abs(p.x - ax(a)) > HALF) return null;
      for (let s = 0; s <= 21; s++) { const rel = (sz(s) - p.z) * d; if (rel > HALF - 1 && rel < 75 && crossingExists(a, s) && (best == null || rel < best)) best = rel; }
    } else {
      const s = Math.round((p.z - sz(0)) / CELL), d = Math.sign(fx);
      if (Math.abs(p.z - sz(s)) > HALF) return null;
      for (let a = 0; a <= 9; a++) { const rel = (ax(a) - p.x) * d; if (rel > HALF - 1 && rel < 75 && crossingExists(a, s) && (best == null || rel < best)) best = rel; }
    }
    if (best == null) return null;
    const dist = best - HALF - FRONT;
    return dist > 60 ? null : { state: lightFor(this.game.props.phase, axis), dist, axis };
  }
}

// Traffic makes way for a siren: cars on the van's road pull over to the kerb and stop, cars about to cross in front of
// it wait. Call every frame while the siren is on, after props.update (the cars' own driving).
export function makeWay(game, van, dt) {
  const fx = Math.sin(van.yaw), fz = Math.cos(van.yaw), alongAve = Math.abs(fz) > Math.abs(fx);
  for (const c of game.props.cars) {
    const dx = c.x - van.pos.x, dz = c.z - van.pos.z;
    if (Math.abs(dx) > YIELD || Math.abs(dz) > YIELD) continue;
    const along = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx);
    if (along < -8 || along > YIELD) continue;
    if (c.L.vert === alongAve) {
      if (side > 14) continue;
      const kerb = (c.L.vert ? -c.dir : c.dir) * 8.2;
      c.lat = damp(c.lat, kerb, 12, dt); c.v = damp(c.v, 0, 16, dt); // stronger than their own driving, which pulls the other way
    } else if (side > 11 && side < 40) c.v = damp(c.v, 0, 16, dt); // not in the crossing yet: wait
  }
}

// The two-tone siren, and nothing at all where there is no sound.
export class SirenSound {
  constructor(audio) { this.audio = audio; this.t = 0; this.hi = false; }
  update(dt, on) {
    if (!on) { this.t = 0; return; }
    if ((this.t -= dt) > 0) return;
    this.t = 0.42; this.hi = !this.hi;
    this.audio.tone(this.hi ? 740 : 555, 0.42, { type: 'triangle', vol: 0.085, attack: 0.03 });
  }
}
