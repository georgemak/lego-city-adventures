// Prison Island, in the sea off the north-east of the city (adventures/reference/prison-island.webp): a craggy grey rock
// with stairs up to brick-brown cell wings, a tall watchtower with a glass lookout, a helipad on the roof, a jetty with
// boats, and a causeway from the east end of street 1 that can be driven and walked.
// Always in the world; Props builds it and calls update().
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../util.js';
import { GeoBuf, HW, sz, WATER_Y } from '../world.js';
import { makeCanvas, canvasTex, textTexture } from '../textures.js';
import { paint, studGeo, figure, brickLeaf } from '../brick.js';

export const ISLAND = { x: 486, z: sz(1) };
const C = ISLAND, G = 0.2, T = 5;           // ground level, and the top of the rock where the prison stands
const FRONT = 34, SIDE = 34, BACK = -24;    // the land around it, in island space
const rgb = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
const BROWN = 0xa9552c, NAVY = 0x14325c, LIGHT = 0xb4b8be, GREY = 0x8a8d91, DARK = 0x5a5f66, BLACK = 0x23272e, WHITE = 0xf2f4f4, LIME = 0xd7e021,
  ORANGE = 0xff8a1f, TEAL = 0x1fb8a6, RED = 0x7a2a22, YELLOW = 0xffc91f, GREEN = 0x3f9a3c, OLIVE = 0x6f7a3a;

// Island space: the prison's front faces +z (west, towards the city), +x is to the right when looking at it.
const wx = (lz) => C.x - lz, wz = (lx) => C.z + lx;
const TURN = -Math.PI / 2;                  // turns a part from island space to the world
const SHORE_AT = C.x - HW - 6;              // where the causeway meets the promenade, in island space

