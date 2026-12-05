// Fire Station 1 on block (1,11) (adventures/city-map.md): a red-brick hall with two big roll-up doors on the east face
// (onto avenue 2), a red button between them that opens and shuts both, an alarm bell, a training tower in the
// north-west corner and a hydrant on the pavement. The fire truck waits inside, behind the north door.
// Always in the world, built once at load (Mission 8's decorate). Mission 7 delivers a box to FIRE_STATION.door.
import * as THREE from 'three';
import { reserveBlock, ax, bx, bz, GeoBuf } from '../../world.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';
import { Gate, clearGround, rgb } from './parts.js';

reserveBlock(1, 11); // the block's usual buildings make way (same random numbers, so the rest of the city is unchanged)

const X0 = bx(1), Z0 = bz(11), Y = 0.2; // block corner (−284, 52), pavement height
const WALL_X = X0 + 61;                 // the outside of the east wall (−223)
export const FIRE_STATION = {
  stop: { x: ax(2) + 8.4, z: Z0 + 32, yaw: Math.PI },          // avenue 2's northbound kerb outside (−201.6, 84)
  door: { x: WALL_X + 1, z: Z0 + 56 },                         // the people door, on foot (−222, 108)
  doors: [{ z: Z0 + 20, w: 6, h: 5.4 }, { z: Z0 + 44, w: 6, h: 5.4 }], // the two roll-up doors (z 72 and 96)
  button: { x: WALL_X + 0.9, z: Z0 + 32 },                     // where you stand to press the red button (−222.1, 84)
  bell: { x: WALL_X + 0.7, y: Y + 6.3, z: Z0 + 32 },
  truck: { x: X0 + 48, z: Z0 + 20, yaw: Math.PI / 2 },         // the fire truck's spot inside, nose to the north door (−236, 72)
  apron: { x: ax(2) - 4.6, z: Z0 + 20 },                       // on avenue 2, right outside the north door
  hydrant: { x: X0 + 63.2, z: Z0 + 8 },                        // on the pavement by the north-east corner (−220.8, 60)
  captain: { x: WALL_X + 1.6, z: Z0 + 28.5 },                  // Captain Blaze stands by the button
  wallX: WALL_X,
};

// A fire hydrant, a little bigger than the street ones so children spot it. Stands on y, front towards +z.
export function buildHydrant(x, z, y = Y) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const red = new THREE.MeshLambertMaterial({ color: 0xe23a2e }), chrome = new THREE.MeshLambertMaterial({ color: 0xd9dde2 }), dark = new THREE.MeshLambertMaterial({ color: 0x4a4f58 });
  const add = (geo, mat, px, py, pz, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.rotation.set(rx, 0, rz); m.castShadow = true; g.add(m); return m; };
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 10), dark, 0, 0.05, 0);
  add(new THREE.CylinderGeometry(0.2, 0.25, 0.8, 10), red, 0, 0.5, 0);
  add(new THREE.CylinderGeometry(0.27, 0.27, 0.1, 10), red, 0, 0.88, 0);
  add(new THREE.SphereGeometry(0.21, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), red, 0, 0.92, 0);
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 6), chrome, 0, 1.17, 0);
  add(new THREE.CylinderGeometry(0.09, 0.09, 0.66, 8), chrome, 0, 0.56, 0, 0, Math.PI / 2);
  add(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 8), chrome, 0, 0.56, 0.2, Math.PI / 2, 0);
  return g;
}

// light bricks with darker mortar; tinted red (or anything) by the vertex colours
function brickTexture() {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#e9e3dc'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff';
  for (let r = 0; r < 8; r++) for (let k = -1; k < 4; k++) g.fillRect(k * 64 + (r % 2 ? 32 : 0) + 3, r * 32 + 3, 58, 26);
  const t = canvasTex(c); t.repeat.set(0.5, 0.5); return t;
}

