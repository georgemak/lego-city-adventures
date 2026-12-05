// A police patrol car for Mission 5 (adventures/models.md `policeCar`): a blue-and-white sedan, white doors with
// POLICE on them, a white roof with a blue and red light bar, a black push bar and a clear windscreen.
// Faces +Z, wheels on y = 0. lights.red / lights.blue are materials to flash.
// REQUEST(WP-D): Mission 6 is adding the shared model as src/vehicles/models/police-car.js; once both are merged,
// import buildPoliceCar from there and delete this file.
import * as THREE from 'three';
import { M, part, group, box, cyl, addOutline } from '../../models.js';
import { textTexture } from '../../textures.js';

const BLUE = 0x0055bf, WHITE = 0xf4f6f8, BLACK = 0x1b1f27, GREY = 0x8a8f99;

let words = null; // one POLICE texture for every car
export function buildPoliceCar() {
  const root = new THREE.Group(), body = group(root);
  const blue = M(BLUE, { roughness: 0.35 }), white = M(WHITE, { roughness: 0.4 }), black = M(BLACK), grey = M(GREY);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45, roughness: 0.1 });
  const plain = (m) => { m.userData.noOutline = true; m.castShadow = false; return m; };

  // body: blue bonnet, boot and sills, white doors, white roof
  part(body, box(1.96, 0.42, 4.5), blue, 0, 0.62, 0);
  part(body, box(1.98, 0.5, 2.1), white, 0, 0.92, -0.1);
  part(body, box(1.9, 0.3, 1.3), blue, 0, 0.98, 1.55).rotation.x = 0.08;
  part(body, box(1.9, 0.34, 0.95), blue, 0, 1.0, -1.72);
  part(body, box(1.7, 0.12, 2.0), white, 0, 1.72, -0.25);
  for (const s of [-1, 1]) { const p = part(body, box(0.1, 0.62, 0.1), white, s * 0.8, 1.4, 0.68); p.rotation.x = -0.45; part(body, box(0.1, 0.55, 0.1), white, s * 0.8, 1.42, -1.2); }
  const ws = plain(part(body, box(1.56, 0.66, 0.05), glassMat, 0, 1.42, 0.68)); ws.rotation.x = -0.45;
  plain(part(body, box(1.56, 0.5, 0.05), glassMat, 0, 1.42, -1.2)).rotation.x = 0.4;
  for (const s of [-1, 1]) plain(part(body, box(0.05, 0.42, 1.7), glassMat, s * 0.86, 1.44, -0.25));
  // POLICE on both doors, a push bar, lamps
  words = words || textTexture('POLICE', { w: 512, h: 120, color: '#0055bf', stroke: '#ffffff', size: 110, italic: false });
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.34), new THREE.MeshBasicMaterial({ map: words, transparent: true, depthWrite: false }));
    d.position.set(s * 1.0, 0.92, -0.1); d.rotation.y = (s * Math.PI) / 2; d.renderOrder = 1; body.add(d);
  }
  part(body, box(1.6, 0.36, 0.14), black, 0, 0.62, 2.34);
  for (const s of [-1, 1]) { part(body, box(0.12, 0.6, 0.12), black, s * 0.55, 0.78, 2.4); plain(part(body, box(0.38, 0.16, 0.06), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.62, 0.88, 2.26)); plain(part(body, box(0.36, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.62, 0.95, -2.26)); }
  // the light bar
  part(body, box(1.3, 0.1, 0.36), black, 0, 1.83, -0.2);
  const red = new THREE.MeshBasicMaterial({ color: 0x4a1212 }), blu = new THREE.MeshBasicMaterial({ color: 0x122a5a });
  for (const [x, m] of [[-0.34, red], [0.34, blu]]) plain(part(body, box(0.56, 0.18, 0.3), m, x, 1.96, -0.2));
  addOutline(root, 0.035);

  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const w = group(root, x * 0.98, 0.42, z * 1.45), spin = group(w);
    part(spin, cyl(0.42, 0.42, 0.34, 14), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.2, 0.2, 0.38, 10), grey).rotation.z = Math.PI / 2;
    part(spin, box(0.36, 0.1, 0.6), grey);
    addOutline(w, 0.03);
    wheels.push({ w, spin, front: z > 0, r: 0.42 });
  }
  return { root, body, wheels, parts: {}, lights: { red: [red], blue: [blu] }, dims: { w: 2.0, l: 4.6, h: 1.7 } };
}
