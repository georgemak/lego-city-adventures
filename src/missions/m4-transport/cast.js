// Who is who in the police adventures: Rusty, Chief Marlow, the prison guards and Raven, dressed on top of the usual
// city figure, and an Actor that walks, follows, runs, sits, waves and talks in speech bubbles.
// REQUEST(WP-D): npc/NPC + costumes.dress should replace this; Missions 5 and 6 need the same people.
import * as THREE from 'three';
import { buildCitizen, M, part, group, box, sphere, cyl, torus, addOutline } from '../../models.js';
import { textTexture } from '../../textures.js';
import { angleLerp, clamp } from '../../util.js';

const NAVY = 0x0a3463, GOLD = 0xffd21f, INK = 0x1d1530;
const plain = (m) => { m.userData.noOutline = true; return m; };

// the figure's own cap and brim (see buildCitizen): recolour as hair, or hide for another hat
function capAsHair(f, color) { const [, cap, brim] = f.head.children; cap.material = M(color, { roughness: 0.8 }); brim.visible = false; return cap.material; }
function noCap(f) { const [, cap, brim] = f.head.children; cap.visible = brim.visible = false; }

// a peaked cap with a badge
function peakedCap(f, top, band = INK) {
  noCap(f);
  const hat = group(f.head, 0, 0.2, 0);
  part(hat, cyl(0.37, 0.37, 0.16, 18), M(band), 0, 0.04, 0);
  part(hat, cyl(0.47, 0.39, 0.16, 18), M(top), 0, 0.19, 0);
  part(hat, box(0.46, 0.05, 0.24), M(INK), 0, -0.02, 0.38).rotation.x = 0.2;
  plain(part(hat, sphere(0.09, 10, 8), M(GOLD, { metalness: 0.4, roughness: 0.3 }), 0, 0.16, 0.4, 1, 1, 0.5));
  addOutline(hat, 0.03);
  return hat;
}
// white collar and a tie, and a gold badge on the chest
function shirtAndTie(f, tie) {
  plain(part(f.body, box(0.2, 0.2, 0.04), M(0xffffff), 0, 0.46, 0.23));
  plain(part(f.body, box(0.08, 0.34, 0.04), M(tie), 0, 0.38, 0.26));
}
const badge = (f) => plain(part(f.body, sphere(0.07, 10, 8), M(GOLD, { metalness: 0.4, roughness: 0.3 }), 0.13, 0.4, 0.24, 1, 1.2, 0.4));
const belt = (f, color) => plain(part(f.body, cyl(0.275, 0.275, 0.1, 14), M(color), 0, 0.08, 0));

// dress a citizen figure as an officer (also used on the hero)
export function dressOfficer(f) { peakedCap(f, NAVY); shirtAndTie(f, INK); badge(f); belt(f, INK); return f; }

export const LOOKS = {
  chief() {
    const f = buildCitizen(NAVY, NAVY, 0xf2c296);
    peakedCap(f, 0xffffff, NAVY); shirtAndTie(f, INK); badge(f);
    const grey = M(0xb9bdc4, { roughness: 0.8 });
    for (const s of [-1, 1]) plain(part(f.head, sphere(0.1, 10, 8), grey, s * 0.09, -0.12, 0.34, 1.2, 0.55, 0.5));
    for (const s of [-1, 1]) plain(part(f.body, box(0.16, 0.05, 0.2), M(GOLD), s * 0.27, 0.55, 0));
    return f;
  },
  guard() {
    const f = buildCitizen(0x6b7280, 0x4a4f58, 0xd9a273);
    peakedCap(f, 0x4a4f58); belt(f, INK); badge(f);
    return f;
  },
  rusty() {
    const f = buildCitizen(0xfe8a18, 0xfe8a18, 0xffd9b8);
    const hair = capAsHair(f, 0x9c4a22);
    for (const [x, y, z, s] of [[-0.22, 0.22, 0.12, 0.15], [0.2, 0.24, 0.1, 0.16], [0, 0.34, 0.05, 0.17], [-0.3, 0.05, -0.12, 0.16], [0.3, 0.05, -0.12, 0.16], [0, 0.06, -0.32, 0.2]]) addOutline(part(f.head, sphere(s, 10, 8), hair, x, y, z), 0.03);
    const no = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.14), new THREE.MeshBasicMaterial({ map: textTexture('1279', { w: 256, h: 104, color: '#1d1530', stroke: '#ffffff', bg: '#ffffff', size: 84, italic: false }) }));
    no.position.set(0, 0.36, 0.262); f.body.add(plain(no));
    for (const y of [0.5, 0.54]) plain(part(f.body, cyl(0.21, 0.23, 0.03, 12), M(INK), 0, y, 0)); // stripes of the vest under it
    for (const s of [-1, 1]) plain(part(f.head, box(0.14, 0.03, 0.03), M(0x9c4a22), s * 0.13, 0.12, 0.34)).rotation.z = -s * 0.35; // cheeky eyebrows
    return f;
  },
  raven() {
    const f = buildCitizen(0x20242e, 0x20242e, 0xffd9b8);
    noCap(f); shirtAndTie(f, 0xd3202a);
    const hair = M(0x14161c, { roughness: 0.5 });
    addOutline(part(f.head, box(0.6, 0.85, 0.2), hair, 0, -0.22, -0.28), 0.03);
    addOutline(part(f.head, sphere(0.46, 18, 12), M(0x14161c, { roughness: 0.2 }), 0, 0.06, 0, 1, 0.95, 1.02), 0.03); // helmet
    plain(part(f.head, box(0.62, 0.24, 0.16), M(0x3a4152, { roughness: 0.1, metalness: 0.5 }), 0, 0.04, 0.38));       // visor
    return f;
  },
};

