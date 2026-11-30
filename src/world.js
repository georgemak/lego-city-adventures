// City layout, buildings, ground and collision.
import * as THREE from 'three';
import { mulberry32, clamp, pick } from './util.js';
import * as T from './textures.js';

export const BLOCK = 64, STREET = 20, CELL = 84, NX = 9, NZ = 21;
export const HW = (NX * CELL + STREET) / 2; // 388
export const HL = (NZ * CELL + STREET) / 2; // 892
export const ax = (k) => -HW + 10 + k * CELL; // avenue centre lines (run north-south)
export const sz = (k) => -HL + 10 + k * CELL; // street centre lines (run east-west)
export const bx = (i) => -HW + 20 + i * CELL; // block min corner
export const bz = (j) => -HL + 20 + j * CELL;
export const PARK = { i0: 3, i1: 5, j0: 5, j1: 9, x0: bx(3), x1: bx(5) + BLOCK, z0: bz(5), z1: bz(9) + BLOCK };
export const WATER_Y = -2;
export const SHORE = 6;
export const inPark = (i, j) => i >= PARK.i0 && i <= PARK.i1 && j >= PARK.j0 && j <= PARK.j1;

// Blocks kept empty (bare pavement) for a landmark that an adventure builds itself: the car wash, the depot …
// Call reserveBlock(i, j) when your module loads, before the World is built (main builds it after every import).
const RESERVED = new Set();
export function reserveBlock(i, j) { RESERVED.add(i + ',' + j); }
export const isReserved = (i, j) => RESERVED.has(i + ',' + j);

