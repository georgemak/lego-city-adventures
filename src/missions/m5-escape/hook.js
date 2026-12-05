// Raven's chain and hook: thrown from the bike's tail in a quick arc, it grabs the van's back door and a sagging chain
// of links joins the two; braking hard rips the door off, and the door tumbles down the road and comes to rest.
// The chain can also snap (clink!) and the hook flies back to the bike.
import * as THREE from 'three';
import { clamp } from '../../util.js';

const FLIGHT = 0.4, BACK = 0.35, LINKS = 40, LINK = 0.34;
const X = new THREE.Vector3(1, 0, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _p = new THREE.Vector3(), _t = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _r = new THREE.Quaternion(), _s = new THREE.Vector3();

export class ChainHook {
  constructor(game, bike) {
    this.game = game; this.bike = bike;
    this.state = 'home';   // 'home' (coiled on the bike) | 'flying' | 'on' (hooked) | 'miss' | 'back' (flying home)
    this.t = 0; this.target = null; this.hit = false;
    const steel = new THREE.MeshStandardMaterial({ color: 0x8a8f99, metalness: 0.6, roughness: 0.35 });
    this.hook = new THREE.Group();
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 6, 12, Math.PI * 1.4), steel); curl.rotation.z = 0.6; this.hook.add(curl);
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 6), steel); shank.position.set(0.03, 0.27, 0); this.hook.add(shank);
    this.hook.visible = false; game.scene.add(this.hook);
    this.links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.11, 0.032, 5, 10), steel, LINKS);
    this.links.frustumCulled = false; this.links.count = 0; game.scene.add(this.links);
    this.pos = new THREE.Vector3(); this.from = new THREE.Vector3(); this.miss = new THREE.Vector3();
  }

  get attached() { return this.state === 'on'; }
  get busy() { return this.state !== 'home'; }

  // target(out): where on the door the hook lands, every frame (null = a miss, it falls short behind the bike's nose)
  throw(target) {
    const b = this.bike;
    this.state = target ? 'flying' : 'miss'; this.t = 0; this.target = target;
    b.hookPoint(this.from); this.pos.copy(this.from);
    if (!target) this.miss.set(b.pos.x + Math.sin(b.yaw) * 6, 0.3, b.pos.z + Math.cos(b.yaw) * 6);
    b.model.parts.hook.visible = false; this.hook.visible = true;
    this.game.audio.whoosh();
  }
  // home again, quickly (snap = the chain broke)
  release(snap = false) {
    if (this.state === 'home' || this.state === 'back') return;
    this.state = 'back'; this.t = 0; this.from.copy(this.pos);
    if (snap) { this.game.audio.tone(1900, 0.06, { type: 'square', vol: 0.12 }); this.game.audio.tone(1500, 0.08, { type: 'square', vol: 0.1, delay: 0.07 }); this.game.fx.sparkle(this.pos, 0xdfe6ee, 12); }
  }
  // put away at once (restarts)
  reset() { this.state = 'home'; this.hook.visible = false; this.links.count = 0; this.bike.model.parts.hook.visible = true; }

  update(dt) {
    if (this.state === 'home') return;
    this.t += dt;
    const b = this.bike, start = b.hookPoint(_a);
    if (this.state === 'flying' || this.state === 'miss') {
      const end = this.state === 'flying' ? this.target(_b) : _b.copy(this.miss), u = clamp(this.t / FLIGHT, 0, 1);
      this.pos.lerpVectors(this.from, end, u); this.pos.y += Math.sin(u * Math.PI) * 1.6;
      if (u >= 1) {
        if (this.state === 'flying') { this.state = 'on'; this.game.audio.tone(1200, 0.05, { type: 'square', vol: 0.14 }); this.game.audio.tone(700, 0.08, { type: 'square', vol: 0.12, delay: 0.05 }); }
        else this.release();
      }
    } else if (this.state === 'on') this.target(this.pos);
    else if (this.state === 'back') {
      const u = clamp(this.t / BACK, 0, 1);
      this.pos.lerpVectors(this.from, start, u * u);
      if (u >= 1) { this.reset(); return; }
    }
    this.hook.position.copy(this.pos);
    this.hook.rotation.set(0, b.yaw + Math.PI, this.state === 'on' ? 0 : this.t * 14);
    this._chain(start, this.pos);
  }

  // links from the bike's tail to the hook, sagging when there is slack
  _chain(a, b) {
    const d = a.distanceTo(b), n = clamp(Math.ceil(d / LINK), 2, LINKS), sag = this.state === 'on' ? clamp(0.9 - d * 0.06, 0.12, 0.9) : 0.25;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      _p.lerpVectors(a, b, t); _p.y -= sag * 4 * t * (1 - t);
      _t.subVectors(b, a); _t.y += sag * 4 * (2 * t - 1); _t.normalize();
      _q.setFromUnitVectors(X, _t); _r.setFromAxisAngle(_t, (i % 2) * Math.PI / 2); _q.premultiply(_r);
      this.links.setMatrixAt(i, _m.compose(_p, _q, _s.set(1.35, 1, 1)));
    }
    this.links.count = n; this.links.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this.game.scene.remove(this.hook); this.game.scene.remove(this.links);
    this.links.geometry.dispose(); this.links.material.dispose();
    this.bike.model.parts.hook.visible = true;
  }
}

// The van's back door after it is ripped off: it flies, spins, bounces down the road and lies there.
export class LooseDoor {
  // panel: the van model's door (parts.panel); vx, vz: where it is yanked to (m/s)
  constructor(game, panel, vx, vz) {
    this.game = game; this.panel = panel; this.home = panel.parent;
    this.pivot = new THREE.Group(); game.scene.add(this.pivot);
    panel.updateMatrixWorld(true);
    panel.localToWorld(this.pivot.position.set(-1.0, 0, 0)); // the door's middle (its hinge is at the edge)
    this.pivot.updateMatrixWorld(true);
    this.pivot.attach(panel);
    this.v = new THREE.Vector3(vx, 5.5, vz); this.w = new THREE.Vector3(4, 5, 2.5); this.rest = false; this.bounces = 0;
  }
  update(dt) {
    if (this.rest) return;
    const p = this.pivot.position, v = this.v;
    v.y -= 30 * dt; p.addScaledVector(v, dt);
    this.pivot.rotation.x += this.w.x * dt; this.pivot.rotation.y += this.w.y * dt; this.pivot.rotation.z += this.w.z * dt;
    const floor = Math.max(0, this.game.world.groundHeight(p.x, p.z)) + 0.35;
    if (p.y < floor) {
      p.y = floor; this.bounces++;
      if (v.y < -2) { this.game.audio.tone(140, 0.12, { to: 70, type: 'square', vol: 0.18 }); this.game.fx.dust(p, 8); }
      v.y = -v.y * 0.35; v.x *= 0.6; v.z *= 0.6; this.w.multiplyScalar(0.55);
      if (this.bounces >= 4 || Math.hypot(v.x, v.y, v.z) < 1.5) { // lie flat on the road
        this.rest = true; this.pivot.rotation.set(-Math.PI / 2, this.pivot.rotation.y, 0); p.y = floor - 0.25;
      }
    }
  }
  // back on the van (a restart)
  restore() {
    this.home.add(this.panel); this.panel.position.set(0, 0, 0); this.panel.rotation.set(0, 0, 0);
    this.dispose();
  }
  dispose() { if (this.pivot.parent) this.pivot.parent.remove(this.pivot); }
}
