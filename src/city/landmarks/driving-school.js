// Brick City Driving School on block (3,10), just west of the start building (adventures/city-map.md).
// A small office in the north-west corner and a fenced practice yard with painted lanes, a gate onto street 11
// and its own little traffic light, which Mission 1 switches by hand. Always in the world, built once at load.
import * as THREE from 'three';
import { reserveBlock, bx, bz } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';

reserveBlock(3, 10); // the block's usual buildings make way for the school (same random numbers, so the rest of the city is unchanged)

const X0 = bx(3), Z0 = bz(10); // -116, -32
// the yard inside the fence, the gate in its south side, and the lane the lessons use (all world coordinates)
export const SCHOOL = {
  yard: { x0: X0 + 4, x1: X0 + 60, z0: Z0 + 4, z1: Z0 + 60 },  // x -112..-56, z -28..28
  gate: { x0: X0 + 46, x1: X0 + 58, z: Z0 + 60 },               // x -70..-58 on the south fence
  laneX: X0 + 52,                                               // -64: the east lane, north to south
  office: { x0: X0 + 6, x1: X0 + 26, z0: Z0 + 6, z1: Z0 + 22 },
  light: { x: X0 + 59.1, z: Z0 + 54.6 },                        // the yard light, east of the lane, facing north
  stopZ: Z0 + 54.5,                                             // its white stop line
};

const Y = 0.2; // pavement height: the whole block is a raised lot

