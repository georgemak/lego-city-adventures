// Mission 10, The Big Break-Out (adventures/missions/10-big-break-out.md).
// Five prisoners got out of Prison Island. Fly the police helicopter, follow the Chief's radio calls to each search
// area, find the fugitive and keep the searchlight on them until the lock fills: a police car (or boat) makes the
// arrest. The last one, Sly Sid, is up on a roof: land next to him, take him aboard and fly him back to the helipad.
// Easy by default (nothing fails); ?m10=normal for Normal (a 10-minute limit, smaller hints, a slower lock).
import * as THREE from 'three';
import { SideQuest } from '../sq-kit/index.js';
import { mapIcon, groundRing } from '../sq-kit/bits.js';
import { policeHeli, PAD, buildHoop, RADIUS } from '../sq-heli/index.js';
import { mulberry32, angleDiff } from '../../util.js';
import { Searchlight } from './searchlight.js';
import { FUGITIVES, Fugitive, pickRoof } from './fugitives.js';

const NORMAL = /[?&]m10=normal\b/.test(location.search);
const LOCK = NORMAL ? 3 : 2;             // seconds of light to make an arrest
const LIMIT = 600;                       // Normal: the whole hunt, in seconds
const AREA = NORMAL ? 90 : 70;           // the search circle's radius
const HINT = 150;                        // Easy: the ❗ over a fugitive shows when the helicopter is this close
const CHIEF = { name: 'Chief Marlow', face: '👮', color: '#4f86ff', pitch: 0.8 };
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const _v = new THREE.Vector3();

export default class BigBreakOut extends SideQuest {
  static checkpoints = ['start'];

