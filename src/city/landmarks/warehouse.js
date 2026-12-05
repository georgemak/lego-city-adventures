// Brick Box Warehouse on block (1,8) (adventures/city-map.md): a big yellow-and-blue warehouse with three floors of
// offices over a loading hall. The hall opens onto avenue 2 through a roller door that a crank winds up; inside are
// pallets of boxes and racks, and at the kerb is the yellow loading bay where the delivery van parks.
// Always in the world, built once at load (Mission 7's decorate). Mission 7 starts and ends here; Mission 8 puts its
// call-4 fires in the upper-floor windows (WAREHOUSE.windows).
import * as THREE from 'three';
import { reserveBlock, ax, bx, bz, GeoBuf } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';
import { Gate, clearGround, rgb } from './parts.js';
import { logoTexture } from '../../vehicles/models/delivery-van.js';

reserveBlock(1, 8); // must run before the World is built (same random numbers, so the rest of the city is unchanged)

const X0 = bx(1), Z0 = bz(8), Y = 0.2;             // −284, −200; the block is a raised lot
const EAST = X0 + 58;                                // −226: the front, facing avenue 2
const HALL = { x0: X0 + 38, x1: EAST, z0: Z0 + 19.6, z1: Z0 + 44.4, h: 6 }; // the loading hall behind the roller door
const DOOR = { z0: Z0 + 29.25, z1: Z0 + 34.75, h: 4.9 };                    // the roller door's opening, 5.5 m wide
const TOP = 16.5;                                    // the roof
const FLOORS = [7.8, 11.3, 14.8];                    // window centres on the three upper floors

export const WAREHOUSE = {
  block: [1, 8],
  hall: HALL,
  door: { x: EAST, z: Z0 + 32 },                     // the middle of the roller door
  crank: { x: EAST + 1.15, z: DOOR.z0 - 1.6 },       // stand here and hold Action to wind the door up
  pallet: { x: EAST - 7.5, z: Z0 + 32, y: Y + 0.17 },// the pallet with the last box, inside the hall
  bay: { x: ax(2) - 8.4, z: Z0 + 32.75, yaw: 0 },    // the loading bay: avenue 2's southbound kerb, cargo door by the roller door
  bea: { x: EAST + 2.4, z: DOOR.z1 + 1.6, yaw: Math.PI / 2 }, // where Boss Bea waits, by the door
  // upper-floor windows on the front for Mission 8's fires: centre, outward normal and floor (1 … 3)
  windows: [],
};
for (let f = 0; f < 3; f++) for (const dz of [7, 20, 44, 57]) WAREHOUSE.windows.push({ x: EAST + 0.1, y: Y + FLOORS[f], z: Z0 + dz, nx: 1, nz: 0, floor: f + 1 });

function rollerTexture() {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#8fa3bd'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) { g.fillStyle = '#6f829c'; g.fillRect(0, y, 256, 4); g.fillStyle = '#b4c4d8'; g.fillRect(0, y + 5, 256, 3); }
  g.fillStyle = '#2c5fd6'; g.fillRect(0, 236, 256, 20);
  return canvasTex(c, { repeat: false });
}