export class PrisonIsland {
  constructor(props) {
    const { scene, world } = props, rnd = mulberry32(60419);
    const root = (this.root = new THREE.Group()); root.name = 'prisonIsland'; scene.add(root);
    const buf = new GeoBuf(), solids = [], studs = [];
    const box = (x0, y0, z0, x1, y1, z1, hex, sb = 0.85) => buf.box(wx(z1), y0, wz(x0), wx(z0), y1, wz(x1), rgb(hex), sb);
    const hard = (x0, y0, z0, x1, y1, z1) => world.addCollider(wx(z1), y0, wz(x0), wx(z0), y1, wz(x1), true);
    const wall = (...a) => { box(...a); hard(...a.slice(0, 6)); };
    const put = (geo, x, y, z, hex) => { solids.push(paint(geo.rotateY(TURN).translate(wx(z), y, wz(x)), hex)); };
    const stud = (x, y, z, hex, s = 1) => studs.push([wx(z), y, wz(x), hex, s]);
    const studRow = (x0, x1, z0, z1, y, hex, step = 1.5, s = 1) => { for (let x = x0 + step / 2; x < x1; x += step) for (let z = z0 + step / 2; z < z1; z += step) stud(x, y, z, hex, s); };
    const cyl = (r0, r1, h, n = 8) => new THREE.CylinderGeometry(r0, r1, h, n).rotateY(Math.PI / 8);

    // ---- the land: a low grey shore, reached along the causeway
    world.addLand(wx(FRONT), wz(-SIDE), wx(BACK), wz(SIDE));
    world.addLand(HW, C.z - 7, wx(FRONT - 6), C.z + 7);
    box(-SIDE, -7, BACK, SIDE, G, FRONT, LIGHT, 0.6);
    box(-7, -1.2, FRONT, 7, G, SHORE_AT, 0x3d4049);                  // causeway deck
    for (let z = FRONT + 5; z < SHORE_AT; z += 12) { box(-7.4, -7, z, 7.4, -1.2, z + 2.4, GREY, 0.6); }
    for (let z = FRONT + 1; z < SHORE_AT - 2; z += 5) box(-0.14, G, z, 0.14, G + 0.02, z + 2.6, YELLOW);
    for (const s of [-1, 1]) {
      const e = SHORE_AT;
      wall(Math.min(s * 6.6, s * 7.2), -1.2, FRONT - 0.4, Math.max(s * 6.6, s * 7.2), G + 0.5, e, LIGHT);
      for (let z = FRONT + 1; z < e; z += 4) { box(s * 6.9 - 0.12, G + 0.5, z, s * 6.9 + 0.12, G + 1.2, z + 0.24, BLACK); stud(s * 6.9, G + 0.5, z + 2, LIGHT, 0.7); }
      box(s * 6.9 - 0.08, G + 1.1, FRONT, s * 6.9 + 0.08, G + 1.25, e, BLACK);
      // the edge of the forecourt, so nobody drives into the sea
      for (const [a, b] of s > 0 ? [[7.2, SIDE]] : [[-SIDE, -32], [-10, -7.2]]) wall(a, G, FRONT - 0.6, b, G + 0.7, FRONT, LIGHT); // (open at the jetty)
      wall(s > 0 ? SIDE - 0.6 : -SIDE, G, 10, s > 0 ? SIDE : -SIDE + 0.6, G + 0.7, FRONT - 0.6, LIGHT);
      for (let x = 9; x < SIDE; x += 2) if (s > 0 || x < 10 || x > 32) stud(s * x, G + 0.7, FRONT - 0.3, LIGHT, 0.7);
    }
    // rocks round the shore, half in the water
    const ROCK = [GREY, DARK, 0x9ba0a6, 0x6c6e68, OLIVE];
    for (let k = 0; k < 110; k++) {
      const side = (rnd() * 4) | 0, u = rnd() * 2 - 1, w = 1.6 + rnd() * 3.6, d = 1.6 + rnd() * 3.2, h = 0.3 + rnd() * rnd() * 3;
      let x, z;
      if (side === 0) { x = u * SIDE; z = FRONT + 0.6; if (Math.abs(x) < 10 || x < -9) continue; } else if (side === 1) { x = u * SIDE; z = BACK - 0.5; } else { x = (side === 2 ? 1 : -1) * (SIDE + 0.5); z = BACK + (u + 1) / 2 * (FRONT - BACK); }
      const hex = ROCK[(rnd() * ROCK.length) | 0];
      box(x - w / 2, -5, z - d / 2, x + w / 2, G + h - 0.6, z + d / 2, hex, 0.5);
      if (rnd() < 0.4) stud(x, G + h - 0.6, z, hex, 0.9);
    }

    // ---- the rock the prison stands on, with a rough face
    box(-25, G, -17, 25, T, 12, GREY, 0.7); hard(-25, G, -17, 25, T, 12);
    for (let k = 0; k < 90; k++) {
      const w = 1.2 + rnd() * 3, h = 0.8 + rnd() * 3.4, d = 0.25 + rnd() * 0.9, y = G + rnd() * (T - G - h), f = rnd(), hex = [GREY, DARK, 0x9ba0a6, LIGHT][(rnd() * 4) | 0];
      if (f < 0.5) { const x = -24.5 + rnd() * (49 - w); if (x + w > 5.4 && x < 13.6) continue; box(x, y, 12, x + w, y + h, 12 + d, hex, 0.7); }
      else if (f < 0.7) { const z = -16 + rnd() * 26; box(25, y, z, 25 + d, y + h, z + w, hex, 0.7); }
      else if (f < 0.9) { const z = -16 + rnd() * 26; box(-25 - d, y, z, -25, y + h, z + w, hex, 0.7); }
      else { const x = -24 + rnd() * 46; box(x, y, -17 - d, x + w, y + h, -17, hex, 0.7); }
    }
    for (const s of [-1, 1]) for (const [x, z, h, hex] of [[27.5, -14, 6.5, OLIVE], [28.5, -8, 4, 0x7d8646], [27.8, -18, 3.4, GREY], [27.6, 2, 2.2, OLIVE], [29.6, -13, 2.6, DARK]]) {
      wall(s * x - 2.2, G, z - 2.6, s * x + 2.2, G + h, z + 2.6, hex); stud(s * x, G + h, z, hex, 1.5);
    }
    box(-25.2, T - 0.5, -17.2, 25.2, T, 12.2, DARK); box(-24.8, T, -16.8, 24.8, T + 0.02, 11.8, LIGHT);
    for (let k = 0; k < 20; k++) wall(6, G, 12 + (19 - k) * 0.5, 13, G + 0.24 * (k + 1), 12.5 + (19 - k) * 0.5, k % 2 ? LIGHT : 0xa4a8ae); // stairs
    for (const x of [5.5, 13]) box(x, G, 12.2, x + 0.5, G + 1.4, 22, DARK);
    // the railing along the front, open at the stairs, and down both sides
    const rail = (x0, z0, x1, z1) => {
      const along = x1 - x0 > z1 - z0, len = along ? x1 - x0 : z1 - z0;
      for (const y of [0.55, 1.05]) box(x0, T + y, z0, along ? x1 : x0 + 0.12, T + y + 0.1, along ? z0 + 0.12 : z1, BLACK);
      for (let u = 0; u <= len; u += 2) box((along ? x0 + u : x0) - 0.02, T, (along ? z0 : z0 + u) - 0.02, (along ? x0 + u : x0) + 0.14, T + 1.15, (along ? z0 : z0 + u) + 0.14, BLACK);
      hard(x0, T, z0, along ? x1 : x0 + 0.14, T + 1.15, along ? z0 + 0.14 : z1);
    };
    rail(-24.6, 11.6, 5.8, 11.7); rail(13.2, 11.6, 24.6, 11.7); rail(-24.6, 6, -24.5, 11.6); rail(24.5, 5, 24.6, 11.6);
    for (let x = -24; x < 25; x += 1.6) if (x < 5 || x > 13.5) stud(x, T, 11.1, LIGHT, 0.75);

    // ---- left wing: a barred cell, with the helipad on its roof
    box(-23, T, -12, -7, T + 7.5, 3, BROWN); box(-20.4, T, 3, -9.6, T + 6.6, 3.05, 0xd9d3c4); hard(-23, T, -12, -7, T + 7.8, 5);
    for (const [a, b] of [[-23, -20.4], [-15.7, -14.3], [-9.6, -7]]) box(a, T, 3, b, T + 6.6, 5, a === -15.7 ? WHITE : BROWN);
    box(-20.4, T, 3, -9.6, T + 0.6, 5, DARK); box(-20.4, T + 5.9, 3, -9.6, T + 6.6, 5, WHITE);
    for (let x = -20; x < -9.7; x += 0.62) if (x < -15.8 || x > -14.2) box(x, T + 0.6, 4.6, x + 0.14, T + 5.9, 4.74, LIGHT);
    for (const y of [2.4, 4.2]) box(-20.4, T + y, 4.58, -9.6, T + y + 0.14, 4.76, LIGHT);
    box(-19.8, T + 0.6, 3.05, -16.6, T + 1.5, 4, 0x2c5fd6); box(-13.8, T + 0.6, 3.05, -12.6, T + 1.6, 3.8, WHITE); // a bunk and a basin
    box(-23.3, T + 6.6, -12.3, -6.7, T + 7.5, 5.3, NAVY); box(-23, T + 7.5, -12, -7, T + 7.8, 5, GREY);
    studRow(-22.6, -7.4, 3, 4.9, T + 7.8, GREY, 1.6); studRow(-12, -7.4, -11.6, 2.6, T + 7.8, GREY, 1.6);
    for (const x of [-22.8, -18.8, -14.8, -10.8, -7.2]) box(x - 0.07, T + 7.8, 4.8, x + 0.07, T + 8.9, 4.94, BLACK);
    box(-22.8, T + 8.75, 4.8, -7.2, T + 8.9, 4.94, BLACK);
    put(cyl(5.2, 1.6, 1.9), -17.4, T + 8.75, -4, DARK); put(cyl(6.4, 6.4, 0.7), -17.4, T + 10.05, -4, NAVY); put(cyl(5.6, 5.6, 0.1), -17.4, T + 10.45, -4, GREY);
    hard(-22.2, T + 7.8, -8.8, -12.6, T + 10.5, 0.8);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; put(studGeo(0.5, 0.55, 10), -17.4 + Math.cos(a) * 5.9, T + 10.4, -4 + Math.sin(a) * 5.9, ORANGE); }