// handcuffs between the hands
function addCuffs(f) {
  const steel = M(0xd9dee6, { metalness: 0.6, roughness: 0.3 }), out = [];
  for (const h of [f.handL, f.handR]) { const c = plain(part(h, torus(0.11, 0.03, 6, 14), steel, 0, 0.08, 0)); c.rotation.x = Math.PI / 2; out.push(c); }
  const link = plain(part(f.body, box(0.22, 0.03, 0.03), steel, 0, 0.12, 0.42)); out.push(link);
  for (const o of out) o.visible = false;
  return out;
}

const _c = new THREE.Vector3();

export class Actor {
  constructor(game, look, { x = 0, z = 0, yaw = 0 } = {}) {
    this.game = game; this.fig = LOOKS[look](); this.root = this.fig.root; this.root.scale.setScalar(0.88);
    this.pos = new THREE.Vector3(); this.yaw = yaw; this.path = []; this.speed = 2.6; this.pose = 'idle'; this.poseT = 0;
    this.leader = null; this.gap = 1.8; this.cuffs = addCuffs(this.fig); this.cuffed = false;
    this.t = Math.random() * 10; this.ph = 0; this.moving = 0; this.seat = null; this.bub = null; this.bubT = 0; this.talkT = 0;
    game.scene.add(this.root);
    this.place(x, z, yaw);
  }

  place(x, z, yaw = this.yaw) { this.pos.set(x, this._ground(x, z), z); this.yaw = yaw; this.path.length = 0; this.leader = null; this.vel = 0; this._pose(1); return this; }
  _ground(x, z) { return Math.max(0, this.game.world.groundHeight(x, z)); }
  show(on) { this.root.visible = on; if (!on) this._dropBubble(); }
  get visible() { return this.root.visible; }
  get arrived() { return !this.path.length; }
  distTo(p) { return Math.hypot(p.x - this.pos.x, p.z - this.pos.z); }
  face(x, z) { this.lookYaw = Math.atan2(x - this.pos.x, z - this.pos.z); }

  // along one or more points
  walkTo(points, speed = 2.6) { this.path = (Array.isArray(points) ? points : [points]).map((p) => ({ x: p.x, z: p.z })); this.speed = speed; this.leader = null; this.lookYaw = null; }
  // stay a little behind someone (an object with pos), up to a run
  follow(leader, gap = 1.8) { this.leader = leader; this.gap = gap; this.path.length = 0; this.lookYaw = null; }
  stop() { this.path.length = 0; this.leader = null; }
  // 'idle' | 'wave' | 'cheer' | 'sit' | 'salute' | 'handsUp' | 'sulk'; secs 0 = until changed
  act(pose, secs = 0) { this.pose = pose; this.poseT = secs; }
  cuff(on) { this.cuffed = on; for (const o of this.cuffs) o.visible = on; }
  talk(secs) { this.talkT = secs; }

  // ride on something: root becomes a child of `parent` at the given place, until detach()
  attach(parent, x, y, z, yaw = 0) { this.stop(); this.seat = parent; parent.add(this.root); this.root.position.set(x, y, z); this.root.rotation.set(0, yaw, 0); }
  detach() { if (!this.seat) return; this.seat.remove(this.root); this.game.scene.add(this.root); this.seat = null; }

  // a speech bubble over the head
  bubble(text, secs = 2.2) {
    this._dropBubble();
    const tex = textTexture(text, { w: 512, h: 112, color: INK_CSS, stroke: '#ffffff', bg: '#ffffff', size: 62, italic: false, font: '"Comic Sans MS", "Trebuchet MS", sans-serif' });
    this.bub = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    this.bub.scale.set(3.6, 0.79, 1); this.bub.renderOrder = 20; this.game.scene.add(this.bub); this.bubT = secs;
  }
  _dropBubble() { if (this.bub) { this.game.scene.remove(this.bub); this.bub.material.map.dispose(); this.bub.material.dispose(); this.bub = null; } }

