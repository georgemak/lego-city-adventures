// The bridge gates at the east ends of street 6 (North Bridge) and street 16 (South Bridge): a guard booth, a
// red-and-white barrier that stands up while the gate is open, a big blue BRIDGE sign over the road, and a beacon.
// A villain who gets past the barrier line is over the bridge and away. On Easy the guard can drop the barrier once
// (the "bridge guard save"): the villain has to wait there for a while.
// Traffic is kept away from the gates while the mission runs. REQUEST(WP-E): props.clearArea should replace that.
import * as THREE from 'three';
import { sz, HW } from '../../world.js';
import { smooth } from '../../util.js';
import { M, part, group, box, cyl, addOutline } from '../../models.js';
import { sign } from '../sq-kit/bits.js';
import { Beacon } from '../m2-taxi/hud.js';
import { Actor } from '../m4-transport/cast.js';

const GATE_X = HW + 2;  // 390: the barrier line, on the promenade just past avenue 9
export const BRIDGES = {
  north: { id: 'north', name: 'North Bridge', street: 6, x: HW + 4, z: sz(6), gateX: GATE_X },   // x: where a getaway ends (over the line)
  south: { id: 'south', name: 'South Bridge', street: 16, x: HW + 4, z: sz(16), gateX: GATE_X },
};
const QUIET = HW - 34; // traffic on these streets turns round here instead of at the island's edge

export class BridgeGate {
  constructor(game, b) {
    this.game = game; this.b = b; this.k = 1; this.want = 1; // 1 = barrier up (open)
    const root = (this.root = group(game.scene, b.gateX, 0, b.z));
    const white = M(0xf4f6f8), red = M(0xe8352c), blue = M(0x2c5fd6), dark = M(0x3a3f4c), glass = M(0x9fd0f5, { roughness: 0.1 });
    // the arch with the sign
    for (const s of [-1, 1]) { part(root, box(0.8, 7.2, 0.8), blue, 0, 3.6, s * 11.4); part(root, box(1.2, 0.4, 1.2), white, 0, 7.3, s * 11.4); }
    part(root, box(0.6, 1.8, 23.6), blue, 0, 7.6, 0);
    sign(root, `🌉 ${b.name.toUpperCase()}`, 15, 1.5, { bg: '#2c5fd6', color: '#ffffff', stroke: '#0a3463', x: -0.32, y: 7.6, z: 0, ry: -Math.PI / 2, size: 96 });
    // two barrier arms, hinged on posts at the sides of the road, meeting in the middle
    this.arms = [];
    for (const s of [-1, 1]) {
      part(root, box(0.6, 1.3, 0.6), dark, 0, 0.65, s * 9.6);
      const pivot = group(root, 0, 1.15, s * 9.6), arm = group(pivot);
      for (let k = 0; k < 6; k++) part(arm, box(0.24, 0.24, 1.5), k % 2 ? white : red, 0, 0, -s * (0.75 + k * 1.5));
      part(arm, cyl(0.16, 0.16, 0.3, 8), M(0xffd21f), 0, 0, -s * 9.1).rotation.z = Math.PI / 2;
      this.arms.push({ pivot, s });
    }
    // the guard booth on the north side of the road
    const booth = group(root, 1.4, 0, -14.2);
    part(booth, box(2.6, 2.6, 2.6), white, 0, 1.3, 0); part(booth, box(3, 0.3, 3), blue, 0, 2.75, 0);
    part(booth, box(0.06, 1, 1.9), glass, -1.32, 1.6, 0).userData.noOutline = true;
    sign(booth, 'GUARD', 2, 0.42, { bg: '#2c5fd6', color: '#fff', x: -1.34, y: 2.3, z: 0, ry: -Math.PI / 2, size: 70, both: false });
    addOutline(root, 0.035);
    this.guard = new Actor(game, 'guard', { x: b.gateX - 1, z: b.z - 12.2, yaw: -Math.PI / 2 });
    this.beacon = new Beacon(game.scene, '#2f7bff', 9); this.beacon.set(b.gateX - 8, b.z);
    this._pose();
    // keep traffic on this street away from the gate (restored in dispose)
    this.lanes = [];
    for (const c of game.props.cars) if (!c.L.vert && c.L.k === b.street && c.L.hi > QUIET && !this.lanes.includes(c.L)) this.lanes.push(c.L);
    this.hi = this.lanes.map((L) => L.hi);
    for (const L of this.lanes) L.hi = QUIET;
    for (const c of game.props.cars) if (this.lanes.includes(c.L) && c.p > QUIET) { c.p = QUIET - 6; c.dir = -1; }
  }

  close() { if (this.want === 1) { this.want = 0; this.guard.act('wave', 2.5); this.game.audio.tone(320, 0.5, { to: 180, type: 'square', vol: 0.08 }); } }
  open() { this.want = 1; }
  snap(open) { this.want = this.k = open ? 1 : 0; this._pose(); }

  update(dt) {
    if (this.k !== this.want) { this.k = this.want > this.k ? Math.min(1, this.k + dt / 1.2) : Math.max(0, this.k - dt / 1.2); this._pose(); }
    this.beacon.update(dt); this.guard.update(dt);
  }
  _pose() { const a = smooth(this.k) * 1.45; for (const { pivot, s } of this.arms) pivot.rotation.x = s * a; }

  dispose() {
    this.game.scene.remove(this.root); this.beacon.dispose(); this.guard.dispose();
    this.lanes.forEach((L, i) => { L.hi = this.hi[i]; });
  }
}

// keeps track of the gates and the one-time bridge guard save
export class Bridges {
  constructor(game) {
    this.game = game;
    this.gates = { north: new BridgeGate(game, BRIDGES.north), south: new BridgeGate(game, BRIDGES.south) };
  }
  update(dt) { for (const k in this.gates) this.gates[k].update(dt); }
  reset() { for (const k in this.gates) this.gates[k].snap(true); }
  dispose() { for (const k in this.gates) this.gates[k].dispose(); }
}

