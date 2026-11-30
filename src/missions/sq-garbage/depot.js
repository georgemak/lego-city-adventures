// Gus's garbage truck (dark red cab, green container that tips, a bin-lifter arm on the right side — from
// reference/police-station-helicopter-garbage-truck.png), the City Depot on block (8,8), and the stinky bins and bags.
// REQUEST(WP-D/WP-C): the truck is models.md `garbageTruck`, the depot is the `depot` landmark.
import * as THREE from 'three';
import { part, group, box, sphere, cyl, capsule, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';
import { wheel } from '../sq-kit/vehicles.js';
import { reserveBlock, bx, bz } from '../../world.js';

reserveBlock(8, 8); // the depot's yard (must run before the World is built)

const X0 = bx(8), Z0 = bz(8);                                 // (304, −200)
export const DEPOT = { x: X0 + 32, z: Z0 + 32 };
export const GATE = { x: X0, z: Z0 + 32 };                     // in the west fence, onto avenue 8
export const PIT = { x: X0 + 40, z: Z0 + 32, r: 5.5 };          // drive in here and tip the container
export const TRUCK_SPAWN = { x: X0 + 18, z: Z0 + 14, yaw: -Math.PI / 2 };
const RED = 0x720e0f, GREEN = 0x237841, DARK = 0x20242e, GREY = 0x8a8f99;

// ---------------------------------------------------------------- the truck model (faces +Z, wheels on y = 0)
export function buildTruck() {
  const root = new THREE.Group(), body = group(root, 0, 0, 0);
  const tyre = mat(DARK), hub = mat(GREY);
  block(body, 2.2, 0.45, 5.8, DARK, 0, 0.85, 0);                                      // chassis
  block(body, 2.4, 1.9, 1.9, RED, 0, 1.95, 2.0);                                     // cab
  const ws = block(body, 2.2, 0.9, 0.06, new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45 }), 0, 2.35, 2.97); ws.rotation.x = -0.12;
  for (const s of [-1, 1]) block(body, 0.06, 0.7, 1.0, new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45 }), s * 1.21, 2.35, 2.1);
  block(body, 2.0, 0.7, 0.12, DARK, 0, 1.35, 2.98); block(body, 2.5, 0.35, 0.3, DARK, 0, 0.75, 3.05);  // grille, bumper
  for (const s of [-1, 1]) part(body, sphere(0.16), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.85, 1.25, 3.0).userData.noOutline = true;
  const beacon = part(body, cyl(0.18, 0.18, 0.25, 10), new THREE.MeshBasicMaterial({ color: 0xffa21f }), 0, 3.0, 2.3); beacon.userData.noOutline = true;
  // the green container, hinged at the back so it can tip
  const hinge = group(body, 0, 1.15, -2.7), cont = group(hinge, 0, 0, 2.7);
  block(cont, 2.5, 0.15, 3.8, GREEN, 0, 0.1, -0.9);
  for (const s of [-1, 1]) block(cont, 0.12, 2.0, 3.8, GREEN, s * 1.19, 1.05, -0.9);
  block(cont, 2.5, 2.0, 0.12, GREEN, 0, 1.05, 0.95); block(cont, 2.5, 1.2, 0.12, GREEN, 0, 0.65, -2.75);
  for (const s of [-1, 1]) sign(cont, 'CITY CLEAN ♻', 3.0, 0.6, { bg: '#237841', color: '#fff', stroke: '#0f3a1f', x: s * 1.26, y: 1.35, z: -0.9, ry: s * Math.PI / 2, size: 70, both: false });
  const fill = block(cont, 2.2, 1.6, 3.5, 0x6b5a3a, 0, 0.9, -0.9); fill.scale.y = 0.001; fill.visible = false; // trash inside, rises as you load
  // the bin-lifter arm on the right side (−X): pivot high on the container side, fork at the end
  const arm = group(body, -1.35, 3.0, 0.2), stick = group(arm, 0, 0, 0);
  block(stick, 0.18, 2.2, 0.18, GREY, 0, -1.1, -0.35); block(stick, 0.18, 2.2, 0.18, GREY, 0, -1.1, 0.35);
  const fork = group(arm, 0, -2.2, 0); block(fork, 0.5, 0.12, 0.9, 0x5a5f69, -0.15, 0, 0);
  arm.rotation.z = -0.35;
  const wheels = [];
  for (const x of [-1.15, 1.15]) for (const [z, f] of [[2.0, true], [-1.2, false], [-2.3, false]]) wheels.push(wheel(root, x, 0.58, z, 0.58, 0.45, f, tyre, hub));
  addOutline(root, 0.035);
  return { root, wheels, seat: [0.45, 1.05, 2.05], parts: { hinge, cont, fill, arm, stick, fork, beacon }, dims: { w: 2.5, l: 6, h: 3.2 } };
}

