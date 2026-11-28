// Rules of the road for the taxi: red lights, driving on the pavement, crashes and hops.
// Each frame `events` lists what happened: { type: 'redLight', a, s } | { type: 'pavement' } (once per second on it)
// | { type: 'crash' } | { type: 'hop' }. It also tracks air time for the stunt bonuses.
// REQUEST(WP-E): city/rules.js TrafficRules will replace this.
import { crossingAt } from './roads.js';

// the light for traffic going along avenues ('a', north–south) or streets ('s', east–west): same cycle as props.js
export function lightFor(phase, axis) {
  if (axis === 'a') return phase < 7 ? 'G' : phase < 8 ? 'Y' : 'R';
  return phase < 8 ? 'R' : phase < 15 ? 'G' : 'Y';
}

export class TaxiRules {
  constructor(game, taxi) {
    this.game = game; this.taxi = taxi; this.events = [];
    this.inBox = true; // don't count the crossing the taxi might start in
    this.paveT = 0; this.crashCD = 0;
    this.hits = taxi.hits; this.bonks = taxi.bonks; this.grounded = true;
    this.airT = 0; this.lastAir = 0; // seconds in the air now / of the hop that just landed
  }

  update(dt) {
    const t = this.taxi, ev = this.events, p = t.pos;
    ev.length = 0; this.lastAir = 0; this.crashCD -= dt;
    const speed = Math.hypot(t.vel.x, t.vel.z);
    // red light: the taxi drives into a crossing while its direction has red (yellow is fine)
    const box = crossingAt(p.x, p.z);
    if (box && !this.inBox && speed > 2) {
      const axis = Math.abs(t.vel.z) >= Math.abs(t.vel.x) ? 'a' : 's';
      if (lightFor(this.game.props.phase, axis) === 'R') ev.push({ type: 'redLight', a: box.a, s: box.s });
    }
    this.inBox = !!box;
    // pavement (crossings are road): after half a second, one event per second
    const onPave = t.grounded && !box && this.game.world.groundHeight(p.x, p.z) > 0.1 && speed > 1;
    if (onPave) {
      const before = this.paveT; this.paveT += dt;
      if (this.paveT > 0.5 && Math.floor(this.paveT - 0.5) !== Math.floor(before - 0.5)) ev.push({ type: 'pavement' });
      if (before <= 0.5 && this.paveT > 0.5) ev.push({ type: 'pavement' });
    } else this.paveT = 0;
    // crashes: a wall BONK, or bumping traffic faster than 4 m/s
    if (t.bonks !== this.bonks || (t.hits !== this.hits && t.hitSpeed > 4)) {
      if (this.crashCD <= 0) { ev.push({ type: 'crash' }); this.crashCD = 1.5; }
    }
    this.bonks = t.bonks; this.hits = t.hits;
    // hops (Space) and air time
    if (this.grounded && !t.grounded && t.vy > 8) ev.push({ type: 'hop' });
    if (!t.grounded) this.airT += dt;
    else if (this.airT > 0) { this.lastAir = this.airT; this.airT = 0; }
    this.grounded = t.grounded;
  }
}
