// Everything Mission 1 puts in the world: the painted boxes and cone gates in the yard, a bobbing arrow over the next
// target, the glowing stop line and turn arrow at the next city light, the school-zone signs, and the learner
// plates and roof sign on the hero's car. All of it is removed again by dispose().
import * as THREE from 'three';
import { textTexture, makeCanvas, canvasTex } from '../../textures.js';
import { SCHOOL } from '../../city/landmarks/driving-school.js';

const Y = 0.2; // the yard is pavement height
const _l = new THREE.Vector3(), _q = new THREE.Quaternion();

// a painted box on the ground: coloured outline and a soft glowing fill
function paintedBox(w, d, color, label, southbound = true) {
  const g = new THREE.Group();
  const line = new THREE.MeshBasicMaterial({ color });
  const fill = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, depthWrite: false });
  const bar = (x, z, bw, bd) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd).rotateX(-Math.PI / 2), line); m.position.set(x, 0.03, z); g.add(m); };
  bar(0, -d / 2, w + 0.5, 0.5); bar(0, d / 2, w + 0.5, 0.5); bar(-w / 2, 0, 0.5, d); bar(w / 2, 0, 0.5, d);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), fill); f.position.y = 0.025; g.add(f);
  if (label) {
    const t = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, w * 0.32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: textTexture(label, { w: 512, h: 180, color: '#ffffff', stroke: '#1d1530', size: 140 }), transparent: true, depthWrite: false }));
    t.position.set(0, 0.04, 0); t.rotation.y = southbound ? Math.PI : 0; g.add(t); // readable for the driver coming in
  }
  g.userData = { w, d, fill };
  return g;
}

function makeCone() {
  const g = new THREE.Group();
  const orange = new THREE.MeshLambertMaterial({ color: 0xff7a1a }), white = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.62), orange); base.position.y = 0.04; g.add(base);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.8, 12), orange); c.position.y = 0.46; c.castShadow = true; g.add(c);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.14, 12), white); band.position.y = 0.52; g.add(band);
  return g;
}

function makeArrow(color) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color });
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.4, 4), m); head.rotation.x = Math.PI; head.position.y = 0.7; g.add(head);
  const stem = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.6), m); stem.position.y = 2.0; g.add(stem);
  return g;
}

// a big green arrow sign hanging over the next crossing, facing the driver: up = straight on, sideways = turn
function makeTurnArrow() {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const s = new THREE.Shape();
  s.moveTo(-0.6, -1.6); s.lineTo(0.6, -1.6); s.lineTo(0.6, 0.2); s.lineTo(1.5, 0.2); s.lineTo(0, 1.9); s.lineTo(-1.5, 0.2); s.lineTo(-0.6, 0.2); s.closePath();
  const geo = new THREE.ShapeGeometry(s);
  const a = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x35e06a, side: THREE.DoubleSide })); a.scale.setScalar(1.4); inner.add(a);
  const edge = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x1d1530, side: THREE.DoubleSide })); edge.scale.setScalar(1.65); edge.position.set(0, -0.05, -0.04); inner.add(edge);
  g.userData.inner = inner;
  return g;
}

function schoolSign() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.2, 8), new THREE.MeshLambertMaterial({ color: 0x9aa0aa })); pole.position.y = 1.6; g.add(pole);
  const [c, x] = makeCanvas(256, 256);
  x.fillStyle = '#fff'; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill();
  x.lineWidth = 30; x.strokeStyle = '#e8352c'; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke();
  x.fillStyle = '#1d1530'; x.font = '900 120px "Arial Black", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('30', 128, 136);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.7, 28), new THREE.MeshBasicMaterial({ map: canvasTex(c, { repeat: false }), side: THREE.DoubleSide })); disc.position.y = 3.1; g.add(disc);
  const kids = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.6), new THREE.MeshBasicMaterial({ map: textTexture('SCHOOL', { w: 256, h: 128, color: '#1d1530', stroke: '#ffe14d', bg: '#ffe14d', size: 80, italic: false }), side: THREE.DoubleSide }));
  kids.position.y = 2.1; g.add(kids);
  return g;
}

