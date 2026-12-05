// Pip's House on block (7,4) (adventures/city-map.md): a pink house with a red roof and a front garden behind a white
// picket fence, between two neighbours' houses. A garden gate opens off the pavement of avenue 7, the path climbs a
// little step onto the terrace, and the front door is at the top. Pip's birthday party (the Balloons side quest) is on
// the pavement just south of the gate. Always in the world, built once at load (Mission 7's decorate).
import * as THREE from 'three';
import { reserveBlock, ax, bx, bz, GeoBuf } from '../../world.js';
import { Gate, clearGround, rgb } from './parts.js';

reserveBlock(7, 4); // must run before the World is built (same random numbers, so the rest of the city is unchanged)

const X0 = bx(7), Z0 = bz(4), Y = 0.2;             // 220, −536
const FENCE_X = X0 + 3.8, TERRACE_X = X0 + 12, FRONT_X = X0 + 20, STEP = 0.3;
const GARDEN = { z0: Z0 + 18, z1: Z0 + 44 };       // −518 … −492
const GATE = { z0: Z0 + 24.8, z1: Z0 + 27.2 };     // the gate's gap in the front fence, 2.4 m
export const PIPS = {
  block: [7, 4],
  bay: { x: ax(7) + 8.4, z: Z0 + 21.25, yaw: Math.PI },                 // avenue 7's northbound kerb, cargo by the gate
  gate: { x: FENCE_X, z: Z0 + 26 },                                       // the middle of the garden gate
  gateSpot: { x: FENCE_X - 1.1, z: Z0 + 26 },                             // stand here and press Action
  ring: { x: FRONT_X - 1.7, z: Z0 + 26, y: Y + STEP },                    // the drop spot on the terrace, by the door
  door: { x: FRONT_X, z: Z0 + 26 },
  mum: { x: FRONT_X - 0.8, z: Z0 + 28.4, yaw: -Math.PI / 2 },
  step: { x: TERRACE_X, y: Y + STEP },
};