    // ---- the link between wing and tower: black metal stairs
    box(-7, T, -12, -1, T + 7.5, -5, LIGHT); hard(-7, T, -12, -1, T + 7.5, -2); box(-7, T + 7.5, -12, -1, T + 7.8, -5, GREY);
    for (let k = 0; k < 11; k++) box(-6.6, T + 0.5 + k * 0.62, -2.2 - k * 0.25, -1.4, T + 0.62 + k * 0.62, -1.6 - k * 0.25, BLACK);
    for (const x of [-6.7, -1.5]) box(x, T, -5, x + 0.2, T + 7.5, -4.8, BLACK);

    // ---- the tower
    box(0, T, -7, 8, T + 17.8, 2, LIGHT); hard(-1, T, -8, 9, T + 18, 3);
    for (const [x0, z0] of [[-1, -8], [7, -8], [-1, 1], [7, 1]]) box(x0, T, z0, x0 + 2, T + 16.2, z0 + 2, BROWN);
    box(-1, T + 2, -6, 0, T + 16, 1, BROWN); box(8, T + 2, -6, 9, T + 16, 1, BROWN); box(1, T, -8, 7, T + 16, -7, BROWN);
    box(-1.3, T + 7, -8.3, 9.3, T + 8, 3.3, NAVY); box(-1.3, T + 16.2, -8.3, 9.3, T + 17.4, 3.3, NAVY); box(-1, T + 17.4, -8, 9, T + 17.9, 3, WHITE);
    box(1, T, 2, 7, T + 7, 2.2, WHITE); box(1.6, T + 0.1, 2.2, 3.9, T + 5.2, 2.36, 0xdfe4e8); box(4.1, T + 0.1, 2.2, 6.4, T + 5.2, 2.36, 0xdfe4e8); box(2.6, T + 6, 2.2, 5.4, T + 6.6, 2.5, YELLOW);
    for (const x of [3.5, 4.2]) box(x, T + 2, 2.36, x + 0.25, T + 3.2, 2.6, DARK);
    box(1, T + 8, 2, 7, T + 16.2, 2.2, WHITE);

