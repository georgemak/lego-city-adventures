// The five calls (adventures/missions/08-fire-rescue.md): where to park, what burns (fire slots), who is there,
// which hydrant to use, and the things a call puts down (a burning toy car, bins, food stalls, a palm tree).
// Slot pos is the middle of the flames; normal points out of a wall for window fires (flames lean out of it).
import * as THREE from 'three';
import { ax, sz, bz } from '../../world.js';
import { M, part, box, cyl, sphere, addOutline } from '../../models.js';
import { makeCanvas, canvasTex } from '../../textures.js';
import { DINER } from '../../city/landmarks/diner.js';
import { HUT } from '../sq-hotdog/hut.js';

// Brick Box Warehouse (Mission 7's landmark on block (1,8)): its front faces avenue 2 at x −226 and its upper-floor
// windows sit at these heights. When the landmark is in the game its own window list is used; without it, the windows
// go on the front of whatever building stands there (found by feeling for the wall from the street).
const WH = { east: -226, floors: [8.0, 11.5, 15.0], z: [-193, -180, -156, -143] };
function warehouseWindows(game) {
  const L = game.landmarks || {}, w = L.warehouse, list = w && (w.windows || (w.WAREHOUSE && w.WAREHOUSE.windows));
  if (Array.isArray(list) && list.length) return list.map((o) => ({ x: o.x, y: o.y, z: o.z, nx: o.nx != null ? o.nx : 1, nz: o.nz || 0, floor: o.floor }));
  const out = [], world = game.world;
  const wall = (y, z) => { for (let x = -219; x > -246; x -= 0.1) if (world.pointInside(x, y, z)) return x; return WH.east; };
  WH.floors.forEach((y, f) => WH.z.forEach((z) => out.push({ x: wall(y, z) + 0.1, y, z, nx: 1, nz: 0, floor: f + 1 })));
  return out;
}
const win = (wins, floor, z) => wins.reduce((b, w) => (w.floor === floor && (!b || Math.abs(w.z - z) < Math.abs(b.z - z)) ? w : b), null);

export const CALLS = [
  {
    n: 1, id: 'call1', what: 'Smoky bin', place: "Frank's Hot Dog Hut", icon: '🌭', tool: 'extinguisher', hose: false,
    stop: { x: HUT.x + 6, z: sz(10) - 4.6, yaw: -Math.PI / 2 }, ring: 10,
    start: null, // call 1 starts in the fire station
  },
  {
    n: 2, id: 'call2', what: 'Car on fire', place: 'Big Tower', icon: '🚗', tool: 'hose', hose: true,
    stop: { x: -12, z: sz(12) + 4.6, yaw: Math.PI / 2 }, ring: 10,
    start: { x: -194, z: sz(12) + 4.6, yaw: Math.PI / 2 },
  },
  {
    n: 3, id: 'call3', what: 'Kitchen fire', place: 'Rocket Diner', icon: '🚀', tool: 'ladder', hose: true,
    stop: DINER.stop, ring: 10,
    start: { x: ax(7) + 4.6, z: 270, yaw: Math.PI },
  },
  {
    n: 4, id: 'call4', what: 'Warehouse blaze', place: 'Brick Box Warehouse', icon: '📦', tool: 'hydrant', hose: true,
    stop: { x: ax(2) - 8.4, z: -176, yaw: 0 }, ring: 9,
    start: { x: ax(2) - 4.6, z: -360, yaw: 0 },
  },
  {
    n: 5, id: 'call5', what: 'Fireworks oopsie', place: 'the pier', icon: '🎆', tool: 'everything', hose: true, night: true,
    stop: { x: 10, z: sz(21) + 4.6, yaw: Math.PI / 2 }, ring: 10,
    start: { x: ax(4) - 4.6, z: 686, yaw: 0 },
  },
];

// ---------------------------------------------------------------- things a call puts down
const _mats = new Map();
const mat = (c) => { if (!_mats.has(c)) _mats.set(c, M(c)); return _mats.get(c); };

