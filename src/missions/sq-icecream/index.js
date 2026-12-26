// Side quest — Scoops Ice Cream (adventures/side-quests/ice-cream.md).
// Cone or cup, three scoops, sprinkles; then lick it (F) before it melts. Last lick: BRAIN FREEZE and bouncy jumps.
// Too slow and the top scoop goes SPLAT — and a seagull swoops in to steal it.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { buildVan, buildCone, Seagull, FLAVOURS, VAN, HATCH } from './van.js';

const SCOOPS = { name: 'Scoops', face: '🍦', color: '#ff8fb3', pitch: 1.35 };
const PRICE = 3, LICKS = 4, BUFF_SECS = 45;
const JINGLE = [76, 79, 84, 79, 81, 77, 79, 76]; // a little ice-cream-van tune (MIDI notes)
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
let van = null;
let freeUsed = false; // one free little ice cream per visit to the game, for a child with no coins
const _v = new THREE.Vector3(), _w = new THREE.Vector3();

export default class IceCream extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    van = buildVan(game);
    kit.spot('sq-icecream', HATCH, 3.2, '🍦 Press <b>F</b> to buy an ice cream!', { cant: () => (game.save.coins || 0) < PRICE && freeUsed && `🍦 An ice cream is ${PRICE} 🪙` });
    let jt = 0, borrowed = false;
    kit.ambient.add((dt) => {
      const p = game.player.pos, d = Math.hypot(p.x - VAN.x, p.z - VAN.z);
      // Mission 6 borrows the van for Big Burt's getaway
      const m6 = !!(game.missions.active && game.missions.active.meta && game.missions.active.meta.id === 'm6');
      if (m6 !== borrowed) { borrowed = m6; van.root.visible = van.vendor.root.visible = !m6; van.away.visible = m6; van.col.maxY = m6 ? -50 : 2.9; }
      if (d > 120 || borrowed) return;
      van.vendor.update(dt);
      if (d < 40 && (jt -= dt) <= 0) { // the jingle, louder when you are close
        jt = 3.2; const a = game.audio, vol = 0.07 * (1 - d / 40);
        if (a.ctx) JINGLE.forEach((n, i) => a.tone(midi(n), 0.2, { type: 'triangle', vol, delay: i * 0.17 }));
      }
    });
  }

  start() {
    this.holder = 'cone'; this.flavours = []; this.scoops = 3; this.sprinkles = false; this.cone = null; this.free = false;
    this.eaten = 0; this.dropped = 0; this.licks = 0; this.melt = 0;
    this.waypoint(HATCH, '🍦 Scoops', '#ff5fa2');
    this.go('walk');
  }

  update(dt) {
    const g = this.game, p = g.player, input = this.input;
    switch (this.stage) {
      case 'walk': {
        if (p.state === 'drive') { this.objective('🍦 Park by the pier and walk to the Scoops van'); break; }
        this.objective('🍦 Walk to the Scoops ice-cream van');
        if (!this.near(HATCH, 3.2)) break;
        const coins = g.save.coins || 0, canFree = coins < PRICE && !freeUsed;
        this.prompt(coins >= PRICE ? `🍦 Press <b>F</b> to buy an ice cream! (${PRICE} 🪙)` : canFree ? '🍦 Press <b>F</b> to talk to Scoops' : `🍦 An ice cream is ${PRICE} 🪙`);
        if (!input.actionPressed) break;
        if (coins < PRICE && freeUsed) { this.say(SCOOPS, 'Oh no, an ice cream is 3 coins. Come back soon!'); break; }
        this.waypoint(null); this.lock(HATCH); this.face(HATCH.x, VAN.z);
        if (canFree) { freeUsed = true; this.free = true; this.scoops = 1; } // a little one: one scoop
        this.say(SCOOPS, canFree ? "No coins? Here's a little ice cream for free! Cone or cup?" : 'Hello! Cone or cup?');
        this.hud.choose('Cone or cup?', [{ icon: '🍦', label: 'Cone' }, { icon: '🥣', label: 'Cup' }], 'Press 1 or 2 — or A / D and F');
        this.go('holder');
        break;
      }
      case 'holder': {
        const i = this.hud.pollChoice(input); if (i < 0) break;
        this.holder = i ? 'cup' : 'cone';
        this.say(SCOOPS, this.scoops > 1 ? 'Pick three scoops!' : 'Pick a flavour!'); this._flavourChooser(false); this.go('scoops');
        break;
      }
      case 'scoops': {
        const i = this.hud.pollChoice(input); if (i < 0) break;
        const f = FLAVOURS[i]; this.flavours.push(f.id);
        g.audio.tone(520 + this.flavours.length * 120, 0.12, { type: 'triangle', vol: 0.15 }); this.toast(`${f.icon} ${f.label}!`);
        this._preview();
        if (this.flavours.length < this.scoops) { this._flavourChooser(true); break; }
        this.hud.choose('Sprinkles?', [{ icon: '✨', label: 'Yes please!' }, { icon: '🙂', label: 'No thanks' }], 'Press 1 or 2 — or A / D and F', true);
        this.go('sprinkles');
        break;
      }
      case 'sprinkles': {
        const i = this.hud.pollChoice(input); if (i < 0) break;
        this.sprinkles = i === 0; this.hud.closeChoice(); this.hud.card();
        const serve = () => {
          if (!this.free) this.kit.pay(PRICE);
          this.cone = buildCone(this.holder, this.flavours, this.sprinkles); this.cone.scale.setScalar(2.2);
          van.vendor.hold(this.cone); van.vendor.play('give', 1.2); g.audio.hello(4);
          this.go('serve');
        };
        if (this.free) { serve(); break; }
        // a money question before paying (game.quiz); right first time earns a coin back
        this.go('pay');
        g.quiz.ask({ title: '🍦 Pay for your ice cream', shop: { price: PRICE, have: g.save.coins || 0, item: 'ice cream' } }, (r) => {
          if (r.firstTry && !r.auto) { this.kit.give(1); this.toast('Smart counting! +1 🪙'); }
          serve();
        });
        break;
      }
      case 'serve':
        if (this.st < 1.1) break;
        van.vendor.hold(null); this.cone.position.set(0, -0.05, 0.12); this.cone.rotation.set(0, 0, 0);
        p.model.handR.add(this.cone); this.lock(null);
        this.melt = 0; this.licks = 0;
        this.say(SCOOPS, 'Quick, lick it before it melts! Press F!');
        this.go('eat');
        break;
      case 'eat': this._eat(dt); break;
      case 'after':
        if (this.st > 0.4) this._finish();
        break;
    }
  }

  _flavourChooser(refresh) {
    this.hud.choose(`Scoop ${this.flavours.length + 1} of ${this.scoops}`, FLAVOURS.map((f) => ({ icon: f.icon, label: f.label })), 'Press 1–4 — or A / D and F', refresh);
  }
  _preview() {
    const icons = this.flavours.map((id) => FLAVOURS.find((f) => f.id === id).icon).reverse().join('<br>');
    this.hud.card('Your ice cream', `<div class="big">${icons}<br>${this.holder === 'cup' ? '🥣' : '🍦'}</div>`);
  }

  _eat(dt) {
    const g = this.game, p = g.player, scoops = this.cone.userData.scoops;
    if (this.cone.parent !== p.model.handR) p.model.handR.add(this.cone);
    const night = g.sky.night > 0.5, meltSecs = (night ? 50 : 30) * (g.assist || 1);
    this.melt += dt / meltSecs;
    this.hud.meter('melt', { icon: '💧', label: 'Melting!', value: this.melt, color: this.melt > 0.7 ? '#e8352c' : '#ff8fb3' });
    this.objective(`🍦 Press F to lick! (${scoops.length} scoop${scoops.length === 1 ? '' : 's'} left)`);
    if (this.melt > 0.6 && Math.random() < dt * 3) { // drips
      scoops[scoops.length - 1].getWorldPosition(_w); g.fx.burst(_w, 1, { colors: [0xffffff], speed: 0.3, grav: 9, life: 0.6, size: 0.12 });
    }
    if (this.input.actionPressed) {
      const top = scoops[scoops.length - 1];
      this.licks++; top.scale.multiplyScalar(0.8); top.position.y -= 0.02;
      g.audio.tone(900, 0.06, { to: 600, type: 'sine', vol: 0.12 });
      top.getWorldPosition(_w); g.fx.sparkle(_w, 0xffffff, 3);
      if (this.licks >= LICKS) { // that scoop is gone
        this.licks = 0; scoops.pop(); top.parent.remove(top); this.eaten++;
        g.fx.pop('SLURP!', _v.set(p.pos.x, p.pos.y + 2.7, p.pos.z), '#ff5fa2', 2.2);
        this.melt = Math.max(0, this.melt - 0.15);
        if (!scoops.length) { this.lastLicked = true; this.go('after'); return; }
      }
    }
    if (this.melt >= 1) this._splat();
  }

  // the top scoop slides off and a seagull takes it
  _splat() {
    const g = this.game, kit = this.kit, scoops = this.cone.userData.scoops, top = scoops.pop();
    this.dropped++; this.licks = 0; this.melt = 0.45;
    top.getWorldPosition(_w); const s = top.getWorldScale(new THREE.Vector3()).x;
    top.parent.remove(top); top.position.copy(_w); top.scale.setScalar(s); g.scene.add(top);
    const floor = g.world.floorBelow(_w.x, _w.y, _w.z) + 0.15;
    let vy = 0, landed = false;
    const fall = (dt) => {
      if (landed) return;
      vy -= 25 * dt; top.position.y += vy * dt;
      if (top.position.y <= floor) {
        top.position.y = floor; top.scale.y *= 0.45; landed = true; kit.ambient.delete(fall);
        g.fx.pop('SPLAT!', _v.copy(top.position).setY(floor + 1.5), '#ff8fb3', 2.4); g.audio.splash();
        g.fx.burst(top.position, 12, { colors: [top.material.color.getHex(), 0xffffff], speed: 3, up: 2, grav: 12, life: 0.5, size: 0.2 });
        const gull = new Seagull(g.scene, top.position, top);
        const fly = (dt2) => { gull.update(dt2); if (gull.done) { gull.dispose(); kit.ambient.delete(fly); } };
        kit.ambient.add(fly); g.audio.tone(1200, 0.25, { to: 900, type: 'square', vol: 0.06, delay: 1.2 }); // squawk
      }
    };
    kit.ambient.add(fall);
    this.say(SCOOPS, 'Oops! A seagull got that one!');
    if (!scoops.length) { this.lastLicked = false; this.go('after'); }
  }

  _finish() {
    const g = this.game, kit = this.kit, p = g.player;
    if (this.cone.parent) this.cone.parent.remove(this.cone);
    this.hud.meter('melt', null);
    if (!this.eaten) { // nothing eaten: one free try
      this.say(SCOOPS, 'Oh no! Want another one? This one is free!');
      this.free = true; this.flavours = []; this.dropped = 0; this.lock(HATCH);
      this.hud.choose('Cone or cup?', [{ icon: '🍦', label: 'Cone' }, { icon: '🥣', label: 'Cup' }], 'Press 1 or 2 — or A / D and F');
      this.go('holder');
      return;
    }
    if (this.lastLicked) { // BRAIN FREEZE
      this.hud.tint('rgba(150, 215, 255, 0.85)', 2.2, 0.75); g.fx.shake = 0.5;
      g.fx.pop('BRRR!', _v.set(p.pos.x, p.pos.y + 3, p.pos.z), '#7fd4ff', 3.4);
      g.audio.tone(1800, 0.7, { to: 2600, type: 'sine', vol: 0.08 }); g.audio.noise(0.6, { f: 4000, type: 'highpass', vol: 0.08 });
    }
    const rainbow = new Set(this.flavours).size === 3 && this.sprinkles;
    kit.buff('jump', 1.4, BUFF_SECS, { icon: '🍦', label: 'Bouncy!', color: '#ff8fb3' });
    if (rainbow) { // rainbow sparkles while the buff lasts
      let t = BUFF_SECS, k = 0;
      const sparkle = (dt) => { t -= dt; if (t <= 0) { kit.ambient.delete(sparkle); return; } if ((k += dt) > 0.12) { k = 0; g.fx.sparkle(_v.set(p.pos.x, p.pos.y + 1, p.pos.z), [0xff4d6d, 0xffd23d, 0x3ddc84, 0x3da5ff, 0xb86bff][(Math.random() * 5) | 0], 3); } };
      kit.ambient.add(sparkle);
    }
    const first = kit.sticker('brainFreeze');
    g.ui.showBanner(this.lastLicked ? 'BRAIN FREEZE!' : 'YUM!', first ? 'Sticker: Brain Freeze 🍦' : 'Bouncy jumps!', 3, '#7fd4ff');
    this.say(SCOOPS, rainbow ? 'A rainbow cone! Now jump, jump, jump!' : 'Yummy! Now try jumping — boing!');
    this.win({ stars: this.dropped ? 2 : 3, coins: 0 });
  }

  end() {
    if (van) van.vendor.hold(null);
    if (this.cone && this.cone.parent) this.cone.parent.remove(this.cone);
  }
}
