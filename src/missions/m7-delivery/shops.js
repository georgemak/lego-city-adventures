// Where Special Delivery's boxes go (adventures/city-map.md). Two places are always in the city, built at load:
//   - the Tiny Bricks Toy Shop: a shop front with a roller shutter across the alley mouth on the north face of (5,13);
//   - the building site on (7,16): a fence with a barrier arm, sand, a little excavator, a half-built house and a crane.
// The rest exists only while the mission runs (MissionProps): the car wash shop's open side door, a stand-in door for
// the fire station (REQUEST: the Fire Station landmark's own door, see index.js), and the green drop rings.
import * as THREE from 'three';
import { reserveBlock, ax, sz, bx, bz, GeoBuf } from '../../world.js';
import { Gate, clearGround, rgb } from '../../city/landmarks/parts.js';
import { makeCanvas, canvasTex, textTexture } from '../../textures.js';
import { groundRing } from '../sq-kit/bits.js';

reserveBlock(7, 16); // the building site: must run before the World is built

const Y = 0.2;

// ---------------------------------------------------------------- the places
const TZ = bz(13) + 3.5;  // 223.5: the toy shop's front, flush with the shop next door
export const TOY = {
  bay: { x: 78, z: sz(13) + 8.4, yaw: Math.PI / 2 },        // street 13's eastbound kerb, the shelves just short of the door
  door: { x: 84, z: TZ, x0: 82.6, x1: 85.4 },
  spot: { x: 84, z: TZ - 1.0 },                              // stand here and hold Action: the shutter goes up
  ring: { x: 84, z: TZ + 2.7, y: Y },
  keeper: { x: 80.2, z: TZ + 2.3 },
  inside: { x0: 74, z0: TZ, x1: 85.5, z1: TZ + 9 },
};
const SX = bx(7), SZ = bz(16);   // 220, 472
export const SITE = {
  bay: { x: 252, z: sz(16) + 8.4, yaw: Math.PI / 2 },
  gate: { x: 252, z: SZ + 3, x0: 248.6, x1: 255.4 },
  button: { x: 247.2, z: SZ + 1.7 },                         // the green button on a post, left of the gate
  ring: { x: 257, z: SZ + 17.4, y: Y },
  keeper: { x: 259.4, z: SZ + 18.2 },
  sand: { x0: 246, z0: SZ + 4.5, x1: 262, z1: SZ + 15.5 },
  inside: { x0: SX + 3, z0: SZ + 3, x1: SX + 61, z1: SZ + 61 },
};
export const CARWASH = {
  bay: { x: ax(6) - 8.4, z: 1.2, yaw: 0 },                   // avenue 6's southbound kerb, beside the car wash shop
  door: { x: 112, z: 4 },
  ring: { x: 113.7, z: 4, y: Y },
  keeper: { x: 112.8, z: 6.1 },
  mascot: { x: 114.6, z: 7.3 },
};
export const FIRE = {
  bay: { x: ax(2) - 8.4, z: 91, yaw: 0 },                    // avenue 2's southbound kerb, just north of the second bay door
  door: { x: -223.5, z: 96, z0: 93.25, z1: 98.75, h: 4.6 },
  button: { x: -222.7, z: 99.8 },                           // on a post just south of the door
  ring: { x: -221.7, z: 96, y: Y },
  keeper: { x: -222.3, z: 101.4 },
  crate: { x: -221.5, z: 102.8 },
};

const BLACK = rgb(0x1d1530), WHITE = rgb(0xf8f8f4);
function mesh(buf, world) { const m = new THREE.Mesh(buf.build(), world.mats.trim); m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; return m; }
function plane(w, h, tex, x, y, z, ry, parent) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex, transparent: true }));
  m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m;
}

