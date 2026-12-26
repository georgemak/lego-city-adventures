// What Build It! builds, and where: three plots on the west half of the park's big lawn (the treeless circle round
// (0, −142), adventures/city-map.md), one plan each, built in turn: a playground, a statue, a little bridge.
// A plan is big bricks (2.4 m long, 1.2 m tall and deep, studs on top) on slots [u, row]: u along the plot (north–south,
// +z), row 0 on the ground. The build faces east, towards the path, where the crane camera stands, so +u is on the
// left of the screen: slots go left to right, bottom to top, like reading.
// The city keeps every finished build (save.builds, one colour list per build, in order; build i stands on plot
// i % 3), shown at load by Mission 13's decorate() and handed over by the mission when a build is finished.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { M, part, group, box, cyl, sphere, cone, addOutline } from '../../models.js';
import { studGeo } from '../../brick.js';

export const Y = 0.24;                       // the top of the park's grass
export const BW = 2.4, BH = 1.2, BD = 1.2;   // a big brick: long (along u), tall, deep
export const COLORS = { red: { hex: 0xe8352c, css: '#e8352c' }, blue: { hex: 0x2c7be8, css: '#2c7be8' }, yellow: { hex: 0xffd21f, css: '#ffd21f' } };
export const SAND = 0xe9cf8a;
export const PLOTS = [{ x: -24, z: -120 }, { x: -24, z: -142 }, { x: -24, z: -164 }];
export const PLANS = [
  { id: 'playground', name: 'playground', icon: '🛝', slots: [[2.4, 0], [0, 0], [-2.4, 0], [1.2, 1], [-1.2, 1], [0, 2]] },
  { id: 'statue', name: 'statue', icon: '🗿', slots: [[1.2, 0], [-1.2, 0], [1.2, 1], [-1.2, 1], [0, 2]] },
  { id: 'bridge', name: 'bridge', icon: '🌉', slots: [[2.4, 0], [-2.4, 0], [2.4, 1], [-2.4, 1], [1.2, 2], [-1.2, 2]] },
];

// The plan's colours. Ages 4–6 get a pattern (AB, AAB or ABC) whose last brick they work out; 7–10 a random mix.
export function makePlan(k, rnd, young) {
  const slots = PLANS[k].slots, cols = shuffle(Object.keys(COLORS), rnd);
  if (young) { const pat = [[0, 1], [0, 0, 1], [0, 1, 2]][Math.floor(rnd() * 3)]; return slots.map((_, i) => cols[pat[i % pat.length]]); }
  let list; do list = slots.map(() => cols[Math.floor(rnd() * cols.length)]); while (new Set(list).size < 2);
  return list;
}
export function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// the middle of a slot's bottom face, in the world
export const slotAt = (plot, [u, row], out = new THREE.Vector3()) => out.set(plot.x, Y + row * BH, plot.z + u);

// ---------------------------------------------------------------- bricks
let BRICK = null;
function brickGeo() {
  if (BRICK) return BRICK;
  const parts = [new THREE.BoxGeometry(BD, BH, BW).translate(0, BH / 2, 0)];
  for (const x of [-0.3, 0.3]) for (const z of [-0.9, -0.3, 0.3, 0.9]) parts.push(studGeo(0.2, 0.16, 12).translate(x, BH, z));
  return (BRICK = mergeGeometries(parts));
}
const mats = new Map();
const brickMat = (c) => { let m = mats.get(c); if (!m) mats.set(c, (m = M(COLORS[c].hex, { roughness: 0.35 }))); return m; };
// a brick of colour c; its origin is the middle of its bottom face
export function brickMesh(c) {
  const m = new THREE.Mesh(brickGeo(), brickMat(c)); m.castShadow = true; m.receiveShadow = true;
  addOutline(m, 0.04); m.userData.color = c; return m;
}

