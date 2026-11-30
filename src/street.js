// What stands on the pavements: more street trees (each in a grate), benches, bins, hydrants, mailboxes, news boxes,
// planters, bus shelters, food carts, and traffic lights that follow the traffic.
// Trees are instanced like the ones in props.js. Everything else is baked into one static mesh per stretch of the island,
// so all of it costs a handful of draw calls. Nothing here has collision, the same as the existing trees and lamp posts.
import * as THREE from 'three';
import { mulberry32, clamp, pick } from './util.js';
import { HL, NX, NZ, BLOCK, bx, bz, inPark } from './world.js';
import { brickLeaf } from './brick.js';

const ZONES = 7;
const zoneOf = (z) => clamp(Math.floor(((z + HL) / (2 * HL)) * ZONES), 0, ZONES - 1);
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
const place = (x, y, z, sx, sy, sz, ry) => { _e.set(0, ry, 0); return _m.compose(_p.set(x, y, z), _q.setFromEuler(_e), _s.set(sx, sy, sz)); };
const B = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const C = (r0, r1, h, n) => new THREE.CylinderGeometry(r0, r1, h, n);

// A template is a list of [geometry, colour] parts flattened to plain triangles. Colour null takes the tint given when placed.
function template(parts) {
  const pos = [], nor = [], col = [];
  for (const [g0, hex] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    if (!g0.index) g.computeVertexNormals(); // faceted shapes keep their facets
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    if (hex != null) _c.set(hex);
    for (let i = 0; i < p.length; i += 3) {
      pos.push(p[i], p[i + 1], p[i + 2]); nor.push(n[i], n[i + 1], n[i + 2]);
      if (hex == null) col.push(-1, 0, 0); else col.push(_c.r, _c.g, _c.b);
    }
  }
  return { pos, nor, col };
}