export class Course {
  constructor(scene) {
    this.scene = scene;
    const g = (this.group = new THREE.Group()); g.name = 'm1course'; scene.add(g);
    const lx = SCHOOL.laneX;
    this.boxes = {
      go: paintedBox(6, 8, 0x35e06a, 'STOP'),
      back: paintedBox(6, 8, 0x2c9be8, 'BACK UP'),
      finish: paintedBox(6, 8, 0xffc91f, 'FINISH', false), // driven into heading north, back from the city
    };
    this.boxes.go.position.set(lx, Y, -11); this.boxes.back.position.set(lx, Y, -21); this.boxes.finish.position.set(lx, Y, 5);
    for (const k in this.boxes) { this.boxes[k].visible = false; g.add(this.boxes[k]); }
    // three gates of two cones each, swinging left and right of the lane
    this.gates = [[lx - 3, -2], [lx + 3, 6], [lx - 3, 14]].map(([x, z]) => {
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x35e06a, transparent: true, opacity: 0.45, depthWrite: false }));
      glow.position.set(x, Y + 0.03, z); glow.visible = false; g.add(glow);
      const cones = [-1, 1].map((s) => { const c = makeCone(); g.add(c); return { obj: c, home: new THREE.Vector3(x + s * 2.9, Y, z), vel: new THREE.Vector3(), spin: new THREE.Vector3(), down: false }; });
      return { x, z, half: 2.5, glow, cones };
    });
    this.cones = this.gates.flatMap((gt) => gt.cones);
    this.arrow = makeArrow(0xffe14d); this.arrow.visible = false; g.add(this.arrow);
    // city: a stop line on the road and a turn arrow over the next light
    this.stopMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    this.stopLine = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), this.stopMat); this.stopLine.visible = false; g.add(this.stopLine);
    this.turn = makeTurnArrow(); this.turn.visible = false; g.add(this.turn);
    this.signs = [];
    this.t = 0; this.arrowAt = null;
    this.resetCones(); this.showGates(false);
  }

  show(name) { for (const k in this.boxes) this.boxes[k].visible = k === name; }
  // is the car (centre) inside the named box, by the margin needed for the whole car to fit?
  inBox(name, car) {
    const b = this.boxes[name], dx = Math.abs(car.pos.x - b.position.x), dz = Math.abs(car.pos.z - b.position.z);
    return dx < b.userData.w / 2 - 0.9 && dz < b.userData.d / 2 - 1.2;
  }

  resetCones() {
    for (const c of this.cones) { c.down = false; c.obj.position.copy(c.home); c.obj.rotation.set(0, 0, 0); c.vel.set(0, 0, 0); }
  }
  showGates(on, next = -1) {
    for (const c of this.cones) c.obj.visible = on;
    this.gates.forEach((gt, i) => { gt.glow.visible = on && i === next; });
  }

  pointAt(x, y, z) { this.arrowAt = x == null ? null : new THREE.Vector3(x, y, z); this.arrow.visible = !!this.arrowAt; }

  // the glowing line across the lane before a light; red and pulsing when the light is red
  stopLineAt(p, along, w, red) {
    if (!p) { this.stopLine.visible = false; return; }
    this.stopLine.visible = true; this.stopLine.position.set(p.x, 0.04, p.z);
    this.stopLine.scale.set(along === 'x' ? 0.7 : w, 1, along === 'x' ? w : 0.7);
    this.stopMat.color.set(red ? 0xff3b30 : 0xffffff); this.stopMat.opacity = red ? 0.65 + Math.sin(this.t * 10) * 0.3 : 0.85;
  }
  // p: where the sign hangs; (dx, dz): the way the driver comes in; turn: 'right' | 'straight'
  turnArrowAt(p, dx, dz, turn) {
    if (!p) { this.turn.visible = false; return; }
    this.turn.visible = true; this.turn.position.set(p.x, 5.2, p.z); this.turn.rotation.y = Math.atan2(-dx, -dz);
    this.turn.userData.inner.rotation.z = turn === 'right' ? -Math.PI / 2 : 0;
  }

  addSchoolSigns(spots) {
    for (const [x, z, yaw] of spots) { const s = schoolSign(); s.position.set(x, Y, z); s.rotation.y = yaw; this.group.add(s); this.signs.push(s); }
  }

  // knock over any cone the car touches; returns how many fell this frame
  knock(car) {
    let n = 0;
    const inv = _q.copy(car.root.quaternion).invert();
    for (const c of this.cones) {
      if (c.down || !c.obj.visible) continue;
      _l.copy(c.obj.position).sub(car.pos).applyQuaternion(inv);
      if (Math.abs(_l.x) < 1.2 && Math.abs(_l.z) < 2.45 && _l.y < 1.5) {
        c.down = true; n++;
        c.vel.set(car.vel.x * 1.1 + (Math.random() - 0.5) * 3, 5 + Math.random() * 2, car.vel.z * 1.1 + (Math.random() - 0.5) * 3);
        c.spin.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 14);
      }
    }
    return n;
  }

  update(dt) {
    this.t += dt;
    for (const c of this.cones) {
      if (!c.down || c.vel.lengthSq() < 1e-4) continue;
      const o = c.obj; o.position.addScaledVector(c.vel, dt); c.vel.y -= 25 * dt;
      o.rotation.x += c.spin.x * dt; o.rotation.y += c.spin.y * dt; o.rotation.z += c.spin.z * dt;
      if (o.position.y < Y) { o.position.y = Y; c.vel.multiplyScalar(0.4); c.vel.y = Math.abs(c.vel.y) * 0.3; c.spin.multiplyScalar(0.5); o.rotation.x = Math.PI / 2; if (c.vel.length() < 0.6) c.vel.set(0, 0, 0); }
    }
    if (this.arrowAt) { this.arrow.position.set(this.arrowAt.x, this.arrowAt.y + 1.2 + Math.sin(this.t * 4) * 0.4, this.arrowAt.z); this.arrow.rotation.y += dt * 2; }
    if (this.turn.visible) this.turn.position.y = 5.2 + Math.sin(this.t * 3) * 0.3;
    for (const gt of this.gates) if (gt.glow.visible) gt.glow.material.opacity = 0.3 + Math.sin(this.t * 6) * 0.2;
  }

  dispose() { this.scene.remove(this.group); }
}

