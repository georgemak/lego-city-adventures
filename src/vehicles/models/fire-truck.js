// The fire truck (adventures/models.md `fireTruck`): a red body on a dark-grey chassis with a yellow stripe, a white
// shield with a red flame on each side, a clear side locker with blue bottles, two blue flashers on the cab roof and
// chunky black wheels. A grey turntable at the back carries a black two-section ladder with a basket and a nozzle at
// the tip. Faces +Z, wheels on y = 0. No logos: a plain red 2x2 brick on the grille.
// parts: turntable (rotation.y = ladder yaw), ladderPivot (rotation.x = −pitch), ladderExt (position.z = extra
// length 0…7), tip (the end of the ladder), basket (kept level: rotation.x = +pitch), nozzle, rider (where the
// firefighter stands in the basket), lockerDoor. lights.blue: two materials to flash.
import * as THREE from 'three';
import { M, part, group, box, cyl, sphere, addOutline } from '../../models.js';
import { makeCanvas, canvasTex } from '../../textures.js';

const RED = 0xc91a09, GREY = 0x6c6e68, DARK = 0x2a2d33, BLACK = 0x15171d, YELLOW = 0xf2cd37, WHITE = 0xf4f6f8, STEEL = 0xa3a9b2;
export const LADDER = { base: 5.2, ext: 7, pivotY: 2.85, pivotZ: -1.9 }; // first section length, extra reach, turntable spot

// a white shield with a red toy flame, for the doors
function shieldTexture() {
  const [c, g] = makeCanvas(128, 128);
  g.fillStyle = '#f4f6f8'; g.strokeStyle = '#1d1530'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(64, 8); g.quadraticCurveTo(94, 24, 118, 20); g.quadraticCurveTo(122, 88, 64, 120); g.quadraticCurveTo(6, 88, 10, 20); g.quadraticCurveTo(34, 24, 64, 8); g.fill(); g.stroke();
  g.fillStyle = '#e8352c';
  g.beginPath(); g.moveTo(64, 26); g.quadraticCurveTo(92, 58, 84, 84); g.quadraticCurveTo(78, 102, 64, 104); g.quadraticCurveTo(46, 102, 42, 84);
  g.quadraticCurveTo(40, 66, 52, 54); g.quadraticCurveTo(54, 66, 60, 70); g.quadraticCurveTo(56, 48, 64, 26); g.fill();
  g.fillStyle = '#ffc21f'; g.beginPath(); g.moveTo(64, 64); g.quadraticCurveTo(76, 80, 72, 92); g.quadraticCurveTo(64, 100, 56, 92); g.quadraticCurveTo(54, 80, 64, 64); g.fill();
  return canvasTex(c, { repeat: false });
}