export function buildFireStation(game) {
  const { scene, world } = game, F = FIRE_STATION;
  const g = new THREE.Group(); g.name = 'fireStation'; scene.add(g);
  const BRICK = rgb(0xc23a2a), DARK = rgb(0x3a3f4c), CONC = rgb(0xc4c1b8), FLOOR = rgb(0x9fa3a8), WHITE = rgb(0xf4f4f0), YEL = rgb(0xf2cd37), GLASS = rgb(0x9fd8f5), TRIM = rgb(0x8f2a1e);
  const bricks = new GeoBuf(), trim = new GeoBuf();
  const box = (buf, x0, y0, z0, x1, y1, z1, col, sb = 0.86) => buf.box(X0 + x0, Y + y0, Z0 + z0, X0 + x1, Y + y1, Z0 + z1, col, sb);
  const solid = (x0, y0, z0, x1, y1, z1) => world.addCollider(X0 + x0, y0, Z0 + z0, X0 + x1, y1, Z0 + z1, true);
  const ceil = (buf, x0, z0, x1, z1, y, col) => buf.quad([X0 + x0, Y + y, Z0 + z0], [X0 + x1, Y + y, Z0 + z0], [X0 + x1, Y + y, Z0 + z1], [X0 + x0, Y + y, Z0 + z1], 0, -1, 0, 0, 0, 1, 1, col);

  // ---- the hall: hollow, with door openings in the east wall (local x 21..61, z 8..60, 10 m high)
  const H = 10, E0 = 60.2, E1 = 61;
  box(bricks, 21, 0, 8, 21.8, H, 60, BRICK); solid(21, 0, 8, 21.8, H, 60);          // west wall
  box(bricks, 21, 0, 8, 61, H, 8.8, BRICK); solid(21, 0, 8, 61, H, 8.8);            // north wall
  box(bricks, 21, 0, 59.2, 61, H, 60, BRICK); solid(21, 0, 59.2, 61, H, 60);        // south wall
  const d1 = F.doors[0].z - Z0, d2 = F.doors[1].z - Z0, hw = F.doors[0].w / 2, dh = F.doors[0].h, pd = F.door.z - Z0;
  for (const [z0, z1] of [[8.8, d1 - hw], [d1 + hw, d2 - hw], [d2 + hw, pd - 0.8], [pd + 0.8, 59.2]]) { box(bricks, E0, 0, z0, E1, H, z1, BRICK); solid(E0, 0, z0, E1, H, z1); }
  for (const dz of [d1, d2]) { box(bricks, E0, dh, dz - hw, E1, H, dz + hw, BRICK); solid(E0, dh, dz - hw, E1, H, dz + hw); }
  box(bricks, E0, 2.6, pd - 0.8, E1, H, pd + 0.8, BRICK); solid(E0, 2.6, pd - 0.8, E1, H, pd + 0.8);
  box(trim, 20.6, H, 7.6, 61.4, H + 0.7, 60.4, TRIM); solid(21, H, 8, 61, H + 0.7, 60); // roof
  ceil(trim, 21.8, 8.8, 60.2, 59.2, H - 0.01, rgb(0x6a6e78));
  trim.flat(X0 + 21.8, Z0 + 8.8, X0 + 60.2, Z0 + 59.2, Y + 0.012, 0, 0, 1, 1, FLOOR);  // the bay floor
  for (const dz of [d1, d2]) for (const s of [-1, 1]) trim.flat(X0 + 28, Z0 + dz + s * 3.6 - 0.12, X0 + 60, Z0 + dz + s * 3.6 + 0.12, Y + 0.02, 0, 0, 1, 1, YEL); // bay lines
  for (const dz of [d1, d2]) for (const y of [0, dh - 0.3]) box(trim, E1, y, dz - hw - 0.3, E1 + 0.2, y + 0.3, dz + hw + 0.3, WHITE); // door frames
  for (const dz of [d1, d2]) for (const s of [-1, 1]) box(trim, E1, 0, dz + s * (hw + 0.15) - 0.15, E1 + 0.2, dh, dz + s * (hw + 0.15) + 0.15, WHITE);
  box(trim, E1, 0, pd - 0.7, E1 + 0.06, 2.5, pd + 0.7, rgb(0x2c5fd6));                 // the people door
  for (const [z0, z1] of [[12, 15], [27, 31], [33, 37], [51, 54]]) box(trim, E1, 3.4, z0, E1 + 0.06, 5.2, z1, GLASS); // windows
  for (let k = 0; k < 6; k++) box(trim, E1, 7.0, 10 + k * 8.4, E1 + 0.06, 8.6, 14 + k * 8.4, GLASS);
  // inside: hose reels, lockers and helmets on the west wall
  for (let k = 0; k < 5; k++) { box(trim, 21.8, 1.2, 14 + k * 9, 22.6, 2.4, 16 + k * 9, rgb(0xe8352c)); box(trim, 21.8, 0, 18 + k * 9, 22.4, 2.2, 21 + k * 9, rgb(0x6c7a8a)); }

  // ---- the training tower and the office
  box(bricks, 3, 0, 4, 15, 24, 16, BRICK); solid(3, 0, 4, 15, 24.6, 16);
  box(trim, 2.6, 24, 3.6, 15.4, 24.6, 16.4, TRIM);
  for (let f = 0; f < 5; f++) for (const z of [6.5, 11.5]) box(trim, 15, 3 + f * 4.4, z - 1, 15.06, 4.8 + f * 4.4, z + 1, DARK);
  box(bricks, 4, 0, 40, 19, 6.5, 59, BRICK); solid(4, 0, 40, 19, 7.1, 59);
  box(trim, 3.6, 6.5, 39.6, 19.4, 7.1, 59.4, TRIM);
  for (const z of [44, 50, 55]) box(trim, 19, 2.6, z - 1.2, 19.06, 4.6, z + 1.2, GLASS);
  // the yard between them
  trim.flat(X0 + 3, Z0 + 18, X0 + 21, Z0 + 38, Y + 0.012, 0, 0, 1, 1, CONC);
  // the apron in front of the doors, with yellow stripes
  for (const dz of [d1, d2]) trim.flat(X0 + 61, Z0 + dz - hw, X0 + 64, Z0 + dz + hw, Y + 0.012, 0, 0, 1, 1, CONC);
  for (const dz of [d1, d2]) for (let k = 0; k < 4; k++) trim.flat(X0 + 61.2 + k * 0.7, Z0 + dz - hw, X0 + 61.5 + k * 0.7, Z0 + dz + hw, Y + 0.02, 0, 0, 1, 1, YEL);

  const brickMat = new THREE.MeshLambertMaterial({ map: brickTexture(), vertexColors: true });
  for (const [buf, mat] of [[bricks, brickMat], [trim, world.mats.trim]]) {
    const m = new THREE.Mesh(buf.build(), mat); m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m);
  }

  // ---- signs: FIRE STATION 1 over the doors, a big 1 on the tower
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(22, 2.2), new THREE.MeshBasicMaterial({ map: textTexture('FIRE STATION 1', { w: 1024, h: 104, color: '#ffffff', stroke: '#1d1530', bg: '#c23a2a', size: 82, italic: false }) }));
  sign.position.set(WALL_X + 0.08, Y + 8.6 - 0.8, Z0 + 32); sign.rotation.y = Math.PI / 2; g.add(sign);
  const one = new THREE.Mesh(new THREE.CircleGeometry(2.4, 28), new THREE.MeshBasicMaterial({ map: textTexture('1', { w: 256, h: 256, color: '#c23a2a', stroke: '#ffffff', bg: '#ffffff', size: 210, italic: false }) }));
  one.position.set(X0 + 15.06, Y + 20, Z0 + 10); one.rotation.y = Math.PI / 2; g.add(one);

  // ---- the roll-up doors: white-and-red slats that roll up into a drum at the top
  const slatW = new THREE.MeshLambertMaterial({ color: 0xf4f4f0 }), slatR = new THREE.MeshLambertMaterial({ color: 0xe8352c }), drum = new THREE.MeshLambertMaterial({ color: 0x5d636d });
  const doors = F.doors.map((d) => {
    const top = new THREE.Group(); top.position.set(X0 + 60.6, Y + d.h, d.z); g.add(top);
    const panel = new THREE.Group(); top.add(panel);
    const n = 9;
    for (let k = 0; k < n; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.16, d.h / n - 0.04, d.w), k % 2 ? slatR : slatW); s.position.y = -(k + 0.5) * (d.h / n); s.castShadow = true; panel.add(s); }
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, d.w * 0.8), new THREE.MeshLambertMaterial({ color: 0x9fd8f5 })); win.position.y = -d.h * 0.35; panel.add(win);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, d.w, 12).rotateX(Math.PI / 2), drum); roll.position.set(-0.4, 0.1, 0); top.add(roll);
    return new Gate(world, [X0 + E0, 0, d.z - d.w / 2, X0 + E1, Y + d.h, d.z + d.w / 2], (k) => { panel.scale.y = Math.max(0.04, 1 - k); }, 1.4);
  });

  // ---- the red button on the wall between the doors, and the bell above it
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.7, 0.5), new THREE.MeshLambertMaterial({ color: 0xffd21f })); plate.position.set(WALL_X + 0.05, Y + 1.3, F.button.z); g.add(plate);
  const btnMat = new THREE.MeshBasicMaterial({ color: 0xe8352c });
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 14).rotateZ(Math.PI / 2), btnMat); btn.position.set(WALL_X + 0.14, Y + 1.36, F.button.z); g.add(btn);
  const bell = new THREE.Group(); bell.position.set(F.bell.x, F.bell.y, F.bell.z); g.add(bell);
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc21f, metalness: 0.6, roughness: 0.3 });
  const cup = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), gold); cup.material.side = THREE.DoubleSide; cup.position.y = -0.1; bell.add(cup);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.1), new THREE.MeshLambertMaterial({ color: 0x3a3f4c })); arm.position.set(-0.3, 0.5, 0); bell.add(arm);

  // ---- the hydrant on the corner
  g.add(buildHydrant(F.hydrant.x, F.hydrant.z));

  clearGround(game, WALL_X - 0.2, Z0 + 4, X0 + 64.2, Z0 + 60); // the apron, the doors and the hydrant stay clear

  let ring = 0;
  return {
    group: g, doors, bell,
    get isOpen() { return doors[0].isOpen; },
    open() { for (const d of doors) d.open(); },
    close() { for (const d of doors) d.close(); },
    snap(open) { for (const d of doors) d.snap(open); },
    press() { btn.position.x = WALL_X + 0.08; this.pressT = 0.25; if (this.isOpen) this.close(); else this.open(); },
    ring(secs = 1.2) { ring = Math.max(ring, secs); },   // shake the bell
    get ringing() { return ring > 0; },
    update(dt) {
      for (const d of doors) d.update(dt);
      if (this.pressT > 0 && (this.pressT -= dt) <= 0) btn.position.x = WALL_X + 0.14;
      if (ring > 0) { ring -= dt; bell.rotation.x = Math.sin(ring * 40) * 0.35 * Math.min(1, ring * 3); } else bell.rotation.x = 0;
    },
  };
}
