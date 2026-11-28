// Stunt bonuses for the RUSH fare, when the rules are off: near misses with traffic, big air, park shortcuts.
// People on the pavement jump out of the way with an "EEK!" (the taxi never hits anyone: figures have no collision).
// "DRIFT!" needs the car to report { type: 'skid' } events (car.js with sliding physics); without them it never fires.
import * as THREE from 'three';
import { PARK } from '../../world.js';

const NEAR = 4.2, CLOSE = 2.4; // centre distance to a traffic car that counts as a near miss / as touching
const _p = new THREE.Vector3();

export class Stunts {
  constructor(game, taxi) { this.game = game; this.taxi = taxi; this.reset(); }

  reset() { this.coins = 0; this.near = new Map(); this.cool = new Map(); this.inPark = false; this.parkCD = 0; this.eek = new Map(); this.t = 0; this.skidAt = -9; this.drift = 0; }

  // award(text, coins) shows and pays a bonus
  update(dt, rules, award) {
    const t = this.taxi, g = this.game, p = t.pos, sp = Math.abs(t.speed);
    this.t += dt; this.parkCD -= dt;
    // near misses: get close to a traffic car at speed and leave again without touching it
    const cars = g.props.cars;
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i], d = Math.hypot(c.x - p.x, c.z - p.z);
      if (d > 12) { this.near.delete(i); continue; }
      const rec = this.near.get(i);
      if (!rec && d < NEAR && d > CLOSE && sp > 15 && t.grounded && !(this.cool.get(i) > this.t)) this.near.set(i, t.hits);
      else if (rec !== undefined && d > 7) {
        if (t.hits === rec) { award('CLOSE ONE!', 2); this.cool.set(i, this.t + 4); }
        this.near.delete(i);
      }
    }
    // big air: a hop or a kerb launch that kept the wheels off the ground
    if (rules.lastAir > 0.6) award('BIG AIR!', 3);
    // drift: sliding sideways (handbrake, X) for a second and a half
    if (t.events && t.events.some((e) => e.type === 'skid')) this.skidAt = this.t;
    if (this.t - this.skidAt < 0.15) this.drift += dt;
    else { if (this.drift > 1.5) award('DRIFT!', 2); this.drift = 0; }
    // shortcut through the park lawn
    const inPark = p.x > PARK.x0 + 3 && p.x < PARK.x1 - 3 && p.z > PARK.z0 + 3 && p.z < PARK.z1 - 3;
    if (inPark && !this.inPark && this.parkCD <= 0) { award('SHORTCUT!', 1); this.parkCD = 6; }
    this.inPark = inPark;
    // people on the pavement leap out of the way
    if (sp > 8) for (const ped of g.props.peds) {
      if (Math.abs(ped.x - p.x) > 5 || Math.abs(ped.z - p.z) > 5) continue;
      if (this.eek.get(ped) > this.t) continue;
      this.eek.set(ped, this.t + 3);
      g.fx.pop('EEK!', _p.set(ped.x, 2.6, ped.z), '#ff9ecb', 1.6);
    }
  }
}
