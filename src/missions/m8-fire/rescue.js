// Ladder rescues: someone at a window (or a cat up a palm tree) waits for the ladder. Bring the basket within reach
// and hold Action for 2 s: they climb in. Lower the ladder all the way: they climb down, safe, and say thanks.
// The rescue time runs from when they first call for help to when they are on the ground.
import * as THREE from 'three';
import { Person } from '../m3-ambulance/people.js';
import { M, part, box, sphere, cyl, addOutline } from '../../models.js';

const HOLD = 2;
const _v = new THREE.Vector3();

// a little orange toy cat
function buildCat() {
  const root = new THREE.Group(), orange = M(0xf08a33), white = M(0xffffff), dark = M(0x1d1530), pink = M(0xff9fb5);
  part(root, box(0.5, 0.3, 0.26), orange, 0, 0.3, 0);
  part(root, sphere(0.17, 12, 10), orange, 0.3, 0.5, 0);
  for (const z of [-0.08, 0.08]) { part(root, box(0.06, 0.1, 0.06), orange, 0.3, 0.68, z).rotation.z = 0.2; part(root, sphere(0.03, 6, 6), dark, 0.45, 0.53, z * 0.8); }
  part(root, sphere(0.04, 6, 6), pink, 0.47, 0.48, 0);
  part(root, box(0.16, 0.06, 0.18), white, 0.18, 0.22, 0);
  for (const x of [-0.18, 0.18]) for (const z of [-0.09, 0.09]) part(root, cyl(0.04, 0.04, 0.2, 6), orange, x, 0.1, z);
  const tail = part(root, cyl(0.035, 0.03, 0.4, 6), orange, -0.32, 0.48, 0); tail.rotation.z = 0.6;
  addOutline(root, 0.02);
  return { root, tail };
}

export class Rescue {
  // at: where they stand { x, y, z, yaw }; kind 'person' | 'cat'; look: Person look; line: what they call out
  constructor(game, { kind = 'person', at, look, reach = 1.5, normal = [0, 0, 0] }) {
    this.game = game; this.kind = kind; this.at = at; this.reach = reach; this.normal = normal;
    this.state = 'waiting'; this.hold = 0; this.t = 0; this.time = 0; this.calling = false; this.saved = false;
    if (kind === 'cat') { this.cat = buildCat(); this.cat.root.scale.setScalar(1.3); game.scene.add(this.cat.root); }
    else { this.person = new Person(game, look); this.person.y = at.y; this.person.place(at.x, at.z, at.yaw); this.person.pose = 'wave'; }
    this.pos = new THREE.Vector3(at.x, at.y, at.z);
    this._put();
  }

  // the rescue clock starts when they first call for help
  call() { if (!this.calling) { this.calling = true; this.time = 0; } }
  // where the basket must come to: chest height, a step out from the wall (or the tree)
  spot(out) { const n = this.normal; return out.set(this.at.x + n[0] * 0.9, this.at.y + (this.kind === 'cat' ? 0.4 : 0.9), this.at.z + n[2] * 0.9); }
  near(tip) { return this.state === 'waiting' && this.spot(_v).distanceTo(tip) < this.reach; }

  // hold: Action held while the basket is close. Returns true the moment they climb in.
  tryBoard(dt, tip, hold) {
    if (!this.near(tip)) { this.hold = Math.max(0, this.hold - dt * 2); return false; }
    this.hold = hold ? this.hold + dt : Math.max(0, this.hold - dt);
    if (this.hold < HOLD) return false;
    this.state = 'riding'; this.hold = 0;
    return true;
  }
  get progress() { return Math.min(1, this.hold / HOLD); }

  // put them down next to the truck
  land(x, z, yaw) {
    this.state = 'safe'; this.saved = true; this.calling = false;
    this.at = { x, y: Math.max(0, this.game.world.groundHeight(x, z)), z, yaw };
    if (this.person) { this.person.y = null; this.person.place(x, z, yaw); this.person.pose = 'cheer'; }
    this.pos.set(x, this.at.y, z); this._put();
  }

  update(dt, truck) {
    this.t += dt;
    if (this.calling) this.time += dt;
    if (this.state === 'riding') {
      // standing in the basket beside the firefighter
      truck.parts.basket.localToWorld(_v.set(0.32, -0.21, 0.5));
      this.pos.copy(_v);
      if (this.person) { this.person.y = _v.y; this.person.pos.set(_v.x, _v.y, _v.z); this.person.yaw = truck.aimYaw; this.person.pose = 'stand'; }
    }
    this._put(dt);
  }

  _put(dt = 0) {
    if (this.person) {
      if (this.state !== 'riding') this.person.pos.y = this.at.y;
      if (dt) this.person.update(dt); else this.person._put();
      return;
    }
    const r = this.cat.root;
    r.position.copy(this.pos); r.rotation.y = (this.at.yaw || 0) - Math.PI / 2;
    this.cat.tail.rotation.z = 0.6 + Math.sin(this.t * 4) * 0.3;
  }

  show(on) { if (this.person) this.person.show(on); else this.cat.root.visible = on; }
  dispose() { if (this.person) this.person.dispose(); else this.game.scene.remove(this.cat.root); }
}
