// Mission 12, The Brick Trail: the Chief's call at the station and the police car; the barrier; the van door and its
// three clues (on foot only), the clue board; the arrow that comes after a long look round (a hint); the witnesses'
// picture bubbles; the trail of orange bricks and the maths card; the raid and Brick Rock; the stars, the results card
// and Jailbreak Patrol opening; the checkpoints; the seed; a clean quit.   node tools/checks/run.cjs m12
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    window.__m12 = {
      G, g, m: () => g.missions.active,
      start(cp) { g.missions.start('m12', cp); G.setMode('play'); G.step(5); return this.m(); },
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) G.step(1); return !!fn(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      // stand the hero somewhere, on foot
      stand(x, z) { const p = g.player; if (p.state === 'drive') p.exitCar(); p.teleport(p.pos.clone().set(x, 0.6, z)); G.step(20); },
      // the police car parked at (x, z), the hero in it
      park(x, z, yaw) { const m = this.m(); if (g.player.state !== 'drive') { this.stand(m.car.pos.x + 2, m.car.pos.z); this.press('KeyC'); } m.car.place(x, z, yaw); G.step(5); },
      board: () => [...document.querySelectorAll('#sqhud .m12s')].map((e) => (e.classList.contains('on') ? 1 : 0)).join(''),
      card: () => !!document.querySelector('#sqhud .results.on'),
      // walk onto every target of the area, in order
      findAll() { const m = this.m(); for (const t of m.targets) if (!t.found) { this.stand(t.x, t.z); G.step(2); } },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
    };
    window.__m12.noTraffic();
  });

  // ---------- locked until Prisoner Transport, and it opens Jailbreak Patrol
  let r = await ev(() => {
    const T = window.__m12, M = T.g.missions, s = M.save, keep = s.progress;
    s.progress = {}; const how = M.start('m12'), reason = M.lockReason(M.get('m12'));
    s.progress = { m4: { done: true, stars: 1 } }; const open = M.isUnlocked(M.get('m12')), m6 = M.isUnlocked(M.get('m6')), m6why = M.lockReason(M.get('m6'));
    s.progress = keep;
    return { how, reason, open, m6, m6why };
  });
  assert(r.how === 'locked' && r.reason === 'Finish Prisoner Transport first!' && r.open, 'The Brick Trail opens after Prisoner Transport (The Great Escape not needed)');
  assert(!r.m6 && r.m6why === 'Finish The Brick Trail first!', `Jailbreak Patrol waits for The Brick Trail (${r.m6why})`);
  await ev(() => { window.__m12.g.missions.unlockAll = true; });

  // ---------- at the station
  r = await ev(() => {
    const T = window.__m12, g = T.g, p = g.player; T.kids = g.scene.children.length; T.shirt = p.model.mA.color.getHexString();
    const m = T.start(), d = Math.hypot(p.pos.x - m.chief.pos.x, p.pos.z - m.chief.pos.z);
    T.car = m.car; T.kit = m.kit;
    const out = { stage: m.stage, d, seed: m.seed, cp: m.checkpoint, shirt: p.model.mA.color.getHexString(), oldShirt: T.shirt, glass: p.model.handR.children.length > 0,
      wp: !!g.ui.waypoint, chief: m.hud.sayEl.textContent, extra: m.kit.extras.includes(m.car) };
    T.stand(m.car.pos.x + 2.5, m.car.pos.z + 1.5); out.prompt = g.ui.promptText;
    T.press('KeyC'); T.G.step(3); out.inCar = m.inCar; out.stage2 = m.stage; out.wp2 = g.ui.waypoint && g.ui.waypoint.label;
    return out;
  });
  assert(r.stage === 'brief' && r.d < 4 && r.seed === 1212 && r.cp === 'start', `the case starts by Chief Marlow at the station, seeded under ?test (${r.seed})`);
  assert(r.shirt !== r.oldShirt && r.glass, 'the detective wears a tan coat and holds a magnifying glass');
  assert(r.chief.includes('Rusty got away while we were moving her') && r.extra && r.wp, `the Chief says Rusty got away while being moved; the police car waits, the arrow shows it (“${r.chief}”)`);
  assert(r.prompt.includes('police car') && r.inCar && r.stage2 === 'drive' && /door/.test(r.wp2), `C gets in the police car and the arrow points to the van door (${r.wp2})`);
  r = await ev(() => {
    const T = window.__m12, m = T.m(), b = T.g.landmarks.policeStation.barrier;
    m.car.place(-146, 420, Math.PI / 2); T.until(() => b.k === 1, 120); const open = b.isOpen;
    m.car.place(-121.4, 340, Math.PI); T.G.step(90);
    return { open, shut: !b.isOpen };
  });
  assert(r.open && r.shut, 'the station barrier lifts for the police car and drops behind it');

  // ---------- the van door: three clues, on foot only
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G;
    T.park(134.6, -150, Math.PI);
    const out = { stage: m.stage, k: m.k, cp: m.checkpoint, n: m.targets.length, kinds: m.targets.map((t) => t.kind).join(), board: T.board(), card: m.hud.cardEl.classList.contains('on') };
    const t = m.targets[0]; m.car.place(t.x + 1, t.z, Math.PI); G.step(10); out.inCarFound = t.found; out.obj = m.hud.objEl.textContent;
    T.findAll(); out.after = T.board(); out.cp2 = m.checkpoint; out.stage2 = m.stage; out.k2 = m.k; out.hints = m.hints;
    return out;
  });
  assert(r.stage === 'search' && r.k === 0 && r.cp === 'clues' && r.n === 3 && r.kinds === 'clue,clue,clue', 'driving up to the van door starts the search: three clues (checkpoint “clues”)');
  assert(r.card && r.board === '000000', 'the clue board shows six empty slots');
  assert(!r.inCarFound && r.obj.includes('Hop out'), `driving over a clue finds nothing: hop out first (${r.obj})`);
  assert(r.after === '111000' && r.cp2 === 'witnesses' && r.stage2 === 'drive' && r.k2 === 1 && r.hints === 0, `walking onto the clues fills the top row (${r.after}); then on to Frank's (checkpoint “witnesses”)`);
  await shot('m12_clues.png');

  // ---------- the witnesses: picture bubbles
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G;
    T.park(52, -50.4, -Math.PI / 2);
    const w = m.targets, out = { stage: m.stage, k: m.k, n: w.length, asks: w.every((t) => t.ask && t.ask.parent) };
    T.stand(w[0].x, w[0].z + 1); G.step(10);
    out.bubble = !!(w[0].bub && w[0].bub.parent && w[0].bub.material.depthTest === false); out.ask0 = !w[0].ask; out.frank = m.hud.sayEl.textContent; out.board = T.board();
    T.stand(w[1].x, w[1].z - 2); G.step(10); out.kid = !!w[1].bub; out.board2 = T.board(); out.k2 = m.k;
    return out;
  });
  assert(r.stage === 'search' && r.k === 1 && r.n === 2 && r.asks, 'at the hot dog hut, Frank and the car wash kid each have a ❓ over them');
  assert(r.bubble && r.ask0 && r.frank.includes('red motorbike') && r.board === '111100', `Frank answers with a picture bubble (a red motorbike) and the board adds it (“${r.frank}”)`);
  assert(r.kid && r.board2 === '111110' && r.k2 === 2, 'the kid at the car wash adds two riders; then on to the diner');
  await shot('m12_bubble.png');
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G;
    T.park(201.6, 70, 0); const t = m.targets[0];
    T.stand(t.x - 2, t.z); G.step(10);
    return { cook: m.hud.sayEl.textContent, board: T.board(), cp: m.checkpoint, k: m.k, stage: m.stage, south: Math.abs(t.fig.root.rotation.y) < 0.01 };
  });
  assert(r.cook.includes('South') && r.board === '111111' && r.south, `the cook points south (“${r.cook}”); the board is full`);
  assert(r.cp === 'trail' && r.k === 3 && r.stage === 'drive', 'then the arrow leads to the brick trail (checkpoint “trail”)');

  // ---------- the trail and the maths card
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G, Q = G.quiz;
    T.park(236, 806.4, Math.PI / 2);
    const n = m.targets.length, out = { stage: m.stage, n, trail: m.trail.length, x0: Math.round(m.targets[0].x), x1: Math.round(m.targets[n - 1].x), road: m.targets.some((t) => t.x > 284 && t.x < 304) };
    T.stand(m.car.pos.x - 3, m.car.pos.z - 3); G.step(2);
    const p = T.g.player.pos, next = m.targets.filter((t) => !t.found).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
    out.glow = m.glow.group.visible && Math.hypot(m.glow.group.position.x - next.x, m.glow.group.position.z - next.z) < 0.1;
    let asked = null; const ask = Q.ask.bind(Q); Q.ask = (o, done) => { asked = o; Q.ask = ask; done({ right: true, firstTry: false }); };
    T.findAll(); out.picked = m.picked; out.asked = asked && { a: asked.q.answer, text: asked.q.text, kind: asked.q.kind }; out.firstTry = m.firstTry;
    out.stage2 = m.stage; out.cp = m.checkpoint; out.dist = Math.max(...m.targets.map((t) => Math.hypot(t.x - 336, t.z - 812)));
    return out;
  });
  assert(r.stage === 'search' && r.n === r.trail && r.n >= 5 && r.n <= 8 && r.x0 < 232 && r.x1 > 326 && !r.road, `the trail: ${r.n} orange bricks on the pavement from x ${r.x0} to the garage (${r.x1}), none on the road`);
  assert(r.dist < 115, `the whole trail is a short walk (${Math.round(r.dist)} m from the garage at most)`);
  assert(r.glow, 'the next brick of the trail glows');
  assert(r.picked === r.n && r.asked && r.asked.kind === 'count' && r.asked.a === r.n && /How many bricks/.test(r.asked.text), `at the garage the maths card asks how many bricks (${r.asked && r.asked.a})`);
  assert(r.stage2 === 'raid' && r.cp === 'raid' && !r.firstTry, 'any answer goes on to the raid (checkpoint “raid”)');

  // ---------- the raid and Brick Rock
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G, g = T.g, door = g.landmarks.safehouse.door;
    T.until(() => m.beat >= 1, 600);
    const out = { open: door.isOpen, hands: m.gang.map((a) => a.pose).join(), cars: m.backup.length, cam: G.camera.position.distanceTo(g.player.pos) > 3 };
    T.until(() => m.beat >= 2, 900);
    T.until(() => m.stage === 'prison', 900); G.step(30);
    const p = g.player.pos; out.yard = Math.hypot(p.x + 341, p.z + 835.75) < 3; out.chief = Math.hypot(m.chief.pos.x - p.x, m.chief.pos.z - p.z) < 4;
    out.cells = [...m.actors.values()].filter((a) => a !== m.chief).map((a) => `${a.root.position.x.toFixed(0)}`).join();
    out.burt = m.actors.has('Big Burt') && m.actors.has('Sticky Flo');
    return out;
  });
  assert(r.open && r.hands === 'handsUp,handsUp' && r.cars === 2 && r.cam, 'the raid: backup drives up, the roll-up door opens, Rusty and Raven put their hands up');
  assert(r.yard && r.chief && r.burt, `back at Brick Rock with the Chief; Big Burt and Sticky Flo wave from the next cell (${r.cells})`);
  await shot('m12_prison.png');
  r = await ev(() => {
    const T = window.__m12, m = T.m(), G = T.G, g = T.g;
    T.until(() => m.stage === 'done', 1500); G.step(30);
    const s = g.save, out = { card: T.card(), stars: document.querySelector('#sqhud .results .stars').textContent, note: document.querySelector('#sqhud .results .note').textContent,
      prog: s.progress && s.progress.m12, sticker: (s.stickers || []).includes('detectiveBadge') };
    G.step(30); G.input.pressed.add('KeyF'); G.step(2);
    const p = g.player; out.gone = !g.missions.active; out.home = p.pos.distanceTo(g.world.spawn) < 3;
    out.kids = g.scene.children.length - T.kids; out.car = !T.kit.extras.includes(T.car) && !T.car.root.parent; out.shirt = p.model.mA.color.getHexString() === T.shirt;
    out.barrier = !g.landmarks.policeStation.barrier.isOpen; out.door = !g.landmarks.safehouse.door.isOpen; out.wp = !g.ui.waypoint; out.board = !T.kit.hud.cardEl.classList.contains('on');
    g.missions.unlockAll = false; out.m6 = g.missions.isUnlocked(g.missions.get('m6')); g.missions.unlockAll = true;
    return out;
  });
  assert(r.card && r.stars === '⭐⭐☆' && /count the bricks right first time, for ⭐⭐⭐/i.test(r.note), `the results card: 2 stars (the count was wrong first time) and what the third needs (“${r.note}”)`);
  assert(r.prog && r.prog.done && r.prog.stars === 2 && !r.prog.cp && r.sticker, `The Brick Trail is saved as done with the Detective Badge sticker (${JSON.stringify(r.prog)})`);
  assert(r.m6, 'finishing it opens Jailbreak Patrol');
  assert(r.gone && r.home && r.shirt && r.wp && r.board, 'F finishes: the hero is home in their own clothes, the arrow and the clue board gone');
  assert(r.kids === 0 && r.car && r.barrier && r.door, `nothing left behind: no extra objects (${r.kids}), no police car, the barrier and the garage door shut`);

  // ---------- a long look round brings the arrow (a hint), and costs the arrow star
  r = await ev(() => {
    const T = window.__m12, m = T.start('clues'), G = T.G, g = T.g;
    const out = { stage: m.stage, onFoot: m.onFoot(), board: T.board() };
    G.step(60 * 10); out.early = !!g.ui.waypoint;
    G.step(60 * 11); out.late = g.ui.waypoint && g.ui.waypoint.label; out.hints = m.hints;
    T.findAll(); G.step(2); out.cp = m.checkpoint; out.saved = g.save.progress.m12 && g.save.progress.m12.cp;
    return out;
  });
  assert(r.stage === 'search' && r.onFoot && r.board === '000000', 'a retry from “clues” starts on foot by the van door');
  assert(!r.early && r.late === '🔍' && r.hints === 1, `after 20 seconds without a find, the arrow shows the nearest clue (a hint: ${r.hints})`);
  assert(r.cp === 'witnesses' && r.saved === 'witnesses', `the checkpoint reached is kept in the save (${r.saved})`);
  r = await ev(() => {
    const T = window.__m12, G = T.G; G.quiz.auto = true;
    // the hint is remembered through a retry from the checkpoint after it; then the rest, quickly
    const m = T.start('witnesses'), out = { inCar: m.inCar, stage: m.stage, board: T.board(), hints: m.hints };
    for (const [x, z, yaw] of [[52, -50.4, -Math.PI / 2], [201.6, 70, 0], [236, 806.4, Math.PI / 2]]) { T.park(x, z, yaw); T.findAll(); }
    T.until(() => m.stage === 'done', 3000); G.step(10);
    out.stars = document.querySelector('#sqhud .results .stars').textContent; out.note = document.querySelector('#sqhud .results .note').textContent;
    T.G.g.missions.stop(); G.step(2);
    return out;
  });
  assert(r.inCar && r.stage === 'drive' && r.board === '111000' && r.hints === 1, 'a retry from “witnesses” starts in the police car with the clues on the board, and remembers the hint');
  assert(r.stars === '⭐⭐☆' && /arrow comes, for ⭐⭐⭐/.test(r.note), `the arrow costs one star, kindly (“${r.note}”)`);

  // ---------- the other checkpoints, and the seed
  r = await ev(() => {
    const T = window.__m12, G = T.G, g = T.g, out = {};
    let m = T.start('trail'); out.trail = [m.inCar, m.stage, m.k, T.board()].join();
    m = T.start('raid'); out.raid = [m.stage, Math.hypot(g.player.pos.x - 336, g.player.pos.z - 809.6) < 2].join();
    g.missions.stop(); G.step(2); out.kids = g.scene.children.length - T.kids;
    const C = g.missions.get('m12').cls, cases = new Set(), key = (m) => JSON.stringify([m.spots, m.trail]);
    out.same = true;
    for (const seed of [1, 2, 3, 4, 5]) { C.seed = seed; const a = key(T.start()); out.same = out.same && a === key(T.start()); cases.add(a); }
    C.seed = null; g.missions.stop(); G.step(2);
    out.cps = C.checkpoints.join(); out.kinds = cases.size; out.kids2 = g.scene.children.length - T.kids;
    return out;
  });
  assert(r.trail === 'true,drive,3,111111' && r.raid === 'raid,true', `retries from “trail” (in the car, the board full) and “raid” (at the garage door) (${r.trail} / ${r.raid})`);
  assert(r.cps === 'start,clues,witnesses,trail,raid', 'the checkpoints: start, clues, witnesses, trail, raid');
  assert(r.same && r.kinds >= 3, `a seed always gives the same case; different seeds move the clues and change the trail (${r.kinds} kinds from 5 seeds)`);
  assert(r.kids === 0 && r.kids2 === 0, 'quitting at any point leaves nothing behind');
};
