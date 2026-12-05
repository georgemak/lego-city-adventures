// Fires: every place that can burn in a call is a slot { id, pos, normal, hp 0…100, links }. A burning slot is a
// cluster of toy-flame cards that always face the camera (bigger with more hp), a smoke column and, for the two
// nearest fires, a real flickering orange light. Fires grow while nobody sprays them, and one that stays at full size
// lights its linked neighbours. Water and foam mark the slots they touch each frame; update() takes the hp off.
// When a slot goes out: PSSSHH, a white steam puff, the smoke turns white and fades, and a soot mark stays a while.
// Draw calls: flames 1, soot 1 (smoke and steam use the shared fx points).
import * as THREE from 'three';
import { makeCanvas, canvasTex } from '../../textures.js';

const MAX_SLOTS = 16, PER = 7, SOOT_LIFE = 45;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler(), _v = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);

// a toy flame: orange outside, yellow inside, a pale core, with a dark outline like a printed sticker
function flameTexture() {
  const [c, g] = makeCanvas(128, 256);
  const shape = (s, dy) => {
    g.beginPath(); g.moveTo(64, 10 + dy);
    g.bezierCurveTo(64 + 30 * s, 70 + dy, 64 + 62 * s, 120, 64 + 54 * s, 180);
    g.bezierCurveTo(64 + 48 * s, 230, 64 + 22 * s, 248, 64, 248);
    g.bezierCurveTo(64 - 22 * s, 248, 64 - 48 * s, 230, 64 - 54 * s, 180);
    g.bezierCurveTo(64 - 60 * s, 130, 64 - 40 * s, 110, 64 - 30 * s, 76 + dy * 0.5);
    g.bezierCurveTo(64 - 26 * s, 110, 64 - 12 * s, 116, 64 - 8 * s, 120);
    g.bezierCurveTo(64 - 14 * s, 80, 64 - 4 * s, 40, 64, 10 + dy);
    g.closePath();
  };
  g.lineJoin = 'round';
  shape(1, 0); g.fillStyle = '#ff5a14'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#7a1d08'; g.stroke();
  g.save(); g.translate(0, 70); g.scale(1, 0.72); shape(0.62, 30); g.fillStyle = '#ffc21f'; g.fill(); g.restore();
  g.save(); g.translate(0, 150); g.scale(1, 0.42); shape(0.3, 60); g.fillStyle = '#fff4b8'; g.fill(); g.restore();
  return canvasTex(c, { repeat: false });
}