// ---------------------------------------------------------------- the depot
export function buildDepot(game) {
  const S = game.scene, W = game.world, root = group(S, 0, 0.2, 0);
  const fence = (x0, z0, x1, z1) => { block(root, x1 - x0, 1.6, z1 - z0, 0x9aa3ad, (x0 + x1) / 2, 0.8, (z0 + z1) / 2); W.addCollider(x0, 0, z0, x1, 1.8, z1); };
  fence(X0 + 1, Z0 + 1, X0 + 63, Z0 + 2); fence(X0 + 1, Z0 + 62, X0 + 63, Z0 + 63); fence(X0 + 62, Z0 + 1, X0 + 63, Z0 + 63);
  fence(X0 + 1, Z0 + 1, X0 + 2, Z0 + 24); fence(X0 + 1, Z0 + 40, X0 + 2, Z0 + 63);
  for (const z of [Z0 + 24, Z0 + 40]) block(root, 0.8, 5.2, 0.8, 0xffd21f, X0 + 1.5, 2.6, z);
  sign(root, 'CITY DEPOT', 7, 1.2, { bg: '#237841', color: '#fff', stroke: '#0f3a1f', x: X0 + 1.5, y: 5.8, z: Z0 + 32, ry: -Math.PI / 2, size: 90 });
  block(root, 0.3, 0.3, 16, 0x0f3a1f, X0 + 1.5, 5.05, Z0 + 32);
  // the dump pit: dark hole with a striped edge and a heap of trash
  block(root, 9, 0.02, 7, 0x2a2420, PIT.x, 0.02, PIT.z);
  for (let i = 0; i < 10; i++) block(root, 1, 0.06, 0.4, i % 2 ? 0x1d1530 : 0xffd21f, PIT.x - 4.5 + i * 1, 0.04, PIT.z - 3.7);
  for (let i = 0; i < 7; i++) part(root, sphere(0.9 + (i % 3) * 0.4, 8, 6), mat([0x6b5a3a, 0x4a5a3a, 0x8a6a4a][i % 3]), PIT.x + 3.5 + (i % 3), 0.3, PIT.z - 2 + i * 0.7, 1, 0.5, 1);
  // sorting containers along the north fence
  [[0x2c7be8, 'PAPER'], [0x35b85a, 'GLASS'], [0xffd21f, 'PLASTIC']].forEach(([c, t], i) => {
    const x = X0 + 22 + i * 9; block(root, 6, 2.2, 3, c, x, 1.1, Z0 + 5); sign(root, t, 3.4, 0.6, { bg: '#fff', color: '#1d1530', x, y: 1.6, z: Z0 + 6.55, size: 80, both: false });
    W.addCollider(x - 3, 0, Z0 + 3.5, x + 3, 2.4, Z0 + 6.5);
  });
  // Gus's little office in the south-east corner
  const ox = X0 + 54, oz = Z0 + 54;
  block(root, 12, 3.6, 12, 0xefe2c8, ox, 1.8, oz); block(root, 12.6, 0.4, 12.6, RED, ox, 3.8, oz);
  block(root, 3, 1.4, 0.08, 0x9fd8f5, ox - 2, 2.0, oz - 6.05, { transparent: true, opacity: 0.6 }); block(root, 1.3, 2.4, 0.08, 0x6b3f22, ox + 3, 1.2, oz - 6.05);
  sign(root, "GUS'S OFFICE", 4, 0.6, { bg: '#720e0f', color: '#fff', x: ox, y: 3.2, z: oz - 6.1, ry: Math.PI, size: 70, both: false });
  W.addCollider(ox - 6, 0, oz - 6, ox + 6, 4, oz + 6, true);
  addOutline(root, 0.03);
  // Gus at his door, in pyjamas, sneezing
  const gus = new Figure(S, { shirt: 0x9ecbff, pants: 0x9ecbff, skin: 0xffc9b0, x: ox + 3, y: 0.2, z: oz - 7.2, yaw: Math.PI, hat: 'beanie', hatColor: 0xe8352c });
  return { root, gus, door: new THREE.Vector3(ox + 3, 0.2, oz - 7.2) };
}

