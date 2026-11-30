// The Police Station on block (2,15) (adventures/city-map.md): offices with a tower in the north-west, a jail cell
// with bars on their east wall, and a fenced yard that opens onto avenue 3 through a barrier gate with a guard booth.
// The helipad in the south-west corner belongs to the Sky Tour side quest. Always in the world, built once at load.
// Used by Missions 4 and 6 (and 5: the prisoner van leaves from here).
import * as THREE from 'three';
import { reserveBlock, bx, bz, GeoBuf } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';
import { Gate, clearGround, rgb } from './parts.js';

reserveBlock(2, 15); // must run before the World is built (same random numbers, so the rest of the city is unchanged)

const X0 = bx(2), Z0 = bz(15), Y = 0.2; // −200, 388; the block is a raised lot
export const STATION = {
  yard: { x0: X0 + 34, x1: X0 + 59.5, z0: Z0 + 4.5, z1: Z0 + 60 },
  gate: { x: X0 + 59.5, z0: Z0 + 26, z1: Z0 + 38.6, z: Z0 + 32 },     // the barrier, across the driveway onto avenue 3
  van: { x: X0 + 47, z: Z0 + 32, yaw: Math.PI / 2 },                  // parked facing the gate
  car: { x: X0 + 48, z: Z0 + 16, yaw: Math.PI / 2 },                  // the patrol car's bay (Mission 6)
  cell: { x0: X0 + 32, x1: X0 + 39, z0: Z0 + 6, z1: Z0 + 14, doorX0: X0 + 34, doorX1: X0 + 36.4 },
  chief: { x: X0 + 39.5, z: Z0 + 24, yaw: Math.PI / 2 },
  poster: { x: X0 + 32.12, y: 2.4, z: Z0 + 18 },                      // on the wall beside the cell, facing east
};

