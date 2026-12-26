// The dump truck for Build It!: a yellow cab on a dark chassis, three axles of chunky wheels, and a big orange bed
// hinged at the back that tips up to pour out its load. Faces +Z, wheels on y = 0.
// parts: hinge (rotation.x = −tip, 0 … about 0.9), load (the sand, scale.y = how full), beacon.
// BED: where the bed is along the truck (z from the hinge forward) and how wide, for "is the bucket over it?".
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, addOutline } from '../../models.js';

const YEL = 0xffc21f, ORANGE = 0xfe8a18, DARK = 0x2a2d33, BLACK = 0x15171d, GREY = 0x6c6e68, LOAD = 0xd9ab5c; // the load: damp sand, darker than the site's
export const BED = { z0: -3.3, z1: 1.1, half: 1.25, floor: 1.35 };

export function buildDumpTruck() {
  const root = new THREE.Group(), body = group(root);
  const yel = M(YEL, { roughness: 0.4 }), orange = M(ORANGE, { roughness: 0.45 }), dark = M(DARK), black = M(BLACK), grey = M(GREY);
  const glass = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.42, roughness: 0.1 });
  const plain = (m) => { m.userData.noOutline = true; m.castShadow = false; return m; };
  // chassis, bumper, the cab with a big windscreen
  part(body, box(2.0, 0.45, 7.0), dark, 0, 0.88, -0.2);
  part(body, box(2.5, 0.38, 0.32), dark, 0, 0.8, 3.45);
  part(body, box(2.5, 1.35, 1.75), yel, 0, 1.75, 2.45);
  for (const x of [-1.14, 1.14]) for (const z of [1.66, 3.04]) part(body, box(0.12, 0.5, 0.12), yel, x, 2.66, z);
  part(body, box(2.46, 0.12, 1.6), black, 0, 2.95, 2.35);
  plain(part(body, box(2.2, 0.55, 0.05), glass, 0, 2.6, 3.11));
  for (const s of [-1, 1]) plain(part(body, box(0.05, 0.5, 1.2), glass, s * 1.21, 2.6, 2.35));
  plain(part(body, box(2.2, 0.5, 0.05), glass, 0, 2.6, 1.62));
  part(body, box(1.5, 0.5, 0.06), black, 0, 1.6, 3.34);                         // grille
  for (const s of [-1, 1]) {
    plain(part(body, cyl(0.15, 0.15, 0.08, 12), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.9, 1.65, 3.34)).rotation.x = Math.PI / 2;
    plain(part(body, box(0.2, 0.25, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.85, 1.05, -3.72));
    part(body, box(0.18, 0.24, 0.1), black, s * 1.32, 2.5, 3.0);                 // mirrors
  }
  const beacon = plain(part(body, cyl(0.16, 0.16, 0.22, 10), new THREE.MeshBasicMaterial({ color: 0xffa21f }), 0, 3.12, 2.35));
  // the bed: hinged at the back, a canopy over the cab, sloping sides, open at the back with a lip
  const hinge = group(body, 0, 1.2, BED.z0), L = BED.z1 - BED.z0;
  part(hinge, box(2.5, 0.16, L), orange, 0, 0.12, L / 2);
  for (const s of [-1, 1]) part(hinge, box(0.14, 1.15, L), orange, s * 1.2, 0.72, L / 2);
  part(hinge, box(2.5, 1.5, 0.14), orange, 0, 0.88, L);
  part(hinge, box(2.5, 0.12, 0.7), orange, 0, 1.62, L + 0.32);                 // the canopy
  part(hinge, box(2.5, 0.3, 0.12), orange, 0, 0.3, 0.02);
  for (const s of [-1, 1]) for (let k = 1; k < 4; k++) part(hinge, box(0.06, 1.0, 0.12), M(0xd46e0a), s * 1.28, 0.72, (k * L) / 4); // ribs
  const load = part(hinge, box(2.2, 1.0, L - 0.3), M(LOAD, { roughness: 0.95 }), 0, 0.2, L / 2 + 0.05);
  load.geometry = load.geometry.clone().translate(0, 0.5, 0); load.scale.y = 0.001; load.visible = false;
  const heap = part(hinge, sphere(1.0, 14, 8), load.material, 0, 1.0, L / 2, 1.05, 0.35, 1.9);   // a rounded top when full
  heap.visible = false;
  part(body, cyl(0.12, 0.12, 1.4, 8), grey, 0, 1.0, 0.2).rotation.x = 0.4;  // the tipping ram
  addOutline(root, 0.035);

  // wheels: one axle under the cab, two at the back
  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [2.4, -1.5, -2.75]) {
    const w = group(root, x * 1.1, 0.62, z), spin = group(w);
    part(spin, cyl(0.62, 0.62, 0.52, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.3, 0.3, 0.56, 10), grey).rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) part(spin, box(0.54, 0.1, 1.2), tyre).rotation.x = (k / 3) * Math.PI;
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.62 });
  }
  // fill 0 … 1: the sand rises in the bed
  const fill = (f) => { load.visible = f > 0.01; load.scale.y = Math.max(0.001, f); heap.visible = f > 0.9; };
  return { root, body, wheels, seat: [0.5, 1.35, 2.45], parts: { hinge, load, beacon }, fill, dims: { w: 2.5, l: 7.4, h: 3.2 } };
}
