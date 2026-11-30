// The prisoner transport van (adventures/models.md `policeVan`): a chunky dark-blue box on big off-road wheels with a
// white front, a lime stripe, barred windows and red and blue roof lights. Faces +Z, wheels on y = 0.
// parts: rearDoor (a hinge: rotation.y 0 shut … −1.9 wide open; `panel` is the door itself, Mission 5 tears it off),
// tape (silver tape over the door, hidden), lights.red / lights.blue (materials to flash), seat (the driver's spot).
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, torus, addOutline } from '../../models.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';

const BLUE = 0x0a3463, WHITE = 0xf4f6f8, LIME = 0xbbe90b, BLACK = 0x1b1f27, GREY = 0x6c6e68, TEAL = 0x46c8d8;

function shieldTexture() {
  const [c, g] = makeCanvas(128, 128);
  g.lineWidth = 8; g.strokeStyle = '#0a3463'; g.fillStyle = '#f4f6f8';
  g.beginPath(); g.moveTo(64, 8); g.quadraticCurveTo(92, 26, 118, 22); g.quadraticCurveTo(122, 90, 64, 120); g.quadraticCurveTo(6, 90, 10, 22); g.quadraticCurveTo(36, 26, 64, 8); g.fill(); g.stroke();
  g.fillStyle = '#2c5fd6'; g.beginPath(); g.moveTo(64, 28); g.lineTo(100, 40); g.quadraticCurveTo(98, 84, 64, 102); g.quadraticCurveTo(30, 84, 28, 40); g.closePath(); g.fill();
  g.fillStyle = '#f4f6f8'; g.fillRect(58, 34, 12, 62);
  return canvasTex(c, { repeat: false });
}

