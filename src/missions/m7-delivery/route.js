// The way to the next address: the shortest way along the roads from wherever the van is, in the right-hand lane,
// with orange chevrons flowing along the road ahead and the line on the minimap.
// REQUEST(WP-E): roads.path / roads.polyline in city/roads.js should replace the m2-taxi and m4-transport imports.
import * as THREE from 'three';
import { field } from '../m2-taxi/roads.js';
import { lane, lengthOf } from '../m4-transport/gps.js';

const N = 10, GAP = 6;

export class Route {
  constructor(scene) {
    this.scene = scene; this.to = null; this.points = []; this.remaining = 0; this.t = 0; this.flow = 0;
    const sh = new THREE.Shape();
    [[-1.5, -0.9], [0, 0.6], [1.5, -0.9], [1.5, 0.3], [0, 1.8], [-1.5, 0.3]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    const geo = new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffa21f, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }), N);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; scene.add(this.mesh);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1); this._y = new THREE.Vector3(0, 1, 0);
  }

  // where to: { x, z }, or null for no route
  set(to) { this.to = to ? { x: to.x, z: to.z } : null; this.t = 0; if (!to) { this.points = []; this.mesh.visible = false; } }

  update(dt, x, z, show) {
    if (!this.to) { this.mesh.visible = false; return; }
    if ((this.t -= dt) <= 0) {
      this.t = 0.5;
      const path = field(x, z).pathTo(this.to.x, this.to.z);
      this.points = [{ x, z }, ...lane(path.slice(1, -1)), { x: this.to.x, z: this.to.z }]; this.remaining = lengthOf(path);
    }
    this.mesh.visible = show;
    if (!show) return;
    this.flow = (this.flow + dt * 5) % GAP;
    const pts = [{ x, z }, ...this.points.slice(1)];
    let want = 9 + this.flow, n = 0, d = 0;
    for (let i = 0; i + 1 < pts.length && n < N; i++) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z);
      while (n < N && l > 0.01 && want <= d + l) {
        const t = (want - d) / l;
        this._q.setFromAxisAngle(this._y, Math.atan2(b.x - a.x, b.z - a.z));
        this.mesh.setMatrixAt(n++, this._m.compose(this._p.set(a.x + (b.x - a.x) * t, 0.09, a.z + (b.z - a.z) * t), this._q, this._s));
        want += GAP;
      }
      d += l;
    }
    for (; n < N; n++) this.mesh.setMatrixAt(n, this._m.makeScale(0, 0, 0));
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
