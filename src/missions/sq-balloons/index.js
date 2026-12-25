// Side quest — Balloons for Pip (adventures/side-quests/balloons.md).
// Read the invitation, pick the right colours at Bella's cart (counting practice), carry them to Pip's party without
// popping them. Holding three or more makes your jumps float; in a car they ride on the roof. Every bump pops one.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { part, cone, sphere } from '../../models.js';
import { mat } from '../sq-kit/bits.js';
import { buildCart, buildParty, Bunch, balloonMesh, COLORS, CART, ORDER, PARTY } from './props.js';

const BELLA = { name: 'Bella', face: '🎈', color: '#ff7eb6', pitch: 1.45 };
const PIP = { name: 'Pip', face: '🎂', color: '#ffd21f', pitch: 1.6 };
const PRICE = 5, NEED = 3, REWARD = 10;
let cart = null, party = null;
const _v = new THREE.Vector3(), _a = new THREE.Vector3();

export default class Balloons extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    cart = buildCart(game); party = buildParty(game);
    (window.__sq = window.__sq || {}).balloons = () => ({ party }); // for tools/checks
    kit.spot('sq-balloons', ORDER, 3.4, '🎈 Press <b>F</b> to buy balloons for Pip!', { cant: () => (game.save.coins || 0) < PRICE && `🎈 Balloons are ${PRICE} 🪙` });
    let t = 0;
    kit.ambient.add((dt) => {
      t += dt; const p = game.player.pos;
      if (Math.hypot(p.x - CART.x, p.z - CART.z) < 120) cart.update(dt, t);
      if (Math.hypot(p.x - PARTY.x, p.z - PARTY.z) < 120) {
        for (const k of party.kids) k.update(dt);
        party.tied.forEach((b, i) => { b.position.y = b.userData.y + Math.sin(t * 1.4 + i) * 0.12; });
      }
      // the party hat you won stays on (the hero's figure is rebuilt when you change colours)
      if (game.save.partyHat && !game.player.model.head.userData.partyHat) addHat(game.player.model.head);
    });
  }

  start() {
    const s = this.game.save; s.balloonRuns = (s.balloonRuns || 0) + 1;
    this.need = this._order(s.balloonRuns === 1); this.got = {}; this.bunch = null; this.popT = 0; this.refill = false;
    this.lastBonk = 0; this.lastSpeed = 0;
    this.waypoint(ORDER, "🎈 Bella's", '#ff7eb6');
    this.go('walk');
  }

  // sized by age (none yet counts as 7): three balloons for 4–5, five for 6–7, seven in four colours for 8+.
  // First time in the picker's order (2 red, 2 blue, 1 yellow at 7), later in random colours.
  _order(first) {
    const age = this.game.save.age || 7, k = age < 6 ? [2, 1] : age < 8 ? [2, 2, 1] : [3, 2, 1, 1], ids = COLORS.map((c) => c.id);
    if (!first) ids.sort(() => Math.random() - 0.5);
    return Object.fromEntries(k.map((n, i) => [ids[i], n]));
  }
  _left(id) { return (this.need[id] || 0) - (this.got[id] || 0); }
  _total() { return Object.values(this.need).reduce((a, b) => a + b, 0); }
  _invite() {
    const rows = COLORS.filter((c) => this.need[c.id]).map((c) => `${c.icon.repeat(this.need[c.id])} <small>${this.got[c.id] || 0}/${this.need[c.id]}</small>`).join('<br>');
    this.hud.card("Pip's party 🎂", `Please bring:<div class="big" style="font-size:30px">${rows}</div>`);
  }
  _counter() {
    const s = COLORS.filter((c) => this.need[c.id]).map((c) => `${c.icon} ${this.got[c.id] || 0}/${this.need[c.id]}`).join('  ');
    this.hud.meter('balloons', { icon: '🎈', text: s });
  }

  update(dt) {
    const g = this.game, p = g.player, input = this.input;
    this.popT -= dt;
    if (this.bunch) this._carry(dt);
    switch (this.stage) {
      case 'walk': {
        if (p.state === 'drive') { this.objective("🎈 Get out and walk to Bella's Balloons by the duck pond"); break; }
        this.objective("🎈 Walk to Bella's Balloons by the duck pond");
        if (!this.near(ORDER, 3.4)) break;
        const coins = g.save.coins || 0, free = this.refill;
        this.prompt(free ? '🎈 Press <b>F</b> for more balloons (free!)' : coins >= PRICE ? `🎈 Press <b>F</b> to buy balloons (${PRICE} 🪙)` : `🎈 Balloons are ${PRICE} 🪙`);
        if (!input.actionPressed) break;
        if (!free && coins < PRICE) { this.say(BELLA, 'Balloons are 5 coins, sweetie. Come back when you have some!'); break; }
        if (!free) this.kit.pay(PRICE);
        this.waypoint(null); this.lock(ORDER); this.face(CART.x, CART.z); cart.bella.play('wave', 1.5);
        if (!this.bunch) this.bunch = new Bunch(g.scene);
        this.say(BELLA, free ? 'Here, let me fill you up again!' : "Pip's having a party! Look at the invitation — which balloons do we need?");
        this._invite(); this._counter(); this._chooser(false);
        this.go('pick');
        break;
      }
      case 'pick': {
        const i = this.hud.pollChoice(input); if (i < 0) break;
        const c = COLORS[i];
        if (this._left(c.id) <= 0) {
          const want = COLORS.filter((x) => this._left(x.id) > 0).map((x) => x.label.toLowerCase());
          this.say(BELLA, `That one's ${c.label.toLowerCase()}! We need ${want.join(' and ')}.`); g.audio.tone(200, 0.2, { type: 'square', vol: 0.08 });
          break;
        }
        this.got[c.id] = (this.got[c.id] || 0) + 1;
        this.bunch.add(c.color, cart.bunch[i].m.getWorldPosition(_v)); g.audio.pop(); this.toast(`${c.icon} ${c.label}!`);
        this._invite(); this._counter();
        if (this.bunch.count >= this._total()) {
          this.hud.closeChoice(); this.hud.card(); this.lock(null);
          this.say(BELLA, "Perfect! Now carry them to Pip's house. Careful — bumps pop balloons!");
          this.waypoint(PARTY, "🎂 Pip's party", '#ffd21f');
          this.go('carry');
        } else this._chooser(true);
        break;
      }
      case 'carry': {
        const n = this.bunch.count;
        this.objective(p.state === 'drive' ? `🎂 Drive to Pip's party (${n} 🎈)` : `🎂 Take the balloons to Pip's party (${n} 🎈)`);
        if (n < Math.min(NEED, this._total() - 1)) { // too many popped (a three-balloon order may lose one): back to Bella for free ones
          this.say(BELLA, 'Oh no, they popped! Come back, I will give you more!');
          this.refill = true; this.got = {}; for (const b of this.bunch.items) { const c = COLORS.find((x) => x.color === b.color); this.got[c.id] = (this.got[c.id] || 0) + 1; }
          this.waypoint(ORDER, "🎈 Bella's", '#ff7eb6'); this.go('walk');
          break;
        }
        if (Math.hypot(p.pos.x - PARTY.x, p.pos.z - PARTY.z) < 6) this._party();
        break;
      }
      case 'party':
        if (this.st > 3.5) this._finish();
        break;
    }
    this.kit.gravMul = this.bunch && this.bunch.count >= NEED && p.state !== 'drive' ? 0.6 : 1;
  }

  _chooser(refresh) {
    this.hud.choose('Pick a balloon', COLORS.map((c) => ({ icon: c.icon, label: c.label, off: this._left(c.id) <= 0 })), 'Press 1–5 — or A / D and F', refresh);
  }

  // the bunch follows the hand on foot, the roof in a vehicle; bumps pop one balloon
  _carry(dt) {
    const g = this.game, p = g.player, driving = p.state === 'drive', v = driving ? p.car : null;
    if (driving) _a.copy(v.pos).y += (v.model && v.model.dims ? v.model.dims.h : 1.7) + 0.2;
    else p.model.handR.getWorldPosition(_a);
    this.bunch.update(dt, _a, driving ? v.vel : p.vel);
    if (this.stage !== 'carry' || this.popT > 0) return;
    let bump = false;
    if (driving) {
      const ev = v.events || [];
      bump = ev.some((e) => (e.type === 'bonk' || e.type === 'hit') && (e.impact || 6) > 4)
        || (v.bonkT > this.lastBonk + 0.3)                            // older car.js: a fresh BONK!
        || Math.abs(v.speed) < this.lastSpeed - 7;                     // stopped dead: hit something
      this.lastBonk = v.bonkT || 0; this.lastSpeed = Math.abs(v.speed);
    } else {
      bump = p.wallImpact > 7;
      for (const b of this.bunch.items) if (g.world.pointInside(b.m.position.x, b.m.position.y, b.m.position.z)) { bump = true; break; }
      this.lastSpeed = 0;
    }
    if (bump && this.bunch.count) {
      const b = this.bunch.pop(); this.popT = 1;
      g.audio.pop(); g.audio.noise(0.12, { f: 2500, vol: 0.3 });
      g.fx.pop('POP!', b.m.position, '#ff5fa2', 2.4); g.fx.burst(b.m.position, 10, { colors: [b.color], speed: 5, grav: 6, life: 0.4, size: 0.25 });
    }
  }

  _party() {
    const g = this.game, kit = this.kit;
    this.go('party'); this.waypoint(null); this.objective('🎉 Party time!');
    // tie the balloons to the table, in place of the last party's
    for (const m of party.tied) g.scene.remove(m); party.tied.length = 0;
    const n = this.bunch.count;
    this.bunch.items.forEach((b, i) => {
      const m = balloonMesh(b.color), a = (i / n) * Math.PI * 2;
      m.position.set(PARTY.x + Math.cos(a) * 0.5, 3.0 + (i % 2) * 0.5, PARTY.z + Math.sin(a) * 1.1); m.userData.y = m.position.y;
      g.scene.add(m); party.tied.push(m);
    });
    this.delivered = n; this.bunch.dispose(); this.bunch = null;
    for (const k of party.kids) k.play('cheer', 4);
    for (const c of party.candles) c.visible = true;
    kit.celebrate('PARTY TIME!', `${n} balloons for Pip!`, '#ffd21f', _v.set(PARTY.x, 0.2, PARTY.z));
    this.say(PIP, 'Best party EVER! Thank you! Here, have a party hat!');
  }

  _finish() {
    const g = this.game, kit = this.kit;
    kit.give(REWARD);
    if (!g.save.partyHat) { g.save.partyHat = true; g.persist(); }
    const first = kit.sticker('partyStar');
    if (first) g.ui.showBanner('PARTY STAR!', 'Sticker + a party hat 🥳', 3, '#ff7eb6');
    const total = this._total();
    this.win({ stars: this.delivered >= total ? 3 : this.delivered >= total - 1 ? 2 : 1, coins: 0 });
  }

  end() {
    if (this.bunch) { this.bunch.dispose(); this.bunch = null; }
    if (this.kit) this.kit.gravMul = 1;
  }
}

function addHat(head) {
  const h = part(head, cone(0.22, 0.6, 12), mat(0x8a4be8), 0.05, 0.62, 0); h.rotation.z = -0.15;
  part(h, sphere(0.08), mat(0xffd21f), 0, 0.32, 0);
  head.userData.partyHat = true;
}
