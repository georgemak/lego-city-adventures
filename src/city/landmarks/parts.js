// Helpers shared by landmark buildings: gates whose collider comes and goes, and keeping a driveway free of the
// trees, lamps and pavement furniture the city planted there.
import * as THREE from 'three';
import { smooth } from '../../util.js';

// a colour as the [r, g, b] that GeoBuf.box wants
export const rgb = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

// Something that opens and closes. box: its collider when shut [x0, y0, z0, x1, y1, z1]; apply(k) poses it, 0 shut … 1 open.
// Whoever uses it calls update(dt); it is solid until it is half open.
export class Gate {
  constructor(world, box, apply, secs = 1) {
    this.b = world.addCollider(...box); this.y0 = this.b.minY; this.y1 = this.b.maxY;
    this.apply = apply; this.secs = secs; this.k = 0; this.want = 0;
    apply(0);
  }
  get isOpen() { return this.want === 1; }
  open() { this.want = 1; }
  close() { this.want = 0; }
  // straight there, no animation
  snap(open) { this.want = this.k = open ? 1 : 0; this._pose(); }
  update(dt) {
    if (this.k === this.want) return;
    const step = dt / this.secs;
    this.k = this.want > this.k ? Math.min(this.want, this.k + step) : Math.max(this.want, this.k - step);
    this._pose();
  }
  _pose() {
    this.apply(smooth(this.k));
    const solid = this.k < 0.5;
    this.b.minY = solid ? this.y0 : -500; this.b.maxY = solid ? this.y1 : -499;
  }
}

const _m = new THREE.Matrix4();

// Hide everything the city put on the ground inside a rectangle. Call it from decorate(): the world is built, but
// nothing has been drawn yet (the furniture's triangles are dropped from memory once they are on the graphics card).
export function clearGround(game, x0, z0, x1, z1) {
  const { scene, props } = game;
  const inside = (x, z) => x > x0 && x < x1 && z > z0 && z < z1;
  // whole trees: the trunk decides, so no leaves are left floating
  const trees = [...props.streetTrees, ...props.street.trees].filter((t) => inside(t.x, t.z));
  const ofTree = (x, z) => trees.some((t) => Math.hypot(t.x - x, t.z - z) < 1.5 * Math.max(1, t.s));
  const moving = new Set([props.carBody, props.carDetail, props.pedBody, props.pedHead, props.cloudMesh]);
  scene.traverse((o) => {
    if (!o.isInstancedMesh || moving.has(o)) return;
    let hit = false;
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, _m);
      const x = _m.elements[12], y = _m.elements[13], z = _m.elements[14];
      if (y > 12 || !(inside(x, z) || ofTree(x, z))) continue;
      o.setMatrixAt(i, _m.makeScale(0, 0, 0)); hit = true;
    }
    if (hit) o.instanceMatrix.needsUpdate = true;
  });
  for (const mesh of props.street.meshes) {
    const p = mesh.geometry.attributes.position, a = p.array;
    if (!a) continue;
    for (let v = 0; v + 8 < a.length; v += 9) {
      if (!inside(a[v], a[v + 2]) && !inside(a[v + 3], a[v + 5]) && !inside(a[v + 6], a[v + 8])) continue;
      for (let k = 0; k < 9; k++) a[v + k] = a[v + (k % 3)]; // a triangle with no area is never drawn
    }
    p.needsUpdate = true;
  }
}
