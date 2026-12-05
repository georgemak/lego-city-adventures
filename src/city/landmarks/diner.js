// The Rocket Diner on block (7,11) (adventures/city-map.md): a two-floor 1950s diner facing avenue 7, cream walls with a
// turquoise band, big ground-floor windows, two upstairs windows (where Mission 8's kitchen fire starts) and a silver
// toy rocket on the roof next to the ROCKET DINER sign. A car park fills the east half of the block.
// The kerb spot in front of the door (PLACES.diner, 218.4, 84) stays clear: Mission 5 starts there.
import * as THREE from 'three';
import { reserveBlock, ax, bx, bz, GeoBuf } from '../../world.js';
import { textTexture } from '../../textures.js';
import { clearGround, rgb } from './parts.js';
import { buildHydrant } from './fire-station.js';

reserveBlock(7, 11);

const X0 = bx(7), Z0 = bz(11), Y = 0.2;    // block corner (220, 52)
const B = { x0: X0 + 4, x1: X0 + 30, z0: Z0 + 14, z1: Z0 + 50, top: 9.2 }; // the building (x 224…250, z 66…102)
const UP = 5.9;                             // upstairs window sill height
export const DINER = {
  stop: { x: ax(7) + 6.5, z: Z0 + 32, yaw: Math.PI },        // a fire truck pulls up on avenue 7 right in front (216.5, 84)
  door: { x: B.x0 - 1.2, z: Z0 + 32 },                       // in front of the door, on foot (222.8, 84)
  hydrant: { x: X0 + 0.8, z: Z0 + 37 },                      // on the pavement, a few steps from the door (220.8, 89)
  building: B,
  rocket: { x: B.x0 + 4.4, z: Z0 + 40, y: B.top },           // the roof rocket stands at the front edge (228.4, 92)
  sign: { z: Z0 + 26, w: 12 },                              // ROCKET DINER, beside it
  // where a fire can burn: pos is the middle of the flames; normal points out of the wall
  fireSlots: [
    { id: 'win1', pos: { x: B.x0 - 0.35, y: UP + 1.1, z: Z0 + 20 }, normal: [-1, 0, 0], links: ['win2'], kind: 'window' },
    { id: 'win2', pos: { x: B.x0 - 0.35, y: UP + 1.1, z: Z0 + 44 }, normal: [-1, 0, 0], links: ['win1'], kind: 'window' },
    { id: 'rocket', pos: { x: B.x0 + 3.1, y: B.top + 3.2, z: Z0 + 40 }, normal: [-1, 0, 0], links: [], kind: 'sign' },
  ],
};