// ---------------------------------------------------------------- what each plan gets when it is finished
// (in the plot's own space: x out of the front, y up, z = u) and the solid boxes for the city, [x0, y0, z0, x1, y1, z1]
const EXTRAS = {
  playground(g, cols) {
    const red = M(0xe8352c), yel = M(0xffd21f), steel = M(0xa3a9b2, { roughness: 0.35, metalness: 0.3 });
    // a slide from the top brick down to the south, a flag on top, a swing to the north
    const slide = group(g, 0, 3.6, 1.2), len = Math.hypot(4.4, 3.3), a = Math.atan2(3.3, 4.4);
    slide.rotation.x = a;
    part(slide, box(1.0, 0.1, len), yel, 0, 0, len / 2);
    for (const s of [-1, 1]) part(slide, box(0.1, 0.3, len), red, s * 0.52, 0.12, len / 2);
    part(g, cyl(0.06, 0.06, 2.2, 8), steel, 0, 4.7, 0);
    part(g, box(0.06, 0.6, 0.9), M(COLORS[cols[0]].hex), 0, 5.4, 0.48);
    for (const z of [-7.2, -4.6]) for (const s of [-1, 1]) { const p = part(g, cyl(0.08, 0.08, 2.9, 8), red, s * 0.72, 1.35, z); p.rotation.z = s * 0.25; } // A-frames
    part(g, cyl(0.07, 0.07, 2.8, 8), red, 0, 2.75, -5.9).rotation.x = Math.PI / 2;
    for (const z of [-6.6, -5.2]) { for (const s of [-1, 1]) part(g, cyl(0.02, 0.02, 2.0, 4), steel, 0, 1.75, z + s * 0.22); part(g, box(0.4, 0.08, 0.6), yel, 0, 0.72, z); }
    return [];
  },
  statue(g, cols) {
    const ink = M(0x1d1530), gold = M(0xffd21f, { roughness: 0.3, metalness: 0.3 }), arm = M(COLORS[cols[2]].hex, { roughness: 0.35 });
    // a brick buddy: a face on the head brick, a crown, and arms waving from the body
    for (const s of [-1, 1]) part(g, box(0.06, 0.24, 0.24), ink, 0.62, 3.05, s * 0.4);
    for (let k = 0; k < 5; k++) part(g, box(0.06, 0.1, 0.18), ink, 0.62, 2.72 - Math.sin((k / 4) * Math.PI) * 0.12, -0.36 + k * 0.18);
    part(g, box(1.0, 0.4, 1.6), gold, 0, 3.96, 0);
    for (const z of [-0.6, 0, 0.6]) part(g, cone(0.2, 0.45, 8), gold, 0, 4.38, z);
    for (const s of [-1, 1]) { const a = group(g, 0, 2.0, s * 2.4); a.rotation.x = -s * 0.7; part(a, box(0.7, 0.7, 1.8), arm, 0, 0, s * 0.85); part(a, sphere(0.42, 10, 8), M(0xf6cf3a), 0, 0, s * 1.9); }
    // flowers round its feet
    for (let k = 0; k < 8; k++) { const z = -3.2 + k * (6.4 / 7), x = 1.4 + (k % 2) * 0.4; part(g, cyl(0.03, 0.03, 0.4, 4), M(0x35b85a), x, 0.2, z); part(g, sphere(0.16, 8, 6), M([0xff7eb6, 0xffffff, 0xffd21f, 0x8a4be8][k % 4]), x, 0.45, z); }
    return [];
  },
  bridge(g) {
    const water = new THREE.MeshStandardMaterial({ color: 0x4fb4ea, roughness: 0.15 }), grey = M(0xb8bcc4), wood = M(0xb7864a);
    // a little stream through the arch, steps up both ends, railings along the deck
    const s = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.1).rotateX(-Math.PI / 2), water); s.position.set(0, 0.07, 0); s.receiveShadow = true; g.add(s);
    for (const side of [-1, 1]) part(g, box(9, 0.12, 0.2), M(0x8a8f99), 0, 0.05, side * 1.1);
    const cols = [];
    for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
      const h = 1.8 - k * 0.6, z0 = 3.6 + k * 0.5;
      part(g, box(1.2, h, 0.5), grey, 0, h / 2, side * (z0 + 0.25));
      cols.push([-0.6, 0, side > 0 ? z0 : -z0 - 0.5, 0.6, h, side > 0 ? z0 + 0.5 : -z0]);
    }
    for (const x of [-0.55, 0.55]) {
      part(g, box(0.1, 0.1, 4.8), wood, x, 4.35, 0);
      for (let k = 0; k < 5; k++) part(g, box(0.1, 0.75, 0.1), wood, x, 3.98, -2.2 + k * 1.1);
    }
    return cols;
  },
};

// the whole finished build: the sand pad, the bricks, and the plan's extras; plus the solid boxes it needs
export function buildFinished(k, cols) {
  const g = new THREE.Group(), plan = PLANS[k], solids = [];
  g.add(sandPad());
  plan.slots.forEach(([u, row], i) => { const b = brickMesh(cols[i]); b.position.set(0, row * BH, u); g.add(b); solids.push([-BD / 2, row * BH, u - BW / 2, BD / 2, (row + 1) * BH, u + BW / 2]); });
  const extra = group(g); solids.push(...EXTRAS[plan.id](extra, cols));
  extra.traverse((o) => { if (o.isMesh && o !== extra) o.castShadow = false; });
  addOutline(extra, 0.03);
  return { group: g, extra, solids };
}
// the flat sand under a build (it comes from the dump truck)
export function sandPad() {
  const m = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 9.4), new THREE.MeshLambertMaterial({ color: SAND })); m.position.y = 0.02; m.receiveShadow = true; return m;
}

