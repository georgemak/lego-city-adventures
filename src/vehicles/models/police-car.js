// The patrol car (adventures/models.md `policeCar`, from reference/police-station-helicopter-garbage-truck.png): a blue
// sedan with white doors carrying POLICE and a shield, a white roof with a red + blue light bar, a black push bar and a
// clear windscreen. Faces +Z, wheels on y = 0. Used by Mission 6 (the hero's car and the backup cars) and Mission 5.
// lights.red / lights.blue: materials to flash (swap colours on a timer); seat: the driver's spot.
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, torus, addOutline } from '../../models.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';

const BLUE = 0x0055bf, WHITE = 0xf4f6f8, BLACK = 0x1b1f27, GREY = 0x8a8f99, LIME = 0xbbe90b;

// a white shield with a blue centre and a gold star, for the doors and the bonnet
let shield = null;
function shieldTexture() {
  if (shield) return shield;
  const [c, g] = makeCanvas(128, 128);
  g.lineWidth = 8; g.strokeStyle = '#0a3463'; g.fillStyle = '#f4f6f8';
  g.beginPath(); g.moveTo(64, 8); g.quadraticCurveTo(92, 26, 118, 22); g.quadraticCurveTo(122, 90, 64, 120); g.quadraticCurveTo(6, 90, 10, 22); g.quadraticCurveTo(36, 26, 64, 8); g.fill(); g.stroke();
  g.fillStyle = '#0055bf'; g.beginPath(); g.moveTo(64, 28); g.lineTo(100, 40); g.quadraticCurveTo(98, 84, 64, 102); g.quadraticCurveTo(30, 84, 28, 40); g.closePath(); g.fill();
  g.fillStyle = '#ffd21f'; g.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 11 : 24; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
  g.closePath(); g.fill();
  return (shield = canvasTex(c, { repeat: false }));
}
let word = null;
const policeWord = () => word || (word = textTexture('POLICE', { w: 512, h: 120, color: '#0055bf', stroke: '#ffffff', size: 104, italic: false }));