export function buildDiner(game) {
  const { scene, world } = game;
  const g = new THREE.Group(); g.name = 'diner'; scene.add(g);
  const CREAM = rgb(0xf6ecd6), TEAL = rgb(0x2bb5b0), PINK = rgb(0xf06292), RED = rgb(0xe8352c), CHROME = rgb(0xd5dbe2), GLASS = rgb(0x9fd8f5), DARK = rgb(0x3b2f3a), ASPH = rgb(0x5a5f68), WHITE = rgb(0xffffff), CHECK = rgb(0x2a2a30);
  const buf = new GeoBuf();
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.86) => buf.box(x0, Y + y0, z0, x1, Y + y1, z1, col, sb);
  const { x0, x1, z0, z1, top } = B;

  // the building
  box(x0, 0, z0, x1, top, z1, CREAM); world.addCollider(x0, 0, z0, x1, top + Y, z1, true);
  box(x0 - 0.1, 3.9, z0 - 0.1, x1 + 0.1, 4.7, z1 + 0.1, TEAL);             // the turquoise band between the floors
  box(x0 - 0.1, top - 0.5, z0 - 0.1, x1 + 0.1, top + 0.2, z1 + 0.1, PINK);  // the roof edge
  box(x0 - 0.12, 0, z0 - 0.12, x1 + 0.12, 0.5, z1 + 0.12, CHECK);           // a dark base
  // ground floor: a long window wall on the west face with chrome posts, and the red door in the middle
  box(x0 - 0.06, 0.9, z0 + 2, x0, 3.5, z1 - 2, GLASS);
  for (let z = z0 + 2; z <= z1 - 2 + 0.01; z += 4) box(x0 - 0.12, 0.9, z - 0.1, x0, 3.5, z + 0.1, CHROME);
  box(x0 - 0.1, 0, DINER.door.z - 1, x0, 3.2, DINER.door.z + 1, RED);
  box(x0 - 0.14, 1.4, DINER.door.z - 0.6, x0 - 0.1, 2.6, DINER.door.z + 0.6, GLASS);
  for (const s of [-1, 1]) box(x0 - 1.6, 3.2, DINER.door.z + s * 1.4 - 0.08, x0, 3.36, DINER.door.z + s * 1.4 + 0.08, CHROME); // canopy struts
  box(x0 - 1.7, 3.36, DINER.door.z - 1.6, x0, 3.56, DINER.door.z + 1.6, RED);                                                   // the canopy
  // windows on the south and north sides
  for (const z of [z0, z1]) for (let k = 0; k < 5; k++) box(x0 + 3 + k * 5, 1.2, z - 0.06, x0 + 6 + k * 5, 3.3, z + 0.06, GLASS);
  // upstairs: the two kitchen windows on the west face (dark inside, with a frame and a flower box), two more round the side
  for (const s of DINER.fireSlots.filter((f) => f.kind === 'window')) {
    const z = s.pos.z;
    box(x0 - 0.05, UP - Y, z - 1.4, x0, UP - Y + 2.2, z + 1.4, DARK);
    for (const [a, b] of [[-1.55, -1.4], [1.4, 1.55]]) box(x0 - 0.14, UP - Y - 0.1, z + a, x0, UP - Y + 2.3, z + b, WHITE);
    box(x0 - 0.14, UP - Y + 2.2, z - 1.55, x0, UP - Y + 2.35, z + 1.55, WHITE);
    box(x0 - 0.55, UP - Y - 0.35, z - 1.4, x0, UP - Y - 0.05, z + 1.4, rgb(0x9a6a3c));
  }
  for (let k = 0; k < 3; k++) box(x0 - 0.06, UP - Y + 0.3, z0 + 28 + k * 2.6 - 0.9, x0, UP - Y + 1.9, z0 + 28 + k * 2.6 + 0.9, GLASS);
  for (const z of [z0, z1]) for (let k = 0; k < 4; k++) box(x0 + 4 + k * 6, UP - Y + 0.2, z - 0.06, x0 + 6 + k * 6, UP - Y + 2, z + 0.06, GLASS);
  // the car park on the east half, with white bays
  buf.flat(x1 + 1, Z0 + 4, X0 + 62, Z0 + 60, Y + 0.012, 0, 0, 1, 1, ASPH);
  for (let k = 0; k < 9; k++) for (const x of [x1 + 9, X0 + 54]) buf.flat(x - 4, Z0 + 8 + k * 5.6, x + 4, Z0 + 8.2 + k * 5.6, Y + 0.02, 0, 0, 1, 1, WHITE);
  // the paving in front
  buf.flat(X0 + 0.5, z0, x0, z1, Y + 0.012, 0, 0, 1, 1, rgb(0xd9c9b0));
  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);

  // the rocket on the roof: silver body, red nose, three red fins and a round window
  const R = DINER.rocket, rocket = new THREE.Group(); rocket.position.set(R.x, Y + R.y, R.z); g.add(rocket);
  const silver = new THREE.MeshStandardMaterial({ color: 0xd8dde3, metalness: 0.55, roughness: 0.3 }), red = new THREE.MeshLambertMaterial({ color: 0xe8352c });
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; rocket.add(m); return m; };
  add(new THREE.CylinderGeometry(1.2, 1.4, 5.2, 18), silver, 0, 3.0, 0);
  add(new THREE.ConeGeometry(1.2, 2.6, 18), red, 0, 6.9, 0);
  add(new THREE.CylinderGeometry(0.9, 1.15, 0.6, 18), red, 0, 0.3, 0);
  for (let k = 0; k < 3; k++) { const f = add(new THREE.BoxGeometry(0.18, 2.0, 1.5), red, 0, 1.2, 0); f.rotation.y = (k / 3) * Math.PI * 2; f.translateZ(1.6); }
  const port = add(new THREE.CircleGeometry(0.5, 18), new THREE.MeshBasicMaterial({ color: 0x8fd8ff }), -1.24, 4.4, 0); port.rotation.y = -Math.PI / 2;
  world.addCollider(R.x - 1.4, Y + R.y, R.z - 1.4, R.x + 1.4, Y + R.y + 8.2, R.z + 1.4);
  // the sign on the roof's front edge, and a pink stripe of neon under it
  const S = DINER.sign, sign = new THREE.Mesh(new THREE.PlaneGeometry(S.w, 2.2), new THREE.MeshBasicMaterial({ map: textTexture('ROCKET DINER', { w: 1024, h: 160, color: '#ffffff', stroke: '#c2185b', bg: '#2bb5b0', size: 120, italic: true }) }));
  sign.position.set(x0 + 0.3, Y + top + 1.35, S.z); sign.rotation.y = -Math.PI / 2; g.add(sign);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, S.w + 0.2), new THREE.MeshLambertMaterial({ color: 0xf06292 })); back.position.set(x0 + 0.45, Y + top + 1.35, S.z); g.add(back);
  world.addCollider(x0 + 0.3, Y + top, S.z - S.w / 2, x0 + 0.6, Y + top + 2.6, S.z + S.w / 2);

  g.add(buildHydrant(DINER.hydrant.x, DINER.hydrant.z));
  clearGround(game, X0 - 0.2, DINER.door.z - 4, x0, DINER.door.z + 7); // the doorway, the hydrant and the kerb stay clear
  return { group: g, rocket, slots: DINER.fireSlots };
}
