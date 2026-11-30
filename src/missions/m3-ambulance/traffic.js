// What the siren does to the traffic: cars on the ambulance's road pull over to the kerb and stop, cars about to cross
// ahead of it wait, and cars are kept out of an accident scene. It wraps props._updateCars while the mission runs
// (props.js itself stays as it is). REQUEST(WP-E): this is props.yieldTo / clearArea / density.
import * as THREE from 'three';
import { ax, sz } from '../../world.js';

const YIELD = 50, PULL = 3.1; // how far ahead cars notice the siren (m), and how far they move over
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const _up = new THREE.Vector3(0, 1, 0);

export class Traffic {
  constructor(game, amb) {
    this.game = game; this.props = game.props; this.amb = amb; this.blocks = []; // { x, z, r }: keep traffic out
    this.active = false; this.extra = [];
    const self = this, proto = this.props._updateCars;
    this.props._updateCars = function (dt) { self._before(); proto.call(this, dt); self._after(dt); };
  }

  // ---------------------------------------------------------------- deciding who yields
  // hold a car: 'side' = pull over and stop, 'wait' = stop where it is
  _before() {
    const on = this.active && this.amb.siren && this.amb.driving;
    const a = this.amb, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), axis = Math.abs(fz) > 0.7 ? 'a' : Math.abs(fx) > 0.7 ? 's' : null;
    for (const c of this.props.cars) {
      let hold = null;
      const L = c.L;
      if (on && axis) {
        const dx = c.x - a.pos.x, dz = c.z - a.pos.z, fwd = dx * fx + dz * fz;
        if (fwd > -8 && fwd < YIELD) {
          const same = (axis === 'a') === L.vert;
          if (same) {
            const centre = L.vert ? ax(L.k) : sz(L.k), here = L.vert ? a.pos.x : a.pos.z;
            if (Math.abs(centre - here) < 10) hold = 'side';
          } else {
            // a car on the crossing road, before the crossing ahead of us
            const cross = axis === 'a' ? sz(L.k) : ax(L.k), mine = axis === 'a' ? a.pos.z : a.pos.x, road = axis === 'a' ? a.pos.x : a.pos.z;
            const ahead = (cross - mine) * (axis === 'a' ? Math.sign(fz) : Math.sign(fx));
            const myRoad = axis === 'a' ? ax(Math.round((road - ax(0)) / 84)) : sz(Math.round((road - sz(0)) / 84));
            const gap = (myRoad - c.p) * c.dir; // along its road, to the crossing with ours
            if (ahead > -6 && ahead < YIELD && gap > 9 && gap < 42) hold = 'wait';
          }
        }
      }
      if (!hold) for (const b of this.blocks) {
        const lx = L.vert ? b.x - c.x : b.z - c.z, along = L.vert ? b.z - c.z : b.x - c.x; // sideways, along the car's road
        if (Math.abs(lx) < 9) { const d = along * c.dir; if (d > -b.r && d < b.r + 14) hold = 'wait'; }
      }
      if (hold) { if (c._m3max === undefined) c._m3max = c.max; c.max = 0; c._m3side = hold === 'side'; }
      else if (c._m3max !== undefined) { c.max = c._m3max; c._m3max = undefined; c._m3side = false; }
    }
  }

  // ---------------------------------------------------------------- moving the pulled-over cars sideways (drawing only)
  _after(dt) {
    const P = this.props, cars = P.cars;
    let changed = false;
    cars.forEach((c, i) => {
      const want = c._m3side && c.v < 4 ? PULL : 0;
      c._m3off = c._m3off || 0;
      c._m3off += (want - c._m3off) * (1 - Math.exp(-3 * dt));
      if (c._m3off < 0.02 && !want) { c._m3off = 0; if (!c._m3was) return; }
      c._m3was = c._m3off > 0.02;
      // the car's own kerb side: lane offset is ±4.6, the kerb is further out on the same side
      const out = Math.sign(c.lat || 1) * c._m3off;
      if (c.L.vert) c.x = ax(c.L.k) + c.lat + out; else c.z = sz(c.L.k) + c.lat + out;
      _q.setFromAxisAngle(_up, c.h); _m.compose(_p.set(c.x, -c.bump * 0.25, c.z), _q, _s.set(1 + c.bump * 0.15, 1 - c.bump * 0.3, 1 + c.bump * 0.15));
      P.carBody.setMatrixAt(i, _m); P.carDetail.setMatrixAt(i, _m); changed = true;
    });
    if (changed) { P.carBody.instanceMatrix.needsUpdate = true; P.carDetail.instanceMatrix.needsUpdate = true; }
  }

  // keep traffic out of a circle (an accident); cars already inside are moved out of the way along their lane
  block(x, z, r) {
    this.blocks.push({ x, z, r });
    for (const c of this.props.cars) {
      const lx = c.L.vert ? x - c.x : z - c.z, along = c.L.vert ? z - c.z : x - c.x;
      if (Math.abs(lx) < 9 && Math.abs(along) < r + 8) { const d = along * c.dir >= 0 ? -1 : 1; c.p += d * (r + 16) * c.dir; c.p = Math.max(c.L.lo + 2, Math.min(c.L.hi - 2, c.p)); }
    }
  }
  unblock() { this.blocks.length = 0; }

  // rush hour: a bigger fleet, put back by calm()
  busier(mul) {
    const P = this.props;
    if (this.old || mul <= 1) return;
    const n0 = P.cars.length, extra = Math.round(n0 * (mul - 1)), body = P.carBody, detail = P.carDetail;
    const mk = (src) => { const im = new THREE.InstancedMesh(src.geometry, src.material, n0 + extra); im.castShadow = src.castShadow; im.frustumCulled = false; P.scene.add(im); return im; };
    this.old = { body, detail, n0 };
    P.carBody = mk(body); P.carDetail = mk(detail);
    for (let i = 0; i < n0; i++) { body.getColorAt(i, _c); P.carBody.setColorAt(i, _c); }
    for (let i = 0; i < extra; i++) {
      const src = P.cars[(i * 7) % n0], c = { ...src, p: Math.max(src.L.lo + 10, Math.min(src.L.hi - 10, src.p + 40 + (i % 5) * 15)), x: 0, z: 0, v: 6, bump: 0, honkT: 0, dir: src.dir, _m3max: undefined, _m3off: 0 };
      P.cars.push(c); P.carBody.setColorAt(n0 + i, _c.set(c.color));
    }
    P.carBody.instanceColor.needsUpdate = true;
    P.scene.remove(body); P.scene.remove(detail);
    const k = P.shadowCasters.indexOf(body); if (k >= 0) P.shadowCasters[k] = P.carBody;
    this.extra = P.cars.slice(n0);
  }
  calm() {
    const P = this.props, o = this.old; if (!o) return;
    P.cars.length = o.n0;
    P.scene.remove(P.carBody); P.scene.remove(P.carDetail);
    const k = P.shadowCasters.indexOf(P.carBody); if (k >= 0) P.shadowCasters[k] = o.body;
    P.carBody = o.body; P.carDetail = o.detail; P.scene.add(o.body); P.scene.add(o.detail);
    this.old = null;
  }

  dispose() {
    this.calm(); this.unblock();
    delete this.props._updateCars; // back to the prototype's
    for (const c of this.props.cars) { if (c._m3max !== undefined) { c.max = c._m3max; c._m3max = undefined; } c._m3side = false; c._m3off = 0; c._m3was = false; }
  }
}