function wheelieBin(color = 0x2f8f46) {
  const g = new THREE.Group();
  part(g, box(0.72, 1.0, 0.72), mat(color), 0, 0.52, 0);
  part(g, box(0.8, 0.08, 0.8), mat(color), 0, 1.06, 0);
  for (const s of [-1, 1]) part(g, cyl(0.1, 0.1, 0.06, 10), mat(0x20242e), s * 0.3, 0.1, -0.36).rotation.z = Math.PI / 2;
  addOutline(g, 0.03);
  return g;
}

function toyCar(color = 0x2f7bff) {
  const g = new THREE.Group(), body = mat(color), dark = mat(0x20242e), glass = new THREE.MeshStandardMaterial({ color: 0x2a3a52, roughness: 0.2 });
  part(g, box(1.8, 0.6, 3.8), body, 0, 0.6, 0);
  part(g, box(1.6, 0.55, 1.9), body, 0, 1.17, -0.3);
  part(g, box(1.62, 0.4, 1.7), glass, 0, 1.17, -0.3);
  part(g, box(1.5, 0.15, 0.06), mat(0xfff3c0), 0, 0.66, 1.91);
  for (const x of [-0.85, 0.85]) for (const z of [1.2, -1.2]) part(g, cyl(0.38, 0.38, 0.3, 14), dark, x, 0.38, z).rotation.z = Math.PI / 2;
  addOutline(g, 0.03);
  return g;
}

function stripes(a, b) {
  const [c, g] = makeCanvas(128, 32);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 16, 0, 16, 32); }
  return canvasTex(c, { repeat: false });
}
// a food stall: counter, four posts and a striped awning
function stall(a, b) {
  const g = new THREE.Group(), tex = stripes(a, b);
  part(g, box(3.0, 1.05, 1.4), mat(0xf4efe4), 0, 0.53, 0);
  part(g, box(3.1, 0.1, 1.5), mat(0xb7864a), 0, 1.1, 0);
  for (const x of [-1.4, 1.4]) for (const z of [-0.65, 0.65]) part(g, cyl(0.05, 0.05, 2.4, 6), mat(0xdfe6ee), x, 1.2, z);
  const aw = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.9), new THREE.MeshLambertMaterial({ map: tex })); aw.position.set(0, 2.45, 0.1); aw.rotation.x = 0.12; g.add(aw);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.4, 0.05), new THREE.MeshLambertMaterial({ map: tex })); fr.position.set(0, 2.25, 1.06); g.add(fr);
  for (let k = 0; k < 3; k++) part(g, box(0.4, 0.3, 0.3), mat([0xe8352c, 0xffc21f, 0x2f7bff][k]), -0.9 + k * 0.9, 1.3, 0);
  addOutline(g, 0.03);
  g.userData.tex = tex;
  return g;
}

function palmTree() {
  const g = new THREE.Group(), trunk = mat(0x9c6b3c), leaf = mat(0x2fa84f);
  for (let k = 0; k < 7; k++) part(g, cyl(0.32 - k * 0.025, 0.36 - k * 0.025, 1.05, 10), trunk, Math.sin(k * 0.35) * 0.25, 0.5 + k * 1.0, 0);
  const top = new THREE.Group(); top.position.set(Math.sin(2.1) * 0.25, 7.1, 0); g.add(top);
  for (let k = 0; k < 7; k++) {
    const arm = new THREE.Group(); arm.rotation.y = (k / 7) * Math.PI * 2; top.add(arm);
    const l = part(arm, box(0.5, 0.08, 2.6), leaf, 0, 0, 1.2); l.rotation.x = 0.45;
  }
  for (let k = 0; k < 3; k++) part(top, sphere(0.2, 8, 6), mat(0x6b4a2a), Math.cos(k * 2.1) * 0.3, -0.25, Math.sin(k * 2.1) * 0.3);
  addOutline(g, 0.03);
  return g;
}

