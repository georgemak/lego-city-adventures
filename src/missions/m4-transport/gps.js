// The way to the prison: the planned route as a line in the right-hand lane, what is left of it from where the van is,
// a new way when the hero drives off it, and blue chevrons flowing along the road ahead.
// REQUEST(WP-E): roads.polyline / roads.path in city/roads.js should replace lane() and the m2-taxi import.
import * as THREE from 'three';
import { ax, sz } from '../../world.js';
import { field } from '../m2-taxi/roads.js';

const LANE = 4.6, ROUND = 7;

// centre-line points → lane points: shifted to the driver's right, corners rounded
export function lane(pts) {
  const p = pts.filter((q, i) => !i || Math.hypot(q.x - pts[i - 1].x, q.z - pts[i - 1].z) > 0.5);
  if (p.length < 2) return p.slice();
  const dirs = [];
  for (let i = 0; i + 1 < p.length; i++) { const dx = p[i + 1].x - p[i].x, dz = p[i + 1].z - p[i].z, d = Math.hypot(dx, dz); dirs.push({ x: dx / d, z: dz / d, d }); }
  const right = (d) => ({ x: -d.z * LANE, z: d.x * LANE });
  const out = [];
  p.forEach((q, i) => {
    const a = dirs[i - 1], b = dirs[i];
    if (!a || !b) { const r = right(a || b); out.push({ x: q.x + r.x, z: q.z + r.z }); return; }
    const turn = Math.abs(a.x * b.z - a.z * b.x) > 0.5, ra = right(a), rb = right(b);
    if (!turn) { out.push({ x: q.x + ra.x, z: q.z + ra.z }); return; }
    const c = { x: q.x + ra.x + rb.x, z: q.z + ra.z + rb.z }, k = Math.min(ROUND, a.d / 2, b.d / 2);
    for (let n = 0; n <= 4; n++) { // a curve from before the corner to after it
      const t = n / 4, u = 1 - t, w0 = u * u, w1 = 2 * u * t, w2 = t * t;
      out.push({ x: (c.x - a.x * k) * w0 + c.x * w1 + (c.x + b.x * k) * w2, z: (c.z - a.z * k) * w0 + c.z * w1 + (c.z + b.z * k) * w2 });
    }
  });
  return out;
}

export function lengthOf(pts) { let d = 0; for (let i = 1; i < pts.length; i++) d += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); return d; }

// nearest place on a line: { i (segment), t, d (distance off it) }
function project(pts, x, z) {
  let best = { i: 0, t: 0, d: Infinity };
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)), d = Math.hypot(a.x + dx * t - x, a.z + dz * t - z);
    if (d < best.d - 0.01) best = { i, t, d };
  }
  return best;
}

export class Gps {
  // nodes: [[avenue, street], …] from `from` {x, z} to `to` {x, z}
  constructor(scene, nodes, from, to) {
    this.scene = scene; this.to = to;
    const n = nodes.map(([a, s]) => ({ x: ax(a), z: sz(s) }));
    // off the driveway onto the first avenue, along the crossings, and to the spot outside the gate on the last street
    const last = n[n.length - 1];
    this.plan = lane([{ x: n[0].x, z: from.z }, ...n, { x: to.x - 4, z: last.z }]);
    this.points = this.plan; this.remaining = lengthOf(this.plan); this.off = false; this.t = 0; this.flow = 0;
    const sh = new THREE.Shape();
    [[-1.5, -0.9], [0, 0.6], [1.5, -0.9], [1.5, 0.3], [0, 1.8], [-1.5, 0.3]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    const geo = new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2); // lies flat, pointing to +z
    this.N = 10; this.GAP = 6;
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0x2f9bff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }), this.N);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; scene.add(this.mesh);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1); this._y = new THREE.Vector3(0, 1, 0);
  }

  // what is left of the way: the plan from here, or a new way once the van is a block off it
  locate(x, z) {
    const at = project(this.plan, x, z);
    this.off = at.d > 60;
    if (!this.off) {
      const a = this.plan[at.i], b = this.plan[at.i + 1];
      this.points = [{ x: a.x + (b.x - a.x) * at.t, z: a.z + (b.z - a.z) * at.t }, ...this.plan.slice(at.i + 1)];
      this.remaining = lengthOf(this.points) + at.d;
    } else {
      const path = field(x, z).pathTo(this.to.x, this.to.z);
      this.points = lane(path.slice(1, -1));
      this.remaining = lengthOf(path);
    }
  }

  // show: draw the chevrons on the road ahead of the van
  update(dt, x, z, show) {
    if ((this.t -= dt) <= 0) { this.t = 0.4; this.locate(x, z); }
    this.mesh.visible = show;
    if (!show) return;
    this.flow = (this.flow + dt * 5) % this.GAP;
    let want = 9 + this.flow, n = 0, d = 0;
    const pts = [{ x, z }, ...this.points.slice(this.off ? 0 : 1)];
    for (let i = 0; i + 1 < pts.length && n < this.N; i++) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z);
      while (n < this.N && l > 0.01 && want <= d + l) {
        const t = (want - d) / l, px = a.x + (b.x - a.x) * t, pz = a.z + (b.z - a.z) * t;
        this._q.setFromAxisAngle(this._y, Math.atan2(b.x - a.x, b.z - a.z));
        this.mesh.setMatrixAt(n++, this._m.compose(this._p.set(px, 0.09, pz), this._q, this._s));
        want += this.GAP;
      }
      d += l;
    }
    for (; n < this.N; n++) this.mesh.setMatrixAt(n, this._m.makeScale(0, 0, 0));
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
