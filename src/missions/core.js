// The mission manager: which adventures are unlocked, starting and stopping them, and saving progress.
// A playable adventure is a subclass of Mission (./mission.js; adventures/foundation.md has the full interface the
// mission workers build on). Adventures without a class yet are "coming soon": picking one points the
// player to where it will start.
import * as THREE from 'three';
import { ADVENTURES, byId } from './index.js';
import { PLACES } from '../city/places.js';

export { Mission } from './mission.js';

const ARRIVE = 12; // metres from a coming-soon spot that count as "you found it"

export class MissionManager {
  constructor(game) {
    this.game = game; this.list = ADVENTURES; this.active = null; this.preview = null;
    this.unlockAll = /[?&]unlock=all\b/.test(location.search);
    for (const a of ADVENTURES) if (a.cls) a.cls.decorate(game);
  }

  get save() { return this.game.save; }
  get(id) { return byId[id] || null; }
  progress(id) { return (this.save.progress && this.save.progress[id]) || null; }
  isDone(id) { const p = this.progress(id); return !!(p && p.done); }
  isReady(meta) { return !!meta.cls; }
  // a finished adventure stays open, even if a later version asks for more first (Sky Tour before Missions 10 and 11)
  isUnlocked(meta) { return this.unlockAll || this.isDone(meta.id) || meta.requires.every((r) => this.isDone(r)); }
  lockReason(meta) {
    const need = meta.requires.filter((r) => !this.isDone(r)).map((r) => byId[r].title);
    return need.length ? `Finish ${need.join(' and ')} first!` : '';
  }
  // where picking the adventure again carries on from: the last checkpoint reached, saved until it is finished
  savedCheckpoint(id) { const p = this.progress(id), meta = byId[id]; return p && meta && meta.cls && meta.cls.checkpoints.includes(p.cp) ? p.cp : undefined; }
  heroName(meta) { return meta.hero.replace('{name}', this.save.name || 'Hero').trim(); }

  // everything the select screen shows for one adventure
  card(meta) {
    const p = this.progress(meta.id);
    return { meta, locked: !this.isUnlocked(meta), reason: this.lockReason(meta), ready: this.isReady(meta), done: !!(p && p.done), stars: (p && p.stars) || 0, best: (p && p.best) || 0, resume: !!this.savedCheckpoint(meta.id), hero: this.heroName(meta) };
  }

  // 'started' | 'preview' (coming soon: the pointer shows where it will start) | 'locked'
  start(id, checkpoint) {
    const meta = byId[id];
    if (!meta || !this.isUnlocked(meta)) return 'locked';
    this.stop();
    const { ui } = this.game;
    if (meta.cls) {
      this.savedCp = null;
      this.active = new meta.cls(this.game, meta);
      this.active.begin(checkpoint || meta.cls.checkpoints[0]);
      return 'started';
    }
    const place = PLACES[meta.start];
    this.preview = { meta, pos: new THREE.Vector3(place.pos.x, 1.5, place.pos.z), place };
    ui.setWaypoint({ pos: this.preview.pos, label: `${meta.icon} ${meta.title}`, color: meta.color });
    ui.showBanner(meta.title.toUpperCase(), `Coming soon! Follow the arrow to ${place.name}.`, 4, meta.color);
    this.game.audio.speak(`${meta.title} is coming soon! Follow the arrow to see where it starts.`, 1.1, 1);
    return 'preview';
  }

  // leave any adventure and go back to free play
  stop() {
    if (this.active) { this.active._dispose(); this.active = null; if (this.game.quiz.active) this.game.quiz._close(); } // its maths card goes too
    if (this.preview) { this.preview = null; this.game.ui.setWaypoint(null); }
  }

  complete(id, result) { this.record(id, result); this.stop(); }

  // save a result while the adventure is still on screen (a side quest's results card); a time (s) keeps the best one
  record(id, { stars = 1, coins = 0, time } = {}) {
    const s = this.save, prev = this.progress(id) || {}, best = time != null ? Math.round(Math.min(time, prev.best || Infinity)) : prev.best;
    s.progress = { ...(s.progress || {}), [id]: { done: true, stars: Math.max(prev.stars || 0, stars), ...(best ? { best } : {}) } };
    s.coins = (s.coins || 0) + coins;
    this.game.persist();
  }

  update(dt) {
    if (this.active) this.active._tick(dt);
    const a = this.active;
    if (a && a.checkpoint !== this.savedCp) { // keep the checkpoint in the save, so leaving does not lose it
      const id = a.meta.id, p = this.progress(id) || {}, cp = (this.savedCp = a.checkpoint);
      const keep = cp !== a.constructor.checkpoints[0] ? cp : undefined;
      if (p.cp !== keep) { const { cp: _, ...rest } = p; this.save.progress = { ...(this.save.progress || {}), [id]: keep ? { ...rest, cp: keep } : rest }; this.game.persist(); }
    }
    const pv = this.preview;
    if (pv) {
      const p = this.game.player.pos;
      if (Math.hypot(p.x - pv.pos.x, p.z - pv.pos.z) < ARRIVE) {
        this.game.ui.showBanner(pv.place.name.toUpperCase(), `${pv.meta.title} starts here soon!`, 4, pv.meta.color);
        this.game.audio.cheer();
        this.preview = null; this.game.ui.setWaypoint(null);
      }
    }
  }
}
