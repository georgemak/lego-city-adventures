// The dark-red motorbike (adventures/models.md `motorbike`): a sport bike with a fairing, a two-up seat and a coiled
// chain with a big hook on the back. Faces +Z, wheels on y = 0. wheels[].spin rolls; front.w steers.
// parts: chain (the coil on the tail), hook, seat and pillion (where a rider and a passenger sit).
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, torus, addOutline } from '../../models.js';

export function buildMotorbike() {
  const root = new THREE.Group(), body = group(root);
  const red = M(0x720e0f, { roughness: 0.35 }), dark = M(0x20242e), chrome = M(0xdfe6ee, { metalness: 0.8, roughness: 0.25 }), grey = M(0x8a8f99);
  part(body, box(0.34, 0.34, 1.1), dark, 0, 0.55, 0);                                        // engine
  part(body, box(0.4, 0.34, 0.75), red, 0, 0.92, 0.18).rotation.x = 0.12;                     // tank
  const nose = part(body, box(0.46, 0.5, 0.5), red, 0, 0.92, 0.78); nose.rotation.x = -0.5;   // fairing
  for (const s of [-1, 1]) { const f = part(body, box(0.06, 0.5, 0.95), red, s * 0.24, 0.62, 0.3); f.rotation.x = 0.25; }
  const screen = part(body, box(0.36, 0.34, 0.04), new THREE.MeshStandardMaterial({ color: 0x9fd0f5, transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 1.26, 0.7); screen.rotation.x = -0.6; screen.userData.noOutline = true;
  part(body, box(0.36, 0.12, 0.85), dark, 0, 0.88, -0.45);                                    // seat
  const tail = part(body, box(0.3, 0.22, 0.6), red, 0, 0.94, -0.95); tail.rotation.x = 0.35;
  part(body, box(0.72, 0.06, 0.06), dark, 0, 1.2, 0.5);                                       // handlebar
  const lamp = part(body, sphere(0.1), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), 0, 0.95, 1.04); lamp.userData.noOutline = true;
  const back = part(body, box(0.22, 0.08, 0.04), new THREE.MeshBasicMaterial({ color: 0xff3030 }), 0, 0.98, -1.25); back.userData.noOutline = true;
  const pipe = part(body, cyl(0.07, 0.09, 0.9, 8), chrome, 0.24, 0.45, -0.6); pipe.rotation.x = Math.PI / 2 - 0.15;
  // the chain, coiled on the tail, and its hook
  const chain = group(body, 0, 1.08, -1.0);
  for (let k = 0; k < 4; k++) { const l = part(chain, torus(0.13, 0.035, 6, 12), grey, 0, 0.05 + k * 0.05, (k % 2) * 0.05); l.rotation.x = Math.PI / 2 + (k % 2) * 0.5; }
  const hook = group(chain, 0, 0.06, -0.3);
  part(hook, torus(0.14, 0.045, 6, 12, Math.PI * 1.4), grey).rotation.z = 0.6;
  part(hook, cyl(0.05, 0.05, 0.2, 6), grey, 0.02, 0.2, 0);
  addOutline(body, 0.03);
  const wheels = [];
  for (const z of [0.85, -0.75]) {
    const w = group(root, 0, 0.42, z), spin = group(w);
    part(spin, cyl(0.42, 0.42, 0.22, 16), dark).rotation.z = Math.PI / 2;
    part(spin, cyl(0.2, 0.2, 0.24, 10), grey).rotation.z = Math.PI / 2;
    part(spin, box(0.23, 0.08, 0.6), grey);
    if (z > 0) for (const s of [-1, 1]) { const fork = part(w, box(0.06, 0.75, 0.08), chrome, s * 0.15, 0.3, -0.12); fork.rotation.x = -0.35; }
    addOutline(w, 0.03);
    wheels.push({ w, spin, front: z > 0, r: 0.42 });
  }
  return { root, body, wheels, parts: { chain, hook }, dims: { w: 0.7, l: 2.3, h: 1.3 }, seat: new THREE.Vector3(0, 0.3, -0.28), pillion: new THREE.Vector3(0, 0.36, -0.85) };
}