export function buildPoliceVan() {
  const root = new THREE.Group(), body = group(root);
  const blue = M(BLUE, { roughness: 0.4 }), white = M(WHITE, { roughness: 0.4 }), lime = M(LIME, { roughness: 0.4 }), black = M(BLACK), grey = M(GREY), steel = M(0xa3a9b2, { roughness: 0.35, metalness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.4, roughness: 0.1 });
  const glass = (w, h, d, x, y, z, rx = 0) => { const m = part(body, box(w, h, d), glassMat, x, y, z); m.rotation.x = rx; m.castShadow = false; m.userData.noOutline = true; return m; };
  const glow = (g, color, x, y, z) => { const m = part(body, g, new THREE.MeshBasicMaterial({ color }), x, y, z); m.userData.noOutline = true; m.castShadow = false; return m; };
  const decal = (tex, w, h, x, y, z, rx, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.renderOrder = 1; body.add(m); return m; };

  // ---- chassis, bumpers, bonnet
  part(body, box(2.0, 0.4, 5.0), black, 0, 0.72, 0);
  part(body, box(2.36, 0.34, 0.5), black, 0, 0.74, 2.5);
  for (const s of [-1, 1]) part(body, box(0.14, 0.75, 0.14), black, s * 0.6, 1.1, 2.84);
  for (const y of [0.85, 1.3]) part(body, box(1.9, 0.12, 0.12), black, 0, y, 2.84);
  part(body, box(2.36, 0.3, 0.3), black, 0, 0.74, -2.62);
  part(body, box(2.1, 0.62, 1.35), white, 0, 1.22, 1.9);
  part(body, box(0.8, 0.04, 1.36), blue, 0, 1.55, 1.9);
  decal(shieldTexture(), 0.95, 0.95, 0, 1.58, 1.95, -Math.PI / 2, 0);
  part(body, box(1.2, 0.3, 0.06), black, 0, 1.15, 2.58);
  for (const s of [-1, 1]) { glow(box(0.46, 0.2, 0.08), TEAL, s * 0.8, 1.3, 2.57); glow(box(0.34, 0.12, 0.08), 0xfff3c0, s * 0.8, 1.1, 2.57); }

  // ---- cab: white doors, blue roof, glass, a steering wheel
  part(body, box(2.3, 0.75, 1.3), white, 0, 1.2, 0.72);
  part(body, box(2.0, 0.1, 1.2), black, 0, 1.02, 0.6);
  part(body, box(2.3, 0.16, 1.7), blue, 0, 2.5, 0.5);
  for (const s of [-1, 1]) { part(body, box(0.12, 0.95, 0.14), blue, s * 1.08, 2.0, 0.14); const p = part(body, box(0.1, 1.05, 0.12), white, s * 1.06, 2.0, 1.12); p.rotation.x = -0.36; part(body, box(0.22, 0.2, 0.12), black, s * 1.28, 1.75, 1.12); }
  glass(2.0, 1.0, 0.05, 0, 2.0, 1.16, -0.36);
  for (const s of [-1, 1]) glass(0.05, 0.68, 0.9, s * 1.12, 2.02, 0.6);
  part(body, torus(0.2, 0.04, 6, 14), black, 0.48, 1.68, 1.02).rotation.x = -0.5;
  for (const s of [-1, 1]) part(body, box(0.6, 0.7, 0.16), black, s * 0.5, 1.4, 0.1); // seat backs

  // ---- the prisoner box: lime stripe, barred windows, a rack and bricks on the roof
  part(body, box(2.36, 1.56, 2.86), blue, 0, 1.8, -1.17);
  part(body, box(2.3, 0.5, 2.86), grey, 0, 0.98, -1.17);
  part(body, box(2.42, 0.2, 2.88), lime, 0, 1.22, -1.17);
  for (const s of [-1, 1]) {
    const slash = part(body, box(0.04, 0.2, 1.15), lime, s * 1.2, 1.0, 0.1); slash.rotation.x = 0.75;
    part(body, box(0.06, 0.74, 1.5), black, s * 1.18, 2.02, -1.1).userData.noOutline = true;
    for (let k = 0; k < 5; k++) part(body, cyl(0.05, 0.05, 0.78, 6), steel, s * 1.23, 2.02, -1.7 + k * 0.3);
    decal(textTexture('POLICE', { w: 512, h: 120, color: '#ffffff', stroke: '#0a3463', size: 110, italic: false }), 1.4, 0.3, s * 1.215, 1.48, -1.1, 0, (s * Math.PI) / 2);
    for (let k = 0; k < 6; k++) part(body, cyl(0.13, 0.13, 0.1, 10), blue, s * 0.95, 2.63, -2.3 + k * 0.42);
    part(body, box(0.14, 0.34, 1.35), s > 0 ? white : white, s * 1.2, 1.18, 1.72); // front wheel arch
    part(body, box(0.14, 0.3, 1.35), black, s * 1.2, 1.1, -1.72);
  }
  part(body, box(1.5, 0.08, 2.1), black, 0, 2.62, -1.3);
  part(body, cyl(0.02, 0.03, 1.3, 5), black, -0.85, 3.2, -2.3);

  // ---- roof lights
  const red = new THREE.MeshBasicMaterial({ color: 0xff3030 }), blu = new THREE.MeshBasicMaterial({ color: 0x2f7bff });
  part(body, box(1.9, 0.1, 0.46), black, 0, 2.62, 0.5);
  for (const [x, m] of [[-0.6, red], [0.6, blu]]) { const l = part(body, box(0.66, 0.2, 0.34), m, x, 2.75, 0.5); l.userData.noOutline = true; l.castShadow = false; }

  // ---- the back: a dark inside, the hinged door with its barred window, tail lights, and tape for after a break-out
  part(body, box(2.0, 1.34, 0.04), M(0x0b0d12), 0, 1.78, -2.6).userData.noOutline = true;
  for (const s of [-1, 1]) glow(box(0.16, 0.4, 0.06), 0xff3030, s * 1.08, 1.5, -2.62);
  const rearDoor = group(body, 1.0, 1.78, -2.66), panel = group(rearDoor, 0, 0, 0);
  part(panel, box(1.98, 1.34, 0.1), blue, -1.0, 0, 0);
  part(panel, box(1.98, 0.16, 0.12), lime, -1.0, -0.5, 0);
  part(panel, box(0.95, 0.5, 0.12), black, -1.0, 0.25, 0);
  for (let k = 0; k < 4; k++) part(panel, cyl(0.035, 0.035, 0.5, 6), steel, -1.34 + k * 0.23, 0.25, -0.08);
  part(panel, box(0.14, 0.28, 0.1), steel, -1.8, -0.15, -0.08);
  const tape = group(panel); tape.visible = false;
  const silver = M(0xd9dee6, { roughness: 0.3, metalness: 0.4 });
  for (const [x, y, r] of [[-1.75, 0.3, 0.6], [-1.7, -0.3, -0.5], [-0.25, 0.3, -0.6], [-0.3, -0.35, 0.5]]) { const t = part(tape, box(0.75, 0.16, 0.03), silver, x, y, -0.09); t.rotation.z = r; }

  addOutline(root, 0.035);

  // ---- wheels: big tyres with grey hubs
  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const w = group(root, x * 1.08, 0.6, z * 1.7), spin = group(w);
    part(spin, cyl(0.6, 0.6, 0.48, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.3, 0.3, 0.52, 10), grey).rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) { const n = part(spin, box(0.5, 0.1, 1.14), tyre); n.rotation.x = (k / 3) * Math.PI; } // chunky tread
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.6 });
  }
  return { root, body, wheels, parts: { rearDoor, panel, tape }, lights: { red: [red], blue: [blu] }, dims: { w: 2.4, l: 5.4, h: 2.9 }, seat: new THREE.Vector3(0.48, 0.62, 0.35) };
}