export function buildFireTruck() {
  const root = new THREE.Group(), body = group(root);
  const red = M(RED, { roughness: 0.38 }), grey = M(GREY), dark = M(DARK), black = M(BLACK), yellow = M(YELLOW), white = M(WHITE), steel = M(STEEL, { roughness: 0.35, metalness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.42, roughness: 0.1 });
  const plain = (m) => { m.userData.noOutline = true; m.castShadow = false; return m; };
  const glow = (g, color, x, y, z) => plain(part(body, g, new THREE.MeshBasicMaterial({ color }), x, y, z));
  const decal = (tex, w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 1; body.add(m); return m; };

  // ---- chassis and bumpers: dark grey
  part(body, box(2.1, 0.42, 5.5), grey, 0, 0.72, 0);
  part(body, box(2.44, 0.4, 0.34), grey, 0, 0.72, 2.78);
  part(body, box(2.44, 0.3, 0.3), grey, 0, 0.7, -2.78);
  for (const s of [-1, 1]) { part(body, box(0.5, 0.12, 0.5), steel, s * 0.85, 0.95, -2.95); } // rear steps

  // ---- the cab: red, a big windscreen, the grille with a little brick
  part(body, box(2.4, 1.0, 1.75), red, 0, 1.42, 1.92);
  part(body, box(2.36, 0.12, 1.55), red, 0, 2.5, 1.84);                    // roof
  for (const s of [-1, 1]) { part(body, box(0.12, 0.62, 0.14), red, s * 1.14, 2.2, 2.72); part(body, box(0.12, 0.62, 0.14), red, s * 1.14, 2.2, 1.08); }
  plain(part(body, box(2.12, 0.62, 0.05), glassMat, 0, 2.2, 2.76));
  for (const s of [-1, 1]) plain(part(body, box(0.05, 0.56, 1.5), glassMat, s * 1.18, 2.2, 1.9));
  part(body, box(1.9, 0.4, 0.5), dark, 0, 1.95, 1.5);                       // seats
  part(body, box(1.3, 0.42, 0.08), black, 0, 1.3, 2.81);                     // grille
  part(body, box(0.32, 0.12, 0.32), red, 0, 1.6, 2.83).rotation.x = Math.PI / 2; // the little brick badge
  for (const x of [-0.07, 0.07]) for (const y of [1.53, 1.67]) part(body, cyl(0.045, 0.045, 0.05, 8), red, x, y, 3.0).rotation.x = Math.PI / 2; // its studs
  for (const s of [-1, 1]) {
    glow(cyl(0.16, 0.16, 0.1, 12), 0xfff3c0, s * 0.85, 1.28, 2.81).rotation.x = Math.PI / 2;
    glow(box(0.2, 0.3, 0.06), 0xff3030, s * 1.05, 1.2, -2.82);
    part(body, box(0.18, 0.22, 0.1), black, s * 1.3, 2.05, 2.55);           // mirrors
  }

  // ---- the body behind the cab: red with a yellow stripe and lockers
  part(body, box(2.4, 1.45, 3.75), red, 0, 1.65, -0.9);
  part(body, box(2.44, 0.18, 5.6), yellow, 0, 1.55, 0.05);                   // the stripe, nose to tail
  part(body, box(2.3, 0.1, 3.6), grey, 0, 2.42, -0.9);                       // walkway on top
  const tex = shieldTexture();
  for (const s of [-1, 1]) {
    decal(tex, 0.7, 0.7, s * 1.215, 1.95, 1.85, (s * Math.PI) / 2);          // shields on the doors
    for (let k = 0; k < 3; k++) part(body, box(0.04, 0.5, 0.9), M(0xa8170a), s * 1.215, 2.0, -2.25 + k * 1.05); // locker doors
  }
  // the clear locker on the kerb side (right = −x) with blue bottles inside
  plain(part(body, box(0.05, 0.62, 1.1), glassMat, -1.24, 2.0, -0.6));
  for (let k = 0; k < 3; k++) { part(body, cyl(0.13, 0.13, 0.52, 10), M(0x2c7be8), -1.0, 1.98, -0.95 + k * 0.35); part(body, sphere(0.1, 8, 6), M(0x2c7be8), -1.0, 2.26, -0.95 + k * 0.35); }
  const lockerDoor = group(body, -1.27, 2.31, -0.6);                          // hinged at the top, swings up when the extinguisher is taken
  plain(part(lockerDoor, box(0.04, 0.62, 1.12), glassMat, 0, -0.31, 0));

  // ---- two blue flashers on the cab roof
  const blueA = new THREE.MeshBasicMaterial({ color: 0x1b3a7a }), blueB = new THREE.MeshBasicMaterial({ color: 0x1b3a7a });
  part(body, box(1.6, 0.08, 0.36), black, 0, 2.6, 2.1);
  for (const [x, m] of [[-0.55, blueA], [0.55, blueB]]) plain(part(body, box(0.5, 0.2, 0.3), m, x, 2.74, 2.1));

  // ---- the turntable and the ladder
  const turntable = group(body, 0, 2.47, LADDER.pivotZ);
  part(turntable, cyl(0.85, 0.95, 0.24, 18), grey, 0, 0.12, 0);
  part(turntable, box(0.9, 0.5, 0.9), dark, 0, 0.38, 0);
  const ladderPivot = group(turntable, 0, LADDER.pivotY - 2.47, 0);
  for (const s of [-1, 1]) part(ladderPivot, box(0.14, 0.14, LADDER.base), black, s * 0.38, 0, LADDER.base / 2);
  for (let k = 0; k < 9; k++) part(ladderPivot, box(0.76, 0.06, 0.06), black, 0, 0, 0.3 + k * 0.58);
  const ladderExt = group(ladderPivot, 0, 0.12, 0);                          // the second section slides out on top
  for (const s of [-1, 1]) part(ladderExt, box(0.12, 0.12, 5.0), black, s * 0.31, 0, 2.7);
  for (let k = 0; k < 9; k++) part(ladderExt, box(0.62, 0.05, 0.05), M(0x3a3f4c), 0, 0, 0.5 + k * 0.55);
  const tip = group(ladderExt, 0, 0, LADDER.base);
  const basket = group(tip, 0, 0, 0);                                         // stays level while the ladder tilts
  part(basket, box(1.1, 0.08, 0.9), steel, 0, -0.25, 0.5);
  for (const s of [-1, 1]) part(basket, box(0.06, 0.7, 0.9), red, s * 0.55, 0.1, 0.5);
  part(basket, box(1.1, 0.7, 0.06), red, 0, 0.1, 0.95);
  part(basket, box(1.16, 0.08, 0.96), yellow, 0, 0.47, 0.5);
  const rider = group(basket, 0, -0.21, 0.42);
  const nozzle = group(tip, 0, 0.55, 1.05);                                    // tilts with the ladder: the water goes where it points
  part(nozzle, cyl(0.1, 0.14, 0.7, 10), steel, 0, 0, 0).rotation.x = Math.PI / 2;
  part(nozzle, cyl(0.16, 0.16, 0.12, 10), red, 0, 0, -0.3).rotation.x = Math.PI / 2;
  const mouth = group(nozzle, 0, 0, 0.38);

  addOutline(root, 0.035);

  // ---- wheels: chunky black tyres with grey hubs
  const wheels = [], tyre = M(0x20242e);
  for (const x of [-1, 1]) for (const z of [1.8, -1.75]) {
    const w = group(root, x * 1.08, 0.6, z), spin = group(w);
    part(spin, cyl(0.6, 0.6, 0.5, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.3, 0.3, 0.54, 10), grey).rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) { const n = part(spin, box(0.52, 0.1, 1.16), tyre); n.rotation.x = (k / 3) * Math.PI; }
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.6 });
  }
  return {
    root, body, wheels,
    parts: { turntable, ladderPivot, ladderExt, tip, basket, rider, nozzle, mouth, lockerDoor },
    lights: { blue: [blueA, blueB] },
    dims: { w: 2.4, l: 5.6, h: 2.8 },
    seat: new THREE.Vector3(0.48, 0.95, 1.6),
    tex: [tex],
  };
}
