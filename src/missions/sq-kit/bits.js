// Small building blocks the side quests share: coloured boxes, signs, a simple townsperson figure with hats and
// gestures, and a minimap icon helper. REQUEST(WP-D): the figure and its accessories belong in src/npc/.
import * as THREE from 'three';
import { buildCitizen, part, group, box, sphere, cyl, cone, M, addOutline } from '../../models.js';
import { textTexture } from '../../textures.js';
import { clamp, damp } from '../../util.js';

const mats = new Map();
// shared standard material per colour
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  let m = mats.get(key); if (!m) { m = M(color, o); mats.set(key, m); }
  return m;
}
export const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });

// a box with its min corner math done for you: centre (x, y, z), size (w, h, d)
export function block(parent, w, h, d, color, x, y, z, o = {}) {
  const m = part(parent, box(w, h, d), typeof color === 'object' ? color : mat(color, o), x, y, z);
  m.receiveShadow = true; return m;
}

// a flat sign with big text, readable from both sides
export function sign(parent, text, w, h, { color = '#fff', bg = '#e8352c', stroke = '#1d1530', size = 90, x = 0, y = 0, z = 0, ry = 0, both = true } = {}) {
  const tex = textTexture(text, { w: 512, h: Math.max(64, Math.round(512 * h / w)), color, stroke, bg, size, italic: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, side: both ? THREE.DoubleSide : THREE.FrontSide }));
  m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m;
}

// an emoji drawn on a canvas, as a camera-facing sprite (for floating icons over people and things)
const emojiTex = new Map();
export function emojiSprite(ch, size = 1.6) {
  let t = emojiTex.get(ch);
  if (!t) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.font = '100px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(ch, 64, 70); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; emojiTex.set(ch, t);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: true, transparent: true }));
  s.scale.set(size, size, 1); return s;
}

// a glowing ring on the ground that marks where to stand or stop
export function groundRing(parent, r, color = 0xffe14d) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r - 0.35, r, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false }));
  m.renderOrder = 3; parent.add(m); return m;
}

// ---------------------------------------------------------------- figures
// A townsperson: buildCitizen + a hat and a few gestures. Faces +Z at yaw 0, feet on y.
export class Figure {
  constructor(scene, { shirt = 0xe8352c, pants = 0x2c7be8, skin = 0xf2c296, x = 0, y = 0.2, z = 0, yaw = 0, hat = null, apron = null, hatColor = null, scale = 0.88 } = {}) {
    this.scene = scene;
    const f = (this.fig = buildCitizen(shirt, pants, skin));
    this.root = f.root; this.root.scale.setScalar(scale); this.root.position.set(x, y, z); this.root.rotation.y = yaw;
    this.pos = this.root.position; this.t = Math.random() * 10; this.act = 'idle'; this.actT = 0; this.held = null;
    this._accessories(hat, apron, hatColor);
    scene.add(this.root);
  }

  _accessories(hat, apron, hatColor) {
    const f = this.fig, h = f.head, b = f.body, acc = [];
    const add = (g, color, x, y, z, sx = 1, sy = sx, sz = sx) => { const m = part(h, g, mat(color), x, y, z, sx, sy, sz); acc.push(m); return m; };
    if (hat === 'paper') { add(box(0.62, 0.34, 0.5), 0xffffff, 0, 0.42, 0); add(box(0.66, 0.08, 0.54), 0xe8352c, 0, 0.28, 0); }
    else if (hat === 'chef') { add(cyl(0.3, 0.3, 0.3, 14), 0xffffff, 0, 0.42, 0); add(sphere(0.36, 14, 10), 0xffffff, 0, 0.66, 0, 1, 0.7, 1); }
    else if (hat === 'flower') { add(cyl(0.62, 0.62, 0.05, 18), hatColor || 0xff7eb6, 0, 0.3, 0); add(cyl(0.34, 0.38, 0.28, 14), hatColor || 0xff7eb6, 0, 0.44, 0); add(sphere(0.12), 0xffe14d, 0.3, 0.46, 0.2); }
    else if (hat === 'party') { const c = add(cone(0.22, 0.6, 12), hatColor || 0x8a4be8, 0, 0.62, 0); c.rotation.z = 0.15; add(sphere(0.08), 0xffe14d, -0.05, 0.94, 0); }
    else if (hat === 'beanie') { add(sphere(0.38, 16, 8), hatColor || 0x2c7be8, 0, 0.12, 0, 1, 0.8, 1); add(sphere(0.1), 0xffffff, 0, 0.46, 0); }
    else if (hat === 'helmet') { add(sphere(0.42, 18, 12), hatColor || 0xffffff, 0, 0.08, 0, 1, 0.92, 1.02); add(box(0.6, 0.18, 0.1), 0x1d1530, 0, 0.02, 0.36); }
    if (apron) acc.push(part(b, box(0.42, 0.5, 0.05), mat(apron), 0, 0.12, 0.25));
    for (const m of acc) addOutline(m, 0.03); // the figure itself already has its outline
  }

