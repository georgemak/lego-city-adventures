// Side quest — Frank's Hot Dog (adventures/side-quests/hot-dog.md).
// Walk to the hut, pick up to three toppings (number keys), match today's special for a coin back, eat it in three
// bites, and get Power Pup: faster legs and higher jumps for 45 seconds, ending in a big burp.
import * as THREE from 'three';
import { SideQuest, getKit } from '../sq-kit/index.js';
import { buildHut, buildHotDog, TOPPINGS, HUT, COUNTER } from './hut.js';

const FRANK = { name: 'Frank', face: '🌭', color: '#ffd21f', pitch: 0.85 };
const PRICE = 3, BUFF_SECS = 45;
let hut = null;                       // the hut and Frank, built once at load
let freeUsed = false;                 // one free mini hot dog per visit to the game
const eaten = [];                     // when hot dogs were eaten (game time), for the "maybe that's enough" joke
const _v = new THREE.Vector3();

export default class HotDog extends SideQuest {
  static decorate(game) {
    const kit = getKit(game);
    hut = buildHut(game);
    kit.spot('sq-hotdog', COUNTER, 3.2, '🌭 Press <b>F</b> to order a hot dog!', { cant: () => (game.save.coins || 0) < PRICE && freeUsed && `🌭 A hot dog is ${PRICE} 🪙` });
    let steam = 0;
    kit.ambient.add((dt) => { // Frank flips sausages and the grill steams while you are near
      const p = game.player.pos;
      if (Math.abs(p.x - HUT.x) > 120 || Math.abs(p.z - HUT.z) > 120) return;
      hut.frank.update(dt);
      if ((steam -= dt) <= 0) { steam = 0.35; game.fx.burst(hut.grill, 2, { colors: [0xffffff, 0xe8eef2], speed: 0.6, up: 1.6, grav: -1.2, life: 1.2, size: 0.45, grow: 1.6 }); }
    });
  }

  start() {
    this.toppings = []; this.special = this._special(); this.bitesLeft = 3; this.dog = null;
    this.waypoint({ x: COUNTER.x, z: COUNTER.z }, "🌭 Frank's", '#e8452c');
    this.go('walk');
  }

  _special() { // two different toppings, e.g. ketchup + onions
    const ids = TOPPINGS.map((t) => t.id), a = ids.splice(Math.floor(Math.random() * ids.length), 1)[0];
    return [a, ids[Math.floor(Math.random() * ids.length)]].sort();
  }
  _icons(list) { return list.map((id) => TOPPINGS.find((t) => t.id === id).icon).join(' + ') || 'nothing'; }

  update(dt) {
    const g = this.game, p = g.player, input = this.input, frank = hut.frank;
    switch (this.stage) {
      case 'walk': {
        if (p.state === 'drive') { this.objective("🌭 Get out (C) and walk to Frank's Hot Dog Hut"); break; }
        this.objective("🌭 Walk to Frank's Hot Dog Hut");
        if (!this.near(COUNTER, 3.2)) break;
        const coins = g.save.coins || 0, canFree = coins < PRICE && !freeUsed;
        this.prompt(coins >= PRICE ? `🌭 Press <b>F</b> to order a hot dog! (${PRICE} 🪙)` : canFree ? '🌭 Press <b>F</b> to talk to Frank' : '🌭 You need 3 🪙');
        if (!input.actionPressed) break;
        frank.lookAt(p.pos.x, p.pos.z);
        if (coins < PRICE && freeUsed) { this.say(FRANK, 'Sorry, champ, a hot dog is 3 coins. Drive the taxi to earn some!'); break; }
        this.free = coins < PRICE;
        this.waypoint(null); this.lock(COUNTER); this.face(HUT.x, HUT.z);
        if (this.free) { freeUsed = true; this.say(FRANK, "No coins? Here's a free mini hot dog, just for you!"); this._serve(); break; }
        this.say(FRANK, 'One hot dog coming up! What do you want on it?');
        this.hud.card("Today's special", `<div class="big">${this._icons(this.special)}</div>Match it and get a coin back!`);
        this._chooser();
        this.dog = buildHotDog([]); this.dog.scale.setScalar(1.6); frank.hold(this.dog); frank.play('give', 1e9);
        this.go('toppings');
        break;
      }
      case 'toppings': {
        const i = this.hud.pollChoice(input);
        if (i < 0) break;
        if (i === TOPPINGS.length) { this.hud.closeChoice(); this.hud.card(); this._payQuiz(); break; }
        const t = TOPPINGS[i];
        if (this.toppings.includes(t.id)) { this.toast(`Already got ${t.label}!`); break; }
        if (this.toppings.length >= 3) { this.toast('Three is the most!'); break; }
        this.toppings.push(t.id); this.dog.userData.addTop(t.id);
        g.audio.noise(0.18, { f: 900, to: 300, vol: 0.25 }); // squirt!
        this.toast(`${t.icon} ${t.label}!`);
        this._chooser(true);
        if (this.toppings.length >= 3) this.say(FRANK, 'That is a proper hot dog! Press 5 when you are ready.');
        break;
      }
      case 'serve':
        if (this.st > 1.1) { // Frank hands it over
          frank.hold(null); frank.play('flip', 1e9);
          this.dog.scale.setScalar(this.free ? 1.0 : 1.4); this.dog.position.set(0, -0.12, 0.18); this.dog.rotation.set(0, Math.PI / 2, 0);
          p.model.handR.add(this.dog);
          this.lock(null); this.go('eat');
        }
        break;
      case 'eat': {
        this.objective(`🌭 Press F to take a bite! (${3 - this.bitesLeft}/3)`);
        if (this.dog.parent !== p.model.handR) p.model.handR.add(this.dog); // the hero's figure is rebuilt when colours change
        if (!input.actionPressed) break;
        const seg = this.dog.userData.bites[3 - this.bitesLeft]; seg.visible = false; this.bitesLeft--;
        g.fx.burst(_v.set(p.pos.x, p.pos.y + 1.6, p.pos.z), 8, { colors: [0xe3a857, 0xb5532a], speed: 2, up: 1, grav: 10, life: 0.5, size: 0.18 });
        g.audio.tone(220, 0.08, { to: 140, type: 'square', vol: 0.12 }); g.fx.pop('CHOMP!', _v.set(p.pos.x, p.pos.y + 2.6, p.pos.z), '#ffd21f', 2);
        if (this.bitesLeft <= 0) this._done();
        break;
      }
    }
  }