    // ---- right wing: a cage of wire mesh
    box(9, T, -11, 23, T + 7, 1, LIGHT); hard(9, T, -11, 23, T + 7.8, 4);
    box(9, T, 1, 11.6, T + 6.4, 4, BROWN); box(21.4, T, 1, 23, T + 6.4, 4, WHITE); box(11.6, T, 1, 21.4, T + 0.5, 4, DARK); box(11.6, T + 5.8, 1, 21.4, T + 6.4, 4, WHITE);
    box(11.6, T + 0.5, 1, 21.4, T + 5.8, 1.05, 0x3a4250); box(12.4, T + 0.5, 1.1, 14, T + 2.2, 2.2, RED); box(18.6, T + 0.5, 1.1, 20.4, T + 1.4, 2.6, 0x2c5fd6);
    box(16.4, T + 0.5, 3.7, 16.7, T + 5.8, 4, DARK);
    box(8.9, T + 6.4, -11.3, 23.3, T + 7.4, 4.3, NAVY); box(9, T + 7.4, -11, 23, T + 7.7, 4, GREY); studRow(9.4, 22.8, -10.6, 3.8, T + 7.7, GREY, 1.7);

    // ---- at the causeway: the gate, a guard hut, warning signs
    for (const s of [-1, 1]) { wall(s * 8.2 - 0.9, G, 29, s * 8.2 + 0.9, G + 7, 30.8, BROWN); box(s * 8.2 - 1.1, G + 7, 28.8, s * 8.2 + 1.1, G + 7.5, 31, NAVY); stud(s * 8.2, G + 7.5, 29.9, NAVY, 1.4); }
    box(-9.1, G + 5.2, 29.4, 9.1, G + 7, 30.4, NAVY);
    wall(10.4, G, 27, 14, G + 3.4, 30.4, WHITE); box(10.2, G + 3.4, 26.8, 14.2, G + 3.9, 30.6, NAVY); box(11.2, G + 1.2, 30.4, 13.2, G + 2.8, 30.46, 0x8fc6ee);
    for (let k = 0; k < 6; k++) box(7.1, G + 1.2 + k, 28.6, 7.35, G + 2.2 + k, 28.85, k % 2 ? WHITE : 0xe23a2e); // the barrier, raised
    const signs = [];
    for (const [x, z] of [[-27, 30], [27, 30]]) { box(x - 0.15, G, z - 0.15, x + 0.15, G + 2, z + 0.15, DARK); signs.push([x, z]); }

