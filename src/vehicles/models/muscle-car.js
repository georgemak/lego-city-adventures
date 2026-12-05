// The grey muscle car (adventures/models.md `muscleCar`, from reference/car-wash.webp): a long, low dark-grey body, a
// black bonnet with two yellow racing stripes, yellow side stripes, a bonnet scoop, fat black wheels. Muddy Max's
// getaway car in Mission 6. Faces +Z, wheels on y = 0.
import * as THREE from 'three';
import { M, part, group, box, cyl, addOutline } from '../../models.js';

const GREY = 0x6c6e68, BLACK = 0x1b1f27, YELLOW = 0xf2cd37;

export function buildMuscleCar() {
  const root = new THREE.Group(), body = group(root);
  const grey = M(GREY, { roughness: 0.35 }), black = M(BLACK, { roughness: 0.45 }), yellow = M(YELLOW, { roughness: 0.4 }), chrome = M(0xdfe6ee, { metalness: 0.7, roughness: 0.25 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fc8e6, transparent: true, opacity: 0.45, roughness: 0.1 });
  const glow = (w, h, d, color, x, y, z) => { const m = part(body, box(w, h, d), new THREE.MeshBasicMaterial({ color }), x, y, z); m.userData.noOutline = true; m.castShadow = false; };

  part(body, box(2.0, 0.55, 4.6), grey, 0, 0.66, 0);                 // body
  part(body, box(1.96, 0.14, 1.75), black, 0, 1.0, 1.35);             // black bonnet
  part(body, box(0.7, 0.2, 0.8), black, 0, 1.12, 1.2);                // scoop
  for (const s of [-1, 1]) part(body, box(0.22, 0.02, 1.76), yellow, s * 0.32, 1.08, 1.35); // racing stripes
  part(body, box(1.98, 0.12, 1.1), grey, 0, 0.98, -1.7);              // boot
  part(body, box(2.1, 0.1, 0.36), black, 0, 1.12, -2.2);              // spoiler lip
  for (const s of [-1, 1]) {
    part(body, box(0.02, 0.12, 4.2), yellow, s * 1.01, 0.72, 0);       // side stripes
    part(body, box(0.24, 0.3, 1.0), grey, s * 0.98, 0.84, 1.42);       // wheel arches
    part(body, box(0.24, 0.3, 1.0), grey, s * 0.98, 0.84, -1.42);
    part(body, cyl(0.07, 0.08, 0.5, 8), chrome, s * 0.55, 0.42, -2.42).rotation.x = Math.PI / 2; // twin pipes
  }
  // a low cabin: black roof, raked glass
  part(body, box(1.7, 0.1, 1.3), black, 0, 1.48, -0.4);
  for (const s of [-1, 1]) { const p = part(body, box(0.1, 0.5, 0.1), black, s * 0.8, 1.2, 0.36); p.rotation.x = -0.6; part(body, box(0.1, 0.5, 0.1), black, s * 0.8, 1.2, -1.05).rotation.x = 0.5; }
  for (const [w, h, d, x, z, rx] of [[1.6, 0.56, 0.05, 0, 0.38, -0.62], [1.6, 0.5, 0.05, 0, -1.08, 0.55], [0.05, 0.38, 1.2, -0.84, -0.35, 0], [0.05, 0.38, 1.2, 0.84, -0.35, 0]]) {
    const m = part(body, box(w, h, d), glassMat, x, 1.2, z); m.rotation.x = rx; m.castShadow = false; m.userData.noOutline = true;
  }
  part(body, box(1.5, 0.3, 0.1), black, 0, 0.72, 2.31);              // grille
  part(body, box(2.04, 0.16, 0.2), chrome, 0, 0.44, 2.3);             // bumpers
  part(body, box(2.04, 0.16, 0.2), chrome, 0, 0.44, -2.3);
  for (const s of [-1, 1]) { glow(0.3, 0.18, 0.06, 0xfff3c0, s * 0.74, 0.76, 2.31); glow(0.5, 0.12, 0.06, 0xff3030, s * 0.6, 0.84, -2.31); }
  addOutline(root, 0.035);

  const wheels = [], tyre = M(0x20242e), hub = M(0x3a3f4c);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const w = group(root, x * 1.0, 0.48, z * 1.42), spin = group(w);
    part(spin, cyl(0.48, 0.48, z < 0 ? 0.48 : 0.4, 16), tyre).rotation.z = Math.PI / 2; // fatter at the back
    part(spin, cyl(0.24, 0.24, 0.5, 10), hub).rotation.z = Math.PI / 2;
    part(spin, box(0.52, 0.1, 0.6), hub);
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.48 });
  }
  return { root, body, wheels, parts: {}, dims: { w: 2.0, l: 4.6, h: 1.5 }, seat: new THREE.Vector3(0.4, 0.4, -0.3) };
}