  _chooser(refresh = false) {
    const opts = TOPPINGS.map((t) => ({ icon: t.icon, label: t.label, off: this.toppings.includes(t.id) }));
    opts.push({ icon: '✅', label: 'Done' });
    this.hud.choose(`Toppings (${this.toppings.length}/3)`, opts, 'Press 1–5 — or A / D and F', refresh);
  }

  _pay() { if (!this.free) this.kit.pay(PRICE); }
  // a money question before paying (game.quiz); right first time earns a coin back
  _payQuiz() {
    const g = this.game;
    this.go('pay');
    g.quiz.ask({ title: '🌭 Pay for your hot dog', shop: { price: PRICE, have: g.save.coins || 0, item: 'hot dog' } }, (r) => {
      this._pay();
      if (r.firstTry && !r.auto) { this.kit.give(1); this.say(FRANK, 'Smart counting! Here is a coin back.'); }
      this._serve();
    });
  }

  _serve() {
    const frank = hut.frank;
    if (!this.dog) { this.dog = buildHotDog(['ketchup']); this.dog.scale.setScalar(1.2); frank.hold(this.dog); }
    frank.play('give', 1.2);
    this.game.audio.hello(2);
    this.go('serve');
  }

  _done() {
    const g = this.game, kit = this.kit, p = g.player;
    this.dog.parent && this.dog.parent.remove(this.dog); this.dog = null;
    g.fx.pop('YUM!', _v.set(p.pos.x, p.pos.y + 3, p.pos.z), '#ff5a1f', 3.4); g.audio.cheer();
    const now = g.time;
    while (eaten.length && now - eaten[0] > 60) eaten.shift();
    eaten.push(now);
    const matched = !this.free && this.toppings.slice().sort().join() === this.special.join();
    const secs = this.free ? 20 : BUFF_SECS; // paid for is paid for: Power Pup every time, even after the joke
    kit.buff('speed', 1.25, secs, { icon: '🌭', label: 'Power Pup', color: '#ffd21f', onEnd: () => burp(g) });
    kit.buff('jump', 1.2, secs, { icon: '🦘', label: 'Big jumps', color: '#ff8a1f' });
    if (eaten.length >= 3) {
      this.say(FRANK, 'Three hot dogs in a minute?! Maybe that is enough, champ!');
      g.audio.tone(90, 0.6, { to: 60, type: 'sawtooth', vol: 0.18 }); // tummy rumble
    } else this.say(FRANK, matched ? 'The special! You get a coin back. Now run, Power Pup!' : 'Power Pup! Now you can run super fast!');
    const first = kit.sticker('topDog');
    g.ui.showBanner('YUM!', first ? 'Sticker: Top Dog 🌭' : 'Power Pup!', 3, '#ffd21f');
    this.win({ stars: matched ? 3 : this.toppings.length ? 2 : 1, coins: matched ? 1 : 0 });
  }

  end() {
    if (hut) { hut.frank.hold(null); hut.frank.play('flip', 1e9); }
    if (this.dog && this.dog.parent) this.dog.parent.remove(this.dog);
  }
}

function burp(g) {
  const p = g.player.pos;
  g.audio.tone(130, 0.55, { to: 70, type: 'sawtooth', vol: 0.22 }); g.audio.noise(0.5, { f: 300, to: 120, type: 'lowpass', vol: 0.25 });
  g.fx.pop('BUUURP!', _v.set(p.x, p.y + 2.8, p.z), '#8fe39f', 3);
}

export { PRICE };
