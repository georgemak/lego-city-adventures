// The taxi for Taxi Dash: today's PlayerCar driving (Spidey's speeds and hop) under a yellow coupé body with a
// roof sign whose lamp shows green (free) or red (busy). Counts its bonks and traffic hits for the fare rules.
// REQUEST(WP-B, WP-D): becomes vehicles/models/taxi.js + a Vehicle with the 'taxi' profile once those exist.
import * as THREE from 'three';
import { PlayerCar } from '../../car.js';
import { M, part, group, sphere, box, cyl, cone, torus, addOutline } from '../../models.js';

const YELLOW = 0xf2cd37, BLACK = 0x1b2a34;

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// a black city skyline along the bottom of each door with TAXI in the gap
const doorTexture = () => canvasTexture(512, 96, (g, w, h) => {
  const hs = [0.32, 0.6, 0.42, 0.82, 0.5, 0.94, 0, 0, 0, 0.88, 0.46, 0.7, 0.55, 0.3];
  const bw = w / hs.length;
  g.fillStyle = '#1b2a34';
  hs.forEach((v, i) => { if (v) g.fillRect(i * bw + 2, h * (1 - v), bw - 4, h * v); });
  g.fillRect(0, h * 0.86, w, h * 0.14);
  g.font = `900 ${(h * 0.6) | 0}px Impact, "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('TAXI', w / 2, h * 0.48);
});

// the roof sign: white, with a blue "welcome to BRICK CITY" banner and a little plane
const signTexture = () => canvasTexture(256, 80, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2c7be8'; g.beginPath(); g.roundRect(6, 24, w - 12, h - 30, 10); g.fill();
  g.fillStyle = '#2c7be8'; g.font = 'italic 900 18px "Arial Black", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('welcome to', 12, 13);
  g.fillStyle = '#ffffff'; g.font = 'italic 900 34px Impact, "Arial Black", sans-serif'; g.textAlign = 'center';
  g.fillText('BRICK CITY ✈', w / 2, 52);
});

export class Taxi extends PlayerCar {
  constructor(game) {
    // a props stand-in that tells the taxi when it bumps into traffic (PlayerCar only calls props.dynamic)
    const ref = {}, props = game.props, watch = Object.create(props);
    watch.dynamic = (c, r, vel, skip) => {
      const before = Math.hypot(vel.x, vel.z), hit = props.dynamic(c, r, vel, skip);
      if (hit && ref.taxi) { ref.taxi.hits++; ref.taxi.hitSpeed = before; }
      return hit;
    };
    super(game.scene, game.world, watch, game.fx, game.audio, YELLOW, BLACK);
    ref.taxi = this;
    this.hits = 0; this.hitSpeed = 0; this.bonks = 0;
  }

  // Faces +Z, wheels on y = 0. Same fields as PlayerCar._build so its driving code works unchanged.
  _build() {
    const root = (this.root = new THREE.Group());
    const mA = (this.mA = M(YELLOW, { roughness: 0.35 })), mB = (this.mB = M(BLACK, { roughness: 0.5 }));
    const dark = M(0x20242e), grey = M(0x6c6e68), white = M(0xffffff, { roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, transparent: true, opacity: 0.4, roughness: 0.1 });
    const glass = (g, x, y, z, rx = 0) => { const m = part(body, g, glassMat, x, y, z); m.rotation.x = rx; m.castShadow = false; m.userData.noOutline = true; return m; };
    const body = (this.body = group(root, 0, 0, 0));
    part(body, box(2.0, 0.5, 4.6), mA, 0, 0.62, 0);                       // hull
    part(body, box(2.04, 0.16, 4.4), mB, 0, 0.42, 0);                     // black sill
    part(body, box(1.9, 0.22, 1.5), mA, 0, 0.95, 1.45).rotation.x = 0.1;  // bonnet
    part(body, box(1.9, 0.3, 1.2), mA, 0, 0.98, -1.65);                   // rear deck
    for (const x of [-0.5, 0, 0.5]) for (const z of [-1.35, -1.9]) part(body, cyl(0.13, 0.13, 0.1, 10), mA, x, 1.18, z); // studs
    // cabin: black canopy on pillars, glass all round
    part(body, box(1.78, 0.12, 1.75), mB, 0, 1.62, -0.28);
    for (const s of [-1, 1]) { part(body, box(0.1, 0.52, 0.1), mB, s * 0.84, 1.36, 0.5); part(body, box(0.1, 0.52, 0.28), mB, s * 0.84, 1.36, -1.04); }
    part(body, box(1.5, 0.3, 1.6), dark, 0, 0.92, -0.25);                 // seats
    part(body, torus(0.2, 0.04, 6, 14), dark, -0.4, 1.15, 0.3).rotation.x = -0.5; // steering wheel
    glass(box(1.62, 0.5, 0.04), 0, 1.33, 0.62, -0.38);
    glass(box(1.6, 0.4, 0.04), 0, 1.36, -1.13);
    for (const s of [-1, 1]) glass(box(0.04, 0.36, 1.28), s * 0.85, 1.36, -0.27);
    // nose and tail
    part(body, box(1.5, 0.22, 0.1), mB, 0, 0.6, 2.31);                    // grille
    part(body, box(2.02, 0.14, 0.2), mB, 0, 0.36, 2.3); part(body, box(2.02, 0.14, 0.2), mB, 0, 0.36, -2.3);
    for (const s of [-1, 1]) {
      part(body, sphere(0.16), new THREE.MeshBasicMaterial({ color: 0xfff3c0 }), s * 0.68, 0.78, 2.22).userData.noOutline = true;
      part(body, box(0.42, 0.14, 0.06), new THREE.MeshBasicMaterial({ color: 0xff3030 }), s * 0.6, 0.84, -2.31).userData.noOutline = true;
    }
    // TAXI and the skyline on both doors (readable from either side)
    this.doorTex = doorTexture();
    const decal = new THREE.MeshBasicMaterial({ map: this.doorTex, transparent: true, depthWrite: false });
    for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.62), decal); d.position.set(s * 1.012, 0.64, 0.05); d.rotation.y = s * Math.PI / 2; d.renderOrder = 1; body.add(d); }
    // roof sign with the free / busy lamp
    const sign = (this.sign = group(body, 0, 1.68, -0.28));
    part(sign, box(0.36, 0.08, 1.2), mB, 0, 0.04, 0);
    part(sign, box(0.3, 0.36, 1.1), white, 0, 0.26, 0);
    this.signTex = signTexture();
    const signMat = new THREE.MeshBasicMaterial({ map: this.signTex });
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.33), signMat); p.position.set(s * 0.152, 0.26, 0); p.rotation.y = s * Math.PI / 2; sign.add(p); }
    this.lampMat = new THREE.MeshBasicMaterial({ color: 0x35e06a });
    part(sign, box(0.22, 0.12, 0.22), this.lampMat, 0, 0.5, 0.38).userData.noOutline = true;
    // turbo flames, as on the hero's car
    this.flames = [];
    for (const s of [-1, 1]) {
      const f = part(body, cone(0.14, 0.9, 8), new THREE.MeshBasicMaterial({ color: 0xffa01f }), s * 0.45, 0.5, -3.0);
      f.rotation.x = -Math.PI / 2; f.castShadow = false; f.userData.noOutline = true; f.visible = false; this.flames.push(f);
    }
    this.wheels = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const w = group(root, x * 1.06, 0.48, z * 1.5), spin = group(w, 0, 0, 0);
      part(spin, cyl(0.48, 0.48, 0.4, 16), dark).rotation.z = Math.PI / 2;
      part(spin, cyl(0.24, 0.24, 0.44, 10), grey).rotation.z = Math.PI / 2;
      part(spin, box(0.46, 0.1, 0.62), grey);
      this.wheels.push({ w, spin, front: z > 0 });
    }
    addOutline(root, 0.04);
    this.scene.add(root);
    this.blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.scale.set(1.5, 2.8, 1); this.blob.renderOrder = 2; this.scene.add(this.blob);
  }

  _bonk(...args) { if (this.bonkT <= 0) this.bonks++; super._bonk(...args); }

  setBusy(busy) { this.lampMat.color.set(busy ? 0xff3b30 : 0x35e06a); }

  // PlayerCar.place resets its physics state too, where car.js has it
  place(x, z, yaw) {
    if (super.place) { super.place(x, z, yaw); return; }
    this.pos.set(x, 0, z); this.yaw = yaw;
    this.speed = this.vy = this.steer = this.pitch = this.roll = 0; this.vel.set(0, 0, 0); this.grounded = true;
    this._place();
  }

  // the right-hand door, on the kerb side when parked with the traffic
  door(out) { return out.set(this.pos.x - Math.cos(this.yaw) * 1.6, 0, this.pos.z + Math.sin(this.yaw) * 1.6); }

  dispose() {
    this.scene.remove(this.root); this.scene.remove(this.blob);
    this.doorTex.dispose(); this.signTex.dispose();
  }
}