export function buildDrivingSchool(scene, world) {
  const g = new THREE.Group(); g.name = 'drivingSchool'; scene.add(g);
  const add = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  const { yard, gate, office } = SCHOOL;

  // ---- yard surface: asphalt with the lesson lane, parking bays and a big painted L
  const W = yard.x1 - yard.x0, D = yard.z1 - yard.z0, PX = 512 / W;
  const [c, cx] = makeCanvas(512, 512);
  cx.fillStyle = '#5a606b'; cx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { cx.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)'; cx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2); }
  const u = (x) => (x - yard.x0) * PX, v = (z) => (z - yard.z0) * PX;
  cx.strokeStyle = '#f4f1e6'; cx.lineWidth = 0.35 * PX;
  const line = (x0, z0, x1, z1, dash) => { cx.setLineDash(dash ? [2 * PX, 1.6 * PX] : []); cx.beginPath(); cx.moveTo(u(x0), v(z0)); cx.lineTo(u(x1), v(z1)); cx.stroke(); };
  line(gate.x0, yard.z0 + 2, gate.x0, yard.z1, false); line(gate.x1, yard.z0 + 2, gate.x1, yard.z1, false); // the lane edges
  line(SCHOOL.laneX, yard.z0 + 3, SCHOOL.laneX, yard.z1 - 8, true);
  for (let k = 0; k <= 4; k++) line(yard.x0 + 4 + k * 6, office.z1 + 6, yard.x0 + 4 + k * 6, office.z1 + 14, false); // parking bays
  line(yard.x0 + 4, office.z1 + 14, yard.x0 + 28, office.z1 + 14, false);
  cx.setLineDash([]);
  cx.save(); cx.translate(u(yard.x0 + 18), v(yard.z0 + 44)); cx.rotate(-0.08);
  cx.fillStyle = '#ffffff'; cx.fillRect(-8 * PX, -8 * PX, 16 * PX, 16 * PX);
  cx.fillStyle = '#e8352c'; cx.fillRect(-4.5 * PX, -6 * PX, 3 * PX, 12 * PX); cx.fillRect(-4.5 * PX, 3 * PX, 9 * PX, 3 * PX);
  cx.restore();
  const yardMat = new THREE.MeshLambertMaterial({ map: canvasTex(c, { repeat: false }) });
  const surf = add(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), yardMat, (yard.x0 + yard.x1) / 2, Y + 0.012, (yard.z0 + yard.z1) / 2, false);
  surf.renderOrder = 1;
  // the stop line for the yard light, across the lane
  add(new THREE.PlaneGeometry(gate.x1 - gate.x0, 0.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff }), (gate.x0 + gate.x1) / 2, Y + 0.02, SCHOOL.stopZ, false);

  // ---- low white fence with red caps, a gap for the gate
  const white = new THREE.MeshLambertMaterial({ color: 0xf6f4ee }), red = new THREE.MeshLambertMaterial({ color: 0xe8352c });
  const fence = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), along = x1 !== x0;
    const cxm = (x0 + x1) / 2, czm = (z0 + z1) / 2;
    for (const yy of [0.55, 0.95]) add(new THREE.BoxGeometry(along ? len : 0.12, 0.14, along ? 0.12 : len), white, cxm, Y + yy, czm, false);
    const n = Math.max(1, Math.round(len / 2.5));
    for (let k = 0; k <= n; k++) {
      const t = k / n, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t;
      add(new THREE.BoxGeometry(0.2, 1.15, 0.2), white, px, Y + 0.58, pz, false);
      add(new THREE.BoxGeometry(0.26, 0.12, 0.26), red, px, Y + 1.2, pz, false);
    }
    world.addCollider(Math.min(x0, x1) - 0.15, 0, Math.min(z0, z1) - 0.15, Math.max(x0, x1) + 0.15, Y + 1.25, Math.max(z0, z1) + 0.15);
  };
  fence(yard.x0, yard.z0, yard.x1, yard.z0); fence(yard.x0, yard.z0, yard.x0, yard.z1); fence(yard.x1, yard.z0, yard.x1, yard.z1);
  fence(yard.x0, yard.z1, gate.x0, yard.z1); fence(gate.x1, yard.z1, yard.x1, yard.z1);
  for (const gx of [gate.x0, gate.x1]) add(new THREE.BoxGeometry(0.5, 2.4, 0.5), red, gx, Y + 1.2, yard.z1, true); // gate posts

  // ---- the office: two floors, windows, a door, and the sign on the roof
  const ow = office.x1 - office.x0, od = office.z1 - office.z0, oh = 7.2, ocx = (office.x0 + office.x1) / 2, ocz = (office.z0 + office.z1) / 2;
  const [fc, fg] = makeCanvas(256, 128);
  fg.fillStyle = '#f6e7c8'; fg.fillRect(0, 0, 256, 128);
  fg.fillStyle = '#e8352c'; fg.fillRect(0, 60, 256, 6);
  for (let k = 0; k < 5; k++) { const wx = 14 + k * 48; for (const wy of [14, 78]) { fg.fillStyle = '#1d1530'; fg.fillRect(wx - 2, wy - 2, 32, 34); fg.fillStyle = '#9fd0f5'; fg.fillRect(wx, wy, 28, 30); fg.fillStyle = 'rgba(255,255,255,0.45)'; fg.fillRect(wx + 3, wy + 3, 6, 24); } }
  fg.fillStyle = '#2c7be8'; fg.fillRect(110, 78, 36, 50); fg.fillStyle = '#ffe14d'; fg.fillRect(138, 102, 4, 4); // the door, on the south face
  const facade = canvasTex(fc, { repeat: false });
  const plain = new THREE.MeshLambertMaterial({ color: 0xf6e7c8 });
  const front = new THREE.MeshLambertMaterial({ map: facade });
  add(new THREE.BoxGeometry(ow, oh, od), [plain, plain, plain, plain, front, plain], ocx, Y + oh / 2, ocz);
  add(new THREE.BoxGeometry(ow + 0.8, 0.5, od + 0.8), red, ocx, Y + oh + 0.25, ocz);
  world.addCollider(office.x0, 0, office.z0, office.x1, Y + oh + 0.5, office.z1, true);
  const sign = new THREE.Group(); sign.position.set(ocx, Y + oh + 0.5, office.z1 - 1); g.add(sign);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), new THREE.MeshBasicMaterial({ map: textTexture('DRIVING SCHOOL', { w: 1024, h: 230, color: '#ffffff', stroke: '#1d1530', bg: '#2c7be8', size: 160 }) }));
  board.position.set(1.6, 2.3, 0); sign.add(board);
  const lBoard = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: textTexture('L', { w: 256, h: 256, color: '#e8352c', stroke: '#ffffff', bg: '#ffffff', size: 230, italic: false }) }));
  lBoard.position.set(-7.4, 2.3, 0.01); sign.add(lBoard);
  for (const sx of [-5, 6]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.8, 0.25), red); leg.position.set(sx, 0.4, 0); sign.add(leg); }

  // ---- a big L sign by the gate, so the school is easy to spot from the street
  add(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 8), red, gate.x0 - 3, Y + 2.2, yard.z1 - 1.2, true);
  const gateL = add(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ map: lBoard.material.map, side: THREE.DoubleSide }), gate.x0 - 3, Y + 4.6, yard.z1 - 1.2, false);
  gateL.rotation.y = 0;

  // ---- the yard's own traffic light, facing cars coming south down the lane
  const L = SCHOOL.light, dark = new THREE.MeshLambertMaterial({ color: 0x20242e });
  add(new THREE.CylinderGeometry(0.1, 0.12, 3.2, 8), dark, L.x, Y + 1.6, L.z, true);
  add(new THREE.BoxGeometry(0.7, 1.9, 0.5), dark, L.x, Y + 3.9, L.z, true);
  const COL = { R: 0xff3b30, Y: 0xffc21f, G: 0x35e06a }, lamps = {};
  ['R', 'Y', 'G'].forEach((k, i) => {
    const m = new THREE.MeshBasicMaterial({ color: COL[k] });
    lamps[k] = m;
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), m); s.position.set(L.x, Y + 4.5 - i * 0.58, L.z - 0.27); g.add(s);
  });
  const light = {
    state: null,
    set(st) { this.state = st; for (const k in lamps) lamps[k].color.set(COL[k]).multiplyScalar(k === st ? 1 : 0.15); },
  };
  light.set('G');

  return { group: g, light };
}
