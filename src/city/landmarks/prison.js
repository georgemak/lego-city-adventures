// Brick Rock Prison on block (0,0), the island's north-west corner (adventures/city-map.md): tall grey walls with
// orange tops, four watchtowers, a cell block along the north side and a sliding gate onto street 1.
// Always in the world, built once at load. Used by Mission 4 (the gate), 5 and 6 (the jailbreak).
import * as THREE from 'three';
import { reserveBlock, bx, bz, GeoBuf } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';
import { Gate, clearGround, rgb } from './parts.js';

reserveBlock(0, 0); // must run before the World is built (same random numbers, so the rest of the city is unchanged)

const X0 = bx(0), Z0 = bz(0), Y = 0.2; // −368, −872
export const PRISON = {
  gate: { x0: X0 + 26, x1: X0 + 38, x: X0 + 32, z: Z0 + 59.8 },        // −342..−330, in the south wall
  stop: { x: X0 + 32, z: Z0 + 64 + 5.4, yaw: -Math.PI / 2 },           // street 1's westbound lane, right outside the gate
  yard: { x: X0 + 32, z: Z0 + 41 },                                    // where the van stops inside
  door: { x: X0 + 32, z: Z0 + 25.6 },                                  // the cell block's door
  guards: [{ x: X0 + 23.6, z: Z0 + 62, yaw: 0 }, { x: X0 + 40.4, z: Z0 + 62, yaw: 0 }],
};

