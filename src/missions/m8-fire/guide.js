// The way to the next fire: a route along the roads from wherever the truck is (worked out again every so often),
// drawn on the minimap and as red chevrons flowing along the right-hand lane ahead of the truck.
// REQUEST(WP-E): roads.path / roads.polyline in city/roads.js should replace the m2-taxi and m4-transport imports.
import * as THREE from 'three';
import { field } from '../m2-taxi/roads.js';
import { lane, lengthOf } from '../m4-transport/gps.js';

export class Guide {
  constructor(scene, color = 0xff5a3c) {
    this.scene = scene; this.to = null; this.points = null; this.remaining = 0; this.t = 0; this.flow = 0;
    const sh = new THREE.Shape();
    [[-1.5, -0.9], [0, 0.6], [1.5, -0.9], [1.5, 0.3], [0, 1.8], [-1.5, 0.3]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    const geo = new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2);
    this.N = 10; this.GAP = 6;
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }), this.N);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; scene.add(this.mesh);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3(1, 1, 1); this._y = new THREE.Vector3(0, 1, 0);
  }

  // go to {x, z}, or null to stop guiding
  set(to) { this.to = to; this.points = null; this.t = 0; if (!to) this.mesh.visible = false; }

  update(dt, x, z, show) {
    if (!this.to) { this.mesh.visible = false; return; }
    if ((this.t -= dt) <= 0 || !this.points) {
      this.t = 0.6;
      const path = field(x, z).pathTo(this.to.x, this.to.z);
      this.points = path.length > 3 ? [{ x, z }, ...lane(path.slice(1, -1)), { x: this.to.x, z: this.to.z }] : path;
      this.remaining = lengthOf(path);
    }
    this.mesh.visible = show;
    if (!show) return;
    this.flow = (this.flow + dt * 5) % this.GAP;
    let want = 9 + this.flow, n = 0, d = 0;
    const pts = [{ x, z }, ...this.points.slice(1)];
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
