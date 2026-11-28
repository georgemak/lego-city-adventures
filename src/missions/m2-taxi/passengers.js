// Taxi passengers: who they are, where they like to go, what they say, and a little walking figure for each.
// REQUEST(WP-D): the figures become npc/NPC + costumes.dress once those exist.
import * as THREE from 'three';
import { buildCitizen, M, part, box, sphere, cyl, addOutline } from '../../models.js';

// rush: true = often in a big hurry, false = never in a hurry, undefined = either
export const POOL = [
  { id: 'tina', name: 'Tina', icon: '🧳', wants: ['pier', 'tower', 'pond'], hello: 'Take me to see the sights!', pitch: 1.25,
    look: { shirt: 0xf4f1e4, pants: 0x8cc4f0, skin: 0xd9a273, hair: 0x1d1530, curls: true, glasses: true, carry: 'suitcase' } },
  { id: 'briefcase', name: 'Mr. Briefcase', icon: '💼', wants: ['tower', 'police', 'hospital'], hello: 'Big meeting, please hurry!', pitch: 0.85, rush: true,
    look: { shirt: 0x3a3f55, pants: 0x3a3f55, skin: 0xffd9b8, hair: 0x5a3c28, carry: 'briefcase' } },
  { id: 'rose', name: 'Grandma Rose', icon: '👵', wants: ['pond', 'diner'], hello: 'Not too fast, dear!', pitch: 1.05, rush: false,
    look: { shirt: 0x8a4be8, pants: 0x5a5a6e, skin: 0xffe2c8, hair: 0xd6d6dc, bun: true, carry: 'handbag' } },
  { id: 'pepe', name: 'Chef Pepe', icon: '👨‍🍳', wants: ['diner', 'hotDog'], hello: 'My soup is boiling!', pitch: 0.95, rush: true,
    look: { shirt: 0xffffff, pants: 0x3a3f55, skin: 0xf2c296, hair: 0xffffff, chefHat: true } },
  { id: 'max', name: 'Max the musician', icon: '🎸', wants: ['pier', 'pips'], hello: 'My show starts soon!', pitch: 1.0,
    look: { shirt: 0xe8352c, pants: 0x20242e, skin: 0xb07a4e, hair: 0xff8a1f, carry: 'guitar' } },
  { id: 'kai', name: 'Kai', icon: '⚽', wants: ['pond', 'start'], hello: 'To the park, please!', pitch: 1.45, rush: false,
    look: { shirt: 0x35b85a, pants: 0x2c7be8, skin: 0xf2c296, kid: true, carry: 'ball' } },
  { id: 'luna', name: 'Luna', icon: '👩‍🚀', wants: ['pips'], hello: "I'm going to a space party!", pitch: 1.5, rush: false,
    look: { shirt: 0xffffff, pants: 0xffffff, skin: 0x8a5a3a, hair: 0x1d1530, kid: true, helmet: true } },
  { id: 'nia', name: 'Nurse Nia', icon: '🩺', wants: ['hospital'], hello: 'My shift starts soon!', pitch: 1.15, rush: true,
    look: { shirt: 0x1fb8a6, pants: 0x1fb8a6, skin: 0xd9a273, hair: 0x3a2418 } },
];

export const LINES = {
  thanks: ['Thank you, driver!', 'Keep the change!', 'What a great ride!', 'Thanks a bunch!'],
  wait: 'Hey, wait for me!',
  hurry: 'Coming, coming!',
  redLight: 'Hey! That light was red!',
  pavement: "We're on the sidewalk!",
  crash: 'Ouch! Careful!',
  hop: "Wheee… no, wait, don't do that!",
  rushGo: 'GO GO GO!',
  rushCrash: ['AAAH!', 'Ha ha, again!', 'Woo-hoo!'],
};

// a citizen dressed for the part
function makeFigure(look) {
  const f = buildCitizen(look.shirt, look.pants, look.skin);
  const extra = (mesh) => { addOutline(mesh, 0.03); return mesh; };
  const [, cap, brim] = f.head.children; // head sphere, cap, brim (see buildCitizen)
  if (look.hair !== undefined) { cap.material = M(look.hair, { roughness: 0.8 }); brim.visible = false; }
  if (look.curls) for (const [x, z] of [[-0.2, -0.1], [0.2, -0.1], [0, -0.22], [-0.12, 0.12], [0.14, 0.1]]) extra(part(f.head, sphere(0.13, 10, 8), cap.material, x, 0.3, z));
  if (look.bun) extra(part(f.head, sphere(0.17, 12, 10), cap.material, 0, 0.18, -0.32));
  if (look.chefHat) extra(part(f.head, cyl(0.3, 0.26, 0.42, 14), M(0xffffff), 0, 0.5, 0));
  if (look.glasses) { const g = part(f.head, box(0.46, 0.1, 0.05), M(0x1d1530, { roughness: 0.2 }), 0, 0.02, 0.35); g.userData.noOutline = true; }
  if (look.helmet) {
    const h = part(f.head, sphere(0.52, 18, 14), new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.35, roughness: 0.05 }), 0, 0.02, 0);
    h.userData.noOutline = true; h.castShadow = false;
  }
  const hand = f.handR;
  if (look.carry === 'suitcase') extra(part(hand, box(0.5, 0.38, 0.16), M(0x8a5a32), 0, -0.24, 0));
  if (look.carry === 'briefcase') extra(part(hand, box(0.44, 0.3, 0.12), M(0x20242e), 0, -0.2, 0));
  if (look.carry === 'handbag') extra(part(hand, box(0.26, 0.22, 0.1), M(0xd94a8c), 0, -0.16, 0));
  if (look.carry === 'ball') extra(part(f.handL, sphere(0.2, 12, 10), M(0xffffff), 0, -0.18, 0.1));
  if (look.carry === 'guitar') { const gc = extra(part(f.body, box(0.42, 1.0, 0.14), M(0x20242e), 0, 0.3, -0.34)); gc.rotation.z = 0.25; }
  return f;
}

