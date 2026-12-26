// The Brick Trail's places and props (adventures/missions/12-brick-trail.md): the torn-off van door on avenue 6, the
// three clues and their pictures for the clue board, the witnesses' picture bubbles, the orange bricks of the trail,
// the backup cars and two barred cells in Brick Rock's yard.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ax, sz, bx, bz } from '../../world.js';
import { M, part, group, box, cyl, cone, sphere, addOutline } from '../../models.js';
import { makeCanvas, canvasTex } from '../../textures.js';
import { studGeo } from '../../brick.js';
import { buildPoliceVan } from '../../vehicles/models/police-van.js';
import { buildPoliceCar } from '../../vehicles/models/police-car.js';
import { buildMotorbike } from '../../vehicles/models/motorbike.js';
import { COUNTER } from '../sq-hotdog/hut.js';

const INK = '#1d1530', ORANGE = 0xff8a1f;

// ---------------------------------------------------------------- where (adventures/city-map.md, "The Brick Trail")
// yaw as in the city map: 0 faces south, π north, π/2 east
export const DOOR = { x: ax(6) + 8.2, z: -186, yaw: 0.6 };           // the van's back door, on avenue 6's east kerb across from the park
const KERB_E = ax(6) + 4.6, PAVE_E = bx(6) + 2, PAVE_PARK = bx(5) + 62; // avenue 6's northbound lane, its east pavement, the park's pavement
// each clue has three spots to pick from (seeded): the tyre mark where Raven braked, the tie, the bag
export const CLUES = [
  { id: 'tyre', name: 'A tyre mark', spots: [[KERB_E, -176], [KERB_E - 1.2, -172], [KERB_E + 0.8, -180]], say: 'A tyre mark! A motorbike stopped here in a big hurry.' },
  { id: 'tie', name: 'A red tie', spots: [[PAVE_E, -194], [PAVE_E, -160], [PAVE_E + 0.5, -150]], say: 'A red tie! Who wears a red tie like this?' },
  { id: 'bag', name: 'A bag of bricks', spots: [[PAVE_PARK, -186], [PAVE_PARK, -198], [PAVE_PARK - 0.4, -170]], say: 'A bag of bricks! These are stolen bricks!' },
];
// where the police car waits in each area (kerb lanes) and what the people there saw
export const PARK = [
  { x: ax(6) + 8.4, z: -166, yaw: Math.PI },         // avenue 6 northbound, behind the door
  { x: 48, z: sz(10) - 8.4, yaw: -Math.PI / 2 },     // street 10 westbound, between Frank's hut and the car wash
  { x: ax(7) - 8.4, z: 82, yaw: 0 },                 // avenue 7 southbound, across from the Rocket Diner
  { x: 236, z: sz(20) + 8.4, yaw: Math.PI / 2 },     // street 20 eastbound, where the trail starts
];
export const WITNESSES = [
  { id: 'frank', at: COUNTER, bubble: { x: COUNTER.x + 0.6, y: 4.7, z: COUNTER.z - 0.6 }, pic: '🏍️', name: 'A red motorbike' },
  { id: 'kid', at: { x: 64, z: bz(10) + 2.5 }, yaw: Math.PI, pic: '👥', name: 'Two riders' },
  { id: 'cook', at: { x: bx(7) + 3.5, z: 76 }, yaw: -Math.PI / 2, pic: '⬇️', name: 'They went south' },
];
// the trail: spots on street 20's south pavement up to the Old Garage, none on avenue 8's crossing
export const TRAIL = [228, 240, 252, 264, 276, 310, 320, 330].map((x) => ({ x, z: bz(20) + 1.6 }));
export const AT_DOOR = { x: 336, z: bz(20) + 1.6 };   // in front of the garage's roll-up door
export const GANG = { rusty: [332, 825], raven: [335.5, 825.5] }; // inside the garage
export const PILE = { x: 323.5, z: 842.5 };            // the garage's pile of "borrowed" bricks (city/landmarks/safehouse.js)
export const BACKUP = [{ from: [262, 802.6], to: [318, sz(20) + 8.4] }, { from: [244, 802.6], to: [352, sz(20) + 8.4] }];
// Brick Rock's yard: two cells against the cell block, west of its door
const CX = bx(0) + 12, CZ = bz(0) + 25.25, CW = 6, CD = 4.2, CH = 3.4;
export const CELLS = [{ x: CX + CW / 2, z: CZ + CD / 2 }, { x: CX + CW * 1.5, z: CZ + CD / 2 }];
export const YARD = { x: CX + CW * 2 + 3, z: CZ + 11 }; // where the hero and the Chief stand