    // ---- the jetty
    for (let k = 0; k < 11; k++) box(-32 + k * 2, -0.1, FRONT - 0.2, -30.15 + k * 2, 0.5, FRONT + 6, k % 2 ? RED : 0x8a342a);
    hard(-32, -0.4, FRONT, -10.1, 0.5, FRONT + 6);
    for (let x = -31; x < -9; x += 5) box(x, -6, FRONT + 5.2, x + 0.6, 1.2, FRONT + 5.8, 0x4a2a1c);

    // ---- leafy corners, a life ring, a crab
    const bush = (x, y, z, s, hex = GREEN) => put(brickLeaf().scale(s, s * 0.9, s), x, y + s * 0.6, z, hex);
    for (const [x, z, s] of [[-22, 14.5, 0.8], [-9, 14, 0.6], [16, 14.4, 0.8], [23, 14, 1], [-30, 18, 1.2], [30, 17, 1.3], [-31, -20, 1.4], [31, -21, 1.2], [20, 24, 0.7]]) bush(x, G, z, s);
    for (const [x, z] of [[29, 8], [-29.5, 8]]) { put(new THREE.CylinderGeometry(0.22, 0.34, 4, 6), x, G + 2, z, 0x7a5236); bush(x, G + 3.6, z, 1.5); }
    put(new THREE.TorusGeometry(0.75, 0.24, 8, 18), -12, T + 0.7, 12, ORANGE);
    put(new THREE.BoxGeometry(0.9, 0.35, 0.6), -29.4, 1.3, FRONT - 2.4, 0xe23a2e); for (const s of [-1, 1]) put(new THREE.BoxGeometry(0.3, 0.3, 0.3), -29.4 + s * 0.65, 1.5, FRONT - 2, 0xe23a2e);
    box(-30.4, G, FRONT - 3.2, -28.4, 1.1, FRONT - 1.6, DARK);

