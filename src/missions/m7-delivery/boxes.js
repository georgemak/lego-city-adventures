// The picture boxes of Special Delivery: tan cardboard with brown tape and a big picture on every side, so a
// 7-year-old can match them with the order on the clipboard. Small boxes ride on the van's shelves and stack on the
// hand truck; the big fire-truck box takes the whole truck. A box that falls tumbles, bounces and lies there with a
// red "!" over it until someone picks it up.
// REQUEST(WP-D): items.box({ picture, size }) should replace this.
import * as THREE from 'three';
import { makeCanvas, canvasTex } from '../../textures.js';
import { emojiSprite } from '../sq-kit/bits.js';

// what the shops can order (index.js picks each run's orders from these); older emoji, so every computer draws them
export const PICTURES = {
  // the toy shop's toys
  raceCar: { label: 'race car', emoji: '🏎️' },
  robot: { label: 'robot', emoji: '🤖' },
  ball: { label: 'ball', emoji: '⚽' },
  train: { label: 'train', emoji: '🚂' },
  dino: { label: 'dinosaur', emoji: '🦖' },
  puzzle: { label: 'puzzle', emoji: '🧩' },
  // the building site's tools and bricks
  excavator: { label: 'excavator', emoji: null }, // drawn by hand: there is no digger emoji
  bricks: { label: 'bricks', emoji: '🧱' },
  hammer: { label: 'hammer', emoji: '🔨' },
  spanner: { label: 'spanner', emoji: '🔧' },
  toolbox: { label: 'toolbox', emoji: '🧰' },
  // the car wash shop's cleaning things
  sponge: { label: 'sponge', emoji: '🧽' },
  soap: { label: 'soap', emoji: '🧼' },
  shampoo: { label: 'shampoo', emoji: '🧴' },
  broom: { label: 'broom', emoji: '🧹' },
  // Pip's birthday presents
  spaceship: { label: 'spaceship', emoji: '🚀' },
  teddy: { label: 'teddy', emoji: '🧸' },
  party: { label: 'party', emoji: '🎉' },
  present: { label: 'present', emoji: '🎁' },
  balloon: { label: 'balloon', emoji: '🎈' },
  unicorn: { label: 'unicorn', emoji: '🦄' },
  crown: { label: 'crown', emoji: '👑' },
  // the fire station's big box
  fireTruck: { label: 'fire truck', emoji: '🚒' },
  extinguisher: { label: 'fire extinguisher', emoji: '🧯' },
  helmet: { label: 'helmet', emoji: '⛑️' },
  siren: { label: 'siren', emoji: '🚨' },
  crate: { label: 'empty crate', emoji: '📦' },
};
export const SMALL = 0.5, BIG = 0.9;

// a yellow digger on its tracks, for the excavator box and the clipboard
function drawExcavator(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.lineJoin = 'round';
  g.fillStyle = '#1d1530'; g.beginPath(); g.roundRect(-44, 20, 80, 22, 11); g.fill();
  g.fillStyle = '#5a5f6a'; for (const cx of [-32, -12, 8, 26]) { g.beginPath(); g.arc(cx, 31, 7, 0, 7); g.fill(); }
  g.fillStyle = '#1d1530'; g.fillRect(-36, -14, 56, 36); g.fillStyle = '#ffc21f'; g.fillRect(-33, -11, 50, 30);
  g.fillStyle = '#1d1530'; g.fillRect(-28, -42, 30, 32); g.fillStyle = '#ffc21f'; g.fillRect(-25, -39, 24, 27);
  g.fillStyle = '#9fd8f5'; g.fillRect(-21, -35, 16, 14);
  g.strokeStyle = '#1d1530'; g.lineWidth = 13; g.beginPath(); g.moveTo(14, -4); g.lineTo(36, -38); g.lineTo(50, -6); g.stroke();
  g.strokeStyle = '#ffc21f'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#1d1530'; g.beginPath(); g.moveTo(40, -10); g.lineTo(60, -10); g.lineTo(56, 10); g.lineTo(42, 6); g.closePath(); g.fill();
  g.restore();
}

