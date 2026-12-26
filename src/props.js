// Everything that dresses the city: trees, lamps, cars, people, park, bridges, landmarks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, clamp, pick, damp, angleLerp } from './util.js';
import { HW, HL, NX, NZ, CELL, BLOCK, ax, sz, bx, bz, PARK, WATER_Y, SHORE, inPark } from './world.js';
import * as T from './textures.js';
import { Street } from './street.js';
import { paint, studGeo, crowdBody, crowdHead, brickLeaf, SKIN } from './brick.js';
import { PrisonIsland } from './city/prison-island.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const _e = new THREE.Euler();
const ZONES = 7;
const zoneOf = (z) => clamp(Math.floor(((z + HL) / (2 * HL)) * ZONES), 0, ZONES - 1);
function mat4(x, y, z, sx = 1, sy = sx, sz_ = sx, ry = 0) {
  _e.set(0, ry, 0); _q.setFromEuler(_e);
  return _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz_));
}

export const PARK_C = { x: 0, z: (PARK.z0 + PARK.z1) / 2 };
export const POND = { x: 0, z: PARK_C.z - 70, r: 30 };

export class Props {
  constructor(scene, world, aniso) {
    this.scene = scene; this.world = world; this.rnd = mulberry32(777);
    this.nightBasic = []; // [material, dayColor, nightColor]
    this.shadowCasters = [];
    this.cars = []; this.peds = []; this.balloons = []; this.clouds = [];
    this.phase = 0; this.night = 0;
    this._roofProps(); this._billboards(); this._trees(); this._lamps(aniso); this.street = new Street(this);
    this._park(); this._cars(); this._peds();
    this._bridges(); this._pier(); this._balloons(); this._blimp(); this._clouds(); this._farShore();
    this.prisonIsland = new PrisonIsland(this);
  }

  // create one InstancedMesh per z-zone so off-screen parts of the island get culled
  _zoned(geo, material, items, fill, cast = true) {
    const groups = Array.from({ length: ZONES }, () => []);
    for (const it of items) groups[zoneOf(it.z)].push(it);
    const out = [];
    for (const g of groups) {
      if (!g.length) continue;
      const im = new THREE.InstancedMesh(geo, material, g.length);
      g.forEach((it, i) => fill(im, i, it));
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere(); im.castShadow = cast; im.receiveShadow = false; im.matrixAutoUpdate = false;
      this.scene.add(im); out.push(im); if (cast) this.shadowCasters.push(im);
    }
    return out;
  }
  _inst(geo, material, n, cast = false) {
    const im = new THREE.InstancedMesh(geo, material, n);
    im.castShadow = cast; im.frustumCulled = false; this.scene.add(im); return im;
  }