export function buildPrison(game) {
  const { scene, world } = game, P = PRISON;
  const g = new THREE.Group(); g.name = 'prison'; scene.add(g);
  const WALL = rgb(0x9a9ea6), LIGHT = rgb(0xb9bdc4), DARK = rgb(0x4a4f58), ORANGE = rgb(0xff8a1f), CONC = rgb(0xc4c1b8), GLASS = rgb(0xbfe3f5), WHITE = rgb(0xf4f4f0);
  const buf = new GeoBuf();
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.82) => buf.box(X0 + x0, Y + y0, Z0 + z0, X0 + x1, Y + y1, Z0 + z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1) => world.addCollider(X0 + x0, y0, Z0 + z0, X0 + x1, y1, Z0 + z1, true);

  // ---- the walls: grey with an orange walkway on top
  const wall = (x0, z0, x1, z1) => {
    box(x0, 0, z0, x1, 5.6, z1, WALL); box(x0 - 0.2, 5.6, z0 - 0.2, x1 + 0.2, 6, z1 + 0.2, ORANGE);
    solid(x0, 0, z0, x1, 6.2, z1);
  };
  wall(4, 4, 60, 5.2); wall(4, 5.2, 5.2, 58.8); wall(58.8, 5.2, 60, 58.8); wall(4, 58.8, 26, 60); wall(38, 58.8, 60, 60);
  for (let k = 0; k < 5; k++) { box(9 + k * 3, 1.2, 60, 10.6 + k * 3, 4.6, 60.1, LIGHT); box(41 + k * 3, 1.2, 60, 42.6 + k * 3, 4.6, 60.1, LIGHT); }
  // the gate posts and the beam with the name on it
  for (const x of [24.6, 38]) { box(x, 0, 58.4, x + 1.4, 7, 60.4, DARK); box(x - 0.15, 7, 58.25, x + 1.55, 7.4, 60.55, ORANGE); solid(x, 0, 58.4, x + 1.4, 7.4, 60.4); }
  box(24.6, 7.4, 58.8, 39.4, 10, 60, DARK);

  // ---- watchtowers on the corners, with a lookout and a lamp
  const lamps = [];
  for (const [x, z] of [[2.8, 2.8], [57.2, 2.8], [2.8, 57.2], [57.2, 57.2]]) {
    box(x, 0, z, x + 4, 9, z + 4, LIGHT); box(x - 0.5, 9, z - 0.5, x + 4.5, 9.5, z + 4.5, ORANGE);
    box(x, 9.5, z, x + 4, 11.8, z + 4, GLASS); box(x - 0.6, 11.8, z - 0.6, x + 4.6, 12.3, z + 4.6, DARK);
    for (const [dx, dz] of [[0, 0], [3.7, 0], [0, 3.7], [3.7, 3.7]]) box(x + dx, 9.5, z + dz, x + dx + 0.3, 11.8, z + dz + 0.3, DARK);
    solid(x, 0, z, x + 4, 12.5, z + 4);
    lamps.push([X0 + x + 2, Y + 12.9, Z0 + z + 2]);
  }

  // ---- the cell block
  box(8, 0, 6.5, 56, 9, 25, LIGHT); box(7.6, 9, 6.1, 56.4, 9.6, 25.4, ORANGE); box(8, 0, 25, 56, 0.8, 25.2, DARK);
  box(30, 0, 25, 34, 3.6, 25.3, DARK); box(30.4, 0.2, 25.3, 33.6, 3.2, 25.4, rgb(0x2c5fd6)); box(29.4, 3.6, 25, 34.6, 4.1, 26.6, ORANGE);
  solid(8, 0, 6.5, 56, 9.6, 25.2);
  box(52, 9.6, 10, 55, 12, 13, WALL); box(10, 9.6, 12, 14, 11, 18, WALL);

  // ---- the yard: concrete, a hoop and a bench
  buf.flat(X0 + 5.2, Z0 + 25, X0 + 58.8, Z0 + 58.8, Y + 0.012, 0, 0, 1, 1, CONC);
  buf.flat(X0 + 26, Z0 + 58.8, X0 + 38, Z0 + 64, Y + 0.012, 0, 0, 1, 1, CONC);
  box(50, 0, 30, 50.25, 4, 30.25, DARK); box(49.2, 3.4, 30.25, 51.1, 4.9, 30.4, WHITE); box(49.8, 3.4, 30.4, 50.5, 3.5, 31.1, ORANGE);
  box(10, 0.45, 40, 11, 0.6, 46, rgb(0x8a5a32)); for (const z of [40.4, 45.2]) box(10.1, 0, z, 10.9, 0.45, z + 0.3, DARK);

  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);

  // ---- barred windows on the cell block
  const [wc, wg] = makeCanvas(512, 96);
  wg.clearRect(0, 0, 512, 96);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 10; k++) {
    if (r === 1 && (k === 4 || k === 5)) continue; // the door is here
    const x = 12 + k * 50, y = 8 + r * 46;
    wg.fillStyle = '#4a4f58'; wg.fillRect(x - 3, y - 3, 36, 30);
    wg.fillStyle = '#24303f'; wg.fillRect(x, y, 30, 24);
    wg.fillStyle = '#c9ced6'; for (let b = 0; b < 4; b++) wg.fillRect(x + 4 + b * 7, y, 2, 24);
  }
  const win = new THREE.Mesh(new THREE.PlaneGeometry(47, 8.2), new THREE.MeshLambertMaterial({ map: canvasTex(wc, { repeat: false }), transparent: true }));
  win.position.set(X0 + 32, Y + 4.9, Z0 + 25.06); g.add(win);

  // ---- the name over the gate, readable from the road and from the yard
  const name = new THREE.MeshBasicMaterial({ map: textTexture('BRICK ROCK PRISON', { w: 1024, h: 170, color: '#ff8a1f', stroke: '#1d1530', bg: '#4a4f58', size: 110, italic: false }) });
  for (const [z, ry] of [[60.04, 0], [58.76, Math.PI]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.3), name); m.position.set(X0 + 32, Y + 8.7, Z0 + z); m.rotation.y = ry; g.add(m); }

  // ---- lamps on the towers
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff3c0 });
  for (const [x, y, z] of lamps) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), lampMat); m.position.set(x, y, z); g.add(m); }

  // ---- the gate: steel bars that slide west behind the wall
  const leaf = new THREE.Group(); g.add(leaf);
  const steel = new THREE.MeshLambertMaterial({ color: 0x5d636d }), w = P.gate.x1 - P.gate.x0;
  const add = (bw, bh, bd, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), steel); m.position.set(x, y, 0); m.castShadow = true; leaf.add(m); return m; };
  for (const y of [0.35, 2.6, 4.9]) add(w, 0.35, 0.3, 0, y);
  for (let k = 0; k <= 12; k++) add(0.24, 4.9, 0.24, -w / 2 + (k / 12) * w, 2.6);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 0.36), new THREE.MeshLambertMaterial({ color: 0xff8a1f })); plate.position.set(0, 2.6, 0); leaf.add(plate);
  const gate = new Gate(world, [P.gate.x0, 0, P.gate.z - 0.7, P.gate.x1, 6, P.gate.z], (k) => { leaf.position.set(P.gate.x - k * (w - 0.4), Y, P.gate.z - 1.3); }, 1.6);

  clearGround(game, P.gate.x0 - 4, P.gate.z - 2, P.gate.x1 + 4, Z0 + 64.5); // the driveway

  return { group: g, gate, update(dt) { gate.update(dt); } };
}