    // ---- people: guards, prisoners, a police dog
    const POLICE = { shirt: 0x1d3f75, pants: 0x14325c, hat: 0x14325c }, PRISONER = { shirt: ORANGE, pants: ORANGE };
    const who = (o, x, y, z, yaw = 0) => solids.push(figure(o).rotateY(TURN + yaw).translate(wx(z), y, wz(x)));
    who(POLICE, -9, T + 7.8, 3.6, 0.2); who(POLICE, 9.2, G, 31.6, -0.4); who(POLICE, 2, T, 8, 0);
    who({ ...PRISONER, hair: 0x8a5a3c }, -17.6, T + 0.6, 4, 0); who({ ...PRISONER, hair: 0x8a8d91 }, -15, G, 17, 0.9); who({ ...PRISONER, hair: 0x3a2418 }, 18, T + 0.5, 2.4, 0.2);
    who({ ...PRISONER, hair: 0xb5482f }, 28.4, G, 24, -0.8);
    for (const [w, h, d, x, y, z, hex] of [[0.35, 0.4, 1.1, 0, 0.65, 0, 0x7a4a24], [0.32, 0.36, 0.4, 0, 1.0, 0.6, 0x7a4a24], [0.2, 0.18, 0.2, 0, 0.94, 0.88, 0x2a1a10], [0.37, 0.3, 0.5, 0, 0.72, 0, YELLOW],
      [0.1, 0.45, 0.12, -0.12, 0.22, 0.4, 0x7a4a24], [0.1, 0.45, 0.12, 0.12, 0.22, 0.4, 0x7a4a24], [0.1, 0.45, 0.12, -0.12, 0.22, -0.4, 0x7a4a24], [0.1, 0.45, 0.12, 0.12, 0.22, -0.4, 0x7a4a24]]) put(new THREE.BoxGeometry(w, h, d), -9 + x, G + y, 18 + z, hex);

