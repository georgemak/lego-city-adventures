// Bubbles Car Wash on block (5,10): a drive-through tunnel (in from street 10 in the north, out to street 11 in the
// south) with soap arches, big spinning brushes, a rinse arch and dryer fans; a pay booth, a little entry traffic
// light, a shop, vacuum posts, and the bubble mascot sign on the roof. Shapes and colours from reference/car-wash.webp.
// REQUEST(WP-C): this is the `carWash` landmark; move it to src/city/landmarks/ when that folder is shared.
import * as THREE from 'three';
import { part, group, box, sphere, cyl, cone, torus, addOutline } from '../../models.js';
import { mat, block, sign, Figure } from '../sq-kit/bits.js';
import { reserveBlock, bx, bz } from '../../world.js';

reserveBlock(5, 10); // keep the block empty for us (must run before the World is built)

const X0 = bx(5), Z0 = bz(10);                  // block corner (52, −32)
export const LANE = X0 + 32;                       // x = 84, the drive-through lane
export const TUNNEL = { z0: Z0 + 20, z1: Z0 + 46 }; // z −12 … 14
export const STATIONS = [
  { id: 'soap', icon: '🫧', label: 'Soap', z0: Z0 + 22, z1: Z0 + 28 },
  { id: 'brush', icon: '🌀', label: 'Brushes', z0: Z0 + 28, z1: Z0 + 34 },
  { id: 'rinse', icon: '💦', label: 'Rinse', z0: Z0 + 34, z1: Z0 + 40 },
  { id: 'dry', icon: '🌬️', label: 'Dry', z0: Z0 + 40, z1: Z0 + 46 },
];
export const BOOTH = { x: LANE + 8, z: Z0 + 8 };  // the pay booth (92, −24)
export const PAY = { x: LANE, z: Z0 + 8 };          // stop here to pay
const AZURE = 0x078bc9, NAVY = 0x0a3463, ORANGE = 0xfe8a18, WHITE = 0xf6f8fb, SKY = 0x9fd8f5;