// Build call n's scene: { group, slots: [defs], people: [{ who, x, z, yaw, pose }], hydrants: [{ x, z, own }], rescue, block }
export function buildScene(game, n) {
  const w = game.world, S = new THREE.Group(); S.name = 'm8scene'; game.scene.add(S);
  const gy = (x, z) => Math.max(0, w.groundHeight(x, z));
  const put = (obj, x, z, yaw = 0, y = null) => { obj.position.set(x, y != null ? y : gy(x, z), z); obj.rotation.y = yaw; S.add(obj); return obj; };
  const sc = { group: S, slots: [], people: [], hydrants: [], rescue: null, block: null, colliders: [] };
  const solid = (x0, y0, z0, x1, y1, z1) => sc.colliders.push(w.addCollider(x0, y0, z0, x1, y1, z1));

  if (n === 1) {
    const bx = HUT.x + 5, bzz = HUT.z + 3;                       // by the hut's east corner, on the pavement
    put(wheelieBin(), bx, bzz, 0.3); solid(bx - 0.4, 0, bzz - 0.4, bx + 0.4, 1.3, bzz + 0.4);
    sc.slots.push({ id: 'bin', what: 'the bin', pos: { x: bx, y: gy(bx, bzz) + 1.35, z: bzz }, size: 0.85, wide: 0.3, hp: 60 });
    sc.people.push({ who: 'frank', x: HUT.x + 2.8, z: HUT.z + 4.6, yaw: Math.PI / 2, pose: 'wave' });
    sc.hideFrank = true;
  }
  if (n === 2) {
    const cx = 8, cz = sz(12) + 8.4;                              // parked at the eastbound kerb by the Big Tower
    put(toyCar(0x2f7bff), cx, cz, Math.PI / 2, 0); solid(cx - 1.9, 0, cz - 0.9, cx + 1.9, 1.5, cz + 0.9);
    sc.slots.push({ id: 'engine', what: 'the car', pos: { x: cx + 1.3, y: 1.45, z: cz }, size: 1.25, wide: 0.6, hp: 100, links: ['bin'] });
    const bx = 15.5, bzz = bz(12) + 1.8;
    put(wheelieBin(0x5a6070), bx, bzz, -0.2); solid(bx - 0.4, 0, bzz - 0.4, bx + 0.4, 1.3, bzz + 0.4);
    sc.slots.push({ id: 'bin', what: 'the bin', pos: { x: bx, y: gy(bx, bzz) + 1.35, z: bzz }, size: 0.85, wide: 0.3, hp: 0, links: ['engine'] });
    sc.people.push({ who: 'owner', x: 1.5, z: bz(12) + 3, yaw: Math.PI, pose: 'wave' });
    sc.hydrants.push({ x: -8, z: bz(12) + 0.9, own: true });
    sc.block = { x: 0, z: sz(12) + 4.6, r: 22 };
  }
  if (n === 3) {
    const S3 = DINER.fireSlots;
    sc.slots.push({ ...S3[0], what: 'the kitchen window', size: 1.3, wide: 0.8, hp: 70 });
    sc.slots.push({ ...S3[1], what: 'the kitchen window', size: 1.3, wide: 0.8, hp: 0 });
    sc.slots.push({ ...S3[2], what: 'the rocket sign', size: 1.5, wide: 0.7, hp: 50 });
    sc.people.push({ who: 'cook', x: DINER.door.x - 1, z: DINER.door.z - 5, yaw: -Math.PI / 2, pose: 'wave' });
    sc.hydrants.push({ x: DINER.hydrant.x, z: DINER.hydrant.z, own: false });
    sc.block = { x: DINER.stop.x, z: DINER.stop.z, r: 16 };
  }
  if (n === 4) {
    const wins = warehouseWindows(game), at = (f, z) => win(wins, f, z);
    const slot = (id, f, z, hp, links) => { const o = at(f, z); sc.slots.push({ id, what: 'a window', pos: { x: o.x + o.nx * 0.35, y: o.y, z: o.z + o.nz * 0.35 }, normal: [o.nx, 0, o.nz], size: 1.35, wide: 0.85, hp, links }); };
    slot('w1', 1, -180, 80, ['w2']); slot('w2', 1, -156, 60, ['w1', 'w3']); slot('w3', 2, -156, 0, ['w2', 'w4']); slot('w4', 3, -156, 0, ['w3', 'w5']); slot('w5', 3, -143, 0, ['w4']);
    const r = at(2, -180);                                        // the worker calls from a window on the 3rd floor
    sc.rescue = { kind: 'person', who: 'worker', at: { x: r.x + r.nx * 0.45, y: r.y - 0.95, z: r.z + r.nz * 0.45, yaw: Math.atan2(r.nx, r.nz) }, normal: [r.nx, 0, r.nz] };
    sc.people.push({ who: 'bea', x: -222.8, z: -188, yaw: Math.PI / 2, pose: 'wave' });
    sc.hydrants.push({ x: -220.8, z: -183, own: true });
    sc.block = { x: ax(2) - 4.6, z: -176, r: 18 };
    sc.lowTank = true;
  }
  if (n === 5) {
    const pier = 0.6, z0 = sz(21) + 13.5;                         // the promenade by the pier entrance
    const A = put(stall('#ff5a8a', '#ffffff'), -10, z0, Math.PI), B = put(stall('#2f7bff', '#ffffff'), 26, z0, Math.PI), C = put(stall('#ffc21f', '#e8352c'), 6, 907, Math.PI, pier);
    sc.tex = [A, B, C].map((s) => s.userData.tex);
    for (const s of [A, B, C]) solid(s.position.x - 1.5, 0, s.position.z - 0.7, s.position.x + 1.5, s.position.y + 1.2, s.position.z + 0.7);
    const palm = put(palmTree(), 14, sz(21) + 12.6, 0); solid(13.6, 0, palm.position.z - 0.4, 14.4, 7, palm.position.z + 0.4);
    sc.slots.push({ id: 'stall1', what: 'a food stall', pos: { x: -10, y: gy(-10, z0) + 1.6, z: z0 }, size: 1.35, wide: 1.0, hp: 70, links: ['stall3'] });
    sc.slots.push({ id: 'stall2', what: 'a food stall', pos: { x: 26, y: gy(26, z0) + 1.6, z: z0 }, size: 1.35, wide: 1.0, hp: 50, links: ['palm'] });
    sc.slots.push({ id: 'stall3', what: 'a food stall', pos: { x: 6, y: pier + 1.6, z: 907 }, size: 1.35, wide: 1.0, hp: 0, links: ['stall1', 'palm'] });
    sc.slots.push({ id: 'palm', what: 'the palm tree', pos: { x: 14, y: gy(14, palm.position.z) + 1.4, z: palm.position.z }, size: 1.2, wide: 0.45, hp: 40, links: ['stall2', 'stall3'] });
    sc.rescue = { kind: 'cat', who: 'cat', at: { x: 14.2, y: palm.position.y + 7.25, z: palm.position.z - 0.3, yaw: Math.PI }, normal: [0, 0, -1] };
    sc.people.push({ who: 'vendor', x: -4, z: sz(21) + 11, yaw: Math.PI, pose: 'wave' });
    sc.hydrants.push({ x: 6, z: sz(21) + 10.4, own: true });
    sc.block = { x: 10, z: sz(21) + 4.6, r: 18 };
    sc.fireworks = { x: 0, z: 984 };
  }
  sc.dispose = () => {
    game.scene.remove(S);
    for (const b of sc.colliders) { b.minY = -500; b.maxY = -499; } // world colliders can't be taken out: put them far underground
    S.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    for (const t of sc.tex || []) t.dispose();
  };
  return sc;
}

// Frank at the hot-dog hut is the side quest's figure: hide him while our own Frank stands by the smoking bin.
export function hutFrank(game) {
  const x = HUT.x + 0.6, z = HUT.z + 0.7;
  return game.scene.children.find((o) => o.isGroup && Math.abs(o.position.x - x) < 0.05 && Math.abs(o.position.z - z) < 0.05 && Math.abs(o.scale.x - 0.88) < 0.01) || null;
}