const WOOD = 0xa9713f, IRON = 0x2f3440;
// Local space: standing on y = 0, front towards +z.
const T = {
  bench: template([[B(1.8, 0.08, 0.5, 0, 0.48, 0.02), WOOD], [B(1.8, 0.42, 0.07, 0, 0.84, -0.24), WOOD], [B(0.08, 0.64, 0.54, -0.86, 0.32, 0), IRON], [B(0.08, 0.64, 0.54, 0.86, 0.32, 0), IRON]]),
  bin: template([[C(0.3, 0.25, 0.85, 8).translate(0, 0.43, 0), 0x2f8f5b], [C(0.33, 0.33, 0.1, 8).translate(0, 0.9, 0), IRON]]),
  hydrant: template([[C(0.15, 0.19, 0.6, 6).translate(0, 0.3, 0), 0xe23a2e], [new THREE.ConeGeometry(0.17, 0.2, 6).translate(0, 0.7, 0), 0xe23a2e],
    [C(0.07, 0.07, 0.52, 5).rotateZ(Math.PI / 2).translate(0, 0.42, 0), 0xd9dde2]]),
  mailbox: template([[B(0.56, 0.75, 0.5, 0, 0.9, 0), 0x2456b8], [C(0.28, 0.28, 0.5, 8).rotateX(Math.PI / 2).translate(0, 1.27, 0), 0x2456b8], [B(0.57, 0.1, 0.51, 0, 1.02, 0), 0xffffff],
    [B(0.5, 0.52, 0.08, 0, 0.26, -0.18), 0x1b3f8a], [B(0.5, 0.52, 0.08, 0, 0.26, 0.18), 0x1b3f8a]]),
  news: template([[B(0.46, 0.9, 0.4, 0, 0.45, 0), null], [B(0.5, 0.06, 0.44, 0, 0.93, 0), IRON], [B(0.3, 0.3, 0.02, 0, 0.6, 0.21), 0xdfe9f2]]),
  planter: template([[B(1.5, 0.5, 0.7, 0, 0.25, 0), 0xb9b2a6], [new THREE.IcosahedronGeometry(0.5, 0).scale(1.35, 0.7, 0.62).translate(0, 0.72, 0), 0x4fae46],
    ...[[-0.45, 0.1], [-0.1, -0.12], [0.2, 0.14], [0.5, -0.05]].map(([x, z]) => [new THREE.OctahedronGeometry(0.12).translate(x, 1.02, z), null])]),
  grate: template([[new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2).translate(0, 0.03, 0), 0x4a4f58]]),
  shelter: template([[B(3.6, 0.1, 1.5, 0, 2.5, 0), 0x2c9be8], [B(3.4, 1.7, 0.05, 0, 1.35, -0.68), 0xbfe3f5], [B(0.06, 1.7, 1.2, -1.72, 1.35, 0), 0xffc91f],
    ...[[-1.72, -0.68], [1.72, -0.68], [-1.72, 0.68], [1.72, 0.68]].map(([x, z]) => [B(0.08, 2.5, 0.08, x, 1.25, z), IRON]),
    [B(2.4, 0.08, 0.4, 0.2, 0.5, -0.4), WOOD], [B(0.08, 0.5, 0.4, -0.9, 0.25, -0.4), IRON], [B(0.08, 0.5, 0.4, 1.3, 0.25, -0.4), IRON],
    [C(0.04, 0.04, 2.9, 5).translate(2.2, 1.45, 0.5), IRON], [C(0.3, 0.3, 0.06, 10).rotateX(Math.PI / 2).translate(2.2, 2.75, 0.5), 0x2c9be8], [B(0.34, 0.12, 0.08, 2.2, 2.75, 0.5), 0xffffff]]),
  cart: template([[B(1.9, 0.8, 0.95, 0, 0.95, 0), 0xf2f2f2], [B(1.92, 0.22, 0.97, 0, 0.75, 0), 0xe8352c], [B(0.08, 0.55, 0.08, -0.75, 0.28, 0), IRON], [B(0.06, 0.06, 0.9, 1.05, 1.15, 0), IRON],
    ...[-0.5, 0.5].map((z) => [C(0.32, 0.32, 0.1, 8).rotateX(Math.PI / 2).translate(0.5, 0.32, z), IRON]),
    [C(0.03, 0.03, 1.5, 5).translate(0, 2.1, 0), IRON], [new THREE.ConeGeometry(1.35, 0.55, 8).translate(0, 2.95, 0), null]]),
  arm: template([[B(3.0, 0.1, 0.1, 1.5, 5.75, 0), IRON]]), // reaches out along +x from a lamp post
  head: template([[B(0.42, 1.15, 0.36, 0, 5.2, 0), 0x20242e]]),
  lamp: template([[new THREE.CircleGeometry(0.12, 8), null]]),
};
const NEWS = [0xe8352c, 0x2c7be8, 0xffc91f, 0x35b85a, 0xff8a1f], FLOWERS = [0xff5fa2, 0xffd21f, 0xe8352c, 0xffffff, 0xb86bff], UMBRELLAS = [0xe8352c, 0xffc91f, 0x2c9be8, 0x35b85a];
const LAMP = { R: 0xff3b30, Y: 0xffc21f, G: 0x35e06a };

// Collects placed templates into one triangle soup per zone.
class Baker {
  constructor(zones) { this.z = Array.from({ length: zones }, () => ({ pos: [], nor: [], col: [] })); }
  add(t, x, y, z, ry = 0, tint = null) {
    const o = this.z[this.z.length > 1 ? zoneOf(z) : 0], c = Math.cos(ry), s = Math.sin(ry);
    if (tint != null) _c.set(tint);
    for (let i = 0; i < t.pos.length; i += 3) {
      const px = t.pos[i], pz = t.pos[i + 2], nx = t.nor[i], nz = t.nor[i + 2];
      o.pos.push(x + px * c + pz * s, y + t.pos[i + 1], z - px * s + pz * c);
      o.nor.push(nx * c + nz * s, t.nor[i + 1], -nx * s + nz * c);
      if (t.col[i] < 0) o.col.push(_c.r, _c.g, _c.b); else o.col.push(t.col[i], t.col[i + 1], t.col[i + 2]);
    }
  }
  // normals and colours go in as bytes and the JS copies are dropped once on the GPU: this is a lot of small triangles
  meshes(material) {
    const free = function () { this.array = null; };
    return this.z.filter((o) => o.pos.length).map((o) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(o.pos, 3).onUpload(free));
      g.setAttribute('normal', new THREE.BufferAttribute(Int8Array.from(o.nor, (v) => Math.round(v * 127)), 3, true).onUpload(free));
      g.setAttribute('color', new THREE.BufferAttribute(Uint8Array.from(o.col, (v) => Math.round(v * 255)), 3, true).onUpload(free));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, material); m.matrixAutoUpdate = false; return m;
    });
  }
}