// Learner look for the hero's car: white with red trim, red L plates front and back, and a roof sign.
export function decorateCar(car) {
  const parts = [];
  const lTex = textTexture('L', { w: 128, h: 128, color: '#e8352c', stroke: '#ffffff', bg: '#ffffff', size: 110, italic: false });
  for (const [z, ry] of [[2.29, 0], [-2.36, Math.PI]]) {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: lTex })); plate.position.set(0, 0.62, z); plate.rotation.y = ry;
    car.body.add(plate); parts.push(plate);
  }
  const [c, x] = makeCanvas(256, 80);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 80); x.fillStyle = '#e8352c'; x.font = '900 70px "Arial Black", sans-serif'; x.textBaseline = 'middle'; x.fillText('L', 12, 44);
  x.fillStyle = '#2c7be8'; x.font = '900 34px "Arial Black", sans-serif'; x.fillText('LEARNER', 66, 44);
  const signTex = canvasTex(c, { repeat: false }), signMat = new THREE.MeshBasicMaterial({ map: signTex }), plain = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.4, 0.32), [plain, plain, plain, plain, signMat, signMat]);
  sign.position.set(0, 1.42, -1.55); car.body.add(sign); parts.push(sign);
  const was = [car.paintA, car.paintB];
  car.setColors('#f6f6f2', '#e8352c');
  return () => { for (const p of parts) car.body.remove(p); car.setColors(was[0], was[1]); };
}