  // hold a mesh in the right hand
  hold(obj) { if (this.held) this.fig.handR.remove(this.held); this.held = obj; if (obj) { obj.position.set(0, -0.1, 0.12); this.fig.handR.add(obj); } }
  play(name, secs = 2) { this.act = name; this.actT = secs; }
  lookAt(x, z) { this.root.rotation.y = Math.atan2(x - this.pos.x, z - this.pos.z); }

  update(dt) {
    const f = this.fig, t = (this.t += dt);
    if (this.actT > 0) { this.actT -= dt; if (this.actT <= 0) this.act = 'idle'; }
    let aLx = Math.sin(t * 1.6) * 0.05, aRx = -aLx, aLz = 0.12, aRz = -0.12, eR = -0.2, eL = -0.2, bob = Math.sin(t * 2.2) * 0.012, headX = Math.sin(t * 0.7) * 0.05, headZ = 0, spin = 0;
    switch (this.act) {
      case 'wave': aRz = -2.6 + Math.sin(t * 9) * 0.35; eR = -0.3; break;
      case 'cheer': aLz = 2.6; aRz = -2.6; bob = Math.abs(Math.sin(t * 8)) * 0.35; break;
      case 'flip': aRx = -1.2 + Math.sin(t * 7) * 0.5; eR = -0.9; aLx = -0.9; eL = -0.6; break;
      case 'give': aRx = -1.3; eR = -0.2; break;
      case 'sneeze': headX = this.actT > 0.6 ? -0.35 : 0.5; aRx = -1.9; eR = -1.6; break;
      case 'dance': aLz = 1.6 + Math.sin(t * 10) * 0.8; aRz = -1.6 + Math.sin(t * 10) * 0.8; bob = Math.abs(Math.sin(t * 10)) * 0.25; spin = dt * 3; headZ = Math.sin(t * 5) * 0.2; break;
      case 'eat': aRx = -1.7 + Math.sin(t * 12) * 0.15; eR = -1.6; headX = 0.1; break;
      case 'hold': aRx = -0.8; eR = -1.2; break;
      case 'shiver': headZ = Math.sin(t * 40) * 0.08; aLz = 0.5; aRz = -0.5; aLx = aRx = -0.9; eL = eR = -1.8; bob = Math.sin(t * 40) * 0.02; break;
      case 'nose': aRx = -1.6; eR = -2.1; headX = -0.1; break; // pinching the nose: pee-yoo!
    }
    const k = 1 - Math.exp(-14 * dt), dj = (o, x, y, z) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.y += (y - o.rotation.y) * k; o.rotation.z += (z - o.rotation.z) * k; };
    dj(f.armL, aLx, 0, aLz); dj(f.armR, aRx, 0, aRz); dj(f.elbowL, eL, 0, 0); dj(f.elbowR, eR, 0, 0);
    f.head.rotation.x += (headX - f.head.rotation.x) * k; f.head.rotation.z += (headZ - f.head.rotation.z) * k;
    f.body.position.y = 0.8 + bob; this.root.rotation.y += spin;
    const blink = (t % 3.4) < 0.12 ? 0.15 : 1.12; for (const e of f.eyes) e.scale.y += (blink - e.scale.y) * 0.5;
  }

  dispose() { this.scene.remove(this.root); }
}

// ---------------------------------------------------------------- minimap
// Draw an emoji icon on the minimap (g = the minimap's 2D context, ui = the UI with its mx/mz transforms).
export function mapIcon(g, ui, x, z, ch, bg = '#fff', r = 6) {
  const px = clamp(ui.mx(x), r, g.canvas.width - r), py = clamp(ui.mz(z), r, g.canvas.height - r);
  g.fillStyle = bg; g.strokeStyle = '#1d1530'; g.lineWidth = 1.5; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.stroke();
  g.font = `${Math.round(r * 1.5)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ch, px, py + 0.5);
}

export { damp };
