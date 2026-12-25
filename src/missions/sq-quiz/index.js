// Side quest — Brick Quiz (adventures/side-quests/brick-quiz.md).
// Ten maths questions at the kiosk on the start plaza, at the player's own level (game.quiz). Every answer right first
// time earns a coin; the stars count how many.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { buildKiosk, KIOSK, STAND } from './kiosk.js';

const PROF = { name: 'Professor Abacus', face: '🧮', color: '#8a4be8', pitch: 1.05 };
const ROUNDS = 10;
let kiosk = null;
const _v = new THREE.Vector3();

export default class BrickQuiz extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    kiosk = buildKiosk(game);
    kit.spot('sq-quiz', STAND, 3, '🧮 Press <b>F</b> to play Brick Quiz!');
    kit.ambient.add((dt) => { const p = game.player.pos; if (Math.abs(p.x - KIOSK.x) < 120 && Math.abs(p.z - KIOSK.z) < 120) kiosk.prof.update(dt); });
  }

  start() {
    this.n = 0; this.first = 0; this.right = 0;
    this.waypoint({ x: STAND.x, z: STAND.z }, '🧮 Brick Quiz', '#ff7a1a');
    this.go('walk');
  }

  update() {
    const g = this.game, p = g.player, input = this.input;
    switch (this.stage) {
      case 'walk':
        if (p.state === 'drive') { this.objective('🧮 Get out (C) and walk to the Brick Quiz kiosk'); break; }
        this.objective('🧮 Walk to the Brick Quiz kiosk');
        if (!this.near(STAND, 3)) break;
        this.prompt('🧮 Press <b>F</b> to play Brick Quiz! (10 questions)');
        if (!input.actionPressed) break;
        this.prompt(''); this.waypoint(null); this.lock(STAND); this.face(KIOSK.x, KIOSK.z);
        kiosk.prof.lookAt(p.pos.x, p.pos.z); kiosk.prof.play('wave', 1.5);
        this.say(PROF, `Hello ${g.save.name || 'friend'}! Ten questions. Count the bricks if you need help. Ready? Go!`);
        this.go('intro');
        break;
      case 'intro': if (this.st > 2.2) this._next(); break;
      case 'gap': if (this.st > 0.35) this._next(); break;
    }
  }

  _next() {
    if (this.n >= ROUNDS) { this._end(); return; }
    this.n++;
    this.objective(`🧮 Question ${this.n} of ${ROUNDS} · ⭐ ${this.first}`);
    this.go('asking');
    this.game.quiz.ask({ title: `🧮 Brick Quiz ${this.n}/${ROUNDS}` }, (r) => {
      if (r.right) this.right++;
      if (r.firstTry) { this.first++; kiosk.prof.play('cheer', 1.2); }
      this.go('gap');
    });
  }

  _end() {
    const g = this.game, kit = this.kit, n = this.first;
    const stars = n >= 9 ? 3 : n >= 6 ? 2 : 1;
    if (n > 0) kit.give(n);
    const first = kit.sticker('mathsStar');
    kit.celebrate('QUIZ DONE!', `${n} of ${ROUNDS} right first time${first ? ' · Sticker: Maths Star 🧮' : ''}`, '#ff7a1a', _v.set(STAND.x, 0.2, STAND.z));
    this.say(PROF, n >= 9 ? 'Wow! You are a maths superstar!' : n >= 6 ? 'Great counting! Come back for more!' : 'Good try! Every time you play, you get better!');
    kiosk.prof.play('cheer', 2);
    this.lock(null);
    this.win({ stars, coins: 0 });
  }

  end() { if (kiosk) kiosk.prof.play('idle', 1e9); }
}

export { ROUNDS };
