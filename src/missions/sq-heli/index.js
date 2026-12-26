// Side quest — Sky Tour (adventures/side-quests/helicopter.md).
// Hop in the police helicopter on its pad, fly through eight glowing hoops around the city (one hangs under the
// moving blimp, one under a hot-air balloon) and land softly back on the H. After that the helicopter is yours.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { HeliVehicle } from '../../vehicles/heli.js';
import { part, group, box, cyl, cone, sphere, addOutline } from '../../models.js';
import { mat, block, sign, groundRing, mapIcon } from '../sq-kit/bits.js';
import { reserveBlock, bx, bz, sz } from '../../world.js';

reserveBlock(2, 15); // the police station block: for now just the helipad (must run before the World is built)

const KITE = { name: 'Captain Kite', face: '👩‍✈️', color: '#a9713f', pitch: 1.0 };
export const PAD = { x: bx(2) + 18, z: bz(15) + 50 }; // (−182, 438)
export const RADIUS = 9;                                // hoop radius (Easy, 18 m across)
let heli = null;
export const policeHeli = () => heli; // the one police helicopter on its pad (Mission 10 flies it too)
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _d = new THREE.Vector3();

// the tour: where each hoop hangs and which way you fly through it (dir), or a function for moving targets
function tour(game) {
  const balloon = game.props.balloons[2], blimp = game.props.blimp;
  return [
    { name: 'Warm-up: go UP (Space)!', pos: () => _v.set(PAD.x, 26, PAD.z), dir: () => _n.set(0, 1, 0) },
    { name: 'The Big Tower', pos: () => _v.set(44, 150, 168) },
    { name: 'The hot-air balloon', pos: () => _v.set(balloon.g.position.x, balloon.g.position.y - 19, balloon.g.position.z) },
    { name: 'The duck pond', pos: () => _v.set(0, 14, -322) },
    { name: 'The sea corner', pos: () => _v.set(-420, 28, -900) },
    { name: 'The red bridge', pos: () => _v.set(738, 44, sz(6)), dir: () => _n.set(1, 0, 0) },
    { name: 'Under the blimp!', pos: () => _v.set(blimp.position.x, blimp.position.y - 20, blimp.position.z), dir: () => _n.set(Math.sin(blimp.rotation.y), 0, Math.cos(blimp.rotation.y)) },
    { name: 'The Ferris wheel', pos: () => _v.set(0, 37, 948), dir: () => _n.set(0, 0, 1) },
  ];
}

function buildPad(game) {
  const g = group(game.scene, PAD.x, 0.2, PAD.z);
  block(g, 18, 0.04, 18, 0x3a3f4a, 0, 0.02, 0);
  const ring = new THREE.Mesh(new THREE.RingGeometry(6.2, 7, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd21f })); ring.position.y = 0.05; g.add(ring);
  for (const s of [-1, 1]) block(g, 0.9, 0.04, 6, 0xffffff, s * 1.6, 0.06, 0); block(g, 2.4, 0.04, 0.9, 0xffffff, 0, 0.06, 0);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; part(g, sphere(0.18), new THREE.MeshBasicMaterial({ color: 0x35e06a }), Math.cos(a) * 8.6, 0.15, Math.sin(a) * 8.6).userData.noOutline = true; }
  // windsock and a sign
  part(g, cyl(0.08, 0.08, 5, 6), mat(0x8a8f99), 10, 2.5, -8);
  const sock = part(g, cone(0.45, 2.2, 10), mat(0xff8a1f), 11.1, 4.7, -8); sock.rotation.z = Math.PI / 2;
  sign(g, 'POLICE HELIPAD', 6, 1, { bg: '#0055bf', color: '#fff', x: 0, y: 2.4, z: -9.6, size: 80 });
  for (const s of [-1, 1]) part(g, cyl(0.08, 0.08, 2.4, 6), mat(0x8a8f99), s * 2.8, 1.2, -9.62);
  addOutline(g, 0.03);
  return { g, sock };
}

