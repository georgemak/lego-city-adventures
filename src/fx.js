// Particles, comic-book word pops and screen shake.
import * as THREE from 'three';
import { textTexture } from './textures.js';

const MAXP = 1500;
const CONFETTI = [0xff4d6d, 0xffd23d, 0x3ddc84, 0x3da5ff, 0xb86bff, 0xff8a3d, 0xffffff];
const _c = new THREE.Color();

export class FX {
  constructor(scene) {
    this.scene = scene; this.shake = 0; this.n = 0;
    this.pos = new Float32Array(MAXP * 3); this.col = new Float32Array(MAXP * 3);
    this.size = new Float32Array(MAXP); this.alpha = new Float32Array(MAXP);
    this.vel = new Float32Array(MAXP * 3); this.life = new Float32Array(MAXP); this.max = new Float32Array(MAXP);
    this.grav = new Float32Array(MAXP); this.drag = new Float32Array(MAXP); this.s0 = new Float32Array(MAXP); this.grow = new Float32Array(MAXP);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    this.uniforms = { uScale: { value: 600 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false,
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vA <= 0.0) discard; gl_FragColor = vec4(vC, smoothstep(0.5, 0.38, d) * vA);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(g, mat); this.points.frustumCulled = false; this.points.renderOrder = 5;
    scene.add(this.points);

    this.words = []; this.texCache = new Map();
    for (let i = 0; i < 12; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, fog: false }));
      s.visible = false; s.renderOrder = 999; scene.add(s);
      this.words.push({ s, t: 0, life: 0, size: 1, vy: 0 });
    }
  }

  spawn(x, y, z, vx, vy, vz, life, size, color, grav = 0, drag = 0, grow = 0) {
    const i = this.n; this.n = (this.n + 1) % MAXP;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    _c.set(color); this.col[i * 3] = _c.r; this.col[i * 3 + 1] = _c.g; this.col[i * 3 + 2] = _c.b;
    this.life[i] = life; this.max[i] = life; this.s0[i] = size; this.grav[i] = grav; this.drag[i] = drag; this.grow[i] = grow;
  }

  burst(p, n, o = {}) {
    const cols = o.colors || [0xffffff], sp = o.speed || 6, up = o.up || 0, life = o.life || 0.7, size = o.size || 0.35;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, e = o.flat ? 0 : Math.random() * 2 - 1, r = Math.sqrt(1 - e * e), s = sp * (0.35 + Math.random() * 0.65);
      this.spawn(p.x, p.y, p.z, Math.cos(a) * r * s, e * s + up, Math.sin(a) * r * s, life * (0.6 + Math.random() * 0.6), size * (0.6 + Math.random() * 0.8),
        cols[(Math.random() * cols.length) | 0], o.grav != null ? o.grav : 12, o.drag || 0.5, o.grow || 0);
    }
  }
  confetti(p, n = 90) { this.burst(p, n, { colors: CONFETTI, speed: 13, up: 9, grav: 14, life: 1.8, size: 0.4, drag: 1.2 }); }
  dust(p, n = 16) { this.burst(p, n, { colors: [0xd8d2c4, 0xbfb8a8], speed: 5, flat: true, up: 1, grav: -1, life: 0.6, size: 0.7, drag: 2.5, grow: 1.5 }); }
  splash(p, n = 50) { this.burst(p, n, { colors: [0xbfe6ff, 0xffffff, 0x7fc4f5], speed: 9, up: 11, grav: 22, life: 1.1, size: 0.5 }); }
  sparkle(p, color = 0xffe14d, n = 10) { this.burst(p, n, { colors: [color, 0xffffff], speed: 5, up: 2, grav: 4, life: 0.5, size: 0.3 }); }
  firework(p) {
    const c = CONFETTI[(Math.random() * CONFETTI.length) | 0];
    this.burst(p, 110, { colors: [c, 0xffffff], speed: 24, grav: 7, life: 1.6, size: 0.9, drag: 1.4 });
  }

  pop(text, p, color = '#ffe14d', size = 3.2) {
    let w = this.words.find((x) => !x.s.visible);
    if (!w) w = this.words.reduce((a, b) => (a.t > b.t ? a : b));
    const key = text + color;
    let tex = this.texCache.get(key);
    if (!tex) { tex = textTexture(text, { color, stroke: '#1d1530', w: 512, h: 160, size: 110 }); this.texCache.set(key, tex); }
    w.s.material.map = tex; w.s.material.opacity = 1; w.s.material.rotation = (Math.random() - 0.5) * 0.4;
    w.s.position.set(p.x, p.y, p.z); w.s.visible = true; w.t = 0; w.life = 1.0; w.size = size;
  }

  update(dt, camera, viewH) {
    this.uniforms.uScale.value = viewH / (2 * Math.tan((camera.fov * Math.PI) / 360));
    const { pos, vel, life, max, size, alpha, s0, grav, drag, grow } = this;
    for (let i = 0; i < MAXP; i++) {
      if (life[i] <= 0) { if (alpha[i] !== 0) { alpha[i] = 0; size[i] = 0; } continue; }
      life[i] -= dt;
      const k = i * 3, f = Math.max(0, 1 - drag[i] * dt);
      vel[k] *= f; vel[k + 2] *= f; vel[k + 1] = vel[k + 1] * f - grav[i] * dt;
      pos[k] += vel[k] * dt; pos[k + 1] += vel[k + 1] * dt; pos[k + 2] += vel[k + 2] * dt;
      const t = Math.max(0, life[i] / max[i]);
      alpha[i] = Math.min(1, t * 2.5); size[i] = s0[i] * (1 + grow[i] * (1 - t));
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.aSize.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true; g.attributes.aColor.needsUpdate = true;
    for (const w of this.words) {
      if (!w.s.visible) continue;
      w.t += dt;
      const u = w.t / w.life;
      if (u >= 1) { w.s.visible = false; continue; }
      const e = u < 0.2 ? (u / 0.2) * 1.25 : 1.25 - Math.min(1, (u - 0.2) / 0.15) * 0.25;
      const d = w.s.position.distanceTo(camera.position), sc = w.size * e * Math.max(1, d / 16);
      w.s.scale.set(sc * 3.2, sc, 1);
      w.s.position.y += dt * 1.6;
      w.s.material.opacity = u > 0.65 ? 1 - (u - 0.65) / 0.35 : 1;
    }
    this.shake = Math.max(0, this.shake - dt * 2.5);
  }
}