// a floating bubble over a passenger who is waiting
function bubbleTexture(icon) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffd21f'; g.strokeStyle = '#1d1530'; g.lineWidth = 8;
  g.beginPath(); g.arc(64, 56, 46, 0, Math.PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(50, 96); g.lineTo(64, 122); g.lineTo(78, 96); g.closePath(); g.fill(); g.stroke();
  g.font = '56px "Segoe UI Emoji", "Apple Color Emoji", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(icon, 64, 60);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Passenger {
  constructor(game, who) {
    this.game = game; this.who = who;
    this.fig = makeFigure(who.look);
    this.scale = who.look.kid ? 0.68 : 0.88;
    this.fig.root.scale.setScalar(this.scale);
    game.scene.add(this.fig.root);
    this.tex = bubbleTexture(who.icon);
    this.icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, depthTest: false }));
    this.icon.scale.setScalar(1.6); this.icon.renderOrder = 5;
    game.scene.add(this.icon);
    this.pos = new THREE.Vector3(); this.yaw = 0; this.target = null; this.speed = 2.6;
    this.ph = Math.random() * 6; this.t = 0; this.waving = false; this.visible = true;
    this.calling = true; // waving for a taxi: show the bubble (off once they have had their ride)
  }

  place(x, z, yaw) { this.pos.set(x, 0, z); this.yaw = yaw; this.target = null; }
  walkTo(x, z, speed = 2.6) { this.target = { x, z }; this.speed = speed; }
  get arrived() { return !this.target; }
  show(on) { this.visible = on; this.fig.root.visible = on; if (!on) this.icon.visible = false; }

  update(dt) {
    this.t += dt;
    const f = this.fig, p = this.pos;
    let moving = false;
    if (this.target) {
      const dx = this.target.x - p.x, dz = this.target.z - p.z, d = Math.hypot(dx, dz), step = this.speed * dt;
      if (d <= step) { p.x = this.target.x; p.z = this.target.z; this.target = null; }
      else { p.x += (dx / d) * step; p.z += (dz / d) * step; this.yaw = Math.atan2(dx, dz); moving = true; }
    }
    p.y = Math.max(0, this.game.world.groundHeight(p.x, p.z));
    // walk cycle like the hero's, or a wave
    const k = 1 - Math.exp(-14 * dt);
    const set = (o, x, z = 0) => { o.rotation.x += (x - o.rotation.x) * k; o.rotation.z += (z - o.rotation.z) * k; };
    if (moving) {
      this.ph += this.speed * dt * 2.4; const s = Math.sin(this.ph);
      set(f.legL, s * 0.8); set(f.legR, -s * 0.8); set(f.kneeL, Math.max(0, -Math.cos(this.ph)) * 0.9); set(f.kneeR, Math.max(0, Math.cos(this.ph)) * 0.9);
      set(f.armL, -s * 0.6, 0.12); set(f.armR, s * 0.6, -0.12);
    } else {
      set(f.legL, 0); set(f.legR, 0); set(f.kneeL, 0); set(f.kneeR, 0); set(f.armL, Math.sin(this.t * 1.6) * 0.05, 0.12);
      if (this.waving) { set(f.armR, 0, -2.6 + Math.sin(this.t * 9) * 0.35); set(f.elbowR, -0.3); }
      else { set(f.armR, -Math.sin(this.t * 1.6) * 0.05, -0.12); set(f.elbowR, -0.2); }
    }
    f.body.position.y = 0.8 + (moving ? Math.abs(Math.sin(this.ph)) * 0.05 : 0);
    f.root.position.copy(p); f.root.rotation.y = this.yaw;
    this.icon.visible = this.visible && this.waving && this.calling;
    this.icon.position.set(p.x, p.y + 2.9 * (this.scale / 0.88) + Math.sin(this.t * 3) * 0.15, p.z);
  }

  dispose() {
    this.game.scene.remove(this.fig.root); this.game.scene.remove(this.icon);
    this.icon.material.dispose(); this.tex.dispose();
  }
}