// ---------------------------------------------------------------- pictures (canvas) for the clue board
const pics = {
  tyre(g) {
    g.fillStyle = '#20242e'; g.beginPath(); g.arc(48, 48, 40, 0, 7); g.fill();
    g.strokeStyle = '#4a4f58'; g.lineWidth = 6; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; g.beginPath(); g.moveTo(48 + Math.cos(a) * 30, 48 + Math.sin(a) * 30); g.lineTo(48 + Math.cos(a) * 39, 48 + Math.sin(a) * 39); g.stroke(); }
    g.fillStyle = '#c9ced6'; g.beginPath(); g.arc(48, 48, 15, 0, 7); g.fill(); g.fillStyle = '#20242e'; g.beginPath(); g.arc(48, 48, 5, 0, 7); g.fill();
  },
  tie(g) { tiePath(g); g.fillStyle = '#d3202a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); },
  bag(g) {
    g.fillStyle = '#b07a3c'; g.strokeStyle = INK; g.lineWidth = 4;
    g.beginPath(); g.ellipse(42, 58, 30, 28, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(34, 32); g.lineTo(30, 16); g.lineTo(54, 16); g.lineTo(50, 32); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ff8a1f'; for (const [x, y] of [[60, 70], [70, 56]]) { g.fillRect(x, y, 24, 14); g.strokeRect(x, y, 24, 14); }
  },
};
// the tie's outline in a 96 × 96 box: the knot, then the blade
const TIE = [[40, 12], [56, 12], [53, 26], [43, 26], [53, 26], [62, 66], [48, 84], [34, 66], [43, 26]];
function tiePath(g) { g.beginPath(); TIE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }
const urls = {};
export function picURL(id) {
  if (!urls[id]) { const [c, g] = makeCanvas(96, 96); pics[id](g); urls[id] = c.toDataURL(); }
  return urls[id];
}

// ---------------------------------------------------------------- the scene of the escape
// The van's back door (the van model's own panel, as Mission 5 tears it off) lying flat, outside up, and two cones
export function buildDoor(scene) {
  const g = new THREE.Group(); g.position.set(DOOR.x, 0, DOOR.z); g.rotation.y = DOOR.yaw; scene.add(g);
  const panel = buildPoliceVan().parts.panel, flat = group(g, 0, 0.1, 0);
  flat.rotation.x = Math.PI / 2; flat.add(panel); panel.position.set(1.0, 0, 0); // the hinge is at its edge
  const orange = M(ORANGE), white = M(0xffffff), cones = group(g); // (the panel has its outline already)
  for (const [x, z] of [[-2.2, 1.6], [2.0, -1.8]]) { part(cones, cone(0.32, 0.85, 12), orange, x, 0.45, z); part(cones, cyl(0.2, 0.25, 0.12, 12), white, x, 0.55, z); part(cones, box(0.7, 0.06, 0.7), orange, x, 0.03, z); }
  addOutline(cones, 0.03);
  return g;
}

// A clue lying on the ground at (x, z)
export function buildClue(scene, id, x, z, y) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  if (id === 'tyre') { // two dark skid marks, as long as a motorbike's braking
    const [c, k] = makeCanvas(64, 512);
    k.fillStyle = 'rgba(24, 22, 28, 0.85)'; k.fillRect(18, 0, 28, 512);
    k.fillStyle = 'rgba(24, 22, 28, 0.6)'; for (let y = 0; y < 512; y += 20) { k.beginPath(); k.moveTo(10, y); k.lineTo(32, y + 10); k.lineTo(54, y); k.lineTo(54, y + 6); k.lineTo(32, y + 16); k.lineTo(10, y + 6); k.fill(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: canvasTex(c, { repeat: false }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.position.y = 0.03; m.rotation.y = 0.15; m.renderOrder = 2; g.add(m);
  } else if (id === 'tie') { // a big cartoon tie, flat on the pavement
    const s = new THREE.Shape(); TIE.forEach(([px, py], i) => (i ? s.lineTo((px - 48) / 60, -(py - 48) / 60) : s.moveTo((px - 48) / 60, -(py - 48) / 60)));
    const geo = new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
    const back = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: INK })); back.scale.setScalar(1.12); back.position.y = 0.03; g.add(back);
    const tie = new THREE.Mesh(geo, M(0xd3202a, { side: THREE.DoubleSide })); tie.position.y = 0.05; g.add(tie);
    g.rotation.y = 0.8;
  } else { // a sack of bricks, a few spilled
    const sack = M(0xb07a3c, { roughness: 0.9 });
    part(g, sphere(0.55, 14, 10), sack, 0, 0.45, 0, 1, 0.85, 1); part(g, cyl(0.16, 0.26, 0.4, 10), sack, 0, 0.95, 0); part(g, cyl(0.2, 0.2, 0.08, 10), M(0x6b4a2a), 0, 0.92, 0);
    for (const [bx2, bz2, r] of [[0.75, 0.3, 0.4], [0.55, -0.55, 1.2], [-0.7, 0.45, 2]]) { const b = brickMesh(0.6); b.position.set(bx2, 0.12, bz2); b.rotation.y = r; g.add(b); }
    addOutline(g, 0.03);
  }
  return g;
}