export function buildWarehouse(game) {
  const { scene, world } = game;
  const g = new THREE.Group(); g.name = 'warehouse'; scene.add(g);
  const YEL = rgb(0xf2cd37), BLUE = rgb(0x2c5fd6), NAVY = rgb(0x0a3463), GREY = rgb(0xa3a9b2), DARK = rgb(0x4a4f58), GLASS = rgb(0x8cc8f0), WHITE = rgb(0xf4f6f8), WOOD = rgb(0xb7864a), CARD = rgb(0xc9965a), ORANGE = rgb(0xfe8a18), CONC = rgb(0xc4c2bc);
  const buf = new GeoBuf();
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.86) => buf.box(x0, Y + y0, z0, x1, Y + y1, z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1, building = true) => world.addCollider(x0, y0, z0, x1, Y + y1, z1, building);
  const H = HALL;

  // ---- the building: a big block in the back, the offices either side of the hall, and the floors over it
  const parts = [
    [X0 + 4, Z0 + 6, H.x0, Z0 + 58, 0],        // back
    [H.x0, Z0 + 6, EAST, H.z0, 0],              // north of the hall
    [H.x0, H.z1, EAST, Z0 + 58, 0],             // south of the hall
    [H.x0, H.z0, EAST, H.z1, H.h],              // over the hall
  ];
  for (const [x0, z0, x1, z1, y0] of parts) { box(x0, y0, z0, x1, TOP, z1, YEL); solid(x0, y0 ? Y + y0 : 0, z0, x1, TOP + 0.6, z1); }
  // the hall's ceiling, seen from below
  buf.quad([H.x0, Y + H.h, H.z0], [EAST, Y + H.h, H.z0], [EAST, Y + H.h, H.z1], [H.x0, Y + H.h, H.z1], 0, -1, 0, 0, 0, 1, 1, rgb(0xd8dce2));
  // the hall's front wall either side of the door, and over it
  box(EAST - 0.4, 0, H.z0, EAST, H.h, DOOR.z0, YEL); box(EAST - 0.4, 0, DOOR.z1, EAST, H.h, H.z1, YEL); box(EAST - 0.4, DOOR.h, DOOR.z0, EAST, H.h, DOOR.z1, YEL);
  solid(EAST - 0.4, 0, H.z0, EAST, H.h, DOOR.z0); solid(EAST - 0.4, 0, DOOR.z1, EAST, H.h, H.z1); solid(EAST - 0.4, Y + DOOR.h, DOOR.z0, EAST, H.h, DOOR.z1);
  // blue bands: the base, a band at every floor, and the roof edge
  const band = (y0, y1, out = 0.12) => {
    box(X0 + 4 - out, y0, Z0 + 6 - out, EAST + out, y1, Z0 + 6, BLUE); box(X0 + 4 - out, y0, Z0 + 58, EAST + out, y1, Z0 + 58 + out, BLUE);
    box(X0 + 4 - out, y0, Z0 + 6, X0 + 4, y1, Z0 + 58, BLUE);
    box(EAST, y0, Z0 + 6, EAST + out, y1, DOOR.z0 - 0.4, BLUE); box(EAST, y0, DOOR.z1 + 0.4, EAST + out, y1, Z0 + 58, BLUE);
    if (y0 > DOOR.h) box(EAST, y0, DOOR.z0 - 0.4, EAST + out, y1, DOOR.z1 + 0.4, BLUE);
  };
  band(0, 1.0); band(H.h - 0.2, H.h + 0.3); band(9.3, 9.6); band(12.8, 13.1); band(TOP, TOP + 1.1, 0.3);
  for (const z of [Z0 + 6, Z0 + 58]) box(EAST - 0.2, 0, z - 0.6, EAST + 0.35, TOP, z + 0.6, BLUE); // corner pillars
  // windows: on every upper floor all round, the front ones listed for Mission 8
  // a white frame and a pane standing out of the wall at (x, y, z), facing (nx, nz)
  const win = (x, y, z, nx, nz) => {
    const hw = 1.3, hh = 0.9, out = (a, d) => [Math.min(a, a + d), Math.max(a, a + d)];
    if (nx) {
      const [a0, a1] = out(x, nx * 0.08), [b0, b1] = out(x + nx * 0.08, nx * 0.02);
      box(a0, y - hh - 0.12, z - hw - 0.12, a1, y + hh + 0.12, z + hw + 0.12, WHITE); box(b0, y - hh, z - hw, b1, y + hh, z + hw, GLASS, 1);
    } else {
      const [a0, a1] = out(z, nz * 0.08), [b0, b1] = out(z + nz * 0.08, nz * 0.02);
      box(x - hw - 0.12, y - hh - 0.12, a0, x + hw + 0.12, y + hh + 0.12, a1, WHITE); box(x - hw, y - hh, b0, x + hw, y + hh, b1, GLASS, 1);
    }
  };
  for (const w of WAREHOUSE.windows) win(EAST, w.y - Y, w.z, 1, 0);
  for (const y of FLOORS) for (const x of [X0 + 12, X0 + 24, X0 + 36, X0 + 48]) { win(x, y, Z0 + 6, 0, -1); win(x, y, Z0 + 58, 0, 1); }
  // the roller door's frame, the drum over it, and the crank box beside it
  box(EAST, 0, DOOR.z0 - 0.4, EAST + 0.3, DOOR.h + 0.2, DOOR.z0, NAVY); box(EAST, 0, DOOR.z1, EAST + 0.3, DOOR.h + 0.2, DOOR.z1 + 0.4, NAVY);
  box(EAST, DOOR.h, DOOR.z0 - 0.4, EAST + 0.55, DOOR.h + 0.75, DOOR.z1 + 0.4, NAVY);
  const C = WAREHOUSE.crank;
  box(EAST, 0.8, C.z - 0.25, EAST + 0.3, 1.6, C.z + 0.25, DARK); box(EAST + 0.3, 1.15, C.z - 0.05, EAST + 0.7, 1.25, C.z + 0.05, ORANGE);
  box(EAST + 0.62, 1.0, C.z - 0.06, EAST + 0.72, 1.25, C.z + 0.06, ORANGE);
  // black dock bumpers either side of the door, and yellow-and-black hazard paint across the doorway
  for (const z of [DOOR.z0 - 1.6, DOOR.z1 + 1.0]) box(EAST, 0.3, z, EAST + 0.4, 1.1, z + 0.6, DARK);
  for (let k = 0; k < 9; k++) box(EAST + 0.05, 0.01, DOOR.z0 + k * 0.62, EAST + 2.2, 0.02, DOOR.z0 + k * 0.62 + 0.31, k % 2 ? DARK : YEL, 1);

  // ---- inside the hall: a concrete floor, racks of boxes along both walls, pallets, and the one with the last box
  box(H.x0, 0.005, H.z0, EAST - 0.4, 0.01, H.z1, CONC, 1);
  const rack = (z0, z1) => {
    for (const x of [H.x0 + 1, H.x0 + 6, H.x0 + 11, H.x0 + 16]) box(x, 0, z0, x + 0.15, 4.6, z1, BLUE);
    for (const y of [0.3, 1.8, 3.3]) {
      box(H.x0 + 1, y, z0, H.x0 + 16.15, y + 0.15, z1, ORANGE);
      for (let k = 0; k < 7; k++) { const x = H.x0 + 1.6 + k * 2.15, s = 0.7 + ((k * 7 + y * 3) % 3) * 0.2; box(x, y + 0.15, (z0 + z1) / 2 - s / 2, x + s, y + 0.15 + s, (z0 + z1) / 2 + s / 2, CARD); }
    }
    solid(H.x0 + 1, 0, z0, H.x0 + 16.15, 4.8, z1);
  };
  rack(H.z0 + 0.4, H.z0 + 1.8); rack(H.z1 - 1.8, H.z1 - 0.4);
  const pallet = (x, z, boxes) => {
    for (const dz of [-0.5, 0, 0.5]) box(x - 0.6, 0, z + dz - 0.06, x + 0.6, 0.15, z + dz + 0.06, WOOD);
    box(x - 0.6, 0.15, z - 0.56, x + 0.6, 0.17, z + 0.56, WOOD);
    for (let k = 0; k < boxes; k++) box(x - 0.45, 0.17 + k * 0.55, z - 0.4, x + 0.45, 0.17 + (k + 1) * 0.55 - 0.03, z + 0.4, CARD);
    if (boxes) solid(x - 0.6, 0, z - 0.56, x + 0.6, 0.2 + boxes * 0.55, z + 0.56, false);
  };
  pallet(H.x0 + 4, H.z0 + 6, 3); pallet(H.x0 + 4, H.z1 - 6, 2); pallet(H.x0 + 8, H.z0 + 6, 1);
  const P = WAREHOUSE.pallet; pallet(P.x, P.z, 0);
  // lamps under the ceiling
  for (const z of [H.z0 + 6, H.z1 - 6]) box(H.x0 + 6, H.h - 0.25, z - 0.2, H.x0 + 14, H.h - 0.1, z + 0.2, rgb(0xfff6c8), 1.3);

  // ---- the loading bay on the road: a yellow box with LOADING
  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);
  const B = WAREHOUSE.bay;
  const [bc, bg] = makeCanvas(128, 256);
  bg.strokeStyle = '#ffd21f'; bg.lineWidth = 10; bg.strokeRect(6, 6, 116, 244);
  bg.save(); bg.translate(64, 128); bg.rotate(Math.PI / 2); bg.fillStyle = '#ffd21f'; bg.font = '900 36px "Arial Black", sans-serif'; bg.textAlign = 'center'; bg.textBaseline = 'middle'; bg.fillText('LOADING', 0, 0); bg.restore();
  const paint = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 6.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: canvasTex(bc, { repeat: false }), transparent: true, depthWrite: false }));
  paint.position.set(B.x, 0.03, B.z); paint.renderOrder = 1; g.add(paint);

  // ---- the roof sign facing the avenue: the red brick and BRICK BOX, and a smaller WAREHOUSE under the door's drum
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshBasicMaterial({ map: logoTexture('#ffffff') }));
  sign.position.set(EAST + 0.4, Y + TOP + 4.4, Z0 + 32); sign.rotation.y = Math.PI / 2; g.add(sign);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6.6, 16.6), new THREE.MeshLambertMaterial({ color: 0x0a3463 }));
  back.position.set(EAST + 0.2, Y + TOP + 4.4, Z0 + 32); g.add(back);
  for (const dz of [-6, 6]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.4, 0.3), new THREE.MeshLambertMaterial({ color: 0x0a3463 })); leg.position.set(EAST + 0.2, Y + TOP + 0.9, Z0 + 32 + dz); g.add(leg); }
  const word = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 0.6), new THREE.MeshBasicMaterial({ map: textTexture('WAREHOUSE', { w: 512, h: 64, color: '#ffffff', stroke: '#0a3463', size: 54, italic: false }), transparent: true }));
  word.position.set(EAST + 0.57, Y + DOOR.h + 0.38, Z0 + 32); word.rotation.y = Math.PI / 2; g.add(word);

  // ---- the roller door: a ribbed panel that winds up into the drum
  const panelH = DOOR.h - 0.02, panelW = DOOR.z1 - DOOR.z0;
  const roller = new THREE.Mesh(new THREE.BoxGeometry(0.12, panelH, panelW), new THREE.MeshLambertMaterial({ map: rollerTexture() }));
  roller.castShadow = true; g.add(roller);
  const rollerDoor = new Gate(world, [EAST - 0.4, 0, DOOR.z0, EAST, Y + DOOR.h, DOOR.z1], (k) => {
    const s = Math.max(0.03, 1 - k);
    roller.scale.y = s; roller.position.set(EAST - 0.15, Y + DOOR.h - (panelH * s) / 2, (DOOR.z0 + DOOR.z1) / 2);
  }, 1.4);

  clearGround(game, EAST - 1, B.z - 9, ax(2), B.z + 9); // the doorway and the bay
  return { group: g, rollerDoor, update(dt) { rollerDoor.update(dt); } };
}
