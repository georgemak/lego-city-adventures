// The Brick Box delivery van (adventures/models.md `deliveryVan`): a bright yellow van with a black lower body, bumpers
// and wheel arches, light-blue round headlights, a big windscreen, yellow studs along the roof edge and a red 2×2-brick
// logo. The whole right-hand side of the cargo box is a gate hinged at the roof line that lifts up like a wing: yellow
// outside, white underneath with a mosaic of orange, yellow, green, blue and red tiles. Inside are light wooden shelves.
// Faces +Z with the wheels on y = 0, so the right-hand side is −X.
// parts: sideGate (the hinge: rotation.z 0 shut … −GATE_OPEN open), shelfSlots (8 spots for small boxes: 4 columns ×
// 2 shelves, index = column × 2 + shelf, column 0 at the back), bigSlot (the floor spot for one big box, by the cab),
// handTruckMount (the clip on the back: +Z of the mount points away from the van), cargo (the cargo box's group),
// gateLever (the big red lever at the front right corner that works the side gate: rotation.x LEVER.shut … LEVER.open).
import * as THREE from 'three';
import { M, part, group, box, cyl, torus, sphere, addOutline } from '../../models.js';
import { makeCanvas, canvasTex } from '../../textures.js';

export const GATE_OPEN = (110 * Math.PI) / 180;               // how far the side gate swings up
export const SLOT_COLUMNS = [-2.1, -1.5, -0.9, -0.3];          // z of the shelf columns
export const SLOT_SHELVES = [1.33, 2.02];                      // y of a small box's centre on the lower and upper shelf
export const SLOT_X = -0.78;                                   // x of the boxes on the shelves
export const BIG_SLOT = { x: -0.6, y: 1.5, z: 0.5 };           // the big box stands on the floor by the cab
export const LEVER = { x: -1.32, y: 1.3, z: 2.12, shut: -1.25, open: 0.35 }; // its pivot; lying back when shut, up when open
const YELLOW = 0xf2cd37, BLACK = 0x1b2a34, WOOD = 0xd9b27c, BLUE = 0x7fd0ff;

// the red 2×2 brick seen from above, with "BRICK BOX" beside it: our own logo
export function logoTexture(bg = '#f2cd37') {
  const [c, g] = makeCanvas(512, 192);
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 512, 192); }
  g.fillStyle = '#1d1530'; g.fillRect(14, 14, 164, 164);
  g.fillStyle = '#e8352c'; g.fillRect(20, 20, 152, 152);
  for (const [x, y] of [[60, 60], [132, 60], [60, 132], [132, 132]]) {
    g.fillStyle = '#b8231c'; g.beginPath(); g.arc(x + 3, y + 4, 26, 0, 7); g.fill();
    g.fillStyle = '#ff5a4a'; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill();
  }
  g.font = '900 74px Impact, "Arial Black", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.lineWidth = 10; g.strokeStyle = '#1d1530'; g.strokeText('BRICK', 200, 62); g.strokeText('BOX', 200, 134);
  g.fillStyle = '#2c7be8'; g.fillText('BRICK', 200, 62); g.fillStyle = '#e8352c'; g.fillText('BOX', 200, 134);
  return canvasTex(c, { repeat: false });
}

// the gate's underside: white with rows of little tiles and round studs in the brick colours
function mosaicTexture() {
  const [c, g] = makeCanvas(512, 256);
  g.fillStyle = '#f6f8fb'; g.fillRect(0, 0, 512, 256);
  const cols = ['#fe8a18', '#f2cd37', '#35b85a', '#2c7be8', '#e8352c'];
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 16;) {
    const w = 1 + ((rnd() * 2) | 0), col = cols[((x * 3 + y * 2 + ((rnd() * 2) | 0)) % 5)];
    if (rnd() < 0.18) { x += 1; continue; } // a gap of white
    g.fillStyle = '#1d1530'; g.fillRect(x * 32 + 2, y * 32 + 2, w * 32 - 4, 28);
    g.fillStyle = col; g.fillRect(x * 32 + 4, y * 32 + 4, w * 32 - 8, 24);
    if (rnd() < 0.5) for (let k = 0; k < w; k++) { g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.arc(x * 32 + 16 + k * 32, y * 32 + 16, 7, 0, 7); g.fill(); }
    x += w;
  }
  return canvasTex(c, { repeat: false });
}