export function buildPoliceCar() {
  const root = new THREE.Group(), body = group(root);
  const blue = M(BLUE, { roughness: 0.35 }), white = M(WHITE, { roughness: 0.4 }), black = M(BLACK), grey = M(GREY), chrome = M(0xdfe6ee, { metalness: 0.7, roughness: 0.25 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.42, roughness: 0.1 });
  const glass = (w, h, d, x, y, z, rx = 0) => { const m = part(body, box(w, h, d), glassMat, x, y, z); m.rotation.x = rx; m.castShadow = false; m.userData.noOutline = true; return m; };
  const glow = (g, color, x, y, z) => { const m = part(body, g, new THREE.MeshBasicMaterial({ color }), x, y, z); m.userData.noOutline = true; m.castShadow = false; return m; };
  const decal = (tex, w, h, x, y, z, rx, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.renderOrder = 1; body.add(m); return m;
  };

  // ---- the body: blue nose, bonnet and boot, a white middle with the doors, black sills
  part(body, box(1.96, 0.36, 4.5), black, 0, 0.5, 0);
  part(body, box(2.0, 0.5, 1.4), blue, 0, 0.88, 1.55);                // nose
  part(body, box(1.94, 0.1, 1.3), blue, 0, 1.17, 1.5).rotation.x = 0.08; // bonnet
  part(body, box(2.02, 0.62, 1.9), white, 0, 0.94, -0.05);           // doors
  part(body, box(2.0, 0.55, 1.15), blue, 0, 0.92, -1.62);             // boot
  part(body, box(2.04, 0.08, 4.1), blue, 0, 1.26, -0.05);             // a blue belt line round the sides
  part(body, box(1.98, 0.12, 0.16), M(LIME), 0, 0.7, 2.25);         // lime bumper strip
  decal(shieldTexture(), 0.62, 0.62, 0, 1.24, 1.55, -Math.PI / 2 + 0.08, 0);
  // the cabin: white roof on pillars, glass all round, two seats and a steering wheel
  part(body, box(1.84, 0.12, 1.75), white, 0, 2.14, -0.2);
  for (const s of [-1, 1]) {
    const a = part(body, box(0.1, 0.98, 0.12), white, s * 0.86, 1.7, 0.7); a.rotation.x = -0.36;
    part(body, box(0.1, 0.86, 0.14), white, s * 0.88, 1.7, -0.25);
    const c = part(body, box(0.1, 0.96, 0.12), white, s * 0.86, 1.68, -1.12); c.rotation.x = 0.34;
  }
  glass(1.66, 0.96, 0.05, 0, 1.7, 0.72, -0.36);  // windscreen
  glass(1.66, 0.9, 0.05, 0, 1.68, -1.16, 0.34);  // rear window
  for (const s of [-1, 1]) glass(0.05, 0.74, 1.6, s * 0.9, 1.68, -0.22);
  for (const s of [-1, 1]) part(body, box(0.62, 0.62, 0.16), black, s * 0.42, 1.42, -0.5); // seat backs
  part(body, torus(0.17, 0.035, 6, 14), black, 0.42, 1.42, 0.3).rotation.x = -0.5;
  // POLICE and the shield on both doors
  for (const s of [-1, 1]) {
    decal(policeWord(), 1.45, 0.34, s * 1.015, 0.98, -0.05, 0, (s * Math.PI) / 2);
    decal(shieldTexture(), 0.42, 0.42, s * 1.016, 1.02, 0.95, 0, (s * Math.PI) / 2);
    part(body, box(0.06, 0.04, 0.3), black, s * 1.02, 1.14, 0.2);  // door handles
    part(body, box(0.16, 0.12, 0.2), black, s * 1.08, 1.35, 0.52); // mirrors
  }
  // ---- the front: push bar, grille, headlights; the back: tail lights
  part(body, box(1.3, 0.28, 0.06), black, 0, 0.9, 2.26);
  for (const s of [-1, 1]) part(body, box(0.12, 0.62, 0.12), black, s * 0.52, 0.86, 2.48);
  for (const y of [0.66, 1.06]) part(body, box(1.22, 0.1, 0.1), black, 0, y, 2.5);
  for (const s of [-1, 1]) { glow(box(0.4, 0.18, 0.06), 0xfff3c0, s * 0.68, 0.96, 2.26); glow(box(0.36, 0.14, 0.06), 0xff3030, s * 0.66, 0.98, -2.21); }
  part(body, box(1.98, 0.22, 0.22), black, 0, 0.56, -2.26);
  part(body, cyl(0.06, 0.07, 0.3, 8), chrome, 0.55, 0.45, -2.38).rotation.x = Math.PI / 2;

  // ---- the light bar: red on the left, blue on the right
  const red = new THREE.MeshBasicMaterial({ color: 0xff3030 }), blu = new THREE.MeshBasicMaterial({ color: 0x2f7bff });
  part(body, box(1.5, 0.08, 0.36), black, 0, 2.24, -0.15);
  for (const [x, m] of [[-0.42, red], [0.42, blu]]) { const l = part(body, box(0.62, 0.18, 0.3), m, x, 2.37, -0.15); l.userData.noOutline = true; l.castShadow = false; }
  part(body, sphere(0.08, 8, 6), grey, 0, 2.37, -0.15);
  part(body, cyl(0.015, 0.02, 0.9, 5), black, -0.7, 2.62, -0.9); // radio aerial

  addOutline(root, 0.035);

  // ---- wheels: black tyres, grey hubs
  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const w = group(root, x * 0.98, 0.46, z * 1.42), spin = group(w);
    part(spin, cyl(0.46, 0.46, 0.36, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.24, 0.24, 0.4, 10), grey).rotation.z = Math.PI / 2;
    part(spin, box(0.42, 0.1, 0.62), grey);
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.46 });
  }
  return { root, body, wheels, parts: {}, lights: { red: [red], blue: [blu] }, dims: { w: 2.0, l: 4.6, h: 2.5 }, seat: new THREE.Vector3(0.42, 0.06, -0.25) };
}

// the light bar: off (dim), or flashing red / blue; t = seconds since the siren came on
export function flashPoliceLights(model, on, t = 0) {
  const red = on && Math.floor(t * 5) % 2 === 0, blue = on && !red;
  for (const m of model.lights.red) m.color.set(red ? 0xff3030 : 0x5a1818);
  for (const m of model.lights.blue) m.color.set(blue ? 0x2f7bff : 0x1a3570);
}
