// The City Sights Tour bus (adventures/models.md `tourBus`): a bright red open-top double-decker with a cream band,
// BRICK CITY TOURS along both sides, blue seats on the open top deck behind a yellow studded railing, two folding
// doors on the right and big mirrors. Faces +Z, wheels on y = 0, 10.5 m long.
// parts: doorFront / doorMid (groups: rotation.y opens them, 0 shut … 1.4 open), body (lowered 0.15 m to kneel),
// sign (the destination sign's material), seatsTop / seatsLow (local spots where tourists sit), seat (the driver).
import * as THREE from 'three';
import { M, part, group, box, cyl, addOutline } from '../../models.js';
import { textTexture } from '../../textures.js';

const RED = 0xd63a26, CREAM = 0xf2c12e, WHITE = 0xf4f1e6, DARK = 0x20242e, BLUE = 0x2c6fd6, YELLOW = 0xffd21f, GREY = 0x6c6e68;
export const BUS = { len: 10.5, half: [1.3, 5.25], height: 4.3, deck: 2.55, frontAxle: 3.45, rearAxle: -3.05 };

export function buildTourBus() {
  const root = new THREE.Group(), body = group(root);
  const red = M(RED, { roughness: 0.35 }), cream = M(CREAM, { roughness: 0.4 }), white = M(WHITE), dark = M(DARK), blue = M(BLUE, { roughness: 0.5 }), yellow = M(YELLOW), grey = M(GREY);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fd4f2, transparent: true, opacity: 0.45, roughness: 0.1 });
  const glass = (w, h, d, x, y, z) => { const m = part(body, box(w, h, d), glassMat, x, y, z); m.castShadow = false; m.userData.noOutline = true; return m; };
  const decal = (tex, w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 1; body.add(m); return m; };
  const L = BUS.len, H = L / 2;

  // ---- lower deck: red box, cream band, windows, black skirt
  part(body, box(2.5, 0.5, L - 0.2), dark, 0, 0.7, 0);
  part(body, box(2.6, 1.55, L), red, 0, 1.62, 0);
  part(body, box(2.64, 0.24, L + 0.02), cream, 0, 2.28, 0);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 5; k++) glass(0.06, 0.62, 1.4, s * 1.31, 1.78, -3.9 + k * 1.72);
    decal(textTexture('BRICK CITY TOURS', { w: 1024, h: 120, color: '#ffd21f', stroke: '#1d1530', size: 96, italic: false }), 5.6, 0.62, s * 1.33, 1.1, -1.4, s * Math.PI / 2);
  }
  // the front: big windscreen, lights, the destination sign
  glass(2.3, 1.0, 0.06, 0, 1.75, H + 0.01);
  part(body, box(2.62, 0.3, 0.2), dark, 0, 0.85, H + 0.05);
  for (const s of [-1, 1]) {
    const l = part(body, box(0.4, 0.22, 0.06), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.9, 1.05, H + 0.1); l.userData.noOutline = true;
    const t = part(body, box(0.3, 0.3, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 1.05, 1.2, -H - 0.04); t.userData.noOutline = true;
    // mirrors on stalks
    part(body, box(0.6, 0.06, 0.06), dark, s * 1.55, 2.1, H - 0.2);
    part(body, box(0.1, 0.5, 0.3), dark, s * 1.85, 1.85, H - 0.2);
  }
  const signTex = textTexture('CITY TOUR', { w: 512, h: 110, color: '#ffd21f', stroke: '#1d1530', bg: '#1d1530', size: 90, italic: false });
  const sign = new THREE.MeshBasicMaterial({ map: signTex });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.38), sign); sm.position.set(0, 2.45, H + 0.03); body.add(sm);
  // the back: the staircase window and a number plate
  glass(1.0, 1.2, 0.06, 0.6, 1.8, -H - 0.01);
  part(body, box(0.7, 0.22, 0.04), white, -0.6, 0.95, -H - 0.03);

  // ---- top deck: floor, half-height red sides, the yellow railing with studs, blue seats in pairs
  const deck = BUS.deck;
  part(body, box(2.6, 0.1, L), grey, 0, deck - 0.05, 0);
  for (const s of [-1, 1]) part(body, box(0.12, 0.6, L), red, s * 1.24, deck + 0.3, 0);
  part(body, box(2.6, 0.75, 0.12), red, 0, deck + 0.38, H - 0.06);
  part(body, box(2.6, 0.6, 0.12), red, 0, deck + 0.3, -H + 0.06);
  for (const s of [-1, 1]) {
    part(body, box(0.1, 0.1, L), yellow, s * 1.24, deck + 0.95, 0);
    for (let k = 0; k < 9; k++) part(body, box(0.08, 0.35, 0.08), yellow, s * 1.24, deck + 0.78, -H + 0.4 + k * 1.21);
  }
  part(body, box(2.6, 0.1, 0.1), yellow, 0, deck + 1.0, H - 0.06);
  for (let k = 0; k < 6; k++) part(body, cyl(0.12, 0.12, 0.1, 10), yellow, -1.0 + k * 0.4, deck + 0.8, H - 0.06);
  const seatsTop = [], seatsLow = [];
  for (let r = 0; r < 6; r++) {
    const z = 3.6 - r * 1.25;
    for (const s of [-1, 1]) {
      part(body, box(0.85, 0.35, 0.5), blue, s * 0.55, deck + 0.2, z - 0.1);
      part(body, box(0.85, 0.6, 0.12), blue, s * 0.55, deck + 0.5, z - 0.4);
      seatsTop.push(new THREE.Vector3(s * 0.55, deck - 0.3, z));
    }
  }
  // the staircase at the back, coming up through the floor
  part(body, box(0.9, 0.5, 1.2), dark, -0.65, deck + 0.05, -4.4);
  // seats downstairs (only the heads show through the windows)
  for (let r = 0; r < 4; r++) for (const s of [-1, 1]) seatsLow.push(new THREE.Vector3(s * 0.6, 0.15, 1.6 - r * 1.4));
  // a dark inside behind the lower windows
  part(body, box(2.4, 1.1, L - 1.2), M(0x2a2f3a), 0, 1.7, -0.3).userData.noOutline = true;

  // ---- doors on the right (−x): a frame and two folding leaves each
  const door = (z) => {
    const g = group(body, -1.31, 1.45, z);
    part(g, box(0.06, 1.7, 1.2), dark, 0, 0, 0).userData.noOutline = true;
    const leaf = group(g, 0, 0, -0.6);
    part(leaf, box(0.05, 1.6, 1.14), glassMat, -0.02, 0, 0.6).castShadow = false;
    part(leaf, box(0.07, 0.08, 1.14), yellow, -0.03, 0.78, 0.6);
    return leaf;
  };
  const doorFront = door(3.9), doorMid = door(0.1);

  addOutline(root, 0.035);

  // ---- wheels: two axles, big black tyres with red hubs
  const wheels = [], tyre = M(0x1b1f27);
  for (const x of [-1, 1]) for (const z of [BUS.frontAxle, BUS.rearAxle]) {
    const w = group(root, x * 1.12, 0.55, z), spin = group(w);
    part(spin, cyl(0.55, 0.55, 0.42, 16), tyre).rotation.z = Math.PI / 2;
    part(spin, cyl(0.3, 0.3, 0.46, 10), red).rotation.z = Math.PI / 2;
    part(spin, box(0.44, 0.1, 0.9), grey);
    addOutline(w, 0.035);
    wheels.push({ w, spin, front: z > 0, r: 0.55 });
  }
  return { root, body, wheels, parts: { doorFront, doorMid, sign }, seatsTop, seatsLow, seat: new THREE.Vector3(0.62, 0.55, 4.2), dims: { w: 2.6, l: L, h: BUS.height }, textures: [signTex] };
}