// ---------------------------------------------------------------- the toy shop
function toyWindow() {
  const [c, g] = makeCanvas(512, 256);
  const sky = g.createLinearGradient(0, 0, 0, 256); sky.addColorStop(0, '#c9ecff'); sky.addColorStop(1, '#fff3c4');
  g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#e8352c'; g.fillRect(0, 200, 512, 56);
  g.font = '86px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['🧸', '🚀', '🏎️', '🎈', '🪀'].forEach((e, i) => g.fillText(e, 52 + i * 102, i % 2 ? 150 : 120));
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 246); g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 256); g.stroke();
  return canvasTex(c, { repeat: false });
}
function stripes(a, b, n = 8) {
  const [c, g] = makeCanvas(256, 64);
  for (let k = 0; k < n; k++) { g.fillStyle = k % 2 ? b : a; g.fillRect((k * 256) / n, 0, 256 / n + 1, 64); }
  g.fillStyle = a; for (let k = 0; k < n; k++) { g.beginPath(); g.arc((k + 0.5) * (256 / n), 50, 256 / n / 2, 0, Math.PI); g.fill(); }
  return canvasTex(c, { repeat: false });
}
function shutterTexture() {
  const [c, g] = makeCanvas(128, 128);
  g.fillStyle = '#c9ced6'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 10) { g.fillStyle = '#9aa2ad'; g.fillRect(0, y, 128, 3); }
  g.fillStyle = '#e8352c'; g.fillRect(0, 118, 128, 10);
  return canvasTex(c, { repeat: false });
}

function buildToyShop(game) {
  const { scene, world } = game, g = new THREE.Group(); g.name = 'toyShop'; scene.add(g);
  const buf = new GeoBuf(), H = 4.4, D = TOY.door, x0 = TOY.inside.x0;
  const RED = rgb(0xe8352c), YEL = rgb(0xffd21f), BLUE = rgb(0x2c7be8), FLOOR = rgb(0xf2e6c8), WOOD = rgb(0xb7864a);
  const box = (a, b, c, d, e, f, col, sb = 0.86) => buf.box(a, Y + b, c, d, Y + e, f, col, sb);
  const solid = (a, b, c, d, e, f) => world.addCollider(a, b, c, d, Y + e, f, true);
  // the front wall with the door gap, the side wall, the back of the alley, the roof
  box(x0, 0, TZ, D.x0, H, TZ + 0.3, YEL); solid(x0, 0, TZ, D.x0, H, TZ + 0.3);
  box(D.x0, 3.4, TZ, D.x1, H, TZ + 0.3, YEL);
  box(x0, 0, TZ, x0 + 0.3, H, TZ + 3, YEL); solid(x0, 0, TZ, x0 + 0.3, H, TZ + 3);
  box(82.5, 0, TOY.inside.z1 - 0.3, 85.5, H, TOY.inside.z1, YEL); solid(82.5, 0, TOY.inside.z1 - 0.3, 85.5, H, TOY.inside.z1);
  box(x0 - 0.2, H, TZ - 0.4, D.x1 + 0.2, H + 0.3, TZ + 3.2, RED); box(82.5, H, TZ + 3, 85.5, H + 0.3, TOY.inside.z1, RED);
  buf.flat(x0 + 0.3, TZ + 0.3, 85.5, TOY.inside.z1 - 0.3, Y + 0.015, 0, 0, 1, 1, FLOOR);
  for (const x of [D.x0 - 0.15, D.x1]) box(x, 0, TZ - 0.1, x + 0.15, 3.5, TZ + 0.35, BLUE); // the door frame
  // the counter, and shelves of toys behind it
  box(75.4, 0, TZ + 1.4, 78.8, 1.05, TZ + 2.6, WOOD); solid(75.4, 0, TZ + 1.4, 78.8, 1.05, TZ + 2.6);
  box(75.2, 1.05, TZ + 1.3, 79, 1.15, TZ + 2.7, RED);
  for (const y of [1.2, 2.1, 3.0]) box(x0 + 0.3, y, TZ + 2.7, 82.4, y + 0.1, TZ + 3, WOOD);
  const toys = [RED, YEL, BLUE, rgb(0x35b85a), rgb(0xff7eb6), rgb(0x8a4be8)];
  for (let k = 0; k < 18; k++) { const x = x0 + 0.7 + (k % 6) * 1.25, y = [1.3, 2.2, 3.1][(k / 6) | 0]; box(x, y, TZ + 2.75, x + 0.5, y + 0.45, TZ + 2.98, toys[(k * 5) % 6], 1); }
  g.add(mesh(buf, world));
  // display window, awning and sign, all facing the street
  plane(D.x0 - x0 - 1.4, 2.2, toyWindow(), (x0 + D.x0) / 2, Y + 1.7, TZ - 0.02, Math.PI, g);
  const awn = plane(D.x1 - x0 + 0.4, 1.1, stripes('#e8352c', '#ffffff'), (x0 + D.x1) / 2, Y + 3.75, TZ - 0.5, Math.PI, g);
  awn.rotation.order = 'YXZ'; awn.rotation.x = -0.75; awn.material.side = THREE.DoubleSide; // sloping down and out over the window
  const name = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 1.15), new THREE.MeshBasicMaterial({ map: textTexture('TINY BRICKS TOYS', { w: 1024, h: 124, color: '#ffd21f', stroke: '#1d1530', bg: '#2c7be8', size: 88, italic: false }) }));
  name.position.set((x0 + D.x1) / 2, Y + H + 0.85, TZ - 0.42); name.rotation.y = Math.PI; g.add(name);
  const back = new THREE.Mesh(new THREE.BoxGeometry(9.7, 1.3, 0.12), new THREE.MeshLambertMaterial({ color: 0x1d1530 })); back.position.set(name.position.x, name.position.y, TZ - 0.33); g.add(back);
  // the roller shutter: a ribbed panel that rolls up into a drum over the door
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(D.x1 - D.x0, 3.2), new THREE.MeshLambertMaterial({ map: shutterTexture(), side: THREE.DoubleSide }));
  sh.rotation.y = Math.PI; g.add(sh);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, D.x1 - D.x0 + 0.2, 12), new THREE.MeshLambertMaterial({ color: 0x9aa2ad }));
  drum.rotation.z = Math.PI / 2; drum.position.set(D.x, Y + 3.62, TZ - 0.15); g.add(drum);
  const shutter = new Gate(world, [D.x0, 0, TZ - 0.05, D.x1, Y + 3.4, TZ + 0.3], (k) => {
    const h = 3.2 * (1 - k) + 0.02; sh.scale.y = h / 3.2; sh.position.set(D.x, Y + 3.4 - h / 2, TZ - 0.06); sh.visible = k < 0.99;
  }, 1.2);
  clearGround(game, 74, sz(13) + 4, 94, TZ + 3); // the bay, the pavement in front of the shop and the strip inside
  return { group: g, shutter, update(dt) { shutter.update(dt); } };
}