export class Street {
  constructor(props) {
    const scene = props.scene, rnd = mulberry32(31337), bake = new Baker(ZONES), trees = [];
    const n = (this.count = { tree: 0, bench: 0, bin: 0, hydrant: 0, mailbox: 0, news: 0, planter: 0, shelter: 0, cart: 0, signal: 0 });
    // lamps of the traffic lights, grouped by which traffic they face and by colour, so a group can be lit or dimmed at once
    const lamps = {}; this.lampMats = {};
    for (const k of ['aR', 'aY', 'aG', 'sR', 'sY', 'sG']) { lamps[k] = new Baker(1); this.lampMats[k] = new THREE.MeshBasicMaterial({ color: LAMP[k[1]] }); }
    const signal = (px, pz, ax, az, fx, fz, group) => { // on the lamp post at (px, pz): arm reaching (ax, az), head facing (fx, fz)
      const hx = px + ax * 3, hz = pz + az * 3, ry = Math.atan2(fx, fz);
      bake.add(T.arm, px, 0, pz, Math.atan2(-az, ax)); bake.add(T.head, hx, 0, hz, ry);
      ['R', 'Y', 'G'].forEach((c, i) => lamps[group + c].add(T.lamp, hx + fx * 0.19, 5.56 - i * 0.36, hz + fz * 0.19, ry, 0xffffff));
      n.signal++;
    };
    for (const t of props.streetTrees) if (t.s > 0.1) bake.add(T.grate, t.x, 0.2, t.z);

    const SLOTS = 13, used = new Array(SLOTS);
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      if (inPark(i, j)) continue;
      const x0 = bx(i), z0 = bz(j), x1 = x0 + BLOCK, z1 = z0 + BLOCK;
      // traffic lights hang from the lamp posts at two opposite corners, one head for the avenue and one for the street
      signal(x0 + 1.3, z0 + 1.3, -1, 0, 0, -1, 'a'); signal(x0 + 1.3, z0 + 1.3, 0, -1, -1, 0, 's');
      signal(x1 - 1.3, z1 - 1.3, 1, 0, 0, 1, 'a'); signal(x1 - 1.3, z1 - 1.3, 0, 1, 1, 0, 's');
      if (i === 4 && j === 10) continue; // the start building's plaza stays clear
      // each kerb: start corner, direction along it, direction in towards the buildings
      for (const [ox, oz, tx, tz, nx, nz] of [[x0, z0, 1, 0, 0, 1], [x1, z0, 0, 1, -1, 0], [x1, z1, -1, 0, 0, -1], [x0, z1, 0, -1, 1, 0]]) {
        used.fill(false);
        for (const t of props.streetTrees) { // leave room around the trees that are already there
          const dx = t.x - ox, dz = t.z - oz, along = dx * tx + dz * tz, inn = dx * nx + dz * nz;
          if (inn > 0 && inn < 3 && along > 4 && along < 60) used[clamp(Math.floor((along - 8) / 4), 0, SLOTS - 1)] = used[clamp(Math.ceil((along - 8) / 4), 0, SLOTS - 1)] = true;
        }
        const inward = Math.atan2(nx, nz);
        const slot = () => { let k = 0; for (let q = 0; q < SLOTS; q++) if (!used[q]) k++; if (!k) return -1; k = (rnd() * k) | 0; for (let q = 0; q < SLOTS; q++) if (!used[q] && k-- === 0) { used[q] = true; return q; } return -1; };
        const put = (name, q, d, ry, tint = null, off = 0) => { // q: slot along the kerb (4 m apart), d: metres in from the kerb
          if (q < 0) return false;
          const t = 8 + q * 4 + off; bake.add(T[name], ox + tx * t + nx * d, 0.2, oz + tz * t + nz * d, ry, tint); n[name]++; return true;
        };
        for (let k = 0; k < 2; k++) if (rnd() < 0.85) {
          const q = slot(); if (q < 0) break;
          const t = 8 + q * 4 + (rnd() - 0.5) * 1.5, x = ox + tx * t + nx * 1.7, z = oz + tz * t + nz * 1.7;
          trees.push({ x, z, s: 0.8 + rnd() * 0.4, c: rnd() < 0.08 ? 0xff9ecb : rnd() < 0.07 ? 0xffa53d : pick(rnd, [0x4fae46, 0x5fc254, 0x3f9a3c, 0x6fce5a, 0x57b84c]) });
          bake.add(T.grate, x, 0.2, z); n.tree++;
        }
        if (rnd() < 0.13) put('shelter', slot(), 1.35, inward + Math.PI); // open towards the road
        if (rnd() < 0.07) put('cart', slot(), 1.3, inward, pick(rnd, UMBRELLAS));
        if (rnd() < 0.5) { const q = slot(); if (put('bench', q, 1.15, inward) && rnd() < 0.7) put('bin', q, 1.0, 0, null, 1.6); }
        else if (rnd() < 0.5) put('bin', slot(), 1.0, 0);
        if (rnd() < 0.45) put('hydrant', slot(), 0.75, inward + Math.PI / 2);
        if (rnd() < 0.25) put('mailbox', slot(), 1.0, inward);
        if (rnd() < 0.3) { const q = slot(), k = 2 + ((rnd() * 2) | 0); for (let b = 0; b < k; b++) put('news', q, 1.0, inward, pick(rnd, NEWS), (b - (k - 1) / 2) * 0.55); }
        for (let k = 0; k < 2; k++) if (rnd() < (k ? 0.3 : 0.55)) put('planter', slot(), 1.15, inward + Math.PI / 2, pick(rnd, FLOWERS));
      }
    }

    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.meshes = bake.meshes(mat);
    for (const m of this.meshes) { m.castShadow = true; m.receiveShadow = true; scene.add(m); props.shadowCasters.push(m); }
    for (const k in lamps) for (const m of lamps[k].meshes(this.lampMats[k])) { m.frustumCulled = false; scene.add(m); }
    // the new trees, same shapes and colours as the ones props.js plants
    props._zoned(C(0.22, 0.36, 3.4, 5).translate(0, 1.7, 0), new THREE.MeshLambertMaterial({ color: 0x7a5236 }), trees, (im, k, t) => im.setMatrixAt(k, place(t.x, 0.2, t.z, t.s, t.s, t.s, 0)));
    const leaves = [];
    for (const t of trees) {
      leaves.push({ x: t.x, y: 0.2 + 4.4 * t.s, z: t.z, s: 2.3 * t.s, c: t.c });
      leaves.push({ x: t.x + (rnd() - 0.5) * 1.8 * t.s, y: 0.2 + 5.7 * t.s, z: t.z + (rnd() - 0.5) * 1.8 * t.s, s: 1.5 * t.s, c: t.c });
    }
    props._zoned(brickLeaf(), new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), leaves, (im, k, t) => {
      im.setMatrixAt(k, place(t.x, t.y, t.z, t.s, t.s * 0.92, t.s, rnd() * 6)); im.setColorAt(k, _c.set(t.c).offsetHSL(0, 0, (rnd() - 0.5) * 0.06));
    });
    this.trees = trees; this.state = '';
  }

  // phase: the 16 s traffic cycle from props (avenues go on 0-7, streets on 8-15, one second of yellow after each)
  update(phase) {
    const a = phase < 7 ? 'G' : phase < 8 ? 'Y' : 'R', s = phase < 8 ? 'R' : phase < 15 ? 'G' : 'Y';
    if (a + s === this.state) return;
    this.state = a + s;
    for (const k in this.lampMats) this.lampMats[k].color.set(LAMP[k[1]]).multiplyScalar((k[0] === 'a' ? a : s) === k[1] ? 1 : 0.16);
  }
}