// ---------------------------------------------------------------- the builds in the city
const CITY = [null, null, null];
// put build k (colours cols) on its plot, replacing what stood there
export function showBuild(game, k, cols) {
  clearBuild(game, k);
  const P = PLOTS[k], f = buildFinished(k, cols), w = game.world;
  f.group.position.set(P.x, Y, P.z); game.scene.add(f.group);
  const boxes = f.solids.map(([a, b, c, d, e, h]) => w.addCollider(P.x + a, Y + b, P.z + c, P.x + d, Y + e, P.z + h));
  CITY[k] = { group: f.group, boxes: boxes.map((b) => ({ b, y0: b.minY, y1: b.maxY })) };
}
function clearBuild(game, k) {
  const c = CITY[k]; if (!c) return;
  game.scene.remove(c.group); for (const { b } of c.boxes) { b.minY = -500; b.maxY = -499; } // the world has no removeCollider
  CITY[k] = null;
}
// hide plot k's build while the mission builds there again (shown: true puts it back)
export function hideBuild(k, shown = false) {
  const c = CITY[k]; if (!c) return;
  c.group.visible = shown; for (const o of c.boxes) { o.b.minY = shown ? o.y0 : -500; o.b.maxY = shown ? o.y1 : -499; }
}
export const cityBuild = (k) => CITY[k];
// at load: the newest build on each plot
export function decorateBuilds(game) {
  const list = game.save.builds || [];
  for (let k = 0; k < PLOTS.length; k++) clearBuild(game, k);
  list.forEach((cols, i) => { if (i + PLOTS.length >= list.length && Array.isArray(cols) && cols.length === PLANS[i % PLOTS.length].slots.length) showBuild(game, i % PLOTS.length, cols); });
}

// ---------------------------------------------------------------- the picture plan card (no reading needed)
// the build's shape in its colours, as the crane camera sees it, and under it the bricks in the order they go on; the
// next one bounces.
// mystery: the last brick is a ❓ (ages 4–6 work out what comes next in the pattern)
let css = false;
export function planCard(k, cols, placed, mystery) {
  if (!css) {
    css = true; const st = document.createElement('style');
    st.textContent = `.bplan { position: relative; margin: 10px auto 6px; }
.bplan .b, .bstrip .b { position: absolute; box-sizing: border-box; border: 3px solid #1d1530; border-radius: 4px; background: var(--c); box-shadow: inset 0 -4px rgba(0, 0, 0, 0.18); font-size: 13px; line-height: 14px; text-align: center; }
.bplan .b.todo { opacity: 0.6; }
.bstrip { position: relative; height: 34px; margin: 4px auto 2px; }
.bstrip .b { width: 24px; height: 22px; bottom: 2px; }
.bstrip .b.done::after { content: '✓'; position: absolute; left: 3px; top: -18px; color: #35b85a; font-size: 15px; }
.bstrip .b.next, .bplan .b.next { animation: bnext 0.6s ease-in-out infinite alternate; z-index: 1; }
@keyframes bnext { from { transform: translateY(0); box-shadow: 0 0 0 2px #fff; } to { transform: translateY(-5px); box-shadow: 0 0 8px 5px #fff; } }
.bplan-row { font-size: 24px; display: flex; justify-content: center; gap: 10px; align-items: center; }`;
    document.head.appendChild(st);
  }
  const S = 19, plan = PLANS[k], n = plan.slots.length, q = (i) => mystery && i === n - 1 && i >= placed;
  const c = (i) => (q(i) ? '#ffffff' : COLORS[cols[i]].css), cls = (i) => (i < placed ? 'done' : i === placed ? 'next' : 'todo');
  let shape = '', strip = '';
  plan.slots.forEach(([u, row], i) => {
    shape += `<div class="b ${cls(i)}" style="--c:${c(i)};left:${Math.round((-u - BW / 2 + 3.6) * S)}px;bottom:${Math.round(row * BH * S)}px;width:${Math.round(BW * S)}px;height:${Math.round(BH * S)}px">${q(i) ? '❓' : ''}</div>`;
    strip += `<div class="b ${cls(i)}" style="--c:${c(i)};left:${i * 28}px">${q(i) ? '❓' : ''}</div>`;
  });
  return `<div class="bplan" style="width:${7.2 * S}px;height:${3 * BH * S}px">${shape}</div><div class="bstrip" style="width:${n * 28 - 4}px">${strip}</div>`
    + `<div class="bplan-row"><span>${plan.icon}</span><span style="font-size:20px">🧱 ${placed}/${n}</span></div>`;
}