    // ---- the lookout on top of the tower
    const L = [4, T + 17.9, -2.5];
    put(cyl(5.8, 5.4, 0.8), L[0], L[1] + 0.4, L[2], LIME); put(cyl(1.6, 1.6, 5), L[0], L[1] + 3.2, L[2], DARK); put(cyl(7.3, 7.3, 0.5), L[0], L[1] + 6.0, L[2], LIME); put(cyl(6.9, 7.1, 0.7), L[0], L[1] + 6.6, L[2], DARK);
    hard(-2, L[1], -8.5, 10, L[1] + 7, 3.5);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8, p = new THREE.CylinderGeometry(0.16, 0.16, 5.2, 5).rotateZ(-0.3).translate(5.9, 0, 0).rotateY(a);
      put(p, L[0], L[1] + 3.3, L[2], WHITE);
    }
    put(new THREE.CylinderGeometry(0.1, 0.16, 5, 6), L[0] - 3, L[1] + 9.4, L[2] - 2, DARK);
    put(new THREE.SphereGeometry(1.6, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42).rotateX(Math.PI).rotateZ(0.5), L[0], L[1] + 9.6, L[2], LIGHT); put(new THREE.CylinderGeometry(0.2, 0.3, 1.8, 6), L[0], L[1] + 7.6, L[2], DARK);
    for (const s of [-1, 1]) { put(new THREE.CylinderGeometry(0.9, 0.7, 1.1, 10).rotateX(Math.PI / 2), L[0] + s * 4.4, L[1] + 8, L[2] + 2.6, BLACK); put(new THREE.CylinderGeometry(0.2, 0.2, 1.4, 6), L[0] + s * 4.4, L[1] + 7.2, L[2] + 2.2, DARK); }

    // ---- turn it all into a handful of meshes
    const add = (m, cast = true) => { m.castShadow = cast; m.receiveShadow = cast; root.add(m); if (cast) props.shadowCasters.push(m); return m; };
    const mesh = add(new THREE.Mesh(buf.build(), world.mats.trim)); mesh.matrixAutoUpdate = false;
    const walk = new GeoBuf(); // studded ground, like the city's pavements
    walk.flatW(wx(FRONT), wz(-SIDE), wx(BACK), wz(SIDE), G + 0.012, 8, [1, 1, 1]); walk.flatW(wx(11.8), wz(-24.8), wx(-16.8), wz(24.8), T + 0.03, 8, [1, 1, 1]);
    const ground = add(new THREE.Mesh(walk.build(), world.mats.walk)); ground.castShadow = false; ground.matrixAutoUpdate = false;
    const plain = (this.plain = new THREE.MeshLambertMaterial({ vertexColors: true }));
    add(new THREE.Mesh(mergeGeometries(solids), plain));
    const im = add(new THREE.InstancedMesh(studGeo(0.42, 0.28, 10), new THREE.MeshLambertMaterial({ color: 0xffffff }), studs.length), false);
    const m4 = new THREE.Matrix4(), c = new THREE.Color();
    studs.forEach(([x, y, z, hex, s], i) => { im.setMatrixAt(i, m4.makeScale(s, s, s).setPosition(x, y, z)); im.setColorAt(i, c.set(hex)); });
    im.computeBoundingSphere();
    // glass: the lookout and the tower's windows
    this.glass = new THREE.MeshLambertMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.5, emissive: 0xffe9a8, emissiveIntensity: 0, side: THREE.DoubleSide, depthWrite: false });
    const pane = (w, h, x, y, z, ry = 0) => new THREE.PlaneGeometry(w, h).rotateY(TURN + ry).translate(wx(z), y, wz(x));
    add(new THREE.Mesh(mergeGeometries([new THREE.CylinderGeometry(6.9, 5.3, 5, 8, 1, true).rotateY(Math.PI / 8).translate(wx(L[2]), L[1] + 3.3, wz(L[0])),
      pane(4.6, 6.2, 4, T + 12.2, 2.3), pane(2, 4.6, 2.75, T + 2.7, 2.4), pane(2, 4.6, 5.25, T + 2.7, 2.4)]), this.glass), false);
    // signs and the wire mesh
    const label = (tex, w, h, x, y, z, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex, ...o })); m.position.set(wx(z), y, wz(x)); m.rotation.y = TURN; root.add(m); return m; };
    label(textTexture('PRISON ISLAND', { w: 1024, h: 140, color: '#ffc91f', stroke: '#1d1530', bg: '#14325c', size: 100, italic: false }), 13.4, 1.7, 0, G + 6.1, 30.43);
    label(textTexture('PRISON', { w: 512, h: 100, color: '#ffffff', stroke: '#1d1530', bg: '#14325c', size: 74, italic: false }), 5, 0.85, -15, T + 7.05, 5.33);
    const [sc, sg] = makeCanvas(256, 160);
    sg.fillStyle = '#1d1530'; sg.fillRect(0, 0, 256, 160); sg.fillStyle = '#ffc91f'; sg.fillRect(8, 8, 240, 144); sg.fillStyle = '#1d1530';
    sg.beginPath(); sg.moveTo(92, 100); sg.quadraticCurveTo(108, 26, 166, 28); sg.quadraticCurveTo(142, 60, 160, 100); sg.fill();
    sg.font = '900 34px Arial, sans-serif'; sg.textAlign = 'center'; sg.fillText('WARNING', 128, 140);
    const warn = canvasTex(sc, { repeat: false }); for (const [x, z] of signs) label(warn, 4, 2.5, x, G + 2.6, z + 0.2, { side: THREE.DoubleSide });
    const [nc, ng] = makeCanvas(64, 64); ng.strokeStyle = '#d5dae0'; ng.lineWidth = 7; ng.beginPath(); ng.moveTo(0, 0); ng.lineTo(64, 64); ng.moveTo(64, 0); ng.lineTo(0, 64); ng.stroke();
    const net = canvasTex(nc); net.repeat.set(10, 5.4); label(net, 9.8, 5.3, 16.5, T + 3.15, 3.9, { transparent: true, side: THREE.DoubleSide });
    const [hc, hg] = makeCanvas(128, 128); hg.strokeStyle = hg.fillStyle = '#ffffff'; hg.lineWidth = 9; hg.beginPath(); hg.arc(64, 64, 54, 0, 7); hg.stroke(); hg.font = '900 74px Arial, sans-serif'; hg.textAlign = 'center'; hg.textBaseline = 'middle'; hg.fillText('H', 64, 68);
    const h = label(canvasTex(hc, { repeat: false }), 7, 7, -17.4, T + 10.53, -4, { transparent: true }); h.rotation.set(-Math.PI / 2, 0, TURN);

    // ---- searchlights: bulbs, and beams that sweep round at night
    this.bulb = new THREE.MeshBasicMaterial({ color: 0xfff3a0 }); props.nightBasic.push([this.bulb, new THREE.Color(0xfff3a0), new THREE.Color(2.4, 2.2, 1.2)]);
    this.beamMat = new THREE.MeshBasicMaterial({ color: 0xfff3c0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.beams = [-1, 1].map((s) => {
      const b = new THREE.Mesh(new THREE.ConeGeometry(9, 90, 14, 1, true).translate(0, -45, 0).rotateX(-Math.PI / 2 + 0.22), this.beamMat);
      b.position.set(wx(L[2] + 2.6), L[1] + 8, wz(L[0] + s * 4.4)); root.add(b);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.8, 14).rotateY(TURN), this.bulb); d.position.set(wx(L[2] + 3.2), L[1] + 8, wz(L[0] + s * 4.4)); root.add(d);
      return b;
    });

    // ---- boats at the jetty and a shark on patrol
    const B = (w, hh, d, x, y, z, hex) => paint(new THREE.BoxGeometry(w, hh, d).translate(x, y, z), hex);
    const hull = (w, d, hh, hex) => [B(w, hh, d, 0, hh / 2, 0, hex), paint(new THREE.CylinderGeometry(w / 1.732, w / 1.732, hh, 3).scale(1, 1, 1.3).translate(0, hh / 2, d / 2 + w * 0.375), hex)]; // a box with a pointed bow
    const boat = (parts, x, z, yaw) => { const m = new THREE.Mesh(mergeGeometries(parts), plain); m.castShadow = true; m.position.set(wx(z), WATER_Y + 0.1, wz(x)); m.rotation.y = yaw + Math.PI; root.add(m); return m; };
    this.boats = [
      boat([...hull(2.6, 5, 1, TEAL), B(1.6, 0.1, 4, 0, 1.0, 0, 0x147a70), B(0.7, 1.1, 0.5, 0, 1.2, -2.6, BLACK), figure({ ...PRISONER, hair: 0xff7eb6 }).translate(0, 0.55, -0.4)], -22, FRONT + 9.5, 0.15),
      boat([...hull(3.4, 8, 1.4, NAVY), B(3.5, 0.25, 8, 0, 1.15, 0, LIME), B(2.4, 1.3, 2.6, 0, 2.0, 0.4, WHITE), B(2.2, 0.8, 0.1, 0, 2.3, 1.75, 0x8fc6ee), B(0.5, 0.35, 0.5, 0, 2.85, 0.4, 0xe23a2e), B(1.4, 1.2, 0.7, 0, 1.6, -4, BLACK), figure(POLICE).translate(0.6, 1.2, -1.6)], 20, FRONT + 8, -0.5),
    ];
    this.shark = new THREE.Mesh(mergeGeometries([paint(new THREE.SphereGeometry(1, 12, 8).scale(0.8, 0.6, 2.6), 0x7d868f), paint(new THREE.ConeGeometry(0.7, 1.7, 4).scale(0.25, 1, 1).rotateX(-0.35).translate(0, 1.0, -0.1), 0x6a737c), paint(new THREE.ConeGeometry(0.5, 1.5, 4).scale(0.25, 1, 1).rotateX(-0.5).translate(0, 0.5, -2.5), 0x6a737c)]), plain);
    root.add(this.shark);
  }

  update(dt, t, night) {
    this.boats.forEach((b, i) => { b.position.y = WATER_Y + 0.1 + Math.sin(t * 1.3 + i * 2) * 0.14; b.rotation.z = Math.sin(t * 1.1 + i) * 0.05; });
    const a = t * 0.35; this.shark.position.set(wx(FRONT + 24) + Math.cos(a) * 9, WATER_Y - 0.35 + Math.sin(t * 2) * 0.1, wz(-34) + Math.sin(a) * 9); this.shark.rotation.y = -a;
    this.glass.emissiveIntensity = night * 0.7;
    this.beamMat.opacity = night * 0.13;
    this.beams.forEach((b, i) => { b.visible = night > 0.05; b.rotation.y = t * 0.4 * (i ? 1 : -1) + i * 2; });
  }
}