export class GeoBuf {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; this.count = 0; }
  quad(a, b, c, d, nx, ny, nz, u0, v0, u1, v1, col, sb = 1) {
    const base = this.count;
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    for (let k = 0; k < 4; k++) this.n.push(nx, ny, nz);
    this.uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    const [r, g, bl] = col;
    this.c.push(r * sb, g * sb, bl * sb, r * sb, g * sb, bl * sb, r, g, bl, r, g, bl);
    this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    this.count += 4;
  }
  walls(x0, z0, x1, z1, y0, y1, us, vs, uo, vo, col, sb = 1) {
    const w = x1 - x0, d = z1 - z0, v0 = vo, v1 = vo + (y1 - y0) / vs;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0, 0, 1, uo, v0, uo + w / us, v1, col, sb);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0, 0, -1, uo, v0, uo + w / us, v1, col, sb);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 1, 0, 0, uo, v0, uo + d / us, v1, col, sb);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -1, 0, 0, uo, v0, uo + d / us, v1, col, sb);
  }
  // horizontal quad with explicit UVs (u along x, v along -z)
  flat(x0, z0, x1, z1, y, u0, v0, u1, v1, col) {
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], 0, 1, 0, u0, v0, u1, v1, col);
  }
  // horizontal quad, u along z and v along x
  flatR(x0, z0, x1, z1, y, u0, v0, u1, v1, col) {
    this.quad([x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], 0, 1, 0, u0, v0, u1, v1, col);
  }
  flatW(x0, z0, x1, z1, y, us, col) { this.flat(x0, z0, x1, z1, y, x0 / us, -z1 / us, x1 / us, -z0 / us, col); }
  box(x0, y0, z0, x1, y1, z1, col, sb = 1) {
    this.walls(x0, z0, x1, z1, y0, y1, 1, 1, 0, 0, col, sb);
    this.flat(x0, z0, x1, z1, y1, 0, 0, 1, 1, col);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

const TINTS = [
  ['#d63a26', '#f2c12e', '#3579c8', '#e8cd98', '#b5482f', '#4a9b4a', '#f08a33', '#f4efe4'], // brick colours
  ['#f4efe4', '#e6d6ae', '#ffffff', '#c9ccd0', '#f2dca0', '#b9d3e8'],
  ['#ffffff', '#c4ecff', '#aaffea', '#ffe6b4', '#d6dcff', '#ffcfde', '#b8f0c8'],
  ['#ffffff', '#ffd75e', '#8cc4ee', '#ffa765', '#9fd79a', '#f2766a'],
  ['#e8cd98', '#f2c12e', '#c9703f', '#f6ecdc', '#7fa8c9', '#d98a6a'],
];
const rgb = (c) => [c.r, c.g, c.b];

export class World {
  constructor(scene, aniso) {
    this.scene = scene;
    this.rnd = mulberry32(20240607);
    this.colliders = []; this.hash = new Map(); this.HC = 42;
    this.rooftops = []; this.billboards = [];
    this.lands = []; // land beyond the island's shore that can be driven and walked on (addLand)
    this.props = { tanks: [], acs: [], antennas: [] };
    this.nightMats = []; this.cityMeshes = [];
    this.res = { ground: false, wall: false, ceil: false, nx: 0, nz: 0, box: null };
    this.chunks = new Map();
    this.spawn = new THREE.Vector3(0, 0.2, 27); // on the pavement in front of the start building, by the parked car
    this._materials(aniso);
    this._ground(aniso);
    this._city();
  }

  // ---------- collision ----------
  addCollider(minX, minY, minZ, maxX, maxY, maxZ, building = false) {
    const b = { minX, minY, minZ, maxX, maxY, maxZ, building };
    this.colliders.push(b);
    const HC = this.HC;
    for (let ix = Math.floor(minX / HC); ix <= Math.floor(maxX / HC); ix++)
      for (let iz = Math.floor(minZ / HC); iz <= Math.floor(maxZ / HC); iz++) {
        const k = (ix + 100) * 1000 + iz + 100;
        let l = this.hash.get(k); if (!l) { l = []; this.hash.set(k, l); }
        l.push(b);
      }
    return b;
  }

  // more land out in the sea, level with the promenade; it must overlap the shore (or other land) to be reachable
  addLand(x0, z0, x1, z1) { this.lands.push({ x0, z0, x1, z1 }); }
  // keeps a point m metres inside the island or any other land; true if it had to be moved
  keepOnLand(p, m) {
    const x1 = HW + SHORE - m, z1 = HL + SHORE - m;
    let nx = clamp(p.x, -x1, x1), nz = clamp(p.z, -z1, z1), best = Math.hypot(p.x - nx, p.z - nz);
    for (const l of this.lands) {
      const x = clamp(p.x, l.x0 + m, l.x1 - m), z = clamp(p.z, l.z0 + m, l.z1 - m), d = Math.hypot(p.x - x, p.z - z);
      if (d < best) { best = d; nx = x; nz = z; }
    }
    if (best === 0) return false;
    p.x = nx; p.z = nz; return true;
  }

  groundHeight(x, z) {
    if (Math.abs(x) > HW + SHORE || Math.abs(z) > HL + SHORE) {
      for (const l of this.lands) if (x >= l.x0 && x <= l.x1 && z >= l.z0 && z <= l.z1) return 0.2;
      return -50;
    }
    if (x > PARK.x0 && x < PARK.x1 && z > PARK.z0 && z < PARK.z1) return 0.2;
    if (Math.abs(x) > HW || Math.abs(z) > HL) return 0.2;
    const fx = x + HW - STREET, fz = z + HL - STREET;
    const wx = fx - Math.floor(fx / CELL) * CELL, wz = fz - Math.floor(fz / CELL) * CELL;
    return wx < BLOCK && wz < BLOCK && fx >= 0 && fz >= 0 ? 0.2 : 0;
  }
  onIsland(x, z) { return Math.abs(x) <= HW + SHORE && Math.abs(z) <= HL + SHORE; }

  collideSphere(c, r) {
    const res = this.res; res.ground = res.wall = res.ceil = false; res.box = null; res.nx = res.nz = 0;
    const HC = this.HC;
    const ix0 = Math.floor((c.x - r) / HC), ix1 = Math.floor((c.x + r) / HC);
    const iz0 = Math.floor((c.z - r) / HC), iz1 = Math.floor((c.z + r) / HC);
    for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
      const list = this.hash.get((ix + 100) * 1000 + iz + 100);
      if (!list) continue;
      for (let k = 0; k < list.length; k++) {
        const b = list[k];
        if (c.y - r > b.maxY || c.y + r < b.minY) continue;
        const qx = clamp(c.x, b.minX, b.maxX), qy = clamp(c.y, b.minY, b.maxY), qz = clamp(c.z, b.minZ, b.maxZ);
        const dx = c.x - qx, dy = c.y - qy, dz = c.z - qz, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= r * r) continue;
        let nx = 0, ny = 0, nz = 0;
        if (d2 > 1e-10) {
          const d = Math.sqrt(d2); nx = dx / d; ny = dy / d; nz = dz / d;
          const pen = r - d; c.x += nx * pen; c.y += ny * pen; c.z += nz * pen;
        } else {
          const pxm = c.x - b.minX, pxM = b.maxX - c.x, pzm = c.z - b.minZ, pzM = b.maxZ - c.z, pyM = b.maxY - c.y;
          const pym = b.minY > 0.5 ? c.y - b.minY : 1e9;
          const m = Math.min(pxm, pxM, pzm, pzM, pyM, pym);
          if (m === pyM) { ny = 1; c.y = b.maxY + r; }
          else if (m === pxm) { nx = -1; c.x = b.minX - r; }
          else if (m === pxM) { nx = 1; c.x = b.maxX + r; }
          else if (m === pzm) { nz = -1; c.z = b.minZ - r; }
          else if (m === pzM) { nz = 1; c.z = b.maxZ + r; }
          else { ny = -1; c.y = b.minY - r; }
        }
        if (ny > 0.5) res.ground = true;
        else if (ny < -0.5) res.ceil = true;
        else {
          res.wall = true; res.box = b;
          if (Math.abs(nx) > Math.abs(nz)) { res.nx = Math.sign(nx); res.nz = 0; } else { res.nx = 0; res.nz = Math.sign(nz); }
        }
      }
    }
    return res;
  }

  pointInside(x, y, z) {
    const list = this.hash.get((Math.floor(x / this.HC) + 100) * 1000 + Math.floor(z / this.HC) + 100);
    if (!list) return null;
    for (let k = 0; k < list.length; k++) {
      const b = list[k];
      if (x > b.minX && x < b.maxX && y > b.minY && y < b.maxY && z > b.minZ && z < b.maxZ) return b;
    }
    return null;
  }

  // height of the highest surface directly below a point
  floorBelow(x, y, z) {
    let best = Math.max(this.groundHeight(x, z), WATER_Y);
    const list = this.hash.get((Math.floor(x / this.HC) + 100) * 1000 + Math.floor(z / this.HC) + 100);
    if (list) for (let k = 0; k < list.length; k++) {
      const b = list[k];
      if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ && b.maxY <= y + 0.3 && b.maxY > best) best = b.maxY;
    }
    return best;
  }

  // distance along a ray before hitting a collider (coarse marching)
  rayDist(ox, oy, oz, dx, dy, dz, maxD) {
    for (let s = 0.8; s <= maxD; s += 0.8) {
      if (this.pointInside(ox + dx * s, oy + dy * s, oz + dz * s)) return s - 0.8;
      if (oy + dy * s < 0.3) return s - 0.4;
    }
    return maxD;
  }

  // ---------- materials ----------
  _materials(aniso) {
    const rnd = this.rnd, M = (this.mats = {});
    const lam = (t, k) => {
      const m = new THREE.MeshLambertMaterial({ map: t.map, emissiveMap: t.emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true });
      this.nightMats.push([m, k]); return m;
    };
    for (let s = 0; s < 5; s++) M['f' + s] = lam(T.facadeTextures(s, rnd, aniso), 1.15);
    M.shop0 = lam(T.shopTextures(0, aniso), 1.5);
    M.shop1 = lam(T.shopTextures(1, aniso), 1.5);
    M.lobby = lam(T.lobbyTextures(aniso), 1.3);
    M.roof = new THREE.MeshLambertMaterial({ map: T.roofTexture(rnd), vertexColors: true });
    M.trim = new THREE.MeshLambertMaterial({ vertexColors: true });
    M.road = new THREE.MeshLambertMaterial({ map: T.roadTexture(rnd, aniso), vertexColors: true });
    M.cross = new THREE.MeshLambertMaterial({ map: T.crossTexture(rnd, aniso), vertexColors: true });
    M.walk = new THREE.MeshLambertMaterial({ map: T.sidewalkTexture(rnd, aniso), vertexColors: true });
    M.grass = new THREE.MeshLambertMaterial({ map: T.grassTexture(rnd, aniso), vertexColors: true });
  }

  _buf(i, j, mk) {
    const key = ((i / 3) | 0) + ',' + ((j / 3) | 0);
    let c = this.chunks.get(key); if (!c) { c = {}; this.chunks.set(key, c); }
    return c[mk] || (c[mk] = new GeoBuf());
  }

  // ---------- ground ----------
  _ground(aniso) {
    const W = [1, 1, 1], road = new GeoBuf(), cross = new GeoBuf(), walk = new GeoBuf(), grass = new GeoBuf(), curb = new GeoBuf();
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) {
      const x = ax(i), z = sz(j);
      cross.flat(x - 10, z - 10, x + 10, z + 10, 0, 0, 0, 1, 1, W);
      if (j < NZ) road.flat(x - 10, z + 10, x + 10, z + 74, 0, 0, 0, 1, 3.2, W);
      if (i < NX) road.flatR(x + 10, z - 10, x + 74, z + 10, 0, 0, 0, 1, 3.2, W);
    }
    const C = [0.62, 0.61, 0.58];
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (inPark(i, j)) continue;
      const x = bx(i), z = bz(j);
      walk.flatW(x, z, x + BLOCK, z + BLOCK, 0.2, 8, W);
      curb.walls(x, z, x + BLOCK, z + BLOCK, 0, 0.2, 1, 1, 0, 0, C);
    }
    // park
    const P = PARK;
    walk.flatW(P.x0, P.z0, P.x1, P.z1, 0.2, 8, W);
    curb.walls(P.x0, P.z0, P.x1, P.z1, 0, 0.2, 1, 1, 0, 0, C);
    grass.flatW(P.x0 + 4, P.z0 + 4, P.x1 - 4, P.z1 - 4, 0.24, 14, W);
    // promenade ring + sea wall
    const a = HW, b = HL, s = SHORE;
    walk.flatW(-a - s, -b - s, -a, b + s, 0.2, 8, W); walk.flatW(a, -b - s, a + s, b + s, 0.2, 8, W);
    walk.flatW(-a, -b - s, a, -b, 0.2, 8, W); walk.flatW(-a, b, a, b + s, 0.2, 8, W);
    curb.walls(-a - s, -b - s, a + s, b + s, -7, 0.2, 1, 1, 0, 0, [0.5, 0.5, 0.52], 0.6);
    const add = (buf, mat) => {
      const m = new THREE.Mesh(buf.build(), mat); m.receiveShadow = true; m.matrixAutoUpdate = false; this.scene.add(m); return m;
    };
    add(road, this.mats.road); add(cross, this.mats.cross); add(walk, this.mats.walk); add(grass, this.mats.grass); add(curb, this.mats.trim);

    const wn = T.waterNormalTexture(); wn.repeat.set(260, 260);
    this.waterMat = new THREE.MeshPhongMaterial({ color: 0x2f8fd6, specular: 0xbfe6ff, shininess: 90, normalMap: wn, normalScale: new THREE.Vector2(0.7, 0.7) });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), this.waterMat);
    water.rotation.x = -Math.PI / 2; water.position.y = WATER_Y; water.receiveShadow = false;
    this.scene.add(water); this.water = water;
  }

  // ---------- buildings ----------
  _city() {
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { if (!inPark(i, j)) this._block(i, j); }
    for (const c of this.chunks.values()) for (const mk in c) {
      const m = new THREE.Mesh(c[mk].build(), this.mats[mk]);
      m.castShadow = mk !== 'roof'; m.receiveShadow = true; m.matrixAutoUpdate = false;
      this.scene.add(m); this.cityMeshes.push(m);
    }
    this.chunks = null;
  }

  _block(i, j) {
    if (!this._dry && isReserved(i, j)) {
      // build it as usual into throw-away buffers: the same random numbers are drawn, so the rest of the city stays as it was
      const keep = { chunks: this.chunks, colliders: this.colliders, hash: this.hash, rooftops: this.rooftops, billboards: this.billboards, props: this.props };
      Object.assign(this, { chunks: new Map(), colliders: [], hash: new Map(), rooftops: [], billboards: [], props: { tanks: [], acs: [], antennas: [] }, _dry: true });
      this._block(i, j);
      Object.assign(this, keep, { _dry: false });
      return;
    }
    const rnd = this.rnd, X0 = bx(i) + 3.5, Z0 = bz(j) + 3.5;
    if (i === 4 && j === 12) {
      const cx = bx(i) + 32, cz = bz(j) + 32;
      this._building(i, j, cx - 22.5, cz - 22.5, cx + 22.5, cz + 22.5, 291.6, 2, new THREE.Color('#ffe2a0'),
        { tiers: [[0, 4.6, 151.6], [6, 151.6, 232.1], [12, 232.1, 291.6]], noProps: true, spire: 52 });
      return;
    }
    if (i === 4 && j === 10) {
      const cx = bx(i) + 32, cz = bz(j) + 32;
      this._building(i, j, cx - 22.5, cz - 22.5, cx + 22.5, cz + 22.5, 46.6, 1, new THREE.Color('#f2e6d0'), { noProps: true, start: true }); // the start building just south of the park
      return;
    }
    const mid = Math.exp(-(((j - 12.5) / 2.6) ** 2)) * Math.exp(-(((i - 4) / 3.2) ** 2));
    const down = Math.exp(-(((j - 18.5) / 2.2) ** 2)) * Math.exp(-(((i - 4) / 3.0) ** 2));
    const parkSide = j >= 4 && j <= 10 && (i === 2 || i === 6) ? 1 : 0;
    const H = 13 + rnd() * 26 + mid * (70 + rnd() * 150) + down * (60 + rnd() * 130) + parkSide * (25 + rnd() * 30);
    const tall = H > 90;
    const nx = tall ? (rnd() < 0.55 ? 1 : 2) : pick(rnd, [1, 2, 2, 3]);
    const nz = tall ? (rnd() < 0.55 ? 1 : 2) : pick(rnd, [1, 2, 2, 3]);
    const seg = (n) => (n === 1 ? [[0, 57]] : n === 2 ? [[0, 27], [30, 57]] : [[0, 18], [19.5, 37.5], [39, 57]]);
    for (const [xa, xb] of seg(nx)) for (const [za, zb] of seg(nz)) {
      let h = H * (0.5 + 0.8 * rnd());
      if (!tall) h = Math.min(h, 85);
      h = 4.6 + Math.max(2, Math.round((h - 4.6) / 3.5)) * 3.5;
      let x0 = X0 + xa, x1 = X0 + xb, z0 = Z0 + za, z1 = Z0 + zb;
      if (xb - xa >= 27 && rnd() < 0.25) { if (rnd() < 0.5) x0 += 3; else x1 -= 3; }
      if (zb - za >= 27 && rnd() < 0.25) { if (rnd() < 0.5) z0 += 3; else z1 -= 3; }
      const style = h > 80 ? pick(rnd, [2, 2, 4, 3, 2]) : h > 40 ? pick(rnd, [0, 1, 2, 3, 4, 1]) : pick(rnd, [0, 0, 1, 0, 3]);
      const tint = new THREE.Color(pick(rnd, TINTS[style]));
      this._building(i, j, x0, z0, x1, z1, h, style, tint, {
        commercial: rnd() < (mid + down > 0.1 ? 0.85 : 0.5), hot: mid + down,
        edgeW: x0 === X0, edgeE: x1 === X0 + 57,
      });
    }
  }

  _building(i, j, x0, z0, x1, z1, h, style, tint, o = {}) {
    const rnd = this.rnd, col = rgb(tint);
    const fb = this._buf(i, j, 'f' + style), tb = this._buf(i, j, 'trim'), rb = this._buf(i, j, 'roof');
    const uo = ((rnd() * 8) | 0) / 8, vo = ((rnd() * 8) | 0) / 8;
    const trimCol = col.map((v) => v * 0.72), roofCol = col.map((v) => v * (0.85 + rnd() * 0.15)); // roofs in the building's own colour, like one big brick
    if (o.start) { rnd(); rnd(); } // a lobby instead of shops, drawing the same two random numbers so the rest of the city stays as it was
    if (o.commercial) this._buf(i, j, 'shop' + ((rnd() * 2) | 0)).walls(x0, z0, x1, z1, 0.2, 4.6, 48, 4.4, ((rnd() * 4) | 0) / 4, 0, [1, 1, 1], 0.85);
    else this._buf(i, j, 'lobby').walls(x0, z0, x1, z1, 0.2, 4.6, 12, 4.4, 0, 0, col.map((v) => v * 0.5 + 0.5), 0.85);
    tb.box(x0 - 0.25, 4.45, z0 - 0.25, x1 + 0.25, 4.8, z1 + 0.25, trimCol);
    let tiers = o.tiers;
    const dim = Math.min(x1 - x0, z1 - z0);
    if (!tiers) {
      if (h > 85 && dim >= 24) {
        const snap = (y) => 4.6 + Math.round((y - 4.6) / 3.5) * 3.5;
        const y1 = snap(h * (0.5 + rnd() * 0.2)), y2 = snap(h * (0.8 + rnd() * 0.1));
        const in1 = dim >= 54 ? pick(rnd, [3, 6]) : 3, in2 = in1 + (dim >= 54 ? pick(rnd, [3, 6]) : 3);
        tiers = [[0, 4.6, y1], [in1, y1, y2], [in2, y2, h]];
      } else tiers = [[0, 4.6, h]];
    }
    let tx0, tz0, tx1, tz1, top = h;
    for (const [ins, ya, yb] of tiers) {
      tx0 = x0 + ins; tz0 = z0 + ins; tx1 = x1 - ins; tz1 = z1 - ins; top = yb;
      fb.walls(tx0, tz0, tx1, tz1, ya, yb, 24, 28, uo, vo, col, 0.74);
      tb.box(tx0 - 0.35, yb, tz0 - 0.35, tx1 + 0.35, yb + 0.6, tz1 + 0.35, trimCol);
      rb.flatW(tx0, tz0, tx1, tz1, yb + 0.62, 6, roofCol);
      this.addCollider(tx0, ya === 4.6 ? 0 : ya, tz0, tx1, yb + 0.6, tz1, true);
    }
    const ry = top + 0.62, tw = tx1 - tx0, td = tz1 - tz0, cx = (tx0 + tx1) / 2, cz = (tz0 + tz1) / 2;
    this.rooftops.push({ x: cx, z: cz, y: ry, w: tw, d: td, i, j, col: roofCol });
    if (o.spire) this.props.antennas.push([cx, ry, cz, o.spire, 2.2]);
    if (!o.noProps) {
      if (h < 80 && tw >= 12 && td >= 12 && rnd() < 0.55) {
        const px = tx0 + 4 + rnd() * (tw - 8), pz = tz0 + 4 + rnd() * (td - 8);
        this.props.tanks.push([px, ry, pz, 0.9 + rnd() * 0.4]);
        this.addCollider(px - 1.8, ry, pz - 1.8, px + 1.8, ry + 6.2, pz + 1.8);
      }
      const n = 1 + ((rnd() * 3) | 0);
      for (let k = 0; k < n; k++) this.props.acs.push([tx0 + 2 + rnd() * (tw - 4), ry, tz0 + 2 + rnd() * (td - 4), 1.2 + rnd() * 1.6, 0.9 + rnd() * 0.8]);
      if (h > 100 && rnd() < 0.75) this.props.antennas.push([cx, ry, cz, 12 + rnd() * 22, 0.5]);
      // billboards on avenue-facing walls
      if ((o.hot > 0.2 || rnd() < 0.06) && h > 34 && z1 - z0 >= 18 && (o.edgeE || o.edgeW) && rnd() < 0.5) {
        const w = Math.min(24, z1 - z0 - 3), bh = w / 2, e = o.edgeE;
        this.billboards.push({ x: e ? x1 + 0.5 : x0 - 0.5, y: 8 + bh / 2 + rnd() * Math.min(14, h - bh - 12), z: (z0 + z1) / 2, dir: e ? 1 : -1, w, h: bh });
      }
    }
  }
}
