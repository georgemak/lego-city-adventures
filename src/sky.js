// Sky dome, sun/moon light, fog and the day-night cycle.
import * as THREE from 'three';
import { lerp } from './util.js';

const C = (h) => new THREE.Color(h);
const KEYS = {
  day: { top: C('#2f7fe0'), hor: C('#bfe4ff'), sun: C('#fff3d8'), sunI: 3.0, hs: C('#d4e9ff'), hg: C('#9a9c88'), hi: 1.55, fog: C('#c3e2fa'), night: 0, dir: new THREE.Vector3(0.45, 0.8, 0.4).normalize() },
  sunset: { top: C('#4a4aa8'), hor: C('#ffb07a'), sun: C('#ffad6b'), sunI: 2.4, hs: C('#ffcdb0'), hg: C('#77627a'), hi: 1.2, fog: C('#f2b693'), night: 0.45, dir: new THREE.Vector3(0.85, 0.28, 0.35).normalize() },
  night: { top: C('#070d30'), hor: C('#27367a'), sun: C('#a6bcff'), sunI: 1.5, hs: C('#93a6f2'), hg: C('#4c4c7c'), hi: 1.8, fog: C('#1b2758'), night: 1, dir: new THREE.Vector3(-0.4, 0.75, -0.3).normalize() },
};
const SEQ = [[0, 'day'], [0.46, 'day'], [0.55, 'sunset'], [0.63, 'night'], [0.88, 'night'], [0.94, 'sunset'], [1, 'day']];
export const DAY_LENGTH = 420; // seconds for a full cycle

export class Sky {
  constructor(scene) {
    this.scene = scene;
    this.tod = 0.08; this.night = 0;
    this.dir = new THREE.Vector3(0.45, 0.8, 0.4).normalize();
    scene.fog = new THREE.Fog(0xc3e2fa, 170, 1750);
    this.hemi = new THREE.HemisphereLight(0xd4e9ff, 0x9a9c88, 1.5);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff3d8, 3);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera;
    sc.left = -75; sc.right = 75; sc.top = 75; sc.bottom = -75; sc.near = 10; sc.far = 620;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.35;
    scene.add(this.sun); scene.add(this.sun.target);

    this.uniforms = {
      top: { value: C('#2f7fe0') }, hor: { value: C('#bfe4ff') }, sunDir: { value: this.dir.clone() },
      sunCol: { value: C('#fff3d8') }, stars: { value: 0 }, time: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
      fragmentShader: `
        uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float stars; uniform float time;
        varying vec3 vDir;
        float hash(vec3 p){ p = fract(p*0.3183099+0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(hor, top, pow(h, 0.5));
          col = mix(col, hor*0.9, smoothstep(0.0, -0.25, d.y));
          float s = max(dot(d, sunDir), 0.0);
          col += sunCol * (smoothstep(0.9993, 0.9996, s)*3.0 + pow(s, 14.0)*0.3 + pow(s, 120.0)*0.5);
          if (stars > 0.01) {
            vec3 g = floor(d*190.0); float r = hash(g);
            float st = step(0.9965, r) * (0.55 + 0.45*sin(time*2.5 + r*200.0));
            col += vec3(st) * stars * smoothstep(0.02, 0.3, d.y);
          }
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), mat);
    this.dome.frustumCulled = false; this.dome.renderOrder = 1000;
    scene.add(this.dome);
    this._a = new THREE.Color(); this.cur = { sunI: 3, hi: 1.5 };
  }

  setShadows(size) {
    this.sun.castShadow = size > 0;
    if (size > 0 && this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
  }

  update(dt, focus, camera, time) {
    this.tod = (this.tod + dt / DAY_LENGTH) % 1;
    let i = 0; while (i < SEQ.length - 2 && this.tod >= SEQ[i + 1][0]) i++;
    const a = KEYS[SEQ[i][1]], b = KEYS[SEQ[i + 1][1]];
    let t = (this.tod - SEQ[i][0]) / (SEQ[i + 1][0] - SEQ[i][0]); t = t * t * (3 - 2 * t);
    const u = this.uniforms;
    u.top.value.copy(a.top).lerp(b.top, t); u.hor.value.copy(a.hor).lerp(b.hor, t);
    u.sunCol.value.copy(a.sun).lerp(b.sun, t);
    this.dir.copy(a.dir).lerp(b.dir, t).normalize(); u.sunDir.value.copy(this.dir);
    this.night = lerp(a.night, b.night, t);
    u.stars.value = Math.max(0, this.night - 0.4) * 1.6; u.time.value = time;
    this.scene.fog.color.copy(a.fog).lerp(b.fog, t);
    this.hemi.color.copy(a.hs).lerp(b.hs, t); this.hemi.groundColor.copy(a.hg).lerp(b.hg, t);
    this.hemi.intensity = lerp(a.hi, b.hi, t);
    this.sun.color.copy(a.sun).lerp(b.sun, t); this.sun.intensity = lerp(a.sunI, b.sunI, t);
    const fx = Math.round(focus.x / 4) * 4, fy = Math.round(focus.y / 4) * 4, fz = Math.round(focus.z / 4) * 4;
    this.sun.target.position.set(fx, fy, fz);
    this.sun.position.set(fx + this.dir.x * 300, fy + this.dir.y * 300, fz + this.dir.z * 300);
    this.dome.position.copy(camera.position);
  }
}