// the picture alone, on a canvas (the clipboard on the HUD uses the same drawing as an image)
const picCache = new Map();
export function pictureCanvas(id, size = 128) {
  const key = id + size;
  if (picCache.has(key)) return picCache.get(key);
  const [c, g] = makeCanvas(size, size), p = PICTURES[id];
  if (p.emoji) {
    g.font = `${Math.round(size * 0.78)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.emoji, size / 2, size * 0.55);
  } else drawExcavator(g, size / 2, size / 2, size * 0.9);
  picCache.set(key, c);
  return c;
}
const urlCache = new Map();
export const pictureURL = (id) => { if (!urlCache.has(id)) urlCache.set(id, pictureCanvas(id, 96).toDataURL()); return urlCache.get(id); };

// cardboard sides with a white label and the picture; the top with a strip of tape
const matCache = new Map();
function boxMaterials(id) {
  if (matCache.has(id)) return matCache.get(id);
  const side = () => {
    const [c, g] = makeCanvas(256, 256);
    g.fillStyle = '#c9965a'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(120,80,40,0.18)'; for (let k = 0; k < 9; k++) g.fillRect(0, k * 30 + 6, 256, 3);
    g.fillStyle = '#9c6a32'; g.fillRect(0, 0, 256, 10); g.fillRect(0, 246, 256, 10);
    g.fillStyle = id === 'crate' ? '#e8d2a8' : '#ffffff'; g.strokeStyle = '#1d1530'; g.lineWidth = 6;
    g.beginPath(); g.roundRect(28, 28, 200, 200, 22); g.fill(); g.stroke();
    if (id !== 'crate') g.drawImage(pictureCanvas(id, 200), 28, 30, 200, 200);
    else { g.fillStyle = '#9c6a32'; g.font = '900 54px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMPTY', 128, 128); }
    return new THREE.MeshLambertMaterial({ map: canvasTex(c, { repeat: false }) });
  };
  const [tc, tg] = makeCanvas(128, 128);
  tg.fillStyle = '#c9965a'; tg.fillRect(0, 0, 128, 128); tg.fillStyle = '#a8763c'; tg.fillRect(46, 0, 36, 128);
  const top = new THREE.MeshLambertMaterial({ map: canvasTex(tc, { repeat: false }) }), s = side();
  const mats = [s, s, top, top, s, s];
  matCache.set(id, mats);
  return mats;
}
const geoCache = new Map();
const boxGeo = (size) => { if (!geoCache.has(size)) geoCache.set(size, new THREE.BoxGeometry(size, size, size)); return geoCache.get(size); };

const _c = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

// One box. `where` says who holds it: 'shelf' | 'truck' | 'ground' | 'arms' | 'given' (handed over) | 'pallet'.
export class Parcel {
  constructor(game, picture, big = false) {
    this.game = game; this.picture = picture; this.big = big; this.size = big ? BIG : SMALL; this.units = big ? 3 : 1;
    this.mesh = new THREE.Mesh(boxGeo(this.size), boxMaterials(picture)); this.mesh.castShadow = true;
    this.where = 'none'; this.slot = -1; this.vel = new THREE.Vector3(); this.spin = new THREE.Vector3(); this.resting = true;
    this.alert = null; this.fromGate = false;
  }
  get label() { return PICTURES[this.picture].label; }
  get pos() { return this.mesh.getWorldPosition(_c); }

  // move it under another object (a shelf slot, the truck's stack, a hand), keeping nothing of its old pose
  attach(parent, x = 0, y = 0, z = 0, where) {
    parent.add(this.mesh); this.mesh.position.set(x, y, z); this.mesh.rotation.set(0, 0, 0);
    this.where = where; this.resting = true; this._alert(false);
  }

  // let go into the world at its current place, flying with the given velocity
  drop(vel, spin, fromGate = false) {
    const m = this.mesh; m.getWorldPosition(_c); m.getWorldQuaternion(_q);
    this.game.scene.add(m); m.position.copy(_c); m.quaternion.copy(_q);
    this.vel.copy(vel); this.spin.copy(spin); this.resting = false; this.where = 'ground'; this.slot = -1; this.fromGate = fromGate;
    this._alert(true);
  }

  // stand it on the ground somewhere, still
  place(x, z, yaw = 0, y = null) {
    const m = this.mesh; this.game.scene.add(m);
    const gy = y != null ? y : this.game.world.floorBelow(x, 3, z);
    m.position.set(x, gy + this.size / 2, z); m.rotation.set(0, yaw, 0); this.resting = true; this.where = 'ground';
  }

  // the red "!" that says "pick me up"
  _alert(on) {
    if (on && !this.alert) { this.alert = emojiSprite('❗', 1.1); this.game.scene.add(this.alert); }
    if (!on && this.alert) { this.game.scene.remove(this.alert); this.alert.material.dispose(); this.alert = null; }
    if (this.alert) this.alert.position.copy(this.mesh.position).setY(this.mesh.position.y + 1.1);
  }
  showAlert(on) { this._alert(on); }

  // tumbling on the ground: gravity, a bounce, walls, and rolling to a stop
  update(dt, t) {
    if (this.alert) this.alert.position.set(this.mesh.position.x, this.mesh.position.y + 1.0 + Math.sin(t * 5) * 0.12, this.mesh.position.z);
    if (this.where !== 'ground' || this.resting) return;
    const m = this.mesh, p = m.position, w = this.game.world, h = this.size / 2;
    this.vel.y -= 22 * dt;
    p.addScaledVector(this.vel, dt);
    _c.set(p.x, p.y, p.z);
    const r = w.collideSphere(_c, h);
    if (r.wall) { p.x = _c.x; p.z = _c.z; const vn = this.vel.x * r.nx + this.vel.z * r.nz; if (vn < 0) { this.vel.x -= 1.5 * vn * r.nx; this.vel.z -= 1.5 * vn * r.nz; } }
    const floor = Math.max(0, w.floorBelow(p.x, p.y + 0.4, p.z));
    if (p.y - h <= floor) {
      p.y = floor + h;
      if (this.vel.y < -3) { this.vel.y *= -0.32; this.spin.multiplyScalar(0.6); this.game.audio.tone(140, 0.07, { to: 90, vol: 0.12 }); }
      else this.vel.y = 0;
      this.vel.x *= Math.exp(-4 * dt); this.vel.z *= Math.exp(-4 * dt); this.spin.multiplyScalar(Math.exp(-5 * dt));
    }
    _e.set(this.spin.x * dt, this.spin.y * dt, this.spin.z * dt); _q.setFromEuler(_e); m.quaternion.multiply(_q);
    if (p.y - h <= floor + 0.01 && Math.hypot(this.vel.x, this.vel.z) < 0.25 && Math.abs(this.vel.y) < 0.5) {
      // settle flat on a face, keeping only the turn about the vertical
      _e.setFromQuaternion(m.quaternion, 'YXZ'); m.rotation.set(0, _e.y, 0); p.y = floor + h;
      this.vel.set(0, 0, 0); this.resting = true;
    }
  }

  dispose() { this._alert(false); if (this.mesh.parent) this.mesh.parent.remove(this.mesh); }
}