  _roofProps() {
    const P = this.world.props, rnd = this.rnd;
    // big studs: every building is topped like a brick
    const studs = [];
    for (const r of this.world.rooftops) {
      if (r.w < 8 || r.d < 8) continue;
      const nx = clamp(Math.round(r.w / 9), 1, 4), nz = clamp(Math.round(r.d / 9), 1, 4), px = r.w / nx, pz = r.d / nz, s = Math.min(px, pz);
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const x = r.x - r.w / 2 + (a + 0.5) * px, z = r.z - r.d / 2 + (b + 0.5) * pz;
        studs.push({ x, y: r.y, z, s, c: r.col });
        this.world.addCollider(x - s * 0.25, r.y, z - s * 0.25, x + s * 0.25, r.y + s * 0.16, z + s * 0.25);
      }
    }
    this.roofStuds = studs.length;
    this._zoned(studGeo(0.3, 0.16, 10), new THREE.MeshLambertMaterial({ color: 0xffffff }), studs,
      (im, i, t) => { im.setMatrixAt(i, mat4(t.x, t.y, t.z, t.s)); im.setColorAt(i, _c.setRGB(t.c[0] * 0.72, t.c[1] * 0.72, t.c[2] * 0.72)); }, false);
    const wood = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const tank = mergeGeometries([
      new THREE.CylinderGeometry(1.5, 1.5, 2.8, 10).translate(0, 4.0, 0),
      new THREE.ConeGeometry(1.75, 1.2, 10).translate(0, 6.0, 0),
      ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => new THREE.BoxGeometry(0.22, 2.7, 0.22).translate(a * 1.05, 1.35, b * 1.05)),
    ]);
    const tanks = P.tanks.map(([x, y, z, s]) => ({ x, y, z, s }));
    this._zoned(tank, wood, tanks, (im, i, t) => {
      im.setMatrixAt(i, mat4(t.x, t.y, t.z, t.s)); im.setColorAt(i, _c.set(pick(rnd, [0x9a6a48, 0x8a5a3c, 0xa87b55, 0x7b8a94])));
    });
    const acs = P.acs.map(([x, y, z, s, h]) => ({ x, y, z, s, h }));
    this._zoned(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0xcfd4d8 }), acs,
      (im, i, t) => im.setMatrixAt(i, mat4(t.x, t.y, t.z, t.s, t.h, t.s * 1.3)));
    const ants = P.antennas.map(([x, y, z, h, r]) => ({ x, y, z, h, r }));
    this._zoned(new THREE.CylinderGeometry(0.12, 0.4, 1, 6).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0x9aa3ad }), ants,
      (im, i, t) => im.setMatrixAt(i, mat4(t.x, t.y, t.z, t.r * 2, t.h, t.r * 2)));
    this.beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3030 });
    this._zoned(new THREE.SphereGeometry(0.6, 8, 6), this.beaconMat, ants, (im, i, t) => im.setMatrixAt(i, mat4(t.x, t.y + t.h, t.z, t.r > 1 ? 2.2 : 1)), false);
  }

  _billboards() {
    const mats = [];
    for (let i = 0; i < T.AD_COUNT; i++) mats.push(new THREE.MeshBasicMaterial({ map: T.billboardTexture(i) }));
    const frame = new THREE.MeshLambertMaterial({ color: 0x2a2a35 });
    this.world.billboards.forEach((b, i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(b.w, b.h), mats[i % mats.length]);
      m.position.set(b.x + b.dir * 0.35, b.y, b.z); m.rotation.y = (b.dir * Math.PI) / 2; this.scene.add(m);
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.6, b.h + 1, b.w + 1), frame);
      f.position.set(b.x, b.y, b.z); this.scene.add(f);
    });
    this.adMats = mats;
  }

  _trees() {
    const rnd = this.rnd, list = [];
    const add = (x, z, s) => list.push({ x, z, s, c: rnd() < 0.08 ? 0xff9ecb : rnd() < 0.07 ? 0xffa53d : pick(rnd, [0x4fae46, 0x5fc254, 0x3f9a3c, 0x6fce5a, 0x57b84c]) });
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (inPark(i, j)) continue;
      const x = bx(i), z = bz(j);
      if (rnd() < 0.75) add(x + 1.7, z + 14 + rnd() * 36, 0.8 + rnd() * 0.4);
      if (rnd() < 0.75) add(x + BLOCK - 1.7, z + 14 + rnd() * 36, 0.8 + rnd() * 0.4);
      if (rnd() < 0.75) add(x + 14 + rnd() * 36, z + 1.7, 0.8 + rnd() * 0.4);
      if (rnd() < 0.75) add(x + 14 + rnd() * 36, z + BLOCK - 1.7, 0.8 + rnd() * 0.4);
    }
    this.streetTrees = list.slice(); // the kerbside ones, before the park's
    for (let k = 0; k < 260; k++) {
      const x = PARK.x0 + 8 + rnd() * (PARK.x1 - PARK.x0 - 16), z = PARK.z0 + 8 + rnd() * (PARK.z1 - PARK.z0 - 16);
      if (Math.abs(x) < 6 || Math.abs(z - PARK_C.z) < 6) continue; // paths
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 6) continue;
      if (Math.hypot(x, z - (PARK_C.z + 110)) < 42) continue; // big lawn
      add(x, z, 1.0 + rnd() * 0.9);
    }
    for (const t of list) if (Math.abs(t.x) < 32 && t.z > 28 && t.z < 32) t.s = 0.001; // keep the pavement in front of the start building clear
    const trunk = new THREE.CylinderGeometry(0.22, 0.36, 3.4, 5).translate(0, 1.7, 0);
    this._zoned(trunk, new THREE.MeshLambertMaterial({ color: 0x7a5236 }), list, (im, i, t) => im.setMatrixAt(i, mat4(t.x, 0.2, t.z, t.s)));
    const leaf = brickLeaf();
    const leaves = [];
    for (const t of list) {
      leaves.push({ x: t.x, y: 0.2 + 4.4 * t.s, z: t.z, s: 2.3 * t.s, c: t.c });
      leaves.push({ x: t.x + (rnd() - 0.5) * 1.8 * t.s, y: 0.2 + 5.7 * t.s, z: t.z + (rnd() - 0.5) * 1.8 * t.s, s: 1.5 * t.s, c: t.c });
    }
    this._zoned(leaf, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), leaves, (im, i, t) => {
      im.setMatrixAt(i, mat4(t.x, t.y, t.z, t.s, t.s * 0.92, t.s, rnd() * 6)); im.setColorAt(i, _c.set(t.c).offsetHSL(0, 0, (rnd() - 0.5) * 0.06));
    });
  }

  _lamps() {
    const list = [];
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (inPark(i, j)) continue;
      const x = bx(i), z = bz(j);
      list.push({ x: x + 1.3, z: z + 1.3 }, { x: x + BLOCK - 1.3, z: z + 1.3 }, { x: x + 1.3, z: z + BLOCK - 1.3 }, { x: x + BLOCK - 1.3, z: z + BLOCK - 1.3 });
    }
    for (let z = PARK.z0 + 20; z < PARK.z1; z += 40) list.push({ x: -5.5, z }, { x: 5.5, z });
    for (let x = PARK.x0 + 16; x < PARK.x1; x += 40) list.push({ x, z: PARK_C.z + 5.5 });
    const pole = mergeGeometries([
      new THREE.CylinderGeometry(0.1, 0.16, 6.4, 6).translate(0, 3.2, 0),
      new THREE.CylinderGeometry(0.3, 0.36, 0.5, 6).translate(0, 0.25, 0),
      new THREE.CylinderGeometry(0.34, 0.1, 0.3, 6).translate(0, 6.45, 0),
    ]);
    this._zoned(pole, new THREE.MeshLambertMaterial({ color: 0x2f3440 }), list, (im, i, t) => im.setMatrixAt(i, mat4(t.x, 0.2, t.z)), false);
    this.bulbMat = new THREE.MeshBasicMaterial({ color: 0xf2f2ea });
    this.nightBasic.push([this.bulbMat, new THREE.Color(0xe9e9e2), new THREE.Color(2.6, 2.0, 1.1)]);
    this._zoned(new THREE.SphereGeometry(0.42, 8, 6), this.bulbMat, list, (im, i, t) => im.setMatrixAt(i, mat4(t.x, 7.0, t.z)), false);
    this.poolMat = new THREE.MeshBasicMaterial({ map: T.glowTexture(), color: 0xffc56e, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    this.pools = this._zoned(new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2), this.poolMat, list, (im, i, t) => im.setMatrixAt(i, mat4(t.x, 0.3, t.z)), false);
    for (const p of this.pools) p.visible = false;
  }

  _park() {
    const S = this.scene, w = this.world;
    const pathMat = new THREE.MeshLambertMaterial({ color: 0xe6d6b0 });
    const add = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.receiveShadow = true; S.add(o); return o; };
    add(new THREE.BoxGeometry(7, 0.1, PARK.z1 - PARK.z0 - 8), pathMat, 0, 0.24, PARK_C.z);
    add(new THREE.BoxGeometry(PARK.x1 - PARK.x0 - 8, 0.1, 7), pathMat, 0, 0.245, PARK_C.z);
    // pond + big rubber duck
    this.pondMat = new THREE.MeshPhongMaterial({ color: 0x4fb4ea, specular: 0xffffff, shininess: 100 });
    const pond = add(new THREE.CircleGeometry(POND.r, 40).rotateX(-Math.PI / 2), this.pondMat, POND.x, 0.32, POND.z);
    pond.receiveShadow = true;
    const rim = add(new THREE.TorusGeometry(POND.r, 0.7, 6, 40).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xcfc6b4 }), POND.x, 0.35, POND.z);
    rim.castShadow = true;
    const duck = new THREE.Group(), yel = new THREE.MeshStandardMaterial({ color: 0xffd61f, roughness: 0.35 }), org = new THREE.MeshStandardMaterial({ color: 0xff8a1f, roughness: 0.4 }), blk = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.2 });
    const dp = (g, m, x, y, z, sx, sy, sz_) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz_); o.castShadow = true; duck.add(o); return o; };
    const sph = new THREE.SphereGeometry(1, 20, 14);
    dp(sph, yel, 0, 2.6, 0, 4.4, 3.4, 5.4); dp(sph, yel, 0, 6.3, 3.0, 2.7, 2.6, 2.7); dp(sph, yel, 0, 4.0, -4.6, 2.0, 1.6, 1.8);
    dp(sph, org, 0, 5.9, 5.6, 1.5, 0.6, 1.3); dp(sph, blk, 1.3, 7.1, 5.0, 0.42, 0.42, 0.42); dp(sph, blk, -1.3, 7.1, 5.0, 0.42, 0.42, 0.42);
    dp(sph, yel, 4.0, 3.2, -0.4, 0.9, 2.0, 3.2); dp(sph, yel, -4.0, 3.2, -0.4, 0.9, 2.0, 3.2);
    duck.position.set(POND.x, 0.2, POND.z); S.add(duck); this.duck = duck;
    // fountain
    const stone = new THREE.MeshLambertMaterial({ color: 0xd8d0c0 });
    const f1 = add(new THREE.CylinderGeometry(7, 7.4, 1.0, 20), stone, 0, 0.7, PARK_C.z); f1.castShadow = true;
    add(new THREE.CylinderGeometry(6.4, 6.4, 0.2, 20), this.pondMat, 0, 1.15, PARK_C.z);
    const f2 = add(new THREE.CylinderGeometry(0.7, 1.0, 4.2, 10), stone, 0, 2.6, PARK_C.z); f2.castShadow = true;
    const f3 = add(new THREE.CylinderGeometry(2.8, 0.8, 0.8, 16), stone, 0, 4.8, PARK_C.z); f3.castShadow = true;
    w.addCollider(-5.2, 0, PARK_C.z - 5.2, 5.2, 1.2, PARK_C.z + 5.2);
    w.addCollider(-1.2, 0, PARK_C.z - 1.2, 1.2, 5.2, PARK_C.z + 1.2);
    this.fountain = new THREE.Vector3(0, 5.4, PARK_C.z);
  }

  // ---------- traffic ----------
  _cars() {
    const rnd = this.rnd, lanes = [];
    for (let k = 0; k <= NX; k++) {
      const thru = !(k === 4 || k === 5);
      const ranges = thru ? [[-HL + 4, HL - 4]] : [[-HL + 4, PARK.z0 - 14], [PARK.z1 + 14, HL - 4]];
      for (const [lo, hi] of ranges) lanes.push({ vert: true, k, lo, hi });
    }
    for (let k = 0; k <= NZ; k++) {
      const thru = !(k >= 6 && k <= 9);
      const ranges = thru ? [[-HW + 4, HW - 4]] : [[-HW + 4, PARK.x0 - 14], [PARK.x1 + 14, HW - 4]];
      for (const [lo, hi] of ranges) lanes.push({ vert: false, k, lo, hi });
    }
    const COLORS = [0xffc91f, 0xffc91f, 0xffc91f, 0xe8452c, 0x2c9be8, 0x35b85a, 0xffffff, 0x8a4be8, 0xff7eb6, 0x1fb8a6, 0x30343c];
    for (const L of lanes) {
      const n = Math.max(1, Math.round((L.hi - L.lo) / 230 + rnd() - 0.3));
      for (let i = 0; i < n; i++) {
        const dir = rnd() < 0.5 ? 1 : -1;
        this.cars.push({ L, dir, p: L.lo + ((i + rnd() * 0.6) / n) * (L.hi - L.lo), max: 9 + rnd() * 5, v: 8, x: 0, z: 0, h: 0, lat: -dir * 4.6, color: pick(rnd, COLORS), bump: 0, honkT: 0 });
      }
    }
    const body = mergeGeometries([
      new THREE.BoxGeometry(1.95, 0.8, 4.4).translate(0, 0.78, 0),
      new THREE.BoxGeometry(1.75, 0.12, 2.3).translate(0, 1.86, -0.25),
      ...[-0.45, 0.45].flatMap((x) => [...[-1, -0.25, 0.5].map((z) => [x, 1.92, z]), [x, 1.18, 1.45], [x, 1.18, 1.95]]).map(([x, y, z]) => studGeo(0.2, 0.12, 8).translate(x, y, z)),
    ]);
    const wheel = (x, z) => paint(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 10).rotateZ(Math.PI / 2).translate(x, 0.4, z), 0x1b1b1f);
    const detail = mergeGeometries([
      paint(new THREE.BoxGeometry(1.7, 0.7, 2.25).translate(0, 1.5, -0.25), 0x8fc6ee),
      wheel(-0.95, 1.4), wheel(0.95, 1.4), wheel(-0.95, -1.4), wheel(0.95, -1.4),
      paint(new THREE.BoxGeometry(0.4, 0.22, 0.1).translate(-0.6, 0.85, 2.21), 0xfff6c0), paint(new THREE.BoxGeometry(0.4, 0.22, 0.1).translate(0.6, 0.85, 2.21), 0xfff6c0),
      paint(new THREE.BoxGeometry(0.4, 0.2, 0.1).translate(-0.6, 0.85, -2.21), 0xff3030), paint(new THREE.BoxGeometry(0.4, 0.2, 0.1).translate(0.6, 0.85, -2.21), 0xff3030),
      paint(new THREE.BoxGeometry(1.6, 0.25, 0.12).translate(0, 0.5, 2.22), 0x30343c),
    ]);
    const n = this.cars.length;
    this.carBody = this._inst(body, new THREE.MeshLambertMaterial({ color: 0xffffff }), n, true);
    this.carDetail = this._inst(detail, new THREE.MeshLambertMaterial({ vertexColors: true }), n, false);
    this.cars.forEach((c, i) => this.carBody.setColorAt(i, _c.set(c.color)));
    this.carBody.instanceColor.needsUpdate = true;
    this.shadowCasters.push(this.carBody);
  }

  _updateCars(dt) {
    this.phase = (this.phase + dt) % 16;
    const aveGreen = this.phase < 7, stGreen = this.phase >= 8 && this.phase < 15;
    this.street.update(this.phase);
    const cars = this.cars;
    // the player's vehicles (main.js sets this.vehicles): traffic queues behind them like behind another car,
    // instead of stopping inside one that waits at a red light and shoving it over the line
    const mine = [];
    for (const v of this.vehicles ? this.vehicles() : []) {
      if (v && v.pos && Math.abs(v.pos.y) < 3 && !mine.some((m) => m.v === v)) mine.push({ v, x: v.pos.x, z: v.pos.z, h: v.halfLength || 2.2 });
    }
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i], L = c.L, d = c.dir;
      let target = c.max;
      // traffic light at the next intersection
      const org = L.vert ? -HL + 10 : -HW + 10, nmax = L.vert ? NZ : NX;
      const jn = d > 0 ? Math.ceil((c.p + 13 - org) / CELL) : Math.floor((c.p - 13 - org) / CELL);
      if (jn >= 0 && jn <= nmax) {
        const stop = org + jn * CELL - d * 13, dist = (stop - c.p) * d;
        if (!(L.vert ? aveGreen : stGreen) && dist < 14 && dist > -0.5) target = Math.min(target, Math.max(0, dist * 1.3 - 0.4));
      }
      for (let j = 0; j < cars.length; j++) {
        const o = cars[j];
        if (o === c || o.L !== L || o.dir !== d) continue;
        const gap = (o.p - c.p) * d;
        if (gap > 0 && gap < 13) target = Math.min(target, Math.max(0, (gap - 7) * 1.6));
      }
      for (const m of mine) {
        const gap = ((L.vert ? m.z - c.z : m.x - c.x) * d) - m.h + 2.2, off = L.vert ? m.x - c.x : m.z - c.z;
        if (Math.abs(off) < 2.8 && gap > 0 && gap < 13) target = Math.min(target, Math.max(0, (gap - 7) * 1.6));
      }
      c.v = damp(c.v, target, target < c.v ? 5 : 1.5, dt);
      c.p += c.v * d * dt;
      if (d > 0 && c.p >= L.hi) c.dir = -1; else if (d < 0 && c.p <= L.lo) c.dir = 1;
      const side = L.vert ? -c.dir * 4.6 : c.dir * 4.6;
      c.lat = damp(c.lat, side, 3, dt);
      const hT = L.vert ? (c.dir > 0 ? 0 : Math.PI) : (c.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
      c.h = angleLerp(c.h, hT, 1 - Math.exp(-5 * dt));
      if (L.vert) { c.x = ax(L.k) + c.lat; c.z = c.p; } else { c.x = c.p; c.z = sz(L.k) + c.lat; }
      c.bump = damp(c.bump, 0, 8, dt); c.honkT -= dt;
      mat4(c.x, -c.bump * 0.25, c.z, 1 + c.bump * 0.15, 1 - c.bump * 0.3, 1 + c.bump * 0.15, c.h);
      this.carBody.setMatrixAt(i, _m); this.carDetail.setMatrixAt(i, _m);
    }
    this.carBody.instanceMatrix.needsUpdate = true; this.carDetail.instanceMatrix.needsUpdate = true;
  }

  // ---------- people ----------
  _peds() {
    const rnd = this.rnd, N = 130;
    for (let i = 0; i < N; i++) {
      let bi, bj; do { bi = (rnd() * NX) | 0; bj = (rnd() * NZ) | 0; } while (inPark(bi, bj));
      this.peds.push({ bi, bj, s: rnd() * 4 * 58.4, dir: rnd() < 0.5 ? 1 : -1, v: 1.2 + rnd() * 1.2, ph: rnd() * 6, x: 0, z: 0 });
    }
    this.pedBody = this._inst(crowdBody(), new THREE.MeshLambertMaterial({ vertexColors: true }), N, true);
    this.pedHead = this._inst(crowdHead(), new THREE.MeshLambertMaterial({ vertexColors: true }), N, false);
    const SHIRT = [0xe8452c, 0x2c9be8, 0x35b85a, 0xffc91f, 0x8a4be8, 0xff7eb6, 0x1fb8a6, 0xff8a1f, 0xffffff, 0x3a3f55];
    this.peds.forEach((p, i) => { this.pedBody.setColorAt(i, _c.set(pick(rnd, SHIRT))); rnd(); this.pedHead.setColorAt(i, _c.set(SKIN)); }); // (the spare draw keeps everything after it where it was)
    this.shadowCasters.push(this.pedBody);
  }

  _updatePeds(dt, t) {
    const Lp = 58.4, peds = this.peds;
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      p.s = (p.s + p.v * p.dir * dt + 4 * Lp) % (4 * Lp);
      const side = (p.s / Lp) | 0, u = p.s - side * Lp, x0 = bx(p.bi) + 2.8, z0 = bz(p.bj) + 2.8;
      let x, z, h;
      if (side === 0) { x = x0 + u; z = z0; h = Math.PI / 2; } else if (side === 1) { x = x0 + Lp; z = z0 + u; h = 0; }
      else if (side === 2) { x = x0 + Lp - u; z = z0 + Lp; h = -Math.PI / 2; } else { x = x0; z = z0 + Lp - u; h = Math.PI; }
      if (p.dir < 0) h += Math.PI;
      p.x = x; p.z = z;
      mat4(x, 0.2 + Math.abs(Math.sin(t * 7 + p.ph)) * 0.07, z, 1, 1, 1, h);
      this.pedBody.setMatrixAt(i, _m); this.pedHead.setMatrixAt(i, _m);
    }
    this.pedBody.instanceMatrix.needsUpdate = true; this.pedHead.instanceMatrix.needsUpdate = true;
  }

  // ---------- landmarks ----------
  _bridges() {
    const S = this.scene, w = this.world;
    const mk = (z0, color) => {
      const mat = new THREE.MeshLambertMaterial({ color }), dark = new THREE.MeshLambertMaterial({ color: 0x3d4049 });
      const xA = HW + SHORE - 2, xB = HW + 700, len = xB - xA, t1 = HW + 200, t2 = HW + 500, mid = (t1 + t2) / 2;
      const add = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; S.add(o); return o; };
      add(new THREE.BoxGeometry(len, 0.5, 15), dark, (xA + xB) / 2, 13.76, z0);
      add(new THREE.BoxGeometry(len, 1.6, 17), mat, (xA + xB) / 2, 12.8, z0);
      w.addCollider(xA, 12, z0 - 8.5, xB, 14, z0 + 8.5);
      for (const s of [-1, 1]) { add(new THREE.BoxGeometry(4, 16, 3), mat, xA + 4, 5, z0 + s * 7); w.addCollider(xA + 2, -3, z0 + s * 7 - 1.5, xA + 6, 13, z0 + s * 7 + 1.5, true); }
      for (const tx of [t1, t2]) {
        for (const s of [-1, 1]) { add(new THREE.BoxGeometry(6, 100, 5), mat, tx, 46, z0 + s * 10.5); w.addCollider(tx - 3, -4, z0 + s * 10.5 - 2.5, tx + 3, 96, z0 + s * 10.5 + 2.5, true); }
        add(new THREE.BoxGeometry(6, 5, 21), mat, tx, 93.5, z0); add(new THREE.BoxGeometry(6, 4, 21), mat, tx, 58, z0);
        w.addCollider(tx - 3, 91, z0 - 10.5, tx + 3, 96, z0 + 10.5, true);
      }
      const cableY = (x) => {
        if (x < t1) return 14 + 78 * ((x - xA) / (t1 - xA)) ** 2;
        if (x > t2) return 14 + 78 * ((xB - x) / (xB - t2)) ** 2;
        return 30 + 62 * ((x - mid) / (mid - t1)) ** 2;
      };
      const sus = [];
      for (const s of [-1, 1]) {
        const pts = []; for (let x = xA; x <= xB + 0.1; x += len / 60) pts.push(new THREE.Vector3(x, cableY(x), z0 + s * 9));
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.4, 5), mat, 0, 0, 0);
        for (let x = xA + 12; x < xB; x += 12) { const h = cableY(x) - 14; if (h > 1.5) sus.push({ x, y: 14, z: z0 + s * 9, h }); }
      }
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 1, 0.2).translate(0, 0.5, 0), mat, sus.length);
      sus.forEach((q, i) => im.setMatrixAt(i, mat4(q.x, q.y, q.z, 1, q.h, 1))); im.computeBoundingSphere(); S.add(im);
    };
    mk(sz(6), 0xd9482b); mk(sz(16), 0x5b85a8);
  }

  _pier() {
    const S = this.scene, w = this.world, z0 = HL + SHORE - 1, z1 = HL + 150;
    const wood = new THREE.MeshLambertMaterial({ color: 0xb98a5a });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(100, 5, z1 - z0), wood); pier.position.set(0, -1.9, (z0 + z1) / 2); pier.receiveShadow = true; S.add(pier);
    w.addCollider(-50, -4.4, z0, 50, 0.6, z1);
    const cz = HL + 92, hubY = 37, Rw = 30;
    const white = new THREE.MeshLambertMaterial({ color: 0xf2f2f2 });
    for (const s of [-1, 1]) for (const q of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.4, 40, 1.4), white); leg.position.set(q * 9, hubY / 2, cz + s * 3.5); leg.rotation.z = q * 0.24; leg.castShadow = true; S.add(leg);
    }
    this.wheelMat = new THREE.MeshLambertMaterial({ color: 0xff5fa2, emissive: 0xff5fa2, emissiveIntensity: 0 });
    const wheel = new THREE.Group(); wheel.position.set(0, hubY, cz);
    for (const s of [-1, 1]) { const rim = new THREE.Mesh(new THREE.TorusGeometry(Rw, 0.45, 6, 48), this.wheelMat); rim.position.z = s * 2; wheel.add(rim); const r2 = new THREE.Mesh(new THREE.TorusGeometry(Rw * 0.55, 0.3, 6, 36), this.wheelMat); r2.position.z = s * 2; wheel.add(r2); }
    const spokeG = new THREE.BoxGeometry(0.3, Rw * 2, 0.3);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const sp = new THREE.Mesh(spokeG, white); sp.rotation.z = (i / 6) * Math.PI; sp.position.z = s * 2; wheel.add(sp); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 6, 12).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xffd61f })); wheel.add(hub);
    this.cabins = [];
    const CAB = [0xe8452c, 0x2c9be8, 0x35b85a, 0xffc91f, 0x8a4be8, 0xff8a1f];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, cab = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3, 3), new THREE.MeshLambertMaterial({ color: CAB[i % CAB.length] })); b.position.y = -2.2; b.castShadow = true; cab.add(b);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.2, 4).rotateY(Math.PI / 4), white); roof.position.y = -0.2; cab.add(roof);
      cab.position.set(Math.cos(a) * Rw, Math.sin(a) * Rw, 0); wheel.add(cab); this.cabins.push(cab);
    }
    S.add(wheel); this.wheel = wheel;
  }

  _balloons() {
    const spots = [[-62, 72, PARK_C.z + 60], [74, 96, PARK_C.z - 120], [-250, 120, 150], [262, 104, 420], [20, 88, 790], [-200, 80, -700]];
    const PAL = [[0xe8452c, 0xffffff], [0x2c9be8, 0xffd61f], [0x35b85a, 0xffffff], [0x8a4be8, 0xff7eb6], [0xff8a1f, 0x1fb8a6], [0xff5fa2, 0xffffff]];
    spots.forEach(([x, y, z], i) => {
      const g = new THREE.Group();
      const geo = new THREE.SphereGeometry(7, 16, 12), pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
      const a = new THREE.Color(PAL[i][0]), b = new THREE.Color(PAL[i][1]);
      for (let k = 0; k < pos.count; k++) { const an = Math.atan2(pos.getZ(k), pos.getX(k)) + Math.PI; const c = Math.floor((an / (Math.PI * 2)) * 8 + 0.001) % 2 ? a : b; col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const env = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); env.scale.y = 1.18; env.castShadow = true; g.add(env);
      const neck = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4, 10), new THREE.MeshLambertMaterial({ color: PAL[i][0] })); neck.rotation.x = Math.PI; neck.position.y = -8.4; g.add(neck);
      const basket = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.9, 2.4), new THREE.MeshLambertMaterial({ color: 0x9a6a3c })); basket.position.y = -12.5; basket.castShadow = true; g.add(basket);
      g.position.set(x, y, z); this.scene.add(g);
      this.balloons.push({ g, x, y, z, ph: i * 1.7 });
    });
  }

  _blimp() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshLambertMaterial({ color: 0xf2f2f2 })); body.scale.set(7, 7, 22); g.add(body);
    const stripe = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 6, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.16), new THREE.MeshLambertMaterial({ color: 0xff5a36 })); stripe.scale.set(7.1, 7.1, 22.2); stripe.rotation.x = Math.PI / 2; g.add(stripe);
    const fin = new THREE.MeshLambertMaterial({ color: 0x2c9be8 });
    for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 6), fin); f.position.set(Math.sin(r) * 5, Math.cos(r) * 5, -17); f.rotation.z = -r; g.add(f); }
    const gon = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 8), new THREE.MeshLambertMaterial({ color: 0x3a3f55 })); gon.position.y = -7.6; g.add(gon);
    this.bannerMat = new THREE.MeshBasicMaterial({ transparent: true });
    for (const s of [1, -1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(30, 7.5), this.bannerMat); b.position.set(s * 7.3, 0.5, 0); b.rotation.y = (s * Math.PI) / 2; g.add(b); }
    this.scene.add(g); this.blimp = g; this.setBlimpText('BRICK CITY!');
  }
  setBlimpText(txt) {
    if (this.bannerMat.map) this.bannerMat.map.dispose();
    this.bannerMat.map = T.textTexture(txt, { w: 1024, h: 256, size: 190, color: '#ff3b6b', stroke: '#ffffff', italic: false });
    this.bannerMat.needsUpdate = true;
  }

  _clouds() {
    const rnd = this.rnd, blobs = [];
    for (let c = 0; c < 18; c++) {
      const cl = { x: (rnd() - 0.5) * 3600, y: 260 + rnd() * 170, z: (rnd() - 0.5) * 3600, v: 2 + rnd() * 3, parts: [] };
      const n = 5 + ((rnd() * 4) | 0), s = 18 + rnd() * 22;
      for (let k = 0; k < n; k++) cl.parts.push([(k - n / 2) * s * 0.7 + rnd() * 8, rnd() * s * 0.25, (rnd() - 0.5) * s * 0.8, s * (0.7 + rnd() * 0.6)]);
      this.clouds.push(cl); blobs.push(...cl.parts);
    }
    this.cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8fa8d8, emissiveIntensity: 0.25, fog: false, flatShading: true });
    this.cloudMesh = this._inst(new THREE.IcosahedronGeometry(1, 1), this.cloudMat, blobs.length, false);
  }
  _updateClouds(dt) {
    let i = 0;
    for (const c of this.clouds) {
      c.x += c.v * dt; if (c.x > 1900) c.x = -1900;
      for (const [ox, oy, oz, s] of c.parts) this.cloudMesh.setMatrixAt(i++, mat4(c.x + ox, c.y + oy, c.z + oz, s, s * 0.62, s));
    }
    this.cloudMesh.instanceMatrix.needsUpdate = true;
  }

  _farShore() {
    const rnd = this.rnd, S = this.scene, land = new THREE.MeshLambertMaterial({ color: 0x8fae7e });
    const e = new THREE.Mesh(new THREE.BoxGeometry(900, 6, 4400), land); e.position.set(HW + 700 + 450 - 6, -2.5, 0); S.add(e);
    this.world.addCollider(HW + 694, -6, -2200, HW + 1594, 0.5, 2200);
    const wv = new THREE.Mesh(new THREE.BoxGeometry(900, 6, 4400), land); wv.position.set(-HW - 650 - 450, -2.5, 0); S.add(wv);
    const N = 240, im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), N);
    for (let i = 0; i < N; i++) {
      const east = i % 2 === 0, x = east ? HW + 730 + rnd() * 500 : -HW - 680 - rnd() * 500, z = (rnd() - 0.5) * 3600;
      const s = 26 + rnd() * 44, h = 16 + rnd() * rnd() * 130;
      im.setMatrixAt(i, mat4(x, 0.5, z, s, h, s * (0.7 + rnd() * 0.6)));
      im.setColorAt(i, _c.set(pick(rnd, [0xb8c4d4, 0xc9b8a8, 0xa8b8c8, 0xd4c8b8, 0x9fb0c4, 0xc4a898])));
    }
    im.computeBoundingSphere(); S.add(im);
  }

  // ---------- moving things the player and the car bump into: traffic and the duck ----------
  dynamic(c, r, vel, skipCars = false) {
    for (let i = 0; !skipCars && i < this.cars.length; i++) {
      const car = this.cars[i], dx = c.x - car.x, dz = c.z - car.z;
      if (Math.abs(dx) > 3.2 || Math.abs(dz) > 3.2 || c.y - r > 2.0) continue;
      const along = Math.abs(Math.cos(car.h)) > 0.7, hx = along ? 1.05 : 2.25, hz = along ? 2.25 : 1.05;
      const qx = clamp(dx, -hx, hx), qz = clamp(dz, -hz, hz), qy = clamp(c.y, 0, 1.9);
      const ex = dx - qx, ey = c.y - qy, ez = dz - qz, d2 = ex * ex + ey * ey + ez * ez;
      if (d2 >= r * r) continue;
      if (Math.abs(dx) / hx > Math.abs(dz) / hz) { c.x = car.x + Math.sign(dx) * (hx + r); vel.x = Math.sign(dx) * Math.max(Math.abs(vel.x) * 0.3, 4); }
      else { c.z = car.z + Math.sign(dz) * (hz + r); vel.z = Math.sign(dz) * Math.max(Math.abs(vel.z) * 0.3, 4); }
      const honk = car.honkT <= 0; car.honkT = 1.5;
      return { kind: 'car', honk };
    }
    const d = this.duck.position, dx = c.x - d.x, dy = (c.y - (d.y + 3.4)) * 1.2, dz = (c.z - d.z) * 0.85, dd = Math.hypot(dx, dy, dz);
    if (dd < 5.2 + r && dd > 0.01) {
      const nx = dx / dd, ny = dy / dd, nz = dz / dd, push = 5.2 + r - dd;
      c.x += nx * push; c.y += Math.max(0, ny) * push; c.z += nz * push;
      const vn = vel.x * nx + vel.z * nz; if (vn < 0) { vel.x -= nx * vn; vel.z -= nz * vn; }
      return { kind: 'duck' };
    }
    return null;
  }

  setShadows(on) { for (const m of this.shadowCasters) m.castShadow = on; }

  update(dt, t, night) {
    this._updateCars(dt);
    this._updatePeds(dt, t);
    this._updateClouds(dt);
    this.prisonIsland.update(dt, t, night);
    this.wheel.rotation.z += dt * 0.12;
    for (const c of this.cabins) c.rotation.z = -this.wheel.rotation.z;
    for (const b of this.balloons) { b.g.position.y = b.y + Math.sin(t * 0.5 + b.ph) * 3; b.g.rotation.y = t * 0.1 + b.ph; }
    this.duck.position.y = 0.2 + Math.sin(t * 1.5) * 0.25; this.duck.rotation.y = Math.sin(t * 0.3) * 0.6; this.duck.rotation.z = Math.sin(t * 1.1) * 0.05;
    const a = t * 0.045; this.blimp.position.set(Math.cos(a) * 300, 185 + Math.sin(t * 0.3) * 4, 120 + Math.sin(a) * 520); this.blimp.rotation.y = Math.atan2(-Math.sin(a) * 300, Math.cos(a) * 520);
    if (night !== this.night) {
      this.night = night;
      for (const [m, d, n] of this.nightBasic) m.color.copy(d).lerp(n, night);
      this.poolMat.opacity = night * 0.42; for (const p of this.pools) p.visible = night > 0.05;
      this.wheelMat.emissiveIntensity = night * 1.6;
      this.cloudMat.color.setScalar(1 - night * 0.72); this.cloudMat.emissiveIntensity = 0.25 - night * 0.1;
      for (const m of this.adMats) m.color.setScalar(1 - night * 0.25);
      this.pondMat.color.set(0x4fb4ea).lerp(_c.set(0x1a3a7a), night);
    }
  }
}