  start() {
    const g = this.game, p = g.player;
    this.heli = policeHeli();
    this.wasEnterable = this.heli.enterable;
    if (p.state === 'drive') p.exitCar();
    this.heli.place(PAD.x, PAD.z, Math.PI); this.heli.enterable = true;
    p.car = g.car; p.teleport(new THREE.Vector3(PAD.x + 4.5, 0.6, PAD.z + 1.5)); p.yaw = -Math.PI / 2;
    g.cam.yaw = p.yaw + Math.PI; g.cam.first = true;
    this.light = new Searchlight(g.scene);
    this.rnd = mulberry32(1010); this.k = -1; this.f = null; this.caught = 0; this.time = 0; this.lock = 0; this.started = false;
    this.area = null; this.areaT = 0; this.ring = null;
    this.roof = pickRoof(g.world, FUGITIVES[4].near);
    // never flown the Sky Tour: first one hoop, up high ahead and to the right of the pad, while the Chief says the controls
    this.hoop = null;
    if (!g.missions.isDone('sq-heli')) {
      const hoop = (this.hoop = buildHoop(g.scene)); this.own({ dispose: () => g.scene.remove(hoop.g) });
      hoop.g.position.set(PAD.x + 30, 16, PAD.z - 30); hoop.g.rotation.y = Math.PI * 0.75; // fly through it away from the pad
      this.hoopN = new THREE.Vector3(1, 0, -1).normalize(); this.prevD = null; this.wstep = 0;
    }
    this.mapDraw((ctx, ui) => {
      const a = this.area;
      if (a) {
        const x = ui.mx(a.x), z = ui.mz(a.z), r = Math.max(6, Math.abs(ui.mx(a.x + a.r) - x));
        ctx.fillStyle = 'rgba(255, 70, 60, 0.22)'; ctx.strokeStyle = '#ff3b30'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, z, r, 0, 7); ctx.fill(); ctx.stroke();
        mapIcon(ctx, ui, a.x, a.z, '🔍', '#ffffff', 6);
      }
      if (this.stage === 'warmup') mapIcon(ctx, ui, this.hoop.g.position.x, this.hoop.g.position.z, '⭕', '#ffd21f', 6);
      mapIcon(ctx, ui, PAD.x, PAD.z, '🅷', '#ffffff', 5);
    });
    g.ui.showBanner('THE BIG BREAK-OUT', 'Hop in the police helicopter!', 3.2, '#0055bf');
    this.say(CHIEF, 'Pilot {name}! Five prisoners broke out of Prison Island! Hop in the helicopter, quick!');
    this.hud.meter('caught', { icon: '🚔', text: '0/5 caught' });
    this.go('board');
  }

  get flying() { const p = this.game.player; return p.state === 'drive' && p.car === this.heli; }

  update(dt) {
    const g = this.game, h = this.heli, hunting = this.stage === 'hunt' || this.stage === 'gotcha' || this.stage === 'pickup';
    this.light.update(h, g.world, this.flying && hunting);
    // while hunting the camera looks down a little more, so the searchlight's spot is on screen (mouse-look still wins)
    if (this.flying && this.stage === 'hunt' && g.cam.idle > 0.6) g.cam.pitch += (0.45 - g.cam.pitch) * (1 - Math.exp(-3 * dt));
    if (this.f) this.f.update(dt);
    if (this.started && this.stage !== 'failed') {
      this.time += dt;
      this.hud.meter('time', { icon: '⏱️', text: NORMAL ? `${clock(Math.max(0, LIMIT - this.time))} left` : clock(this.time) });
      if (NORMAL && this.time > LIMIT) { this._fail(); return; }
    }
    switch (this.stage) {
      case 'board':
        this.objective('🚁 Hop in the police helicopter (C)');
        this.waypoint(h.pos, '🚁 Helicopter', '#0055bf');
        if (this.flying && this.hoop) { this.go('warmup'); this.waypoint(this.hoop.g.position, '⭕ Warm-up hoop', '#ffd21f'); this.say(CHIEF, 'First, a warm-up through the hoop! Hold Space to go up.'); }
        else if (this.flying) { this.started = true; this._next(); }
        break;
      case 'warmup': this._warmup(); break;
      case 'hunt': this._hunt(dt); break;
      case 'gotcha':
        if (this.f.finished) this._next();
        break;
      case 'pickup': this._pickup(); break;
      case 'climb': this._climb(); break;
      case 'home':
        this.objective(this.flying ? '🅷 Fly Sid back to the police helipad and land on the H' : '🚁 Get back in the helicopter (C)');
        if (this.flying && h.landed && Math.hypot(h.pos.x - PAD.x, h.pos.z - PAD.z) < 8 && h.pos.y < 3) { this._win(); return; }
        break;
      case 'failed':
        if (this.st > 0.8 && this.input.actionPressed) { g.missions.start(this.meta.id); return; }
        break;
    }
  }

  // the warm-up hoop: up, turn, forward, each said once when it is the next thing to do; the hunt's clock waits
  _warmup() {
    const g = this.game, h = this.heli, hoop = this.hoop, c = hoop.g.position, n = this.hoopN;
    hoop.g.scale.setScalar(1 + Math.sin(this.t * 5.5) * 0.04);
    if (!this.flying) { this.objective('🚁 Get back in the helicopter (C)'); return; }
    const high = h.pos.y > c.y - 6, facing = Math.abs(angleDiff(h.yaw, Math.atan2(c.x - h.pos.x, c.z - h.pos.z))) < 0.35, step = !high ? 0 : !facing ? 1 : 2;
    if (step > this.wstep) { this.wstep = step; this.say(CHIEF, step === 1 ? 'Good! Now press A or D to turn, until the hoop is in front of you.' : 'Now hold W to fly forward, through the hoop!'); }
    this.objective(['⬆️ Warm-up: hold Space to go up', '↪️ Turn with A or D to face the hoop', '⬆️ Hold W to fly through the hoop'][step]);
    const q = _v.set(h.pos.x, h.pos.y + 1.6, h.pos.z).sub(c), d = q.dot(n);
    if (this.prevD != null && Math.sign(d) !== Math.sign(this.prevD) && q.addScaledVector(n, -d).length() < RADIUS + 0.5) {
      g.audio.coin(4); g.fx.confetti(c, 70); g.fx.pop('DING!', _v.copy(c).setY(c.y + RADIUS + 2), '#ffd21f', 3.4);
      hoop.g.visible = false; this.hoop = null;
      this.say(CHIEF, "Great flying, pilot! Now let's catch those prisoners!");
      this.started = true; this._next(); return;
    }
    this.prevD = d;
  }

  // the next fugitive: the Chief's call and a search circle round where they were last seen
  _next() {
    const g = this.game;
    if (this.f) { this.f.dispose(); this.f = null; }
    this.k++;
    const def = FUGITIVES[this.k];
    this.f = new Fugitive(g, def, this.roof);
    this.lock = 0; this.areaT = 0; this._area();
    this.say(CHIEF, def.call);
    this.go('hunt');
  }
  _area() {
    const f = this.f, a = this.rnd() * Math.PI * 2, d = this.rnd() * AREA * 0.5;
    this.area = { x: f.pos.x + Math.cos(a) * d, z: f.pos.z + Math.sin(a) * d, r: AREA };
    this.waypoint({ x: this.area.x, y: f.pos.y, z: this.area.z }, `🔍 ${f.short}`, '#ff3b30');
  }

  _hunt(dt) {
    const f = this.f, h = this.heli, light = this.light;
    if ((this.areaT += dt) > 8) { this.areaT = 0; this._area(); } // a fresh "last seen" from the radio
    f.marker.visible = !NORMAL && Math.hypot(h.pos.x - f.pos.x, h.pos.z - f.pos.z) < HINT;
    if (!this.flying) { this.objective('🚁 Get back in the helicopter (C)'); return; }
    const lit = light.lit(f.pos);
    if (lit) { this.lock = Math.min(1, this.lock + dt / LOCK); if (!f.spotted) { f.panic(); this.say(f, f.oops); } }
    else this.lock = Math.max(0, this.lock - dt * 0.35);
    this.hud.meter('lock', { icon: '🔦', label: `Lock on ${f.short}`, value: this.lock, color: lit ? '#ffd21f' : '#9aa3b5' });
    this.objective(lit ? `🔦 Keep the light on ${f.short}!` : !light.ok ? '⬇️ Too high for the searchlight: fly lower (Shift)!' : `🔍 Find ${f.short} ${f.hint} — shine the light on them`);
    if (this.lock >= 1) this._gotcha();
  }

  _gotcha() {
    const g = this.game, f = this.f;
    f.gotcha(); this.caught++;
    this.hud.meter('lock', null); this.hud.meter('caught', { icon: '🚔', text: `${this.caught}/5 caught` });
    g.fx.pop('GOTCHA!', new THREE.Vector3(f.pos.x, f.pos.y + 4, f.pos.z), '#ffd21f', 4); g.audio.coin(6); g.audio.hello(3);
    this.area = null; this.waypoint(null);
    if (f.id === 'sid') {
      this.ring = groundRing(g.scene, 12, 0x35e06a); this.ring.position.set(f.pos.x, this.roof.y + 0.1, f.pos.z);
      this.say(CHIEF, 'Sid is stuck on the roof! Land next to him and take him aboard.');
      this.go('pickup'); return;
    }
    const lines = ['Gotcha! Great flying!', 'Got another one!', 'Brilliant! The police car has them.', 'Super spotting, pilot!'];
    this.say(CHIEF, lines[(this.caught - 1) % lines.length]);
    this.go('gotcha');
  }

  // Sid: land on his roof, he climbs in
  _pickup() {
    const h = this.heli, f = this.f;
    this.waypoint(f.pos, '🛬 Land by Sid', '#35e06a');
    if (!this.flying) { this.objective('🚁 Get back in the helicopter (C)'); return; }
    this.objective('🛬 Land on the roof inside the green ring, next to Sid');
    if (h.landed && Math.hypot(h.pos.x - f.pos.x, h.pos.z - f.pos.z) < 12 && Math.abs(h.pos.y - this.roof.y) < 4) {
      // he walks up to the side of the helicopter that faces him (not round it: roofs have bumps)
      const dx = f.pos.x - h.pos.x, dz = f.pos.z - h.pos.z, d = Math.hypot(dx, dz) || 1;
      f.actor.walkTo({ x: h.pos.x + (dx / d) * 2.8, z: h.pos.z + (dz / d) * 2.8 }, 2.6); f.actor.act('idle');
      this.say(f, 'All right, all right. I give up!');
      this.go('climb');
    }
  }
  _climb() {
    const h = this.heli, f = this.f;
    this.objective('🕶️ Sid is climbing in…');
    if (!h.landed) { this.go('pickup'); return; }
    if (f.actor.arrived || this.st > 6) {
      f.actor.attach(h.root, 0.55, 0.85, -0.55); f.actor.act('sit'); f.actor.cuff(true);
      if (this.ring) { this.game.scene.remove(this.ring); this.ring = null; }
      this.waypoint({ x: PAD.x, y: 0, z: PAD.z }, '🅷 Police helipad', '#35e06a');
      this.say(CHIEF, 'Well done! Bring Sid back to the police helipad.');
      this.go('home');
    }
  }

  _win() {
    const g = this.game, kit = this.kit, t = this.time;
    this.go('done');
    const stars = t < 360 ? 3 : t < 540 ? 2 : 1;
    const first = kit.sticker('skyCop');
    kit.celebrate('SKY COP!', `All 5 caught in ${clock(t)}${first ? ' · Sticker: Sky Cop 🚁' : ''}`, '#4f86ff', this.heli.pos);
    this.say(CHIEF, 'All five prisoners are back behind bars. You are a real Sky Cop, {name}!');
    this.win({ stars, coins: 25, note: `All 5 caught in ${clock(t)}${stars < 3 ? ` · Under ${stars === 2 ? '6:00' : '9:00'} for ${'⭐'.repeat(stars + 1)}` : ''}` });
  }

  _fail() {
    this.go('failed'); this.light.update(this.heli, this.game.world, false);
    this.hud.card('⏰ OUT OF TIME', '<p>Some prisoners got away this time.</p><p>Fly low and keep the light on them!</p><p>Press <b>F</b> to try again.</p>');
    this.objective('⏰ Out of time! Press F to try again');
    this.game.audio.tone(300, 0.4, { to: 150, vol: 0.2 });
  }

  end() {
    const g = this.game;
    if (this.f) { this.f.dispose(); this.f = null; }
    if (this.ring) { g.scene.remove(this.ring); this.ring = null; }
    if (this.light) this.light.dispose();
    if (this.hud) this.hud.card(null);
    if (this.heli) this.heli.enterable = !!g.save.heliUnlocked || this.wasEnterable;
  }
}
