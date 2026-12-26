// Mission 7, Special Delivery: the tutorial (roller door on a hold, the side gate on its lever only while stopped, the
// box onto a shelf; F at the shelves never works the gate); an open gate on the move throws a box that can be picked up; the wobbling stack (a sharp turn drops the top
// box, a slow walk does not); a wrong picture refused and the right one signed for; Bea saying each step once per stop
// and again when the child stalls; every shop's door or gate opens and stops blocking; the shop closing (with a hint for
// what went wrong) and the retry; all five deliveries and back to the dock; a clean quit. ?test plays the classic orders;
// with a seed each run picks new orders and shelves, kept for a retry; a courier who has finished skips the tutorial.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g, K = G.input.keys;
    g.missions.unlockAll = true;
    window.__m7 = {
      G, g, K,
      m: () => g.missions.active,
      start(cp) { g.missions.start('m7', cp); G.setMode('play'); G.step(5); return this.m(); },
      stepUntil(cond, max = 900) { for (let i = 0; i < max && !cond(); i++) G.step(1); return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      hold(code, n) { for (let i = 0; i < n; i++) { K.add(code); G.step(1); } K.clear(); G.step(1); },
      longF(n) { G.input.pressed.add('KeyF'); this.hold('KeyF', n); }, // a real key held down: pressed once, then held
      // the hero on foot somewhere (facing yaw); a hand truck being pushed comes along and is calmed down
      stand(x, z, yaw, y = 0.6) {
        const p = g.player; p.teleport(p.pos.clone().set(x, y, z)); if (yaw != null) p.yaw = yaw;
        G.step(20); if (yaw != null) p.yaw = yaw; const m = this.m(); if (m && m.truck.mode === 'push') { m.truck._follow(p); m.truck.calm(); }
        G.step(1);
      },
      // a point beside the van in its own space (x + left, z + nose), and standing there facing the van
      at(lx, lz) { const v = this.m().van; return v.local(lx, lz, v.pos.clone()); },
      side(lz = -1.2, lx = -2.9) { const v = this.m().van, q = this.at(lx, lz); this.stand(q.x, q.z, v.yaw + Math.PI / 2); }, // square on to the shelves
      rear() { const v = this.m().van, q = this.at(0, -3.6); this.stand(q.x, q.z, v.yaw); },
      lever() { const v = this.m().van, q = this.at(-2.6, 2.1); this.stand(q.x, q.z, v.yaw + Math.PI / 2); }, // by the gate lever at the front corner
      // the column a box is in → stand in front of it
      atBox(p) { const zs = [-2.1, -1.5, -0.9, -0.3]; this.side(p.slot >= 0 && p.slot < 8 ? zs[p.slot >> 1] : -1.2); },
      tap() { this.press('KeyF'); G.step(2); },
      gate() { this.lever(); this.press('KeyF'); G.step(75); }, // F at the lever, and the gate swings
      // the van at a bay, stopped, with the hero in it
      park(bay) { const m = this.m(), p = g.player; if (p.state !== 'drive') { m.van.place(bay.x, bay.z, bay.yaw); p.enterCar(m.van); } m.van.place(bay.x, bay.z, bay.yaw); G.step(30); },
      out() { this.press('KeyC'); G.step(40); },
      // one whole delivery at the current stop: park, gate, hand truck, whichever wanted box is on top of its column,
      // the shop's door, the ring, the signature, pack up. '' when it went through, else what went wrong
      deliver() {
        const m = this.m(), S = m.stop; this.park(S.bay); if (m.phase !== 'work') return 'no arrival at ' + S.key;
        this.out(); this.gate(); this.rear(); this.press('KeyF');
        for (let n = 0; n < S.want.length; n++) {
          const left = m._match(m.truck.parcels).left;
          const b = m.parcels.find((q) => left.includes(q.picture) && q.where === 'shelf' && (q.big || m.van.topOf(q.slot >> 1) === q));
          if (!b) return 'nothing to take for ' + left;
          this.atBox(b); this.tap();
        }
        if (S.door) { this.stand(S.door.spot.x, S.door.spot.z, 0); if (S.door.hold) this.hold('KeyF', 95); else this.press('KeyF'); G.step(100); }
        this.stand(S.ring.x, S.ring.z - 1.2, 0, (S.ring.y || 0.2) + 0.4); this.tap(); this.tap(); G.step(140);
        if (m.phase !== 'pack') return `${S.key}: phase ${m.phase}, truck ${m.truck.parcels.map((q) => q.picture)}`;
        if (m.crate) { const c = m.crate.pos; this.stand(c.x, c.z - 1.6, 0); this.tap(); this.side(); this.tap(); }
        this.rear(); this.press('KeyF'); this.gate();
        return '';
      },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
      ground: () => g.missions.active.parcels.filter((q) => q.where === 'ground' && q.alert),
      sunk: (gate) => gate.b.maxY < 0,
    };
    window.__m7.noTraffic();
  });

  // ---------- 1. the tutorial at the warehouse
  let r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, m = T.start(), L = g.landmarks.warehouse, p = g.player;
    const start = { stage: m.stage, shirt: p.model.mA.color.getHexString(), van: m.van.pos.distanceTo(p.pos) < 12, rc: m.parcels.find((q) => q.picture === 'raceCar').where };
    T.stand(-224.55, -171.95); const prompt = g.ui.promptText;
    T.hold('KeyF', 40); const early = L.rollerDoor.isOpen;
    T.hold('KeyF', 95); T.stepUntil(() => L.rollerDoor.k === 1, 200);
    const door = { open: L.rollerDoor.isOpen, sunk: T.sunk(L.rollerDoor) };
    T.rear(); T.press('KeyF'); const pushing = m.truck.mode;
    T.stand(-231.6, -168, -Math.PI / 2); const pickPrompt = g.ui.promptText; T.tap();
    const onTruck = m.parcels.find((q) => q.picture === 'raceCar').where;
    // F at the shelves never works the gate: a long hold at every column, the cab end too, leaves it shut
    const shutHold = [-2.1, -1.5, -0.9, -0.3, 0.5, 1.1].map((z) => { T.side(z); const pr = g.ui.promptText; T.longF(120); return { z, shut: !m.van.gateOpen && !m.van.gateMoving, pr }; });
    // the big lever at the front corner: easy to find, and it will not work while the van rolls
    const lv = m.van.model.parts.gateLever, lp = m.van.toLocal(lv.getWorldPosition(lv.position.clone())), shut0 = lv.rotation.x;
    const knob = lv.children.find((c) => c.geometry && c.geometry.type === 'SphereGeometry');
    const lever = { right: lp.x < -1.1, front: lp.z > 1.8, x: lp.x, z: lp.z, knob: knob ? knob.geometry.parameters.radius : 0 };
    T.lever(); lever.prompt = g.ui.promptText;
    const said = [], say0 = m.say; m.say = function (...a) { said.push(a[1]); return say0.apply(this, a); };
    for (let i = 0; i < 20; i++) { m.van.vel.set(0, 0, 2); m.van.speed = 2; if (i === 5) G.input.pressed.add('KeyF'); G.step(1); }
    m.van.vel.set(0, 0, 0); m.van.speed = 0; G.step(2); const whileRolling = m.van.gateOpen || m.van.gateMoving, stopFirst = said.includes('Stop the van first!'); m.say = say0; G.step(30);
    T.gate(); const lifted = m.van.gateOpen && m.van.gateK === 1; lever.moved = Math.abs(lv.rotation.x - shut0) > 1; lever.prompt2 = g.ui.promptText;
    // with the gate up, a long hold at the shelves puts the box on a shelf and nothing else: the gate stays up
    T.side(); T.longF(120); G.step(10); const rc = m.parcels.find((q) => q.picture === 'raceCar'), shelved = rc.where === 'shelf' && rc.slot >= 0, heldOpen = m.van.gateOpen && m.van.gateK === 1;
    const openHold = [-2.1, -0.3, 0.5, 1.1].every((z) => { T.side(z); T.longF(120); return m.van.gateOpen && m.van.gateK === 1; });
    T.rear(); T.press('KeyF'); const mounted = m.truck.mode;
    T.gate();
    return { start, prompt, early, door, pushing, pickPrompt, onTruck, shutHold, lever, whileRolling, stopFirst, lifted, shelved, heldOpen, openHold, mounted, after: { stage: m.stage, cp: m.cp, clock: Math.round(m.clockT), gate: m.van.gateOpen } };
  });
  assert(r.start.stage === 'tutorial' && r.start.van && r.start.rc === 'pallet' && r.start.shirt !== 'e8352c', 'the mission starts at the warehouse in the courier uniform, the race car box on the pallet');
  assert(r.prompt.includes('warehouse door') && !r.early && r.door.open && r.door.sunk, 'holding F 1.5 s at the crank rolls the warehouse door up (not sooner) and it stops blocking');
  assert(r.pushing === 'push' && r.pickPrompt.includes('race car') && r.onTruck === 'truck', 'the hand truck comes off the back and the race car box goes onto it');
  assert(r.shutHold.every((h) => h.shut && h.pr.includes('lever')), `holding F 2 s anywhere along the shelves never lifts the gate; the prompt points to the lever (${r.shutHold.filter((h) => !h.shut).map((h) => h.z)})`);
  assert(r.lever.right && r.lever.front && r.lever.knob >= 0.15 && r.lever.prompt.includes('lift the gate'), `the van has a big lever at its front right corner (at ${r.lever.x.toFixed(2)}, ${r.lever.z.toFixed(2)}), and standing there says "Press F to lift the gate"`);
  assert(!r.whileRolling && r.stopFirst && r.lifted && r.lever.moved && r.lever.prompt2.includes('close the gate'), 'F at the lever does nothing while the van rolls ("Stop the van first!"), and lifts the gate when stopped; the lever swings up');
  assert(r.shelved && r.heldOpen && r.openHold, 'with the gate up, F held 2 s at the shelves puts the box on a shelf and never shuts the gate');
  assert(r.mounted === 'mounted', 'the hand truck goes back on the van');
  assert(r.after.stage === 'deliver' && r.after.cp === 'd1' && !r.after.gate && r.after.clock > 100 && r.after.clock < 200, `closing the gate at the lever ends the tutorial: the toy shop appears with its clock (${r.after.clock} s)`);
  await shot('m7-tutorial.png');

  // ---------- 2. driving with the gate open throws a box
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, K = T.K, m = T.start('d1');
    T.hold('KeyF', 55); G.step(70); const inVan = m.van.gateOpen; // from the driving seat, stopped
    const x = -210 - 4.6; m.van.place(x, -150, 0); m.van.vel.set(0, 0, 5); m.van.speed = 5; G.step(1);
    const before = m.van.shelfParcels.length; let warn = false;
    for (let i = 0; i < 70; i++) { K.add('KeyW'); if (i > 10) K.add('KeyA'); G.step(1); warn = warn || m.hud.gateEl.classList.contains('on'); }
    K.clear(); for (let i = 0; i < 200 && Math.abs(m.van.speed) > 0.2; i++) { K.add('KeyS'); G.step(1); } K.clear(); G.step(60);
    const fell = T.ground(), box = fell[0];
    const res = { inVan, warn, thrown: before - m.van.shelfParcels.length, fell: fell.length, alert: !!(box && box.alert), dropped: m.stats.dropped };
    if (!box) return res;
    T.hold('KeyF', 55); G.step(70); // close it before getting out
    T.out(); const q = box.pos; T.stand(q.x + 0.8, q.z, -Math.PI / 2);
    res.prompt = g.ui.promptText; T.tap(); res.arms = box.where;
    T.side(); res.gateOpen = m.van.gateOpen; T.gate(); T.side(); T.tap(); res.back = box.where; res.left = T.ground().length;
    m.clockT = 0.02; G.step(3); res.hint = m.hud.cardEl.textContent; // the shop closes after a box fell off the open gate
    return res;
  });
  assert(r.inVan, 'holding F in the stopped van lifts the side gate');
  assert(r.warn && r.thrown === 1 && r.fell === 1 && r.alert && r.dropped === 1, `a sharp turn at 5 m/s with the gate open throws one box onto the road with a ❗ (thrown ${r.thrown})`);
  assert(r.prompt && r.prompt.includes('pick up') && r.arms === 'arms' && r.back === 'shelf' && r.left === 0, 'the fallen box is picked up in the arms and goes back on a shelf');
  assert(r.hint && r.hint.includes('shop closed') && r.hint.includes('Close the van gate'), 'if the shop then closes, the hint is about the open gate');

  // ---------- 3. the wobbling stack
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, K = T.K, m = T.start('d4'), p = g.player;
    T.park(m.stop.bay); T.out(); T.gate(); T.rear(); T.press('KeyF');
    for (const pic of ['teddy', 'spaceship', 'party']) { const b = m.parcels.find((q) => q.picture === pic); T.atBox(b); T.tap(); }
    const loaded = m.truck.parcels.length;
    const walk = (turn) => {
      T.stand(-214.6, -196, 0); g.cam.yaw = Math.PI; m.truck.calm(); m.pushMag = 0;
      let peak = 0;
      for (let i = 0; i < 150; i++) { K.clear(); if (turn && i >= 80) K.add('KeyD'); else K.add('KeyW'); G.step(1); peak = Math.max(peak, m.truck.wobble); }
      K.clear(); for (let i = 0; i < 90; i++) { G.step(1); peak = Math.max(peak, m.truck.wobble); }
      return { peak: +peak.toFixed(3), left: m.truck.parcels.length };
    };
    const slow = walk(false), slowDropped = m.stats.dropped;
    const sharp = walk(true), top = T.ground().map((q) => q.picture);
    m.clockT = 0.02; G.step(3);
    return { loaded, limit: m.truck.limits[2], slow, slowDropped, sharp, dropped: m.stats.dropped, top, hint: m.hud.cardEl.textContent };
  });
  assert(r.loaded === 3, 'three boxes stack on the hand truck');
  assert(r.slow.left === 3 && r.slowDropped === 0, `walking straight and stopping with 3 boxes keeps them all (peak lean ${r.slow.peak} of ${r.limit})`);
  assert(r.sharp.left === 2 && r.dropped === 1 && r.top.length === 1 && r.top[0] === 'party', `a sharp 90° turn with 3 boxes drops the top box (the ${r.top[0]})`);
  assert(r.hint.includes('slowly') && !r.hint.includes('van gate'), 'if the shop then closes, the hint is about pushing slowly');

  // ---------- 4. picture matching and the signature
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, m = T.start('d1'), S = m.stop;
    T.park(S.bay); const arrived = m.phase;
    T.out(); T.gate(); T.rear(); T.press('KeyF');
    const teddy = m.parcels.find((q) => q.picture === 'teddy'); T.atBox(teddy); T.tap(); const took = teddy.where;
    T.stand(S.door.spot.x, S.door.spot.z, 0); T.hold('KeyF', 95); T.stepUntil(() => g.landmarks.toyShop.shutter.k === 1, 200);
    T.stand(S.ring.x, S.ring.z - 1.2, 0); const ringPrompt = g.ui.promptText; T.tap();
    const refused = { done: m.done[0], wrong: m.stats.wrong, said: m.hud.textEl.textContent, still: teddy.where };
    T.side(); T.atBox(teddy); T.tap(); const back = teddy.where;
    const rc = m.parcels.find((q) => q.picture === 'raceCar'); T.atBox(rc); T.tap(); const rcOn = rc.where;
    T.stand(S.ring.x, S.ring.z - 1.2, 0); T.tap();
    const signing = { phase: m.phase, tablet: m.hud.tabEl.classList.contains('on'), clock: m.clockT };
    T.tap(); G.step(140);
    return { arrived, perfect: m.stats.perfect, took, ringPrompt, refused, back, rcOn, signing, after: { phase: m.phase, given: rc.where, done: m.done[0], tablet: m.hud.tabEl.classList.contains('on') } };
  });
  assert(r.arrived === 'work' && r.perfect >= 1, 'parking in the toy shop bay arrives (and counts as perfect parking)');
  assert(r.took === 'truck' && r.ringPrompt.includes('hand over'), 'a box can be taken from the shelf and pushed to the drop ring');
  assert(!r.refused.done && r.refused.wrong === 1 && r.refused.said.includes('race car') && r.refused.still === 'truck', 'the wrong picture (teddy) is refused: "I ordered the race car!"');
  assert(r.back === 'shelf' && r.rcOn === 'truck', 'the wrong box goes back on the shelf and the race car comes off it');
  assert(r.signing.phase === 'sign' && r.signing.tablet && r.signing.clock == null, 'the right box is accepted, the clock stops and the tablet asks for a signature');
  assert(r.after.phase === 'pack' && r.after.given === 'given' && r.after.done && !r.after.tablet, 'F signs with a squiggle and the delivery is done');

  // ---------- 4b. Bea says each step once per stop, and again after 8 s of doing nothing
  r = await ev(() => {
    const T = window.__m7, G = T.G, m = T.start('d1'), said = [], GATE = 'Press Action at the big red lever to lift the gate!';
    const say0 = m.say; m.say = function (...a) { said.push(a[1]); return say0.apply(this, a); };
    const n = () => said.filter((t) => t === GATE).length, quiet = () => T.stepUntil(() => m.sayT <= 0 && !m.queue.length, 60 * 40);
    T.park(m.stop.bay); T.out(); const step = m.hud.objEl.textContent; quiet(); // after the shopkeeper's hello
    T.gate(); T.gate(); // lift the gate and shut it again: the same step comes back
    const once = n(), shut = !m.van.gateOpen && m.hud.objEl.textContent === step;
    quiet(); G.step(60 * 7); const at7 = n();
    G.step(60 * 1.5); const at8 = n();
    quiet(); G.step(60 * 6); T.hold('KeyQ', 1); G.step(60 * 6); const keyed = n(); // a key press starts the 8 s again
    G.step(60 * 3); const later = n();
    return { step, once, shut, at7, at8, keyed, later };
  });
  assert(r.step.includes('lever') && r.once === 1 && r.shut, `Bea says "lift the gate" once at the shop, even when the step comes back (said ${r.once}×)`);
  assert(r.at7 === 1 && r.at8 === 2, 'after 8 s of doing nothing (not 7) she says it again');
  assert(r.keyed === 2 && r.later === 3, 'a key press counts as doing something: the next reminder waits another 8 s');

  // ---------- 5. every shop's door or gate opens and stops blocking; they close by themselves when left
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, L = g.landmarks, out = [];
    const doors = [['toyShop', L.toyShop.shutter, 'd1'], ['buildingSite', L.buildingSite.barrier, 'd2'], ['pip', L.pipsHouse.gate, 'd4'], ['fireStation', null, 'd5']];
    for (const [key, gate0, cp] of doors) {
      const m = T.start(cp), S = m.stop, gate = gate0 || S.door.gate(L, m.props);
      T.park(S.bay); T.out();
      const blocked = !T.sunk(gate);
      T.stand(S.door.spot.x, S.door.spot.z, 0);
      if (S.door.hold) T.hold('KeyF', 95); else T.press('KeyF');
      T.stepUntil(() => gate.k === 1, 240);
      // can the hero walk through now? stand in the gateway: no wall there
      const c = { x: (gate.b.minX + gate.b.maxX) / 2, y: 1, z: (gate.b.minZ + gate.b.maxZ) / 2 };
      const free = !g.world.pointInside(c.x, c.y, c.z);
      T.stand(S.bay.x, S.bay.z - 30, 0); G.step(60 * 21);
      out.push({ key, blocked, free, closedLater: !gate.isOpen });
    }
    const cw = T.start('d3'); T.park(cw.stop.bay); T.out(); T.stand(cw.stop.ring.x + 1, cw.stop.ring.z, -Math.PI / 2);
    out.push({ key: 'carWash', free: !g.world.pointInside(cw.stop.ring.x, 1, cw.stop.ring.z), mascot: !!cw.people.mascot });
    return out;
  });
  for (const d of r) {
    if (d.key === 'carWash') { assert(d.free && d.mascot, 'the car wash shop needs no door: its ring is open, the attendant and mascot wait'); continue; }
    assert(d.blocked && d.free, `${d.key}: the way in is blocked, then the door opens and no longer blocks`);
    assert(d.closedLater, `${d.key}: it closes by itself 20 s after the courier left`);
  }

  // ---------- 6. the shop closes, and the retry
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, m = T.start('d2'), S = m.stop;
    const clock0 = Math.round(m.clockT), shelf0 = m.van.shelfParcels.length;
    T.park(S.bay); T.out(); T.gate(); T.rear(); T.press('KeyF');
    const ex = m.van.topOf(0); T.atBox(ex); T.tap(); const took = ex.where;
    m.clockT = 0.02; G.step(3);
    const failed = { stage: m.stage, card: m.hud.cardEl.classList.contains('on') && m.hud.cardEl.textContent.includes('shop closed'), hint: m.hud.cardEl.textContent.includes('listen to Boss Bea') && !m.hud.cardEl.textContent.includes('van gate') };
    G.step(45); T.press('KeyF'); G.step(40);
    const from = { x: 78, z: -882 + 13 * 84 + 8.4 };
    const after = { stage: m.stage, cp: m.cp, clock: Math.round(m.clockT), gate: m.van.gateOpen, truck: m.truck.mode, shelves: m.van.shelfParcels.length, shelf0, driving: m.driving, vanAt: Math.hypot(m.van.pos.x - from.x, m.van.pos.z - from.z) < 3, ground: T.ground().length };
    m.clockT = 0.02; G.step(3); // closed again before getting there
    return { clock0, took, failed, after, driveHint: m.hud.cardEl.textContent.includes('orange arrows') };
  });
  assert(r.took === 'truck' && r.failed.stage === 'failed' && r.failed.card && r.failed.hint, 'when the clock runs out (an excavator on the truck, nothing dropped): "Oh no, the shop closed!", and the hint says to follow Bea');
  assert(r.after.stage === 'deliver' && r.after.cp === 'd2' && r.after.clock === r.clock0, `F retries the building site with a fresh clock (${r.after.clock} s)`);
  assert(r.after.vanAt && r.after.driving && !r.after.gate && r.after.truck === 'mounted' && r.after.shelves === r.after.shelf0 && r.after.ground === 0, 'the retry puts the van back in the toy shop bay, gate shut, every box back on the shelves');
  assert(r.driveHint, 'closing before the van gets there: the hint says to follow the orange arrows');

  // ---------- 7. all five deliveries and back to the dock; then a clean quit
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, L = g.landmarks, log = [];
    g.save.progress = {}; g.save.stickers = []; const coins0 = g.save.coins || 0;
    const m = T.start('d1'), said = [[]], say0 = m.say; m.say = function (...a) { said[said.length - 1].push(a[1]); return say0.apply(this, a); };
    for (let k = 0; k < 5; k++) {
      const S = m.stop, bad = T.deliver(); if (bad) { log.push(bad); break; }
      log.push(S.key + ':' + (m.stage === 'return' ? 'return' : m.cp)); said.push([]);
    }
    const ret = m.stage;
    T.park({ x: -218.4, z: -167.25, yaw: 0 });
    const results = { stage: m.stage, card: m.hud.cardEl.textContent, stars: m.stars, coins: m.coins };
    G.step(70); T.press('KeyF'); G.step(5);
    const p = g.save.progress.m7;
    return { log, ret, results, twice: said.flatMap((l, k) => l.filter((t, i) => l.indexOf(t) !== i).map((t) => `stop ${k + 1}: ${t}`)), lines: said.slice(0, 5).map((l) => l.length), done: !!(p && p.done), stars: p && p.stars, coinsGot: (g.save.coins || 0) - coins0, sticker: (g.save.stickers || []).includes('brickBoxCourier'), active: !!g.missions.active };
  });
  assert(r.log.length === 5 && r.ret === 'return', 'all five deliveries: ' + r.log.join(', '));
  assert(!r.twice.length && r.lines.every((n) => n > 0), `no line is said twice at one stop (lines per stop: ${r.lines}${r.twice.length ? '; twice: ' + r.twice : ''})`);
  assert(r.results.stage === 'results' && r.results.card.includes('ALL DELIVERED') && r.results.stars === 3, `parking at the warehouse dock wins (${r.results.stars} stars, ${r.results.coins} coins)`);
  assert(r.done && r.stars === 3 && r.coinsGot === r.results.coins && r.coinsGot >= 35 && r.sticker && !r.active, 'F finishes: progress, coins and the Brick Box Courier sticker are saved');
  await shot('m7-done.png');

  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, L = g.landmarks, S = g.scene, p = g.player;
    G.step(300); // let the fireworks of the last run burn out
    const before = { kids: S.children.length, carUpdate: g.car.update, playerUpdate: p.update, hud: document.querySelectorAll('#m7hud').length };
    const m = T.start('d1'); T.park(m.stop.bay); T.out(); T.gate(); T.rear(); T.press('KeyF');
    const b = m.parcels.find((q) => q.picture === 'raceCar'); T.atBox(b); T.tap();
    T.stand(m.stop.door.spot.x, m.stop.door.spot.z, 0); T.hold('KeyF', 95); G.step(100);
    const during = { kids: S.children.length, hud: document.querySelectorAll('#m7hud').length, open: L.toyShop.shutter.isOpen };
    T.press('KeyH'); T.press('KeyH'); G.step(5);
    return { before, during, after: { kids: S.children.length, hud: document.querySelectorAll('#m7hud, #m7map').length, active: !!g.missions.active, car: p.car === g.car, hooks: g.car.update === before.carUpdate && p.update === before.playerUpdate, shut: !L.toyShop.shutter.isOpen && L.toyShop.shutter.k === 0 && !L.warehouse.rollerDoor.isOpen, shirt: p.model.mA.color.getHexString() } };
  });
  assert(r.during.kids > r.before.kids && r.during.hud === 1 && r.during.open, 'during a delivery the van, boxes, people and HUD are in the world');
  assert(!r.after.active && r.after.kids === r.before.kids && r.after.hud === 0, `H quits: the van, hand truck, boxes, props and HUD are all gone (${r.after.kids} vs ${r.before.kids} scene objects)`);
  assert(r.after.car && r.after.hooks && r.after.shut, 'the hero gets their own car back, the hooks are undone and the landmark gates are shut');

  // ---------- 8. new orders and shelves each run, the same ones on a retry
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, cls = g.missions.get('m7').cls, runs = {}, bad = [];
    const owner = {}; for (const s of T.start('d1').stops) for (const w of s.pool) owner[w] = (owner[w] || 0) + 1; // each picture belongs to one shop
    const look = (m) => ({ want: JSON.stringify(m.stops.map((s) => s.want)), shelves: JSON.stringify([...m.van.slots.map((p) => p && p.picture), m.van.bigBox && m.van.bigBox.picture]) });
    for (let seed = 1; seed <= 30; seed++) {
      cls.seed = seed; const m = T.start('d1'), at = {};
      for (const [slot, pic, stop] of m.layout) at[slot] = stop;
      const small = m.stops.filter((s) => !s.big).flatMap((s) => s.want).sort().join(), onShelves = m.van.slots.map((p) => p && p.picture).sort().join();
      if (!m.stops.every((s) => new Set(s.want).size === s.want.length && s.want.every((w) => s.pool.includes(w)))) bad.push(seed + ': order not from its shop');
      if (small !== onShelves || m.van.bigBox.picture !== m.stops[4].want[0]) bad.push(seed + ': the van does not carry the orders');
      for (let c = 0; c < 4; c++) if (at[c * 2 + 1] > at[c * 2]) bad.push(seed + `: column ${c} has a later stop's box on top`);
      if (seed <= 2) runs[seed] = look(m);
    }
    const sizes = T.start('d1').stops.map((s) => s.want.length).join();
    // a retry at the building site, and a fresh start there (pause menu or select screen): the same orders, the same shelves
    cls.seed = 123; let m = T.start('d2'); const first = look(m), saved = g.save.progress.m7 && g.save.progress.m7.seed;
    T.park(m.stop.bay); T.out(); T.gate(); T.rear(); T.press('KeyF'); const box = m.van.topOf(0); T.atBox(box); T.tap();
    m.clockT = 0.02; G.step(3); const failed = m.stage; G.step(45); T.press('KeyF'); G.step(40);
    const retry = look(m), retryStage = m.stage;
    cls.seed = null; m = T.start(m.checkpoint); const fresh = look(m);
    m = T.start(); const test = { seed: m.seed, want: m.stops[0].want[0] }; // ?test with no seed: the classic run
    return { bad, runs, sizes, first, saved, failed, retry, retryStage, fresh, test, shared: Object.keys(owner).filter((w) => owner[w] > 1) };
  });
  assert(!r.bad.length && !r.shared.length && r.sizes === '1,2,2,3,1', `30 seeds: every shop orders its own kind of thing (1, 2, 2, 3 boxes and the big one), the van carries exactly those, and no box hides under one for a later stop${r.bad.length ? ': ' + r.bad.slice(0, 3) : ''}`);
  assert(r.runs[1].want !== r.runs[2].want && r.runs[1].shelves !== r.runs[2].shelves, `two seeds give different orders and shelves (${r.runs[1].want} vs ${r.runs[2].want})`);
  assert(r.saved === 123 && r.failed === 'failed' && r.retryStage === 'deliver' && r.retry.want === r.first.want && r.retry.shelves === r.first.shelves, 'a retry after the shop closed has the same orders and shelves as the try it retries');
  assert(r.fresh.want === r.first.want && r.fresh.shelves === r.first.shelves, 'a fresh start at that checkpoint (pause menu, select screen) finds the seed in the save: the same orders and shelves');
  assert(r.test.seed === 7007 && r.test.want === 'raceCar', '?test with no seed plays the classic run');

  // ---------- 9. a whole run on a random seed, the tutorial with its own box, and the tutorial skipped once finished
  r = await ev(() => {
    const T = window.__m7, g = T.g, G = T.G, cls = g.missions.get('m7').cls, S = g.save, log = [];
    const said = [], proto = cls.prototype, say0 = proto.say; proto.say = function (...a) { said.push(a[1]); return say0.apply(this, a); };
    cls.seed = 123; delete S.progress.m7;
    let m = T.start(); const toy = m.stops[0].want[0], slot = m.layout.find((e) => e[2] === 0)[0];
    const tut = { stage: m.stage, first: m.first && m.first.picture, where: m.first && m.first.where, toy, free: m.van.slots.filter((p) => !p).length, upper: slot % 2 === 1 && !m.van.slots[slot], greet: said[0] };
    m = T.start('d1');
    for (let k = 0; k < 5; k++) { const st = m.stop, bad = T.deliver(); if (bad) { log.push(bad); break; } log.push(st.key + ':' + st.want); }
    T.park({ x: -218.4, z: -167.25, yaw: 0 }); const won = m.stage;
    S.progress.m7 = { done: true, stars: 3 }; said.length = 0;
    m = T.start(); G.step(30);
    const skip = { stage: m.stage, cp: m.cp, driving: m.driving, said: said.slice(), clip: m.hud.clipEl.textContent, boxes: m.van.shelfParcels.length };
    g.missions.stop(); proto.say = say0; cls.seed = null; delete S.progress.m7;
    return { tut, log, won, skip };
  });
  assert(r.tut.stage === 'tutorial' && r.tut.first === r.tut.toy && r.tut.where === 'pallet' && r.tut.free === 1 && r.tut.upper && r.tut.greet.startsWith('Welcome to Brick Box'), `a courier who never finished gets the tutorial, with the toy shop's own box (the ${r.tut.toy}) on the pallet and its top-shelf slot free`);
  assert(r.log.length === 5 && !r.log.some((l) => /nothing|phase|no arrival/.test(l)) && r.won === 'results', 'a whole run on a random seed: ' + r.log.join(', '));
  assert(r.skip.stage === 'deliver' && r.skip.cp === 'd1' && r.skip.driving && r.skip.boxes === 8 && r.skip.clip.includes('Toy Shop'), 'once Special Delivery is done, starting again skips the tutorial: in the loaded van, off to the toy shop');
  assert(r.skip.said.length === 1 && r.skip.said[0].startsWith('Welcome back'), `Bea says one welcome-back line (${r.skip.said.join(' | ')})`);
};
