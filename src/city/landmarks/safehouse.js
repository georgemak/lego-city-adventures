// Rusty's Secret Garage on block (8,20), the island's south-east corner (adventures/city-map.md `safehouse`): a shabby
// old garage with a roll-up door in its north face, onto street 20. Inside: Rusty's hideout, with a sofa, a workbench
// and a big pile of "borrowed" bricks. Mission 5 rides in here with Rusty; the door only opens when no police car is
// chasing (the mission decides that and calls door.open() / close()). Always in the world, built once at load.
import * as THREE from 'three';
import { reserveBlock, bx, bz, GeoBuf } from '../../world.js';
import { textTexture } from '../../textures.js';
import { Gate, clearGround, rgb } from './parts.js';

reserveBlock(8, 20); // must run before the World is built (same random numbers, so the rest of the city is unchanged)

const X0 = bx(8), Z0 = bz(20), Y = 0.2; // 304, 808; the block is a raised lot
const DOOR_H = 5.2;
export const SAFEHOUSE = {
  door: { x0: X0 + 26, x1: X0 + 38, x: X0 + 32, z: Z0 + 4.5, h: DOOR_H }, // the roll-up door, 12 m wide
  inside: { x: X0 + 32, z: Z0 + 24 },                                     // the spot to park in (the ring)
  stop: { x: X0 + 32, z: Z0 - 1.6, yaw: Math.PI / 2 },                    // street 20's eastbound kerb, by the door
  hall: { x0: X0 + 15, x1: X0 + 49, z0: Z0 + 5, z1: Z0 + 39 },            // the room inside the walls
};