export function buildPoliceStation(game) {
  const { scene, world } = game, S = STATION;
  const g = new THREE.Group(); g.name = 'policeStation'; scene.add(g);
  const WHITE = rgb(0xf4f6f8), BLUE = rgb(0x0055bf), NAVY = rgb(0x0a3463), GREY = rgb(0xa3a9b2), DARK = rgb(0x4a4f58), GLASS = rgb(0x9fd0f5), LIME = rgb(0xbbe90b), WOOD = rgb(0x8a5a32);
  const buf = new GeoBuf();
  // a box by its corners, offset from the block's corner
  const box = (x0, y0, z0, x1, y1, z1, col, sb = 0.86) => buf.box(X0 + x0, Y + y0, Z0 + z0, X0 + x1, Y + y1, Z0 + z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1, building = false) => world.addCollider(X0 + x0, y0, Z0 + z0, X0 + x1, y1, Z0 + z1, building);

  // ---- offices: ground floor, upper floor, and the tower with the lookout, dish and aerial
  box(4, 0, 4.5, 32, 6, 36, WHITE); box(3.85, 0, 4.35, 32.15, 1, 36.15, BLUE); box(3.6, 6, 4.1, 32.4, 6.5, 36.4, BLUE);
  box(4, 6.5, 5, 25, 11, 29, WHITE); box(3.6, 11, 4.6, 25.4, 11.5, 29.4, BLUE);
  box(8, 11.5, 7, 18, 18.6, 17, BLUE); box(7.6, 18.6, 6.6, 18.4, 21.6, 17.4, GLASS); box(7.2, 21.6, 6.2, 18.8, 22.2, 17.8, NAVY);
  for (const [px, pz] of [[7.6, 6.6], [18.1, 6.6], [7.6, 17.1], [18.1, 17.1]]) box(px, 18.6, pz, px + 0.3, 21.6, pz + 0.3, WHITE);
  box(18, 13, 9, 18.12, 17, 15, GLASS);
  solid(4, 0, 4.5, 32, 6.5, 36, true); solid(4, 6.5, 5, 25, 11.5, 29, true); solid(7.6, 11.5, 6.6, 18.4, 22.2, 17.4, true);
  // the east front: a glass entrance with a blue door, and windows upstairs and to the south
  box(32, 0.6, 22, 32.14, 5.2, 34, GLASS); for (const z of [22, 25.9, 30, 33.8]) box(32, 0.2, z, 32.22, 5.4, z + 0.25, WHITE);
  box(32, 0, 26.9, 32.26, 3.6, 29.3, BLUE); box(32.26, 1.5, 28.8, 32.34, 1.9, 29, LIME);
  for (let k = 0; k < 4; k++) box(25, 7.8, 8 + k * 5.2, 25.12, 10.2, 11.4 + k * 5.2, GLASS);
  for (let k = 0; k < 4; k++) box(7 + k * 6, 2, 36, 10.5 + k * 6, 4.8, 36.12, GLASS);
  // bricks on the roof edge
  for (let k = 0; k < 8; k++) box(26, 6.5, 8 + k * 3.2, 27, 6.8, 9 + k * 3.2, BLUE);

  // ---- the jail cell: three walls of bars against the offices, a bunk inside, and a door that swings out to the south
  const c = { x0: 32, x1: 39, z0: 6, z1: 14, d0: 34, d1: 36.4, h: 3.7 };
  box(c.x0, 0, c.z0, c.x1, 0.06, c.z1, GREY); box(c.x0, c.h, c.z0 - 0.3, c.x1 + 0.3, c.h + 0.4, c.z1 + 0.3, DARK);
  box(c.x0, 0, c.z0 - 0.15, c.x1, c.h, c.z0 + 0.15, GREY);
  const bar = (x, z) => box(x - 0.06, 0, z - 0.06, x + 0.06, c.h, z + 0.06, DARK);
  for (let z = c.z0 + 0.5; z < c.z1; z += 0.6) bar(c.x1, z);
  for (let x = c.x0 + 0.4; x < c.x1; x += 0.6) if (x < c.d0 - 0.1 || x > c.d1 + 0.1) bar(x, c.z1);
  for (const [x, z] of [[c.x1, c.z1], [c.d0, c.z1], [c.d1, c.z1]]) box(x - 0.14, 0, z - 0.14, x + 0.14, c.h, z + 0.14, DARK);
  box(c.x0 + 0.2, 0.5, c.z0 + 1, c.x0 + 1.9, 0.75, c.z0 + 5, WOOD); box(c.x0 + 0.3, 0.75, c.z0 + 1.1, c.x0 + 1.8, 1, c.z0 + 2, WHITE);
  for (const [x, z] of [[0.3, 1.1], [1.6, 1.1], [0.3, 4.7], [1.6, 4.7]]) box(c.x0 + x, 0, c.z0 + z, c.x0 + x + 0.2, 0.5, c.z0 + z + 0.2, DARK);
  solid(c.x0, 0, c.z0 - 0.15, c.x1, 4.2, c.z0 + 0.15); solid(c.x1 - 0.15, 0, c.z0, c.x1 + 0.15, 4.2, c.z1);
  solid(c.x0, 0, c.z1 - 0.15, c.d0, 4.2, c.z1 + 0.15); solid(c.d1, 0, c.z1 - 0.15, c.x1, 4.2, c.z1 + 0.15);

  // ---- the fence round the lot: low and white with blue caps; a gap for the gate and a narrow one for people on foot
  const fence = (x0, z0, x1, z1) => {
    const along = x1 !== x0, len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 3));
    for (const y of [0.5, 0.95]) along ? box(x0, y, z0 - 0.06, x1, y + 0.16, z0 + 0.06, WHITE) : box(x0 - 0.06, y, z0, x0 + 0.06, y + 0.16, z1, WHITE);
    for (let k = 0; k <= n; k++) {
      const px = x0 + ((x1 - x0) * k) / n, pz = z0 + ((z1 - z0) * k) / n;
      box(px - 0.12, 0, pz - 0.12, px + 0.12, 1.25, pz + 0.12, WHITE); box(px - 0.17, 1.25, pz - 0.17, px + 0.17, 1.4, pz + 0.17, BLUE);
    }
    solid(Math.min(x0, x1) - 0.15, 0, Math.min(z0, z1) - 0.15, Math.max(x0, x1) + 0.15, Y + 1.4, Math.max(z0, z1) + 0.15);
  };
  fence(32.4, 4.5, 59.5, 4.5); fence(59.5, 4.5, 59.5, 22.8); fence(59.5, 43, 59.5, 60.4); fence(4, 60.4, 59.5, 60.4); fence(4, 36.4, 4, 60.4);
  // the gate: a post to the north, the guard booth to the south with the boom on it
  box(59, 0, 25.2, 60, 2, 26, BLUE); box(58.9, 2, 25.1, 60.1, 2.25, 26.1, WHITE); solid(59, 0, 25.2, 60, 2.4, 26);
  box(56.3, 0, 39.6, 59.7, 1.2, 43, BLUE); box(56.4, 1.2, 39.7, 59.6, 2.6, 42.9, GLASS); box(56, 2.6, 39.3, 60, 3, 43.3, BLUE);
  for (const [x, z] of [[56.3, 39.6], [59.5, 39.6], [56.3, 42.8], [59.5, 42.8]]) box(x, 1.2, z, x + 0.2, 2.6, z + 0.2, WHITE);
  solid(56.3, 0, 39.6, 59.7, 3.2, 43);

  const mesh = new THREE.Mesh(buf.build(), world.mats.trim); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; g.add(mesh);

  // ---- the yard: asphalt with parking bays and an arrow out of the gate
  const yd = S.yard, W = yd.x1 - yd.x0, D = yd.z1 - yd.z0, PX = 8;
  const [cv, cx] = makeCanvas(Math.round(W * PX), Math.round(D * PX));
  cx.fillStyle = '#59606c'; cx.fillRect(0, 0, cv.width, cv.height);
  for (let i = 0; i < 1800; i++) { cx.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)'; cx.fillRect((i * 97.3) % cv.width, (i * 53.7) % cv.height, 2, 2); }
  const u = (x) => (x - yd.x0) * PX, v = (z) => (z - yd.z0) * PX;
  cx.strokeStyle = '#f4f1e6'; cx.lineWidth = 2.4;
  const line = (x0, z0, x1, z1) => { cx.beginPath(); cx.moveTo(u(x0), v(z0)); cx.lineTo(u(x1), v(z1)); cx.stroke(); };
  for (const z of [S.car.z - 2.6, S.car.z + 2.6, S.van.z - 2.8, S.van.z + 2.8]) line(S.van.x - 4, z, S.van.x + 4, z);
  for (const z of [S.car.z, S.van.z]) line(S.van.x - 4, z - 2.7, S.van.x - 4, z + 2.7);
  cx.fillStyle = '#ffd21f'; cx.beginPath();
  for (const [x, z] of [[53, -0.5], [56, -0.5], [56, -1.4], [58.4, 0], [56, 1.4], [56, 0.5], [53, 0.5]]) cx.lineTo(u(X0 + x), v(S.gate.z + z));
  cx.fill();
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: canvasTex(cv, { repeat: false }) }));
  yard.position.set((yd.x0 + yd.x1) / 2, Y + 0.012, (yd.z0 + yd.z1) / 2); yard.receiveShadow = true; g.add(yard);
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(X0 + 64 - yd.x1, S.gate.z1 - S.gate.z0).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x59606c }));
  drive.position.set((yd.x1 + X0 + 64) / 2, Y + 0.012, (S.gate.z0 + S.gate.z1) / 2); drive.receiveShadow = true; g.add(drive);

  // ---- signs: POLICE over the entrance and on the tower, the badge, and JAIL on the cell
  const sign = (text, w, h, x, y, z, ry, o = {}) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTexture(text, { w: 512, h: Math.round((512 * h) / w), color: '#ffffff', stroke: '#0a3463', bg: '#0055bf', size: 150, italic: false, ...o }) }));
    m.position.set(X0 + x, Y + y, Z0 + z); m.rotation.y = ry; g.add(m); return m;
  };
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.3, 12.4), new THREE.MeshLambertMaterial({ color: 0x0055bf })); board.position.set(X0 + 32.2, Y + 7.7, Z0 + 28); board.castShadow = true; g.add(board);
  sign('POLICE', 12, 2, 32.37, 7.7, 28, Math.PI / 2);
  sign('POLICE', 8, 1.8, 18.14, 12.4, 12, Math.PI / 2);
  sign('JAIL', 2.2, 0.8, 39.34, 3.9, 10, Math.PI / 2, { bg: '#4a4f58', stroke: '#1d1530' });
  const [bc, bg2] = makeCanvas(128, 128);
  bg2.fillStyle = '#ffd21f'; bg2.strokeStyle = '#0a3463'; bg2.lineWidth = 8;
  bg2.beginPath(); bg2.moveTo(64, 8); bg2.quadraticCurveTo(90, 26, 116, 22); bg2.quadraticCurveTo(122, 88, 64, 120); bg2.quadraticCurveTo(6, 88, 12, 22); bg2.quadraticCurveTo(38, 26, 64, 8); bg2.fill(); bg2.stroke();
  bg2.fillStyle = '#0055bf'; bg2.beginPath();
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 13 : 31; bg2.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
  bg2.closePath(); bg2.fill();
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: canvasTex(bc, { repeat: false }), transparent: true }));
  badge.position.set(X0 + 25.15, Y + 9, Z0 + 5.6 + 22.2); badge.rotation.y = Math.PI / 2; g.add(badge);

  // ---- the dish and aerial on the tower, and the blue lamp over the door
  const metal = new THREE.MeshLambertMaterial({ color: 0xc9ced6 });
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.7, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), new THREE.MeshLambertMaterial({ color: 0xc9ced6, side: THREE.DoubleSide }));
  dish.position.set(X0 + 14.6, Y + 23.6, Z0 + 14); dish.rotation.set(2.2, 0.4, 0.5); dish.castShadow = true; g.add(dish);
  const aerial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 6, 6), metal); aerial.position.set(X0 + 10, Y + 25.2, Z0 + 9); g.add(aerial);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), new THREE.MeshBasicMaterial({ color: 0x3da5ff })); lamp.position.set(X0 + 32.6, Y + 4.4, Z0 + 28.1); g.add(lamp);

  // ---- the boom: red and white, on a pivot at the booth
  const [sc, sg] = makeCanvas(256, 16);
  for (let k = 0; k < 8; k++) { sg.fillStyle = k % 2 ? '#ffffff' : '#e8352c'; sg.fillRect(k * 32, 0, 32, 16); }
  const stripes = new THREE.MeshLambertMaterial({ map: canvasTex(sc, { repeat: false }) }), redCap = new THREE.MeshLambertMaterial({ color: 0xe8352c });
  const pivot = new THREE.Group(); pivot.position.set(S.gate.x, Y + 1.1, S.gate.z1 + 0.3); g.add(pivot);
  const len = S.gate.z1 - S.gate.z0 + 0.4;
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, len), [stripes, stripes, redCap, redCap, redCap, redCap]); boom.position.z = -len / 2; boom.castShadow = true; pivot.add(boom);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.5, 0.5), new THREE.MeshLambertMaterial({ color: 0x4a4f58 })); post.position.set(S.gate.x, Y + 0.75, S.gate.z1 + 0.3); g.add(post);
  const barrier = new Gate(world, [S.gate.x - 0.3, 0, S.gate.z0, S.gate.x + 0.3, 1.9, S.gate.z1], (k) => { pivot.rotation.x = k * 1.35; }, 0.9);

  // ---- the cell door, hinged on its west side
  const hinge = new THREE.Group(); hinge.position.set(X0 + c.d0, Y, Z0 + c.z1); g.add(hinge);
  const iron = new THREE.MeshLambertMaterial({ color: 0x4a4f58 });
  const dw = c.d1 - c.d0;
  for (let k = 0; k <= 4; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.4, 0.12), iron); m.position.set(0.15 + (k / 4) * (dw - 0.3), 1.75, 0); m.castShadow = true; hinge.add(m); }
  for (const y of [0.2, 1.75, 3.3]) { const m = new THREE.Mesh(new THREE.BoxGeometry(dw, 0.16, 0.16), iron); m.position.set(dw / 2, y, 0); hinge.add(m); }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.24), new THREE.MeshLambertMaterial({ color: 0xffd21f })); lock.position.set(dw - 0.25, 1.6, 0); hinge.add(lock);
  const cell = new Gate(world, [X0 + c.d0, 0, Z0 + c.z1 - 0.15, X0 + c.d1, 4.2, Z0 + c.z1 + 0.15], (k) => { hinge.rotation.y = -k * 1.9; }, 0.8);

  clearGround(game, S.gate.x - 2, S.gate.z0 - 4, X0 + 64.5, S.gate.z1 + 5); // the driveway and the way in on foot

  return { group: g, barrier, cell, lamp, update(dt) { barrier.update(dt); cell.update(dt); } };
}