// a glowing hoop with chequered flags; the current one pulses (Mission 10's warm-up uses it too)
export function buildHoop(scene) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.TorusGeometry(RADIUS, 0.55, 10, 48), new THREE.MeshBasicMaterial({ color: 0xffd21f }));
  const t2 = new THREE.Mesh(new THREE.TorusGeometry(RADIUS - 0.9, 0.18, 6, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }));
  g.add(t); g.add(t2);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4, f = new THREE.Group(); f.position.set(Math.cos(a) * RADIUS, Math.sin(a) * RADIUS, 0); g.add(f);
    for (let k = 0; k < 4; k++) { const sq = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ color: (k + (k >> 1)) % 2 ? 0x1d1530 : 0xffffff, side: THREE.DoubleSide })); sq.position.set((k % 2) * 0.7 + 0.35, (k >> 1) * 0.7 + 0.6, 0); f.add(sq); }
  }
  scene.add(g); return { g, t };
}

export default class SkyTour extends SideQuest {
  static checkpoints = ['start'];
  static decorate(game) {
    const kit = getKit(game);
    const pad = buildPad(game);
    heli = kit.addVehicle(new HeliVehicle(game, { x: PAD.x, z: PAD.z, yaw: Math.PI }));
    heli.enterable = !!game.save.heliUnlocked;
    let t = 0;
    kit.ambient.add((dt) => { t += dt; pad.sock.rotation.y = Math.sin(t * 0.7) * 0.4; });
    (window.__sq = window.__sq || {}).heli = () => heli;
  }

  start() {
    const g = this.game;
    this.hoops = tour(g); this.i = 0; this.hoop = buildHoop(g.scene); this.prevD = null; this.t0 = 0;
    this.own({ dispose: () => g.scene.remove(this.hoop.g) });
    if (g.player.state === 'drive') g.player.exitCar();
    this.heli = heli; heli.place(PAD.x, PAD.z, Math.PI); heli.enterable = true; // back on its pad, wherever free play left it
    this.pad = groundRing(g.scene, 7.5, 0x35e06a); this.pad.position.set(PAD.x, 0.27, PAD.z); this.pad.visible = false;
    this.own({ dispose: () => g.scene.remove(this.pad) });
    this.mapDraw((ctx, ui) => {
      if (this.i < this.hoops.length) { const p = this.hoops[this.i].pos(); mapIcon(ctx, ui, p.x, p.z, '⭕', '#ffd21f', 6); }
      mapIcon(ctx, ui, PAD.x, PAD.z, '🅷', '#ffffff', 5);
    });
    this.helmet = null;
    this.say(KITE, 'Ready for take-off? Hop in the helicopter! Space goes up, Shift goes down, W flies forward.');
    this.go('board');
  }

  get flying() { const p = this.game.player; return p.state === 'drive' && p.car === heli; }

  update(dt) {
    const g = this.game, hud = this.hud;
    this._helmet();
    this._placeHoop(dt);
    switch (this.stage) {
      case 'board':
        this.objective('🚁 Go to the police helipad and hop in the helicopter (C)');
        this.waypoint(heli.pos, '🚁 Helicopter', '#2c7be8');
        if (this.flying) { this.go('hoops'); this.tStart = this.t; this._aim(); this.say(KITE, 'Hold Space to go up through the first hoop!'); }
        break;
      case 'hoops': {
        const h = this.hoops[this.i];
        this.objective(this.flying ? `⭕ Hoop ${this.i + 1} of ${this.hoops.length}: ${h.name}` : '🚁 Get back in the helicopter!');
        hud.meter('hoops', { icon: '⭕', text: `${this.i}/${this.hoops.length}` });
        if (this.flying) this._check();
        break;
      }
      case 'land':
        this.objective(heli.landed ? '🚁 Get back in!' : '🅷 Land softly on the helipad (Shift to go down)');
        if (this.flying && heli.landed && Math.hypot(heli.pos.x - PAD.x, heli.pos.z - PAD.z) < 7.5) this._win();
        break;
    }
  }

  _aim() { const h = this.hoops[this.i]; if (h) this.waypoint(h.pos(), `⭕ ${h.name}`, '#ffd21f'); }