// ---------------------------------------------------------------- the building site
function hazard() {
  const [c, g] = makeCanvas(256, 32);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#e8352c';
  for (let x = -32; x < 256; x += 64) { g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 32, 0); g.lineTo(x + 64, 0); g.lineTo(x + 32, 32); g.fill(); }
  return canvasTex(c, { repeat: false });
}

function buildSite(game) {
  const { scene, world } = game, g = new THREE.Group(); g.name = 'buildingSite'; scene.add(g);
  const buf = new GeoBuf(), I = SITE.inside, G = SITE.gate;
  const FENCE = rgb(0x2c7be8), POST = rgb(0xdfe3e8), SAND = rgb(0xe9cf8a), DIRT = rgb(0xa98c66), CONC = rgb(0xc4c2bc), YEL = rgb(0xffc21f),
    ORANGE = rgb(0xfe8a18), HUT = rgb(0x35b85a), GLASS = rgb(0x9fd8f5), BRICK = rgb(0xd63a26), GREY = rgb(0x6b7280), WOOD = rgb(0xb7864a);
  const box = (a, b, c, d, e, f, col, sb = 0.86) => buf.box(a, Y + b, c, d, Y + e, f, col, sb);
  const solid = (a, b, c, d, e, f, building = false) => world.addCollider(a, b, c, d, Y + e, f, building);
  // dirt and sand on the ground
  buf.flat(I.x0, I.z0, I.x1, I.z1, Y + 0.01, 0, 0, 1, 1, DIRT);
  buf.flat(SITE.sand.x0, SITE.sand.z0, SITE.sand.x1, SITE.sand.z1, Y + 0.02, 0, 0, 1, 1, SAND);
  // the fence: blue boards on white posts, 2 m tall, with the gate gap on the street side
  const fence = (x0, z0, x1, z1) => {
    const along = z0 === z1;
    if (along) box(x0, 0, z0 - 0.06, x1, 2, z0 + 0.06, FENCE); else box(x0 - 0.06, 0, z0, x0 + 0.06, 2, z1, FENCE);
    const n = Math.round((along ? x1 - x0 : z1 - z0) / 3);
    for (let k = 0; k <= n; k++) { const x = along ? x0 + ((x1 - x0) * k) / n : x0, z = along ? z0 : z0 + ((z1 - z0) * k) / n; box(x - 0.1, 0, z - 0.1, x + 0.1, 2.2, z + 0.1, POST); }
    solid(Math.min(x0, x1) - 0.1, 0, Math.min(z0, z1) - 0.1, Math.max(x0, x1) + 0.1, 2.2, Math.max(z0, z1) + 0.1);
  };
  fence(I.x0, I.z0, G.x0, I.z0); fence(G.x1, I.z0, I.x1, I.z0); fence(I.x0, I.z1, I.x1, I.z1); fence(I.x0, I.z0, I.x0, I.z1); fence(I.x1, I.z0, I.x1, I.z1);
  for (const x of [G.x0, G.x1]) box(x - 0.18, 0, G.z - 0.18, x + 0.18, 2.4, G.z + 0.18, rgb(0xe8352c));
  // the button post outside the gate
  box(SITE.button.x - 0.1, 0, SITE.button.z - 0.1, SITE.button.x + 0.1, 1.1, SITE.button.z + 0.1, GREY);
  box(SITE.button.x - 0.22, 1.1, SITE.button.z - 0.16, SITE.button.x + 0.22, 1.42, SITE.button.z + 0.16, YEL);
  box(SITE.button.x - 0.1, 1.42, SITE.button.z - 0.1, SITE.button.x + 0.1, 1.5, SITE.button.z + 0.1, rgb(0x35e06a), 1);
  // the site hut, where Foreman Fred signs
  box(252, 0, SZ + 19, 262, 3, SZ + 24, HUT); solid(252, 0, SZ + 19, 262, 3, SZ + 24, true);
  box(251.8, 3, SZ + 18.8, 262.2, 3.2, SZ + 24.2, rgb(0xf8f8f4));
  for (const x of [254, 259.6]) box(x, 1.2, SZ + 18.9, x + 1.6, 2.3, SZ + 19, GLASS, 1);
  box(256.4, 0, SZ + 18.9, 257.6, 2.2, SZ + 19, rgb(0xf8f8f4));
  // sand pile, bricks on pallets, pipes
  for (const [x, z, n] of [[263, SZ + 10, 3], [265.5, SZ + 10, 2]]) { box(x, 0, z, x + 1.8, 0.15, z + 1.2, WOOD); for (let k = 0; k < n; k++) box(x + 0.1, 0.15 + k * 0.3, z + 0.1, x + 1.7, 0.45 + k * 0.3, z + 1.1, BRICK, 0.9); solid(x, 0, z, x + 1.8, 0.15 + n * 0.3, z + 1.2); }
  for (let k = 0; k < 3; k++) box(268, k * 0.4, SZ + 6 + k * 0.1, 274, 0.4 + k * 0.4, SZ + 6.4 + k * 0.1, ORANGE, 0.9);
  solid(268, 0, SZ + 6, 274, 1.2, SZ + 6.7);
  // the half-built house: a slab, columns, some walls going up, scaffolding
  box(232, 0, SZ + 30, 276, 0.4, SZ + 56, CONC); solid(232, 0, SZ + 30, 276, 0.4, SZ + 56);
  for (let x = 232; x <= 276; x += 11) for (const z of [SZ + 30, SZ + 43, SZ + 56]) { const h = 4 + ((x + z) % 3) * 1.2; box(x - 0.3, 0.4, z - 0.3, x + 0.3, 0.4 + h, z + 0.3, CONC); solid(x - 0.3, 0, z - 0.3, x + 0.3, 0.4 + h, z + 0.3); }
  box(232, 0.4, SZ + 55.7, 276, 3.2, SZ + 56.3, BRICK); solid(232, 0, SZ + 55.7, 276, 3.2, SZ + 56.3, true);
  box(232, 0.4, SZ + 30, 232.6, 2.4, SZ + 56, BRICK); solid(232, 0, SZ + 30, 232.6, 2.4, SZ + 56);
  for (const x of [244, 248, 252]) box(x, 0.4, SZ + 29.4, x + 0.12, 7, SZ + 29.52, GREY);
  for (const y of [2.4, 4.8]) box(243.9, y, SZ + 29.2, 252.2, y + 0.12, SZ + 29.6, GREY);
  box(243.9, 4.92, SZ + 28.8, 252.2, 5.02, SZ + 29.9, WOOD); solid(243.9, 0, SZ + 28.8, 252.2, 5.02, SZ + 29.9);
  g.add(mesh(buf, world));

  // the little excavator, parked in the sand
  const ex = new THREE.Group(); ex.position.set(236, Y, SZ + 22); ex.rotation.y = 0.6; g.add(ex);
  const M = (c) => new THREE.MeshLambertMaterial({ color: c }), part = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; ex.add(o); return o; };
  for (const s of [-1, 1]) part(new THREE.BoxGeometry(0.7, 0.7, 3.4), M(0x20242e), s * 1.1, 0.35, 0);
  part(new THREE.BoxGeometry(2.6, 1.0, 2.6), M(0xffc21f), 0, 1.2, -0.2);
  part(new THREE.BoxGeometry(1.4, 1.4, 1.3), M(0xffc21f), -0.5, 2.4, 0.3);
  part(new THREE.BoxGeometry(1.2, 0.9, 0.05), M(0x9fd8f5), -0.5, 2.5, 0.96);
  const arm = new THREE.Group(); arm.position.set(0.7, 1.9, 1); arm.rotation.x = 0.7; ex.add(arm);
  const a1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 3), M(0xffc21f)); a1.position.z = 1.4; a1.castShadow = true; arm.add(a1);
  const scoop = new THREE.Mesh(new THREE.BoxGeometry(1, 0.7, 0.7), M(0x5a5f6a)); scoop.position.set(0, -0.5, 2.9); arm.add(scoop);
  world.addCollider(234.2, 0, SZ + 20.2, 237.8, Y + 3, SZ + 23.8);
  // a sand pile by the gate path
  const pile = new THREE.Mesh(new THREE.ConeGeometry(3, 2.2, 14), M(0xe9cf8a)); pile.position.set(236, Y + 1.1, SZ + 11); g.add(pile);
  world.addCollider(234, 0, SZ + 9, 238, Y + 1.6, SZ + 13);
  // the crane
  const crane = new THREE.Group(); crane.position.set(SX + 8, Y, SZ + 58); g.add(crane);
  const mast = new THREE.Mesh(new THREE.BoxGeometry(1.4, 26, 1.4), M(0xffc21f)); mast.position.y = 13; crane.add(mast);
  const jib = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 22), M(0xffc21f)); jib.position.set(0, 26, -6); crane.add(jib);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 1.6, 2), M(0x2c7be8)); cab.position.set(0, 24.6, 0.8); crane.add(cab);
  const weight = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 2), M(0x6b7280)); weight.position.set(0, 25.2, 4.5); crane.add(weight);
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.06, 10, 0.06), M(0x20242e)); hook.position.set(0, 21, -14); crane.add(hook);
  world.addCollider(SX + 7.3, 0, SZ + 57.3, SX + 8.7, Y + 26, SZ + 58.7);
  // the barrier arm: red and white, pivoting up on the gate's east post
  const pivot = new THREE.Group(); pivot.position.set(G.x1 - 0.1, Y + 1.05, G.z); g.add(pivot);
  const boom = new THREE.Mesh(new THREE.BoxGeometry(G.x1 - G.x0, 0.2, 0.14), new THREE.MeshLambertMaterial({ map: hazard() }));
  boom.position.x = -(G.x1 - G.x0) / 2; boom.castShadow = true; pivot.add(boom);
  const barrier = new Gate(world, [G.x0, 0, G.z - 0.2, G.x1, Y + 1.3, G.z + 0.2], (k) => { pivot.rotation.z = -k * 1.4; }, 1.0);
  // the sign on the fence
  const s = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.2), new THREE.MeshBasicMaterial({ map: textTexture('BUILDING SITE', { w: 1024, h: 176, color: '#1d1530', stroke: '#ffffff', bg: '#ffc21f', size: 120, italic: false }) }));
  s.position.set(240, Y + 1.25, I.z0 - 0.08); s.rotation.y = Math.PI; g.add(s);
  clearGround(game, 238, sz(16) + 4, 266, I.z0 - 0.2); // the bay and the pavement by the gate
  return { group: g, barrier, sand: SITE.sand, update(dt) { barrier.update(dt); } };
}

