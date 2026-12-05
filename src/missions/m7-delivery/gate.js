// The van's side gate on the move: a chime and "Close the gate!" as soon as the van rolls with it open, and above
// 3 m/s every sharp turn (yaw rate over 0.6 rad/s), kerb bump or crash throws one box off the shelves and onto the
// road (Easy: every second one).
import * as THREE from 'three';

const FAST = 3, TURN = 0.6, OPEN = 0.25;
const _v = new THREE.Vector3(), _s = new THREE.Vector3();

export class GateRule {
  constructor(game, van) { this.game = game; this.van = van; this.reset(); }
  reset() { this.turning = false; this.cool = 0; this.n = 0; this.rolling = false; }

  // every frame after the van moved; returns { warn (rolling with the gate open), thrown (a Parcel or null) }
  update(dt, easy) {
    const van = this.van, sp = Math.hypot(van.vel.x, van.vel.z), open = van.gateK > OPEN;
    const turning = Math.abs(van.yawRate) > TURN, edge = turning && !this.turning;
    this.turning = turning; this.cool -= dt;
    const out = { warn: false, thrown: null, chime: false };
    if (!open || !van.driven) { this.rolling = false; return out; }
    out.warn = sp > 0.5;
    if (out.warn && !this.rolling) out.chime = true;
    this.rolling = out.warn;
    if (sp <= FAST || this.cool > 0) return out;
    const bump = van.events.some((e) => e.type === 'kerb' || e.type === 'bonk' || e.type === 'hit');
    if (!edge && !bump) return out;
    this.cool = 0.5;
    if (easy && this.n++ % 2 === 0) return out; // Easy: only every second one
    out.thrown = this._throw();
    return out;
  }

  // one box off a shelf, out of the open side and onto the road
  _throw() {
    const van = this.van, list = van.shelfParcels;
    const p = list.length ? list[(Math.random() * list.length) | 0] : van.bigBox;
    if (!p) return null;
    van.takeFromShelf(p);
    const c = Math.cos(van.yaw), s = Math.sin(van.yaw); // the right side is local −x: (−cos, +sin) in the world
    p.drop(_v.set(van.vel.x * 0.85 - c * 3.2, 3, van.vel.z * 0.85 + s * 3.2), _s.set(Math.random() * 6 - 3, Math.random() * 4 - 2, Math.random() * 6 - 3), true);
    this.game.audio.tone(200, 0.12, { to: 90, type: 'square', vol: 0.16 });
    return p;
  }
}