  // where the current hoop hangs and which way it faces (towards where you come from, unless it has its own)
  _placeHoop(dt) {
    const h = this.hoops[this.i]; if (!h) { this.hoop.g.visible = false; return; }
    const c = h.pos().clone();
    let n;
    if (h.dir) n = h.dir().clone();
    else { const prev = this.i ? this.hoops[this.i - 1].pos().clone() : _d.set(PAD.x, 26, PAD.z).clone(); n = c.clone().sub(prev); n.y = 0; if (n.lengthSq() < 1) n.set(0, 0, 1); }
    n.normalize();
    this.hoop.g.visible = true; this.hoop.g.position.copy(c);
    this.hoop.g.quaternion.setFromUnitVectors(_d.set(0, 0, 1), n);
    const s = 1 + Math.sin(performance.now() / 180) * 0.04; this.hoop.g.scale.setScalar(s);
    this.c = c; this.n = n;
    if (this._wp && this.stage === 'hoops') this._wp.pos.set(c.x, c.y, c.z); // the pointer follows moving hoops
  }

  // flying through = crossing the hoop's plane inside its circle
  _check() {
    const p = heli.pos, c = this.c, n = this.n;
    const q = _v.set(p.x, p.y + 1.6, p.z).sub(c), d = q.dot(n);
    if (this.prevD != null && Math.sign(d) !== Math.sign(this.prevD) && Math.abs(d - this.prevD) < 20) {
      const radial = q.clone().addScaledVector(n, -d).length();
      if (radial < RADIUS + 0.5) this._through();
    }
    this.prevD = d;
  }

  _through() {
    const g = this.game, c = this.c;
    g.audio.hello(this.i % 5); g.audio.coin(this.i);
    g.fx.confetti(c, 70); g.fx.pop('DING!', _v.copy(c).setY(c.y + RADIUS + 2), '#ffd21f', 3.4);
    this.i++; this.prevD = null;
    if (this.i >= this.hoops.length) {
      this.go('land'); this.pad.visible = true; this.waypoint({ x: PAD.x, y: 0, z: PAD.z }, '🅷 Helipad', '#35e06a');
      this.say(KITE, 'All the hoops! Now fly home and land softly on the H.');
      return;
    }
    const lines = ['Great flying!', 'Wheee! Next one!', 'You are a natural!', 'Look how small the cars are!', 'Keep going, pilot!'];
    this.say(KITE, `${lines[this.i % lines.length]} Next: ${this.hoops[this.i].name}.`);
    this._aim();
  }

  _win() {
    const g = this.game, kit = this.kit;
    this.go('done');
    const secs = this.t - this.tStart, best = g.save.heliBest, mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
    if (!best || secs < best) g.save.heliBest = Math.round(secs);
    g.save.heliUnlocked = true; g.persist();
    const first = kit.sticker('wings');
    kit.celebrate("YOU'VE GOT YOUR WINGS!", first ? 'Sticker: Wings 🚁 · fly any time!' : `Time: ${Math.floor(secs / 60)}:${String(Math.round(secs % 60)).padStart(2, '0')}`, '#7fd4ff', heli.pos);
    this.say(KITE, 'Perfect landing! The helicopter is yours now — fly it whenever you like!');
    const stars = secs < 240 ? 3 : secs < 420 ? 2 : 1;
    this.win({ stars, coins: 10, time: Math.min(secs, best || secs), note: `Time ${mmss(secs)}${best ? ` · Best ${mmss(Math.min(best, secs))}` : ''}${stars < 3 ? ` · Under ${stars === 2 ? '4:00' : '7:00'} for ${'⭐'.repeat(stars + 1)}` : ''}` });
  }

  // a pilot's helmet while you fly
  _helmet() {
    const g = this.game, head = g.player.model.head;
    if (this.flying && !head.userData.pilot) {
      const h = (this.helmet = new THREE.Group()); h.userData.noOutline = true;
      part(h, sphere(0.42, 16, 12), mat(0x7a5236), 0, 0.12, 0, 1, 0.85, 1.02);
      for (const s of [-1, 1]) part(h, cyl(0.1, 0.1, 0.08, 10), mat(0x7fd4ff), s * 0.14, 0.18, 0.36).rotation.x = Math.PI / 2;
      part(h, box(0.5, 0.06, 0.06), mat(0x20242e), 0, 0.18, 0.37);
      head.add(h); head.userData.pilot = h;
    } else if (!this.flying && head.userData.pilot) { head.remove(head.userData.pilot); head.userData.pilot = null; }
  }

  end() {
    const g = this.game, head = g.player.model.head;
    if (head.userData.pilot) { head.remove(head.userData.pilot); head.userData.pilot = null; }
    if (heli) heli.enterable = !!g.save.heliUnlocked || (this.flying);
  }
}