// ---------------------------------------------------------------- stinky things
const BIN = 0x2f8f5b;
export function buildBin() {
  const g = new THREE.Group();
  block(g, 0.8, 1.1, 0.8, BIN, 0, 0.6, 0);
  const lid = block(g, 0.86, 0.08, 0.86, 0x24704a, 0, 1.25, -0.25); lid.rotation.x = -0.9; lid.position.z = -0.45; lid.position.y = 1.4;
  for (const s of [-1, 1]) part(g, cyl(0.12, 0.12, 0.08, 8), mat(DARK), s * 0.3, 0.12, -0.42).rotation.z = Math.PI / 2;
  const trash = group(g, 0, 1.15, 0);
  [[0xe8eef2, 0.4], [0x8a6a4a, 0.35], [0xff7eb6, 0.25], [0x2c7be8, 0.3]].forEach(([c, s], i) => { const b = part(trash, box(s, s * 0.7, s), mat(c), -0.2 + (i % 2) * 0.35, 0.12 + (i > 1 ? 0.18 : 0), -0.15 + (i % 3) * 0.15); b.rotation.y = i; });
  const banana = part(trash, capsule(0.06, 0.3), mat(0xffd21f), 0.15, 0.36, 0.1); banana.rotation.z = 1.2;
  addOutline(g, 0.03);
  return { root: g, trash, lid };
}
export function buildBag() {
  const g = new THREE.Group();
  part(g, sphere(0.45, 12, 8), mat(0x1b1b1f, { roughness: 0.3 }), 0, 0.4, 0, 1, 0.85, 1);
  part(g, cone2(), mat(0x1b1b1f), 0, 0.85, 0);
  addOutline(g, 0.03);
  return { root: g };
}
const cone2 = () => new THREE.ConeGeometry(0.15, 0.3, 8);

// a wobbly green stink cloud and buzzing flies over a stinky thing
const cloudMat = new THREE.MeshBasicMaterial({ color: 0x8fdc5a, transparent: true, opacity: 0.32, depthWrite: false });
const flyMat = new THREE.MeshBasicMaterial({ color: 0x1b1b1f });
const cloudGeo = new THREE.SphereGeometry(0.7, 10, 8), flyGeo = new THREE.SphereGeometry(0.05, 5, 4);
export function buildStink() {
  const g = new THREE.Group(), puffs = [], flies = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(cloudGeo, cloudMat); m.position.set(Math.cos(i * 1.7) * 0.5, 1.9 + i * 0.45, Math.sin(i * 1.7) * 0.5); m.renderOrder = 4; g.add(m); puffs.push(m); }
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(flyGeo, flyMat); g.add(f); flies.push(f); }
  return {
    root: g,
    update(t) {
      puffs.forEach((m, i) => { m.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.18); m.position.y = 1.9 + i * 0.45 + Math.sin(t * 1.3 + i) * 0.15; });
      flies.forEach((f, i) => { const a = t * (5 + i) + i * 2; f.position.set(Math.cos(a) * (0.6 + i * 0.1), 1.3 + Math.sin(t * 7 + i) * 0.3, Math.sin(a * 1.3) * (0.6 + i * 0.1)); });
    },
  };
}

// where stinky things sit: bins on pavements by the roads (north / middle / south of town), bags in parks and squares
const face = (i, j, side) => side === 'w' ? [bx(i) + 1.2, bz(j) + 32] : side === 'e' ? [bx(i) + 62.8, bz(j) + 32] : side === 'n' ? [bx(i) + 32, bz(j) + 1.2] : [bx(i) + 32, bz(j) + 62.8];
export const BIN_SPOTS = {
  north: [face(1, 2, 'e'), face(3, 1, 's'), face(6, 3, 'w'), face(8, 2, 'n'), face(4, 4, 's')],
  middle: [face(2, 7, 'e'), face(7, 9, 'w'), face(2, 12, 'n'), face(6, 10, 's'), face(7, 13, 'e'), face(3, 13, 's')],
  south: [face(5, 15, 'w'), face(1, 17, 'e'), face(6, 18, 'n'), face(3, 19, 'e'), face(7, 19, 's')],
};
export const BAG_SPOTS = [[-90, -140], [70, -200], [-60, -400], [90, -430], [40, -110], [27, 0]];
