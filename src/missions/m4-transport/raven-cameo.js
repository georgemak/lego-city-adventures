// A hint of Mission 5: a rider in black on a dark-red motorbike comes up from behind, overtakes the van on its left,
// waves at Rusty, and turns off right at a crossing further on. Just a little story; the bike touches nothing.
import * as THREE from 'three';
import { ax, sz, CELL } from '../../world.js';
import { clamp, damp, angleLerp } from '../../util.js';
import { crossingExists } from '../m1-driving/rules.js';
import { buildMotorbike } from '../../vehicles/models/motorbike.js';
import { Actor } from './cast.js';

const BEHIND = 34, PASS = 3.7, AHEAD = 26; // metres: where she starts, how far to the side she passes, when she is past

export class RavenCameo {
  constructor(game, van) {
    this.game = game; this.van = van; this.done = false; this.waved = false; this.turned = 0; this.t = 0;
    const m = (this.model = buildMotorbike());
    game.scene.add(m.root);
    this.rider = new Actor(game, 'raven');
    this.rider.attach(m.root, m.seat.x, m.seat.y, m.seat.z);
    this.rider.act('ride');
    // along the road the van is on, whichever way it is going
    const alongAve = Math.abs(Math.cos(van.yaw)) > Math.abs(Math.sin(van.yaw));
    this.dir = alongAve ? { x: 0, z: Math.sign(Math.cos(van.yaw)) } : { x: Math.sign(Math.sin(van.yaw)), z: 0 };
    this.left = { x: this.dir.z, z: -this.dir.x };
    this.pos = new THREE.Vector3(van.pos.x - this.dir.x * BEHIND, 0, van.pos.z - this.dir.z * BEHIND);
    this.yaw = Math.atan2(this.dir.x, this.dir.z); this.lean = 0; this.speed = 18;
    this._put();
  }

  // the crossing she turns off at: the first one at least 12 m ahead of her
  _crossing() {
    const p = this.pos, d = this.dir;
    if (d.x === 0) {
      const a = Math.round((p.x - ax(0)) / CELL);
      for (let s = d.z > 0 ? 0 : 21; s >= 0 && s <= 21; s += d.z) if ((sz(s) - p.z) * d.z > 12 && crossingExists(a, s)) return { x: ax(a), z: sz(s) };
    } else {
      const s = Math.round((p.z - sz(0)) / CELL);
      for (let a = d.x > 0 ? 0 : 9; a >= 0 && a <= 9; a += d.x) if ((ax(a) - p.x) * d.x > 12 && crossingExists(a, s)) return { x: ax(a), z: sz(s) };
    }
    return null;
  }

  update(dt) {
    if (this.done) return;
    this.t += dt;
    const v = this.van, p = this.pos, d = this.dir, L = this.left;
    const gap = (p.x - v.pos.x) * d.x + (p.z - v.pos.z) * d.z; // how far ahead of the van she is
    if (!this.turned) {
      this.speed = damp(this.speed, clamp(Math.abs(v.speed) + 9, 15, 33), 2, dt);
      // swing out to pass the van on its left, whatever lane it is in
      const vanSide = (v.pos.x - p.x) * L.x + (v.pos.z - p.z) * L.z;
      const wantSide = gap > -16 && gap < 12 ? vanSide + PASS : 0;
      const shift = wantSide * (1 - Math.exp(-2.6 * dt));
      p.x += d.x * this.speed * dt + L.x * shift; p.z += d.z * this.speed * dt + L.z * shift;
      this.lean = damp(this.lean, clamp(shift / Math.max(dt, 1e-4), -6, 6) * 0.05, 6, dt);
      if (!this.waved && gap > -1) { this.waved = true; this.rider.act('rideWave', 2.2); if (this.onWave) this.onWave(); }
      if (gap > AHEAD) { this.corner = this.corner || this._crossing(); }
      if (this.corner && ((this.corner.x - p.x) * d.x + (this.corner.z - p.z) * d.z) < 5) {
        this.turned = 1; this.out = { x: -d.z, z: d.x }; // right
      }
    } else {
      this.turned += dt;
      const to = Math.atan2(this.out.x, this.out.z);
      this.yaw = angleLerp(this.yaw, to, 1 - Math.exp(-4 * dt));
      p.x += Math.sin(this.yaw) * this.speed * dt; p.z += Math.cos(this.yaw) * this.speed * dt;
      this.lean = damp(this.lean, this.turned < 1.7 ? -0.5 : 0, 6, dt);
    }
    for (const w of this.model.wheels) w.spin.rotation.x += (this.speed * dt) / w.r;
    this.rider.update(dt);
    if (this.rider.pose === 'idle') this.rider.act('ride');
    this._put();
    if (this.turned > 4 || this.t > 14) this.dispose();
  }

  _put() {
    const r = this.model.root;
    r.position.set(this.pos.x, Math.max(0, this.game.world.groundHeight(this.pos.x, this.pos.z)), this.pos.z);
    r.rotation.set(0, this.yaw, this.lean, 'YXZ');
  }

  dispose() {
    if (this.done) return;
    this.done = true; this.rider.dispose(); this.game.scene.remove(this.model.root);
  }
}