// a canvas picture for the roof sign: a smiling bubble mascot and the name
function mascotTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#0a3463'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#36aebf'; g.fillRect(10, 10, 492, 236);
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc((i * 97) % 512, (i * 53) % 256, 8 + (i % 4) * 7, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(120, 128, 82, 0, 7); g.fill();
  g.fillStyle = '#2c7be8'; g.beginPath(); g.arc(120, 128, 70, 0, 7); g.fill();
  g.fillStyle = '#fff'; for (const x of [95, 145]) { g.beginPath(); g.arc(x, 112, 14, 0, 7); g.fill(); }
  g.fillStyle = '#1d1530'; for (const x of [98, 148]) { g.beginPath(); g.arc(x, 114, 7, 0, 7); g.fill(); }
  g.strokeStyle = '#1d1530'; g.lineWidth = 7; g.beginPath(); g.arc(120, 140, 32, 0.2, Math.PI - 0.2); g.stroke();
  g.font = 'italic 900 70px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#0a3463';
  g.strokeText('BUBBLES', 350, 120); g.fillStyle = '#fff'; g.fillText('BUBBLES', 350, 120);
  g.font = 'italic 900 44px Impact, "Arial Black", sans-serif'; g.strokeText('CAR WASH', 350, 180); g.fillStyle = '#ffe14d'; g.fillText('CAR WASH', 350, 180);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// a spinning brush: a core with rows of orange/red bristles
function brush(parent, x, y, z, h, r, horizontal) {
  const g = group(parent, x, y, z); if (horizontal) g.rotation.z = Math.PI / 2;
  const spin = group(g, 0, 0, 0);
  part(spin, cyl(0.15, 0.15, h, 8), mat(0x8a8f99));
  const bristle = box(0.12, h * 0.95, r * 2);
  for (let i = 0; i < 8; i++) { const b = part(spin, bristle, mat(i % 2 ? ORANGE : 0xe8352c), 0, 0, 0); b.rotation.y = (i / 8) * Math.PI; b.castShadow = false; }
  return { g, spin, home: new THREE.Vector3(x, y, z) };
}

export function buildCarWash(game) {
  const S = game.scene, W = game.world, root = group(S, 0, 0.2, 0);
  const Y = 0.2, z0 = TUNNEL.z0, z1 = TUNNEL.z1, len = z1 - z0, zc = (z0 + z1) / 2;
  // tunnel walls with bubble dots, navy frame, roof
  for (const s of [-1, 1]) {
    const x = LANE + s * 6.5;
    block(root, 1, 5.3, len, WHITE, x, 2.65, zc);
    for (let i = 0; i < 9; i++) { const d = part(root, cyl(0.25 + (i % 3) * 0.12, 0.25 + (i % 3) * 0.12, 0.05, 14), mat(SKY), x + s * 0.53, 1.2 + (i % 3) * 1.3, z0 + 2 + i * 2.8); d.rotation.z = Math.PI / 2; }
    block(root, 1.2, 0.5, len + 0.6, NAVY, x, 5.1, zc);
    W.addCollider(x - 0.5, 0, z0, x + 0.5, 5.5, z1, true);
  }
  block(root, 14.4, 0.7, len + 1, AZURE, LANE, 5.65, zc);
  W.addCollider(LANE - 7.2, 5.3, z0 - 0.5, LANE + 7.2, 6.0, z1 + 0.5, true);
  for (const z of [z0, z1]) { block(root, 14.4, 1.0, 0.6, NAVY, LANE, 4.9, z); for (const s of [-1, 1]) block(root, 0.6, 5.3, 0.6, NAVY, LANE + s * 7, 2.65, z); }
  sign(root, 'BUBBLES CAR WASH', 9, 1.0, { bg: '#078bc9', color: '#fff', stroke: '#0a3463', x: LANE, y: 4.85, z: z0 - 0.32, ry: Math.PI, size: 80 });
  sign(root, 'COME BACK SOON!', 7, 0.8, { bg: '#ffe14d', color: '#0a3463', stroke: '#fff', x: LANE, y: 4.85, z: z1 + 0.32, size: 70 });
  // roof sign with the mascot, facing both ways
  const tex = mascotTexture();
  for (const ry of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: tex })); m.position.set(LANE, 8.6, zc + (ry ? -0.1 : 0.1)); m.rotation.y = ry; root.add(m); }
  block(root, 9.4, 0.3, 0.3, NAVY, LANE, 6.25, zc); for (const s of [-1, 1]) block(root, 0.25, 2.5, 0.25, NAVY, LANE + s * 3, 7.2, zc);
  // soap arch: blue pipes with nozzles
  const soapZ = (STATIONS[0].z0 + STATIONS[0].z1) / 2, nozzles = [];
  for (const s of [-1, 1]) { block(root, 0.3, 4.4, 0.3, 0x2c7be8, LANE + s * 5.6, 2.2, soapZ); for (let i = 0; i < 4; i++) nozzles.push(new THREE.Vector3(LANE + s * 5.4, Y + 0.8 + i * 0.9, soapZ)); }
  block(root, 11.5, 0.3, 0.3, 0x2c7be8, LANE, 4.4, soapZ);
  for (let i = 0; i < 5; i++) nozzles.push(new THREE.Vector3(LANE - 4 + i * 2, Y + 4.1, soapZ));
  // brushes: two tall ones that lean in from the sides, one roller on top
  const bz1 = (STATIONS[1].z0 + STATIONS[1].z1) / 2;
  const brushes = [brush(root, LANE - 3.8, 2.0, bz1 - 1, 3.6, 1.1, false), brush(root, LANE + 3.8, 2.0, bz1 + 1, 3.6, 1.1, false), brush(root, LANE, 3.5, bz1, 9, 0.8, true)];
  for (const b of brushes.slice(0, 2)) block(root, 0.3, 0.3, 2.2, 0x8a8f99, b.home.x + Math.sign(b.home.x - LANE) * 1.6, 4.2, b.home.z);
  // rinse arch
  const rinseZ = (STATIONS[2].z0 + STATIONS[2].z1) / 2;
  for (const s of [-1, 1]) block(root, 0.3, 4.4, 0.3, 0x35b85a, LANE + s * 5.6, 2.2, rinseZ);
  block(root, 11.5, 0.3, 0.3, 0x35b85a, LANE, 4.4, rinseZ);
  // dryer: an arch with blower boxes, and two orange turbines on the roof
  const dryZ = (STATIONS[3].z0 + STATIONS[3].z1) / 2;
  for (const s of [-1, 1]) block(root, 0.9, 3.2, 0.9, ORANGE, LANE + s * 5.4, 1.8, dryZ);
  block(root, 11.5, 0.8, 0.9, ORANGE, LANE, 4.2, dryZ);
  const fans = [];
  for (const s of [-1, 1]) {
    const f = group(root, LANE + s * 4, 6.9, dryZ); f.rotation.x = -0.5;
    part(f, torus(0.95, 0.18, 8, 20), mat(ORANGE)).rotation.x = Math.PI / 2;
    const blades = group(f, 0, 0, 0);
    for (let i = 0; i < 6; i++) { const b = part(blades, box(0.18, 0.05, 0.85), mat(0x20242e), 0, 0, 0.42); b.parent.remove(b); const arm = group(blades, 0, 0, 0); arm.rotation.y = (i / 6) * Math.PI * 2; arm.add(b); }
    part(f, cyl(0.25, 0.25, 0.3, 10), mat(0x20242e));
    part(root, cyl(0.12, 0.12, 0.9, 6), mat(NAVY), LANE + s * 4, 6.3, dryZ);
    fans.push(blades);
  }
  // entry light (red / green), facing cars coming from the north
  const light = group(root, LANE + 6.8, 0, z0 - 2.5);
  part(light, cyl(0.08, 0.08, 3.2, 6), mat(0x2f3440), 0, 1.6, 0);
  block(light, 0.6, 1.2, 0.4, 0x20242e, 0, 3.2, 0);
  const red = part(light, sphere(0.2), new THREE.MeshBasicMaterial({ color: 0xff3b30 }), 0, 3.48, -0.2), green = part(light, sphere(0.2), new THREE.MeshBasicMaterial({ color: 0x35e06a }), 0, 2.92, -0.2);
  red.userData.noOutline = green.userData.noOutline = true;
  const setLight = (isRed) => { red.material.color.set(isRed ? 0xff3b30 : 0x3a1412); green.material.color.set(isRed ? 0x12301a : 0x35e06a); };
  setLight(false);
  // pay booth
  const booth = group(root, BOOTH.x, 0, BOOTH.z);
  block(booth, 2.2, 2.4, 2.6, WHITE, 0, 1.2, 0); block(booth, 2.6, 0.3, 3.0, AZURE, 0, 2.55, 0);
  block(booth, 0.05, 0.9, 1.6, 0x9fd8f5, -1.12, 1.5, 0, { transparent: true, opacity: 0.6 });
  sign(booth, 'PAY 5', 1.4, 0.45, { bg: '#ffe14d', color: '#0a3463', x: -1.15, y: 2.2, z: 0, ry: -Math.PI / 2, size: 80 });
  W.addCollider(BOOTH.x - 1.1, 0, BOOTH.z - 1.3, BOOTH.x + 1.1, 2.7, BOOTH.z + 1.3, true);
  // little shop
  const sx = X0 + 53, sz2 = Z0 + 36;
  block(root, 14, 4.4, 20, WHITE, sx, 2.2, sz2); block(root, 14.6, 0.5, 20.6, NAVY, sx, 4.6, sz2);
  block(root, 0.1, 2.6, 12, 0x9fd8f5, sx - 7.05, 1.6, sz2, { transparent: true, opacity: 0.7 });
  sign(root, 'BUBBLES SHOP', 8, 1, { bg: '#36aebf', color: '#fff', x: sx - 7.1, y: 3.6, z: sz2, ry: -Math.PI / 2, size: 80 });
  W.addCollider(sx - 7, 0, sz2 - 10, sx + 7, 4.8, sz2 + 10, true);
  // vacuum posts on the west side, lane arrows
  for (let i = 0; i < 4; i++) { const vz = Z0 + 10 + i * 14; part(root, cyl(0.25, 0.3, 1.8, 10), mat(0xffd21f), X0 + 12, 0.9, vz); part(root, torus(0.4, 0.07, 6, 16), mat(0x20242e), X0 + 12.4, 1.6, vz).rotation.y = Math.PI / 2; }
  for (const z of [Z0 + 3, Z0 + 14, Z0 + 52, Z0 + 61]) { const a = part(root, cone(1.2, 2, 3), basic2(0x2c9be8), LANE, 0.03, z); a.rotation.x = Math.PI / 2; a.scale.y = 0.05; a.castShadow = false; a.userData.noOutline = true; }
  addOutline(root, 0.035);
  // the attendant with a bucket and the bubble mascot
  const attendant = new Figure(S, { shirt: 0x2c7be8, pants: 0x2c7be8, skin: 0xf2c296, x: LANE + 7.5, y: Y, z: z0 - 4.5, yaw: -Math.PI / 2 });
  const bucket = new THREE.Group(); part(bucket, cyl(0.15, 0.12, 0.25, 10), mat(0xe8352c), 0, -0.15, 0); attendant.hold(bucket);
  const mascot = new Figure(S, { shirt: 0x36aebf, pants: 0x36aebf, skin: 0x36aebf, x: LANE + 8, y: Y, z: z1 + 5, yaw: -Math.PI / 2, scale: 1.05 });
  for (let i = 0; i < 8; i++) part(mascot.fig.body, sphere(0.09 + (i % 3) * 0.04), mat(0xffffff), Math.cos(i) * 0.24, 0.05 + (i % 4) * 0.13, 0.2 + Math.sin(i) * 0.05);
  mascot.play('dance', 1e9);
  return { root, brushes, fans, nozzles, setLight, attendant, mascot, z: { soap: soapZ, brush: bz1, rinse: rinseZ, dry: dryZ } };
}

function basic2(color) { return new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }); }

// The customer's red convertible (reference/car-wash.webp). REQUEST(WP-D): models.md `sportsCar`.
export function buildSportsCar() {
  const g = new THREE.Group(), red = mat(0xc91a09, { roughness: 0.3 }), dark = mat(0x20242e);
  block(g, 2.0, 0.55, 4.4, red, 0, 0.65, 0); block(g, 1.8, 0.25, 1.4, red, 0, 0.98, 1.4); block(g, 1.8, 0.3, 1.2, red, 0, 1.0, -1.5);
  block(g, 1.6, 0.35, 1.6, dark, 0, 1.0, -0.2);
  const ws = block(g, 1.6, 0.45, 0.06, new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.45 }), 0, 1.25, 0.65); ws.rotation.x = -0.5;
  const wheels = [];
  for (const x of [-1, 1]) for (const z of [-1.4, 1.4]) { const w = group(g, x * 1.02, 0.42, z); const t = part(w, cyl(0.42, 0.42, 0.35, 14), dark); t.rotation.z = Math.PI / 2; wheels.push(w); }
  addOutline(g, 0.04);
  return { root: g, wheels };
}