export function buildDeliveryVan() {
  const root = new THREE.Group(), body = group(root);
  const yellow = M(YELLOW, { roughness: 0.35 }), black = M(BLACK), wood = M(WOOD, { roughness: 0.8 }), white = M(0xf6f8fb), grey = M(0x9aa1ab), dark = M(0x262b33);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.38, roughness: 0.1 });
  const glass = (w, h, d, x, y, z, rx = 0) => { const m = part(body, box(w, h, d), glassMat, x, y, z); m.rotation.x = rx; m.castShadow = false; m.userData.noOutline = true; return m; };
  const glow = (g, color, x, y, z) => { const m = part(body, g, new THREE.MeshBasicMaterial({ color }), x, y, z); m.userData.noOutline = true; m.castShadow = false; return m; };
  const decal = (parent, tex, w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 1; m.userData.noOutline = true; parent.add(m); return m; };
  const logo = logoTexture();

  // ---- chassis: black lower body, bumpers, arches and a grille
  part(body, box(2.2, 0.5, 4.9), black, 0, 0.72, 0);
  for (const z of [2.47, -2.47]) part(body, box(2.34, 0.32, 0.22), black, 0, 0.62, z);
  for (const s of [-1, 1]) for (const z of [1.55, -1.55]) part(body, box(0.12, 0.22, 1.12), black, s * 1.12, 1.06, z);
  // ---- the cab: yellow, with a big windscreen, round light-blue headlights and a steering wheel
  part(body, box(2.3, 0.75, 1.5), yellow, 0, 1.34, 1.75);
  part(body, box(1.3, 0.34, 0.06), black, 0, 1.2, 2.51);
  for (const s of [-1, 1]) {
    const lamp = glow(cyl(0.16, 0.16, 0.06, 16), BLUE, s * 0.78, 1.36, 2.51); lamp.rotation.x = Math.PI / 2;
    part(body, torus(0.17, 0.035, 6, 16), dark, s * 0.78, 1.36, 2.5);
    part(body, box(0.1, 0.92, 0.12), yellow, s * 1.1, 2.12, 1.55);           // the pillars by the windscreen
    part(body, box(0.24, 0.2, 0.1), black, s * 1.3, 1.95, 1.75);             // mirrors
  }
  glass(2.1, 0.95, 0.05, 0, 2.12, 1.75, -0.32);
  for (const s of [-1, 1]) glass(0.05, 0.7, 0.9, s * 1.13, 2.05, 1.1);
  part(body, torus(0.2, 0.04, 6, 14), black, 0.5, 1.82, 1.85).rotation.x = -0.6;
  for (const s of [-1, 1]) part(body, box(0.6, 0.7, 0.16), dark, s * 0.5, 1.45, 0.92); // seat backs

  // ---- the cargo box: a solid left wall with the logo, the roof, the back doors, a wooden floor and the cab wall
  const cargo = group(body);
  part(cargo, box(0.1, 1.6, 3.5), yellow, 1.1, 1.8, -0.75);
  part(cargo, box(2.3, 0.12, 4.1), yellow, 0, 2.62, -0.45);
  part(cargo, box(2.3, 1.6, 0.1), yellow, 0, 1.8, -2.45);
  for (const x of [0, 0.9, -0.9]) part(cargo, box(0.03, 1.4, 0.03), black, x, 1.8, -2.51);
  part(cargo, box(2.1, 0.06, 3.5), wood, 0, 1.0, -0.75);
  part(cargo, box(2.1, 1.6, 0.06), white, 0, 1.8, 1.0);
  for (const s of [-1, 1]) glow(box(0.2, 0.36, 0.06), 0xff3030, s * 1.0, 1.4, -2.52);
  decal(cargo, logo, 2.2, 0.82, 1.16, 1.95, -0.75, Math.PI / 2);
  // studs along both roof edges
  for (const s of [-1, 1]) for (let k = 0; k < 8; k++) part(cargo, cyl(0.09, 0.09, 0.08, 10), yellow, s * 0.98, 2.72, -2.25 + k * 0.52);
  // the shelves along the open side: two boards and five uprights
  part(cargo, box(0.66, 0.05, 2.44), wood, SLOT_X, SLOT_SHELVES[1] - 0.28, -1.2);
  for (let k = 0; k < 5; k++) part(cargo, box(0.06, 1.5, 0.06), wood, SLOT_X + 0.3, 1.78, -2.4 + k * 0.6);
  part(cargo, box(0.04, 0.06, 2.44), wood, SLOT_X - 0.3, SLOT_SHELVES[1] - 0.18, -1.2); // the lip that keeps boxes in … mostly
  const shelfSlots = [];
  for (const z of SLOT_COLUMNS) for (const y of SLOT_SHELVES) shelfSlots.push(group(cargo, SLOT_X, y, z));
  const bigSlot = group(cargo, BIG_SLOT.x, BIG_SLOT.y, BIG_SLOT.z);

  // ---- the side gate, hinged at the roof line on the right: logo outside, mosaic underneath
  const sideGate = group(body, -1.16, 2.6, -0.75);
  const outside = new THREE.MeshStandardMaterial({ color: YELLOW, roughness: 0.35 });
  const mosaic = new THREE.MeshStandardMaterial({ map: mosaicTexture(), roughness: 0.5 });
  const gatePanel = part(sideGate, new THREE.BoxGeometry(0.08, 1.6, 3.5), [mosaic, outside, outside, outside, outside, outside], 0, -0.8, 0);
  decal(sideGate, logo, 2.2, 0.82, -0.05, -0.65, 0, -Math.PI / 2);
  part(sideGate, box(0.06, 0.08, 0.5), black, -0.06, -1.42, 1.2); // the handle
  // ---- the gate lever on the cab's right side, by the front corner: a black box, a thick arm and a big red knob
  const red = M(0xe8352c, { roughness: 0.3 });
  part(body, box(0.14, 0.48, 0.44), black, LEVER.x + 0.1, LEVER.y, LEVER.z);
  const gateLever = group(body, LEVER.x, LEVER.y, LEVER.z); gateLever.rotation.x = LEVER.shut;
  part(gateLever, cyl(0.15, 0.15, 0.14, 14), grey).rotation.z = Math.PI / 2;
  part(gateLever, box(0.13, 0.7, 0.13), dark, 0, 0.35, 0);
  part(gateLever, sphere(0.23, 18, 14), red, 0, 0.78, 0);
  // ---- the clip for the hand truck on the back
  const handTruckMount = group(body, 0, 0.18, -2.62); handTruckMount.rotation.y = Math.PI;

  addOutline(root, 0.035);

  // ---- wheels
  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const w = group(root, x * 1.0, 0.46, z * 1.55), spin = group(w);
    part(spin, cyl(0.46, 0.46, 0.36, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.24, 0.24, 0.4, 10), grey).rotation.z = Math.PI / 2;
    part(spin, box(0.42, 0.1, 0.5), grey);
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.46 });
  }
  return {
    root, body, wheels,
    parts: { sideGate, gatePanel, shelfSlots, bigSlot, handTruckMount, cargo, gateLever },
    lights: { head: [] }, dims: { w: 2.3, l: 5.0, h: 2.7 }, seat: new THREE.Vector3(0.5, 0.66, 1.4),
  };
}
