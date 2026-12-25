// The base class every adventure extends (adventures/foundation.md §4.7). It lives on its own, with no imports,
// so adventure folders can import it without a loop through the registry (index.js imports every adventure).
export class Mission {
  static checkpoints = ['start']; // where a retry can restart; the first is where begin() starts
  static decorate(game) {}        // optional: called once at load, for things that are always in the world

  constructor(game, meta) { this.game = game; this.meta = meta; this.t = 0; this._owned = []; }
  begin(checkpoint, data) {} // set the world up for that checkpoint
  update(dt) {}              // every frame while running
  cleanup() {}               // remove anything own() does not cover
  own(obj) { this._owned.push(obj); return obj; } // obj.update(dt) runs each frame, obj.dispose() on cleanup
  win(result = {}) { this.game.missions.complete(this.meta.id, result); }
  // the checkpoint the pause menu's restart and the saved progress go back to
  get checkpoint() { const all = this.constructor.checkpoints; return all.includes(this.cp) ? this.cp : all[0]; }

  // called by the manager
  _tick(dt) { this.t += dt; for (const o of this._owned) if (o.update) o.update(dt); this.update(dt); }
  _dispose() {
    this.cleanup();
    for (const o of this._owned) { if (o.dispose) o.dispose(); else if (o.parent) o.parent.remove(o); }
    this._owned.length = 0;
  }
}