  update(dt) {
    this.t += dt; this.talkT -= dt;
    if (this.poseT > 0 && (this.poseT -= dt) <= 0) this.pose = 'idle';
    if (this.bub) { if ((this.bubT -= dt) <= 0) this._dropBubble(); else this.bub.position.set(this.pos.x, this.pos.y + 2.9, this.pos.z); }
    if (this.seat) { this._pose(1 - Math.exp(-14 * dt)); return; }
    const p = this.pos;
    let v = 0, tx = 0, tz = 0;
    if (this.leader) {
      const L = this.leader.pos, dx = L.x - p.x, dz = L.z - p.z, d = Math.hypot(dx, dz);
      if (d > this.gap) { v = clamp((d - this.gap) * 4, 0, d > 6 ? 14.5 : 10); tx = dx / d; tz = dz / d; }
    } else if (this.path.length) {
      const q = this.path[0], dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz), step = this.speed * dt;
      if (d <= step) { p.x = q.x; p.z = q.z; this.path.shift(); } else { v = this.speed; tx = dx / d; tz = dz / d; }
    }
    this.vel = v;
    if (v > 0) {
      _c.set(p.x + tx * v * dt, p.y + 0.6, p.z + tz * v * dt);
      this.game.world.collideSphere(_c, 0.45);
      p.x = _c.x; p.z = _c.z;
      this.yaw = angleLerp(this.yaw, Math.atan2(tx, tz), 1 - Math.exp(-12 * dt));
    } else if (this.lookYaw != null) this.yaw = angleLerp(this.yaw, this.lookYaw, 1 - Math.exp(-8 * dt));
    p.y += (this._ground(p.x, p.z) - p.y) * (1 - Math.exp(-20 * dt));
    this.ph += v * dt * (v > 5 ? 1.15 : 2.2);
    this._pose(1 - Math.exp(-14 * dt));
  }

  _pose(k) {
    const f = this.fig, t = this.t, v = this.vel || 0;
    let lL = 0, lR = 0, kL = 0, kR = 0, aL = Math.sin(t * 1.6) * 0.05, aR = -aL, aLz = 0.12, aRz = -0.12, eL = -0.2, eR = -0.2, bob = Math.sin(t * 2.2) * 0.012, head = Math.sin(t * 0.7) * 0.05, lean = 0;
    if (v > 0.3) {
      const s = Math.sin(this.ph), amp = clamp(v / 6, 0.5, 1);
      lL = s * amp; lR = -s * amp; kL = Math.max(0, -Math.cos(this.ph)) * 1.1 * amp; kR = Math.max(0, Math.cos(this.ph)) * 1.1 * amp;
      aL = -s * 0.8 * amp; aR = s * 0.8 * amp; eL = eR = -0.3 - 0.5 * amp; bob = Math.abs(s) * 0.06; lean = v > 5 ? 0.16 : 0.04;
    }
    switch (this.pose) {
      case 'sit': lL = lR = -1.45; kL = kR = 1.2; break;
      case 'ride': lL = lR = -1.2; kL = kR = 1.5; aL = aR = -1.2; eL = eR = -0.3; lean = 0.35; break;
      case 'rideWave': lL = lR = -1.2; kL = kR = 1.5; aL = -1.2; eL = -0.3; aR = 0; aRz = -2.5 + Math.sin(t * 9) * 0.4; lean = 0.15; break;
      case 'wave': aR = 0; aRz = -2.6 + Math.sin(t * 9) * 0.35; break;
      case 'salute': aR = -0.6; aRz = -1.9; eR = -2.1; break;
      case 'handsUp': aL = aR = 0; aLz = 2.7; aRz = -2.7; break;
      case 'cheer': aL = aR = 0; aLz = 2.6; aRz = -2.6; bob = Math.abs(Math.sin(t * 8)) * 0.3; break;
      case 'sulk': head = 0.4; break;
      case 'point': aR = -1.5; break;
    }
    if (this.cuffed && this.pose !== 'handsUp') { aL = aR = -0.75; aLz = -0.32; aRz = 0.32; eL = eR = -0.75; }
    if (this.talkT > 0) { head += Math.sin(t * 11) * 0.09; if (!this.cuffed && this.pose === 'idle' && v < 0.3) { aR = -0.9 + Math.sin(t * 8) * 0.35; eR = -0.8; } }
    const set = (o, x, z = 0) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.z += (z - o.rotation.z) * k; };
    set(f.legL, lL); set(f.legR, lR); set(f.kneeL, kL); set(f.kneeR, kR); set(f.armL, aL, aLz); set(f.armR, aR, aRz); set(f.elbowL, eL); set(f.elbowR, eR);
    f.head.rotation.x += (head - f.head.rotation.x) * k; f.body.rotation.x += (lean - f.body.rotation.x) * k;
    f.body.position.y = 0.8 + bob;
    const blink = (t % 3.4) < 0.12 ? 0.15 : 1.12; for (const e of f.eyes) e.scale.y += (blink - e.scale.y) * 0.5;
    if (!this.seat) { this.root.position.copy(this.pos); this.root.rotation.set(0, this.yaw, 0); if (this.pose === 'sit') this.root.position.y -= 0.02; }
  }

  dispose() { this._dropBubble(); if (this.root.parent) this.root.parent.remove(this.root); }
}
const INK_CSS = '#1d1530';