export function buildSafehouse(game) {
  const { scene, world } = game, S = SAFEHOUSE;
  const g = new THREE.Group(); g.name = 'safehouse'; scene.add(g);
  const BRICK = rgb(0xa0522d), DIRTY = rgb(0x8b6f5a), DARK = rgb(0x3b3a40), CONC = rgb(0x9c998f), RUST = rgb(0xb4612a), WOOD = rgb(0x8a5a32), SOFA = rgb(0x6a3d8f), GREY = rgb(0x6c6e68), TYRE = rgb(0x22242a), BLUE = rgb(0x2c5fd6), GREEN = rgb(0x3f9a3c), YELLOW = rgb(0xf2cd37), RED = rgb(0xc91a09), WHITE = rgb(0xe8e4da);
  const buf = new GeoBuf();
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.82) => buf.box(X0 + x0, Y + y0, Z0 + z0, X0 + x1, Y + y1, Z0 + z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1, building = false) => world.addCollider(X0 + x0, y0, Z0 + z0, X0 + x1, Y + y1, Z0 + z1, building);

  // ---- the garage: thick brick walls, a flat roof, the door opening in the north wall
  const wall = (x0, z0, x1, z1, top = 7) => { box(x0, 0, z0, x1, top, z1, BRICK); solid(x0, 0, z0, x1, top, z1, true); };
  wall(14, 4, 26, 5); wall(38, 4, 50, 5);         // front, either side of the door
  box(26, DOOR_H, 4, 38, 7, 5, BRICK); solid(26, DOOR_H, 4, 38, 7, 5, true); // over the door
  wall(14, 5, 15, 40); wall(49, 5, 50, 40); wall(15, 39, 49, 40);
  box(13.6, 7, 3.6, 50.4, 7.6, 40.4, DARK); solid(14, 7, 4, 50, 7.6, 40, true); // the roof (keeps the camera inside)
  const cy = Y + 7 - 0.01, cx0 = X0 + 14, cx1 = X0 + 50, cz0 = Z0 + 4, cz1 = Z0 + 40; // its underside, seen from inside
  buf.quad([cx0, cy, cz0], [cx1, cy, cz0], [cx1, cy, cz1], [cx0, cy, cz1], 0, -1, 0, 0, 0, 1, 1, rgb(0x6a645a), 0.7);
  for (let k = 0; k < 5; k++) box(15, 6.4, 9 + k * 7, 49, 7, 9.6 + k * 7, rgb(0x4a4f57)); // steel beams
  for (const [x, z, w, d] of [[16, 4, 4, 0.12], [44, 4, 3, 0.12], [20, 39.9, 6, 0.12]]) box(x, 2 + (x % 3), z - 0.06, x + w, 3.2 + (x % 3), z + d, DIRTY); // patched bricks
  box(25.6, 0, 3.8, 26, DOOR_H + 0.2, 4.4, RUST); box(38, 0, 3.8, 38.4, DOOR_H + 0.2, 4.4, RUST);              // door rails
  // a dirty concrete floor, oil stains, and the parking spot marked with tape
  buf.flat(X0 + 15, Z0 + 5, X0 + 49, Z0 + 39, Y + 0.012, 0, 0, 1, 1, CONC);
  for (const [x, z, r] of [[22, 16, 1.6], [40, 28, 1.2], [30, 33, 1]]) buf.flat(X0 + x - r, Z0 + z - r, X0 + x + r, Z0 + z + r, Y + 0.02, 0, 0, 1, 1, rgb(0x5a5750));
  buf.flat(X0 + 26, Z0 + 4, X0 + 38, Z0 + 5, Y + 0.012, 0, 0, 1, 1, CONC);

  // ---- Rusty's hideout inside: workbench and tools, tyres, a sofa, and the pile of bricks she "borrowed"
  box(15.2, 0, 10, 17.4, 1.1, 22, WOOD); box(15, 2.2, 10, 15.2, 4.6, 22, rgb(0xc9b28a)); solid(15, 0, 10, 17.4, 1.2, 22);
  for (let k = 0; k < 5; k++) box(15.2, 2.6 + (k % 2) * 0.9, 11 + k * 2.2, 15.5, 3.3 + (k % 2) * 0.9, 11.4 + k * 2.2, GREY);
  for (const [x, z, n] of [[44, 9, 4], [46.5, 9, 3], [44, 12, 2]]) for (let k = 0; k < n; k++) box(x - 1, k * 0.45, z - 1, x + 1, k * 0.45 + 0.42, z + 1, TYRE, 0.7);
  solid(42.8, 0, 7.8, 47.8, 1.8, 13.2);
  box(41, 0, 33, 48, 0.9, 37, SOFA); box(41, 0.9, 36.2, 48, 2.2, 37.2, SOFA); box(40.6, 0, 33, 41.2, 1.5, 37.2, SOFA); box(47.8, 0, 33, 48.4, 1.5, 37.2, SOFA);
  solid(40.6, 0, 33, 48.4, 1.6, 37.2);
  box(16, 0, 31, 22, 0.5, 38, rgb(0x5a3d22));                  // a rug by the brick pile
  const bricks = [RED, YELLOW, BLUE, GREEN, WHITE, RED, BLUE, YELLOW];
  for (let k = 0; k < 22; k++) {
    const x = 17 + (k * 2.3) % 5.2, z = 32 + ((k * 1.7) % 5), y = 0.5 + Math.floor(k / 6) * 0.42;
    box(x, y, z, x + 1.2, y + 0.4, z + 0.6, bricks[k % bricks.length], 0.9);
  }
  solid(16, 0, 31, 23, 2.2, 38);
  box(30, 0, 38.4, 34, 3, 39, rgb(0x2c3e50)); // a map of the city on the back wall, pinned up

  // ---- a little office block at the back of the lot, crates and a fence along the sides
  box(6, 0, 46, 58, 9, 60, DIRTY); box(5.6, 9, 45.6, 58.4, 9.5, 60.4, DARK); solid(6, 0, 46, 58, 9.5, 60, true);
  for (let k = 0; k < 6; k++) box(9 + k * 8, 5, 45.92, 13 + k * 8, 7.4, 46, rgb(0x4a5866));
  for (const [x, z] of [[4, 10], [5.5, 12.5], [56, 20], [57, 23], [4.5, 30]]) { box(x - 1, 0, z - 1, x + 1, 1.6, z + 1, WOOD); solid(x - 1, 0, z - 1, x + 1, 1.7, z + 1); }
  for (const x of [2, 62]) { box(x - 0.1, 0, 6, x + 0.1, 2.4, 44, GREY, 0.7); solid(x - 0.1, 0, 6, x + 0.1, 2.4, 44); }

  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);

  // ---- an old sign over the door, half its letters gone, and a bare bulb inside
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.6), new THREE.MeshLambertMaterial({ map: textTexture('OLD  GARAGE', { w: 1024, h: 164, color: '#f2cd37', stroke: '#3b3a40', bg: '#7a3b1e', size: 110, italic: false }) }));
  sign.position.set(S.door.x, Y + 6.15, Z0 + 3.98); sign.rotation.y = Math.PI; g.add(sign);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }));
  bulb.position.set(S.inside.x, Y + 6.5, S.inside.z); g.add(bulb);

  // ---- the roll-up door: ribbed slats that roll up into a drum over the opening
  const W = S.door.x1 - S.door.x0, SLAT = 0.4, N = Math.ceil(DOOR_H / SLAT);
  const top = new THREE.Group(); top.position.set(S.door.x, Y + DOOR_H, S.door.z); g.add(top);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, W + 0.4, 14).rotateZ(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x6c6e68 }));
  drum.position.set(0, 0.35, -0.3); drum.castShadow = true; top.add(drum);
  const slatGeo = new THREE.BoxGeometry(W, SLAT * 0.92, 0.16), slatMat = [new THREE.MeshLambertMaterial({ color: 0x9aa1aa }), new THREE.MeshLambertMaterial({ color: 0x858c96 })];
  const slats = [];
  for (let i = 0; i < N; i++) { const s = new THREE.Mesh(slatGeo, slatMat[i % 2]); s.castShadow = true; top.add(s); slats.push(s); }
  const handle = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.2), new THREE.MeshLambertMaterial({ color: 0x3b3a40 }));
  top.add(handle);
  const door = new Gate(world, [S.door.x0, 0, Z0 + 4, S.door.x1, Y + DOOR_H, Z0 + 5], (k) => {
    const lift = k * DOOR_H;
    slats.forEach((s, i) => { const y = -SLAT / 2 - i * SLAT + lift; s.position.y = y; s.visible = y < -0.05; });
    handle.position.set(0, -DOOR_H + 0.4 + lift, -0.12); handle.visible = lift < DOOR_H - 0.5;
  }, 1.1);

  clearGround(game, S.door.x0 - 4, Z0 - 1.5, S.door.x1 + 4, Z0 + 4.4); // the driveway

  return { group: g, door, update(dt) { door.update(dt); } };
}