export function buildPipsHouse(game) {
  const { scene, world } = game;
  const g = new THREE.Group(); g.name = 'pipsHouse'; scene.add(g);
  const PINK = rgb(0xffb3c7), WHITE = rgb(0xf8f8f4), RED = rgb(0xd63a26), BLUE = rgb(0x2c7be8), GLASS = rgb(0x9fd8f5), STONE = rgb(0xc9c2b2), PATH = rgb(0xe6dcc6),
    LAWN = rgb(0x5fc254), HEDGE = rgb(0x3f9a3c), SKY = rgb(0x9fd3ff), CREAM = rgb(0xffe9a0), SLATE = rgb(0x4a5f7a), GREEN = rgb(0x3a8a4a), WOOD = rgb(0x7a5236), YEL = rgb(0xffd21f);
  const buf = new GeoBuf();
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.86) => buf.box(x0, Y + y0, z0, x1, Y + y1, z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1, building = false) => world.addCollider(x0, y0, z0, x1, Y + y1, z1, building);
  const flat = (x0, z0, x1, z1, y, col) => buf.flat(x0, z0, x1, z1, Y + y, 0, 0, 1, 1, col);

  // ---- a house: walls, white corners, windows, and a pitched roof with the ridge running north–south
  const house = (x0, z0, x1, z1, y0, wall, roof, h = 6.4) => {
    box(x0, y0, z0, x1, y0 + h, z1, wall);
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) box(x - 0.2, y0, z - 0.2, x + 0.2, y0 + h, z + 0.2, WHITE);
    box(x0 - 0.15, y0 + 3.1, z0 - 0.15, x1 + 0.15, y0 + 3.3, z1 + 0.15, WHITE);
    solid(x0, 0, z0, x1, y0 + h + 3, z1, true);
    const yt = Y + y0 + h, ridge = yt + 3.2, xm = (x0 + x1) / 2, o = 0.5;
    // (corners counter-clockwise seen from outside: the material only draws front faces)
    buf.quad([x0 - o, yt - 0.3, z0 - o], [x0 - o, yt - 0.3, z1 + o], [xm, ridge, z1 + o], [xm, ridge, z0 - o], -0.54, 0.84, 0, 0, 0, 1, 1, roof);
    buf.quad([x1 + o, yt - 0.3, z1 + o], [x1 + o, yt - 0.3, z0 - o], [xm, ridge, z0 - o], [xm, ridge, z1 + o], 0.54, 0.84, 0, 0, 0, 1, 1, roof);
    buf.quad([x1, yt, z0], [x0, yt, z0], [xm, ridge - 0.2, z0], [xm, ridge - 0.2, z0], 0, 0, -1, 0, 0, 1, 1, wall);  // gable ends
    buf.quad([x0, yt, z1], [x1, yt, z1], [xm, ridge - 0.2, z1], [xm, ridge - 0.2, z1], 0, 0, 1, 0, 0, 1, 1, wall);
  };
  const win = (x, y, z, w = 1.4, h = 1.3) => { box(x - 0.08, y - h / 2 - 0.12, z - w / 2 - 0.12, x, y + h / 2 + 0.12, z + w / 2 + 0.12, WHITE); box(x - 0.1, y - h / 2, z - w / 2, x - 0.08, y + h / 2, z + w / 2, GLASS, 1); };

  // ---- Pip's house on its terrace, with a blue door, flower boxes and a little porch roof
  box(TERRACE_X, 0, GARDEN.z0, X0 + 42, STEP, GARDEN.z1, STONE);
  solid(TERRACE_X, 0, GARDEN.z0, X0 + 42, STEP, GARDEN.z1); // 0.3 m: low enough to walk (and push) straight up
  flat(TERRACE_X + 0.2, GARDEN.z0 + 0.2, FRONT_X, PIPS.gate.z - 1.1, STEP + 0.01, LAWN);
  flat(TERRACE_X + 0.2, PIPS.gate.z + 1.1, FRONT_X, GARDEN.z1 - 0.2, STEP + 0.01, LAWN);
  flat(TERRACE_X, PIPS.gate.z - 1.1, FRONT_X, PIPS.gate.z + 1.1, STEP + 0.012, PATH);
  house(FRONT_X, Z0 + 21, X0 + 40, Z0 + 41, STEP, PINK, RED);
  box(FRONT_X - 0.12, STEP, PIPS.door.z - 0.75, FRONT_X, STEP + 2.4, PIPS.door.z + 0.75, BLUE);
  box(FRONT_X - 0.2, STEP + 1.1, PIPS.door.z + 0.4, FRONT_X - 0.12, STEP + 1.3, PIPS.door.z + 0.6, YEL); // the knob
  box(FRONT_X - 1.6, STEP + 2.8, PIPS.door.z - 1.3, FRONT_X, STEP + 3.0, PIPS.door.z + 1.3, RED);
  for (const z of [Z0 + 30, Z0 + 35]) { win(FRONT_X, STEP + 1.7, z); box(FRONT_X - 0.45, STEP + 0.8, z - 0.8, FRONT_X - 0.1, STEP + 1.0, z + 0.8, WOOD); for (let k = 0; k < 4; k++) box(FRONT_X - 0.4, STEP + 1.0, z - 0.7 + k * 0.4, FRONT_X - 0.15, STEP + 1.25, z - 0.5 + k * 0.4, [PINK, YEL, RED, WHITE][k]); }
  for (const z of [Z0 + 24, Z0 + 31, Z0 + 38]) win(FRONT_X, STEP + 4.9, z);
  box(X0 + 34, STEP + 8, Z0 + 36, X0 + 35.2, STEP + 11.2, Z0 + 37.2, RED); // the chimney
  // ---- the lower front garden: lawn either side of the path, flowers along it
  flat(FENCE_X + 0.1, GARDEN.z0 + 0.1, TERRACE_X, PIPS.gate.z - 1.1, 0.02, LAWN);
  flat(FENCE_X + 0.1, PIPS.gate.z + 1.1, TERRACE_X, GARDEN.z1 - 0.1, 0.02, LAWN);
  flat(FENCE_X, PIPS.gate.z - 1.1, TERRACE_X, PIPS.gate.z + 1.1, 0.025, PATH);
  for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const x = FENCE_X + 0.8 + k * 0.9, z = PIPS.gate.z + s * 1.4; box(x, 0, z - 0.12, x + 0.24, 0.35, z + 0.12, [RED, YEL, PINK, BLUE][k % 4], 1); }

  // ---- the white picket fence round the garden (the gate is built on its own below)
  const pickets = (x0, z0, x1, z1, y0 = 0) => {
    const along = x1 !== x0, len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 0.4));
    for (const y of [0.4, 0.9]) along ? box(x0, y0 + y, z0 - 0.04, x1, y0 + y + 0.1, z0 + 0.04, WHITE) : box(x0 - 0.04, y0 + y, z0, x0 + 0.04, y0 + y + 0.1, z1, WHITE);
    for (let k = 0; k <= n; k++) { const px = x0 + ((x1 - x0) * k) / n, pz = z0 + ((z1 - z0) * k) / n; box(px - 0.06, y0, pz - 0.06, px + 0.06, y0 + 1.15, pz + 0.06, WHITE); }
    solid(Math.min(x0, x1) - 0.1, 0, Math.min(z0, z1) - 0.1, Math.max(x0, x1) + 0.1, y0 + 1.4, Math.max(z0, z1) + 0.1);
  };
  pickets(FENCE_X, GARDEN.z0, FENCE_X, GATE.z0); pickets(FENCE_X, GATE.z1, FENCE_X, GARDEN.z1);
  for (const z of [GARDEN.z0, GARDEN.z1]) { pickets(FENCE_X, z, TERRACE_X, z); pickets(TERRACE_X, z, X0 + 42, z, STEP); }
  pickets(X0 + 42, GARDEN.z0, X0 + 42, GARDEN.z1, STEP);
  for (const z of [GATE.z0, GATE.z1]) box(FENCE_X - 0.12, 0, z - 0.12, FENCE_X + 0.12, 1.4, z + 0.12, WHITE); // gate posts
  // the letterbox by the gate
  box(FENCE_X - 0.9, 0, GATE.z0 - 0.9, FENCE_X - 0.8, 1.1, GATE.z0 - 0.8, WOOD); box(FENCE_X - 1.1, 1.1, GATE.z0 - 1.05, FENCE_X - 0.6, 1.45, GATE.z0 - 0.65, RED);

  // ---- the neighbours: a blue house to the north and a cream one to the south, behind hedges
  house(X0 + 18, Z0 + 3, X0 + 38, Z0 + 15, 0, SKY, SLATE);
  house(X0 + 18, Z0 + 48, X0 + 38, Z0 + 61, 0, CREAM, GREEN);
  for (const [z0, z1] of [[Z0 + 1, Z0 + 16.5], [Z0 + 46.5, Z0 + 63]]) { box(FENCE_X - 0.3, 0, z0, FENCE_X + 0.5, 0.95, z1, HEDGE); solid(FENCE_X - 0.3, 0, z0, FENCE_X + 0.5, 0.95, z1); }
  for (const [x0, z0, x1, z1] of [[X0 + 18, Z0 + 15, X0 + 22, Z0 + 18], [X0 + 18, Z0 + 44, X0 + 22, Z0 + 48]]) { box(x0, 0, z0, x1, 0.95, z1, HEDGE); solid(x0, 0, z0, x1, 0.95, z1); }

  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);

  // ---- trees in the back gardens
  const trunk = new THREE.MeshLambertMaterial({ color: 0x7a5236 }), leaf = new THREE.MeshLambertMaterial({ color: 0x4fae46 });
  for (const [x, z, s] of [[X0 + 50, Z0 + 10, 1.1], [X0 + 54, Z0 + 30, 1.3], [X0 + 49, Z0 + 52, 1.0]]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * s, 0.35 * s, 3.4 * s, 6), trunk); t.position.set(x, Y + 1.7 * s, z); g.add(t);
    const l = new THREE.Mesh(new THREE.SphereGeometry(2.2 * s, 10, 8), leaf); l.position.set(x, Y + 4.4 * s, z); l.castShadow = true; g.add(l);
    world.addCollider(x - 0.35, 0, z - 0.35, x + 0.35, Y + 3.4 * s, z + 0.35);
  }

  // ---- the garden gate: pickets on a frame, hinged on its north post, swinging into the garden
  const wood = new THREE.MeshLambertMaterial({ color: 0xf8f8f4 }), hinge = new THREE.Group();
  hinge.position.set(FENCE_X, Y, GATE.z0); g.add(hinge);
  const w = GATE.z1 - GATE.z0 - 0.1;
  for (const y of [0.4, 0.9]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, w), wood); r.position.set(0, y + 0.05, w / 2 + 0.05); hinge.add(r); }
  const pick = new THREE.BoxGeometry(0.06, 1.1, 0.12);
  for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(pick, wood); p.position.set(0, 0.6, 0.2 + k * 0.4); p.castShadow = true; hinge.add(p); }
  const gate = new Gate(world, [FENCE_X - 0.1, 0, GATE.z0, FENCE_X + 0.1, Y + 1.3, GATE.z1], (k) => { hinge.rotation.y = k * 1.65; }, 0.7);

  clearGround(game, X0 - 2.5, PIPS.bay.z - 4, FENCE_X - 0.2, GATE.z1 + 0.4); // the pavement by the gate and the bay
  return { group: g, gate, update(dt) { gate.update(dt); } };
}