export class Fires {
  constructor(game) {
    this.game = game; this.slots = []; this.events = []; this.t = 0;
    const scene = game.scene;
    this.tex = flameTexture();
    const geo = new THREE.PlaneGeometry(1.2, 2.4).translate(0, 1.2, 0);
    this.flames = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide, fog: false }), MAX_SLOTS * PER);
    this.flames.frustumCulled = false; this.flames.renderOrder = 3; this.flames.count = 0; scene.add(this.flames);
    this.soot = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 18), new THREE.MeshBasicMaterial({ color: 0x1a1a1f, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), MAX_SLOTS);
    this.soot.frustumCulled = false; this.soot.renderOrder = 1; this.soot.count = 0; scene.add(this.soot);
    // two real lights, always in the scene (adding or removing lights makes every material rebuild)
    this.lights = [0, 1].map(() => { const l = new THREE.PointLight(0xff8a2a, 0, 26, 1.4); l.castShadow = false; scene.add(l); return l; });
    this.rnd = [];
    for (let i = 0; i < PER; i++) this.rnd.push({ a: (i / PER) * Math.PI * 2 + i, r: i === 0 ? 0 : 0.45 + ((i * 37) % 10) / 18, h: i === 0 ? 1 : 0.55 + ((i * 53) % 10) / 22, ph: i * 1.7 });
  }

  // def: { id, pos {x, y, z}, normal [x, y, z] (wall fires lean out of it), hp, size, wide, links: [ids], what }
  add(def) {
    const s = {
      id: def.id, what: def.what || def.id, pos: new THREE.Vector3(def.pos.x, def.pos.y, def.pos.z),
      normal: new THREE.Vector3(...(def.normal || [0, 1, 0])), size: def.size || 1, wide: def.wide != null ? def.wide : 0.6,
      hp: def.hp || 0, burning: (def.hp || 0) > 0, linkIds: def.links || [], links: [], fullT: 0, steamT: 0, sootT: 0, smokeT: 0,
      wet: false, foam: false, wasLit: (def.hp || 0) > 0,
    };
    this.slots.push(s);
    for (const o of this.slots) o.links = o.linkIds.map((id) => this.slots.find((q) => q.id === id)).filter(Boolean);
    return s;
  }
  clear() { this.slots.length = 0; this.flames.count = 0; this.soot.count = 0; for (const l of this.lights) l.intensity = 0; }
  byId(id) { return this.slots.find((s) => s.id === id); }

  get burning() { let n = 0; for (const s of this.slots) if (s.burning) n++; return n; }
  get allOut() { return this.slots.length > 0 && this.burning === 0; }
  // how bad it is: the sum of hp over what it could be if every slot burned at full size
  get danger() { if (!this.slots.length) return 0; let h = 0; for (const s of this.slots) h += s.burning ? s.hp : 0; return h / (100 * this.slots.length); }

  // the middle of the flames, where water must land
  centre(s, out) { return out.copy(s.pos).addScaledVector(UP, 0.35 * s.size); }
  nearest(p, maxD = Infinity, filter = null) {
    let best = null, bd = maxD;
    for (const s of this.slots) { if (!s.burning || (filter && !filter(s))) continue; const d = s.pos.distanceTo(p); if (d < bd) { bd = d; best = s; } }
    return best;
  }
  // water: wet every burning slot within r of p (each slot takes damage once a frame, however many drops)
  wetAt(p, r = 2.5) {
    let hit = null;
    for (const s of this.slots) { if (!s.burning) continue; if (this.centre(s, _v).distanceToSquared(p) < r * r) { s.wet = true; hit = s; } }
    return hit;
  }
  light(s, hp = 30) { if (s.burning) return; s.burning = true; s.hp = hp; s.fullT = 0; s.steamT = 0; s.wasLit = true; }

  // opts: { grow: fires may grow and spread, rate (hp/s), spreadAfter (s), water, foam (hp/s off when hit) }
  update(dt, camera, opts) {
    const fx = this.game.fx, ev = this.events; ev.length = 0;
    this.t += dt;
    for (const s of this.slots) {
      if (s.burning) {
        if (s.wet) s.hp -= opts.water * dt;
        if (s.foam) s.hp -= opts.foam * dt;
        if (s.hp <= 0) { this._out(s); continue; }
        if (opts.grow && !s.wet && !s.foam) {
          s.hp = Math.min(100, s.hp + opts.rate * dt);
          if (s.hp >= 99.5) {
            s.fullT += dt;
            if (s.fullT >= opts.spreadAfter) {
              s.fullT = 0;
              for (const o of s.links) if (!o.burning) { this.light(o, 30); ev.push({ type: 'spread', from: s, to: o }); }
            }
          } else s.fullT = 0;
        }
        // smoke: more with a bigger fire
        if ((s.smokeT -= dt) <= 0) {
          const k = s.hp / 100; s.smokeT = 0.34 - 0.2 * k;
          const top = s.pos.y + s.size * (0.6 + 1.4 * k);
          fx.spawn(s.pos.x + (Math.random() - 0.5) * s.wide, top, s.pos.z + (Math.random() - 0.5) * s.wide, 0.5 + Math.random() * 0.4, 1.8 + k * 1.4, 0.25, 3.4, (0.9 + k * 0.9) * s.size, Math.random() < 0.5 ? 0x4d5058 : 0x62656d, -0.5, 0.35, 2.6);
        }
      } else if (s.steamT > 0) {
        s.steamT -= dt;
        if ((s.smokeT -= dt) <= 0) { s.smokeT = 0.18; fx.spawn(s.pos.x, s.pos.y + 0.3, s.pos.z, 0.3, 1.6, 0.2, 2.2, 0.9 * s.size * Math.min(1, s.steamT), 0xf2f5f9, -0.4, 0.4, 2.2); }
      }
      s.wet = s.foam = false;
    }
    this._draw(camera, dt);
  }

  _out(s) {
    const g = this.game;
    s.burning = false; s.hp = 0; s.fullT = 0; s.steamT = 3; s.sootT = SOOT_LIFE; s.smokeT = 0;
    g.audio.noise(1.1, { f: 4200, to: 900, type: 'highpass', vol: 0.32 });   // PSSSHH
    g.fx.burst(_p.copy(s.pos).addScaledVector(UP, 0.4), 26, { colors: [0xffffff, 0xe8eef5], speed: 4, up: 3, grav: -1.5, life: 1.4, size: 1.1 * s.size, drag: 1.2, grow: 1.6 });
    this.events.push({ type: 'out', slot: s });
  }

  _draw(camera, dt) {
    const cam = camera.position, t = this.t;
    let n = 0, ns = 0;
    const lit = [];
    for (const s of this.slots) {
      if (s.burning) {
        lit.push(s);
        const k = 0.28 + 0.72 * (s.hp / 100), yawToCam = Math.atan2(cam.x - s.pos.x, cam.z - s.pos.z);
        // flames spread across the wall for wall fires, round in a disc otherwise
        const wall = Math.abs(s.normal.y) < 0.5, tx = wall ? -s.normal.z : 1, tz = wall ? s.normal.x : 0;
        for (let i = 0; i < PER; i++) {
          const r = this.rnd[i], fl = 1 + 0.2 * Math.sin(t * 11 + r.ph) + 0.1 * Math.sin(t * 23 + r.ph * 2);
          let ox, oz;
          if (wall) { const u = Math.cos(r.a) * r.r * s.wide * 1.6; ox = tx * u + s.normal.x * 0.15 * Math.abs(Math.sin(r.a)); oz = tz * u + s.normal.z * 0.15 * Math.abs(Math.sin(r.a)); }
          else { ox = Math.cos(r.a) * r.r * s.wide; oz = Math.sin(r.a) * r.r * s.wide; }
          const h = s.size * k * r.h, base = s.pos.y - 0.45 * s.size;
          _e.set(0, yawToCam, Math.sin(t * 7 + r.ph) * 0.12, 'YXZ'); _q.setFromEuler(_e);
          this.flames.setMatrixAt(n++, _m.compose(_p.set(s.pos.x + ox, base, s.pos.z + oz), _q, _s.set(h * 0.85, h * fl, h)));
        }
      }
      if (s.sootT > 0 && s.wasLit) {
        s.sootT -= dt;
        const k = Math.min(1, s.sootT / 5) * s.size * 1.1;
        if (Math.abs(s.normal.y) < 0.5) { _q.setFromUnitVectors(Z, s.normal); _p.copy(s.pos).addScaledVector(s.normal, -0.32); _p.y += 0.2 * s.size; }
        else { _q.setFromUnitVectors(Z, UP); _p.set(s.pos.x, s.sootY != null ? s.sootY : s.pos.y - 0.4 * s.size, s.pos.z); }
        this.soot.setMatrixAt(ns++, _m.compose(_p, _q, _s.set(k, k, k)));
      }
    }
    this.flames.count = n; this.soot.count = ns;
    if (n) this.flames.instanceMatrix.needsUpdate = true;
    if (ns) this.soot.instanceMatrix.needsUpdate = true;
    // the two burning slots nearest the camera get the real lights
    lit.sort((a, b) => a.pos.distanceToSquared(cam) - b.pos.distanceToSquared(cam));
    this.lights.forEach((l, i) => {
      const s = lit[i];
      if (!s) { l.intensity = 0; return; }
      l.position.copy(s.pos).addScaledVector(s.normal, Math.abs(s.normal.y) < 0.5 ? 1.2 : 0).addScaledVector(UP, 0.8 * s.size);
      l.intensity = (6 + 14 * (s.hp / 100)) * (0.85 + 0.15 * Math.sin(t * 17 + i * 2) + 0.08 * Math.sin(t * 31));
    });
  }

  dispose() {
    const scene = this.game.scene;
    scene.remove(this.flames); scene.remove(this.soot); for (const l of this.lights) scene.remove(l);
    this.flames.geometry.dispose(); this.flames.material.dispose(); this.soot.geometry.dispose(); this.soot.material.dispose(); this.tex.dispose();
  }
}