// A picture in a speech bubble (a witness's answer, or ❓ before they are asked), always drawn on top
export function picBubble(ch) {
  const [c, g] = makeCanvas(256, 224);
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 10; g.lineJoin = 'round';
  g.beginPath(); g.roundRect(14, 12, 228, 160, 46); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(100, 166); g.lineTo(128, 212); g.lineTo(156, 166); g.fill(); g.stroke();
  g.fillRect(96, 150, 64, 20); // hides the bubble's edge where the tail joins it
  g.font = '112px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ch, 128, 100);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(c, { repeat: false }), depthTest: false, transparent: true }));
  s.scale.set(3.2, 2.8, 1); s.renderOrder = 20; return s;
}

// ---------------------------------------------------------------- the trail
let brickGeo = null;
// an orange 2 × 4 brick that glows a little, so the trail shows from the hero's camera
export function brickMesh(s = 1) {
  if (!brickGeo) {
    const parts = [new THREE.BoxGeometry(1.2, 0.46, 0.6).translate(0, 0.23, 0)];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) parts.push(studGeo(0.11, 0.1).translate(-0.45 + i * 0.3, 0.46, -0.15 + j * 0.3));
    brickGeo = mergeGeometries(parts);
  }
  const m = new THREE.Mesh(brickGeo, M(ORANGE, { emissive: ORANGE, emissiveIntensity: 0.35, roughness: 0.4 }));
  m.scale.setScalar(s); m.castShadow = true; return m;
}

// ---------------------------------------------------------------- the raid and Brick Rock
export function backupCar(scene) { const m = buildPoliceCar(); scene.add(m.root); return m; }
export function parkedBike(scene) { const m = buildMotorbike(); m.root.position.set(342, 0.2, 828); m.root.rotation.y = 0.4; scene.add(m.root); return m.root; }

// two barred cells side by side, open to the yard behind a wall of bars
export function buildCells(scene) {
  const g = new THREE.Group(); g.position.set(CX, 0.2, CZ); scene.add(g);
  const bars = [], add = (x, z) => bars.push(new THREE.CylinderGeometry(0.06, 0.06, CH, 6).translate(x, CH / 2, z));
  for (let x = 0.3; x < CW * 2; x += 0.42) add(x, CD);                                 // the fronts
  for (const x of [0, CW, CW * 2]) for (let z = 0.4; z < CD; z += 0.42) add(x, z);   // the sides and the wall between
  for (const [x0, z0, x1, z1] of [[0, CD, CW * 2, CD], [0, 0, 0, CD], [CW, 0, CW, CD], [CW * 2, 0, CW * 2, CD]]) {
    const l = Math.hypot(x1 - x0, z1 - z0); for (const y of [0.15, CH - 0.15]) bars.push(new THREE.BoxGeometry(x1 > x0 ? l : 0.14, 0.14, z1 > z0 ? l : 0.14).translate((x0 + x1) / 2, y, (z0 + z1) / 2));
  }
  part(g, mergeGeometries(bars), M(0x5d636d, { metalness: 0.4, roughness: 0.4 }));
  part(g, box(CW * 2 + 0.4, 0.3, CD + 0.4), M(ORANGE), CW, CH + 0.15, CD / 2);              // the roof, orange like the walls' tops
  part(g, box(CW * 2, 0.06, CD), M(0x8a8f99), CW, 0.03, CD / 2);                             // the floor
  return g;
}