// always in the city (Mission 7's decorate)
export function buildShops(game) { return { toyShop: buildToyShop(game), buildingSite: buildSite(game) }; }

// ---------------------------------------------------------------- only while the mission runs
export class MissionProps {
  constructor(game) {
    this.game = game; const S = game.scene, g = (this.group = new THREE.Group()); g.name = 'm7Props'; S.add(g);
    this.cols = []; // colliders added here, sunk out of the way again on dispose (the world has no removeCollider)
    // the car wash shop's side door, propped open, and a doormat
    const C = CARWASH.door, frame = new THREE.MeshLambertMaterial({ color: 0x2c9be8 }), dark = new THREE.MeshLambertMaterial({ color: 0x3a3f55 });
    const add = (geo, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
    add(new THREE.BoxGeometry(0.06, 2.4, 1.6), dark, C.x + 0.04, Y + 1.2, C.z);
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.2, 2.6, 0.16), frame, C.x + 0.1, Y + 1.3, C.z + s * 0.88);
    add(new THREE.BoxGeometry(0.2, 0.18, 1.92), frame, C.x + 0.1, Y + 2.6, C.z);
    add(new THREE.BoxGeometry(0.06, 2.3, 1.5), new THREE.MeshLambertMaterial({ color: 0xffd21f }), C.x + 0.1, Y + 1.15, C.z - 1.75); // the door leaf, swung back against the wall
    add(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshLambertMaterial({ color: 0x35b85a }), C.x + 0.9, Y + 0.02, C.z).rotation.x = -Math.PI / 2;
    // a stand-in door for the fire station until its landmark has one (see doorFor in index.js)
    this.fireDoor = null;
    const real = game.landmarks && game.landmarks.fireStation;
    if (!(real && real.doors && real.doors[1])) this.fireDoor = this._fireDoor(g);
    this._button(g, FIRE.button, 0xe8352c);
    // the green drop ring, moved to the shop being served
    this.ring = groundRing(g, 1.25, 0x35e06a); this.ring.visible = false;
    this.ringIn = groundRing(g, 0.7, 0x35e06a); this.ringIn.visible = false; this.t = 0;
  }

  _button(g, at, color) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 0.2), new THREE.MeshLambertMaterial({ color: 0x6b7280 })); post.position.set(at.x, Y + 0.55, at.z); g.add(post);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 0.34), new THREE.MeshLambertMaterial({ color: 0xffd21f })); head.position.set(at.x, Y + 1.25, at.z); g.add(head);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 12), new THREE.MeshLambertMaterial({ color })); b.position.set(at.x, Y + 1.46, at.z); g.add(b);
    this.cols.push(this.game.world.addCollider(at.x - 0.15, 0, at.z - 0.15, at.x + 0.15, Y + 1.0, at.z + 0.15));
  }

  _fireDoor(g) {
    const F = FIRE.door, w = F.z1 - F.z0, red = new THREE.MeshLambertMaterial({ color: 0xd62b1f });
    const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
    add(new THREE.BoxGeometry(0.1, F.h, w), new THREE.MeshLambertMaterial({ color: 0x2a2d36 }), F.x + 0.05, Y + F.h / 2, F.z);       // the dark inside
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.4, F.h + 0.4, 0.4), red, F.x + 0.2, Y + (F.h + 0.4) / 2, F.z + s * (w / 2 + 0.2));
    add(new THREE.BoxGeometry(0.4, 0.5, w + 0.8), red, F.x + 0.2, Y + F.h + 0.25, F.z);
    const num = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshBasicMaterial({ map: textTexture('2', { w: 128, h: 72, color: '#ffffff', stroke: '#1d1530', bg: '#d62b1f', size: 60, italic: false }) }));
    num.position.set(F.x + 0.42, Y + F.h + 0.25, F.z); num.rotation.y = Math.PI / 2; g.add(num);
    const tex = shutterTexture(), panel = new THREE.Mesh(new THREE.PlaneGeometry(w, F.h), new THREE.MeshLambertMaterial({ map: tex, color: 0xffb0a8, side: THREE.DoubleSide }));
    panel.rotation.y = Math.PI / 2; g.add(panel);
    const gate = new Gate(this.game.world, [F.x + 0.1, 0, F.z0, F.x + 0.5, Y + F.h, F.z1], (k) => {
      const h = F.h * (1 - k) + 0.02; panel.scale.y = h / F.h; panel.position.set(F.x + 0.3, Y + F.h - h / 2, F.z); panel.visible = k < 0.99;
    }, 1.6);
    this.fireGate = gate;
    return gate;
  }

  // the drop ring at a place ({ x, z, y }), or hidden (null)
  showRing(at) {
    for (const r of [this.ring, this.ringIn]) { r.visible = !!at; if (at) r.position.set(at.x, (at.y || Y) + 0.04, at.z); }
  }
  update(dt) {
    this.t += dt; const k = 1 + Math.sin(this.t * 4) * 0.06;
    this.ring.scale.set(k, 1, k); this.ringIn.material.opacity = 0.5 + Math.sin(this.t * 4) * 0.3;
    if (this.fireDoor) this.fireDoor.update(dt);
  }

  dispose() {
    const S = this.game.scene;
    if (this.fireGate) this.fireGate.snap(true); // open: its collider sinks under the street
    for (const b of this.cols) { b.minY = -500; b.maxY = -499; }
    S.remove(this.group);
    this.group.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
  }
}
