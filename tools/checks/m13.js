// Mission 13, Build It!: start at the building site (barrier up), the digger (its own keys, hold F to scoop, let go
// over the truck; sand let go elsewhere spills and is scooped again), three scoops fill the truck; drive it out of
// the gate and tip it in the ring on the park lawn; the crane (W A S D move the hook, F grabs and puts down; a dropped
// brick or a wrong colour hops back to its pallet; a brick near the glowing spot snaps onto it); the maths card halfway;
// the win with its results card; the build stays in the city after a reload, and the next run builds the next plan;
// retries from the checkpoints; ages 4–6 get a pattern; cleanup.   node tools/checks/run.cjs m13
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  const setup = () => ev(() => {
    const G = window.__game, K = G.input.keys;
    G.missions.unlockAll = true;
    const T = window.__m13 = {
      G, m: () => G.missions.active,
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) G.step(1); return !!fn(); },
      press(k) { G.input.pressed.add(k); G.step(1); },
      // the digger: turn the turret to angle a with A / D
      turn(a) {
        const d = T.m().digger;
        const ok = T.until(() => { const x = Math.atan2(Math.sin(a - d.swing), Math.cos(a - d.swing)); K.delete('KeyA'); K.delete('KeyD'); if (Math.abs(x) < 0.05) return true; K.add(x > 0 ? 'KeyA' : 'KeyD'); return false; }, 600);
        K.delete('KeyA'); K.delete('KeyD'); return ok;
      },
      // the crane: steer the boom tip over (x, z) with W A S D as the player would, then let the hook settle
      hook(x, z) {
        const c = T.m().crane, f = c.fwd, r = c.right;
        const ok = T.until(() => {
          const dx = x - c.T.x, dz = z - c.T.z, a = dx * f.x + dz * f.z, b = dx * r.x + dz * r.z;
          for (const k of ['KeyW', 'KeyS', 'KeyA', 'KeyD']) K.delete(k);
          if (Math.hypot(a, b) < 0.25) return true;
          if (a > 0.15) K.add('KeyW'); else if (a < -0.15) K.add('KeyS');
          if (b > 0.15) K.add('KeyD'); else if (b < -0.15) K.add('KeyA');
          return false;
        }, 900);
        for (const k of ['KeyW', 'KeyS', 'KeyA', 'KeyD']) K.delete(k);
        T.until(() => c.hookSpeed < 0.6, 300); return ok;
      },
      grab(col) { const m = T.m(), pal = m.pallets.find((p) => p.c === col); T.hook(pal.at.x, pal.at.z); T.press('KeyF'); return T.until(() => m.carry && m.hs === 'free', 600); },
      slot() { const m = T.m(); return m.ghosts[m.placed].userData.at; },
      put(dx = 0, dz = 0) { const m = T.m(), n = m.placed, s = T.slot(); T.hook(s.x + dx, s.z + dz); T.press('KeyF'); const ok = T.until(() => m.placed > n || m.stage === 'done', 600); T.until(() => m.hs === 'free' || m.stage === 'done', 400); return ok; },
      pile(pal) { return pal.stack.length; },
    };
  });
  await setup();

  // ---------------------------------------------------------------- the site and the digger
  let r = await ev(() => {
    const T = window.__m13, G = T.G, p = G.player, site = G.g.landmarks.buildingSite;
    const how = G.missions.start('m13'); G.setMode('play'); G.step(30);
    const m = T.m(), d = m.digger;
    const r0 = { how, stage: m.stage, x: +p.pos.x.toFixed(1), z: +p.pos.z.toFixed(1), barrier: site.barrier.isOpen, little: m.little && m.little.visible, truckLocked: m.truck.enterable === false,
      prompt: G.ui.promptText, ring: m.ring.visible, crane: !!m.crane, pallets: m.pallets.length, builds: (G.save.builds || []).length, k: m.k };
    T.press('KeyC'); G.step(60);
    return { ...r0, inD: m._in(d), stage2: m.stage, keys: G.ui.keys.textContent, cam: G.camera.position.distanceTo(m.digCam.pos) < 0.5 };
  });
  assert(r.how === 'started' && r.stage === 'board' && Math.abs(r.x - 246.6) < 2 && Math.abs(r.z - 483.6) < 2, `Build It! starts at the building site beside the digger (${r.x}, ${r.z})`);
  assert(r.barrier && r.little === false, 'the site barrier goes up and the little parked excavator is out of the way');
  assert(r.truckLocked && /digger/.test(r.prompt), `only the digger is offered first: "${r.prompt}"`);
  assert(r.crane && r.pallets === 3 && !r.ring && r.k === 0 && r.builds === 0, 'the crane and three pallets already wait at the first plot in the park; first build = the playground');
  assert(r.inD && r.stage2 === 'dig' && /hold to dig/.test(r.keys) && /turn/.test(r.keys), `C gets in the digger and the key bar shows its own keys: "${r.keys}"`);
  assert(r.cam, 'the digging camera stands still where it sees the digger, its pile and the truck');
  await shot('m13_digger.png');

  r = await ev(() => {
    const T = window.__m13, G = T.G, K = G.input.keys, m = T.m(), d = m.digger;
    const hA = Math.atan2(m.heap.position.x - d.pos.x, m.heap.position.z - d.pos.z), tA = Math.atan2(m.truck.pos.x - d.pos.x, m.truck.pos.z - d.pos.z);
    const prompt0 = G.ui.promptText;
    K.add('KeyF'); const scooped = T.until(() => d.full, 200);
    const prompt1 = G.ui.promptText;
    // let go over the pile: it falls back on it, no oops
    K.delete('KeyF'); T.until(() => !d.full, 120); G.step(30);
    const back = { full: d.full, oops: m.oops, spills: m.spills.length };
    // scoop, turn away from the truck and let go: a spill
    K.add('KeyF'); T.until(() => d.full, 200); T.turn(hA + 1.0); K.delete('KeyF'); T.until(() => !d.full, 120); G.step(30);
    const spill = { oops: m.oops, spills: m.spills.length, load: m.load };
    // scoop the spill up again (the turret is still turned to it) and drop it in the truck
    K.add('KeyF'); T.until(() => d.full, 200); const gone = m.spills.length === 0;
    T.turn(tA); const over = m._overTruck(d.mouth(new (d.pos.constructor)()));
    K.delete('KeyF'); T.until(() => !d.full, 120); G.step(30);
    const one = { load: m.load, fill: +m.truck.model.parts.load.scale.y.toFixed(2) };
    for (let s = 0; s < 2; s++) { T.turn(hA); K.add('KeyF'); T.until(() => d.full, 200); T.turn(tA); K.delete('KeyF'); T.until(() => !d.full, 120); G.step(30); }
    return { prompt0, scooped, prompt1, back, spill, gone, over, one, load: m.load, stage: m.stage, cp: m.checkpoint, truckOpen: m.truck.enterable !== false, diggerShut: d.enterable === false };
  });
  assert(/Hold <b>F<\/b> to dig/.test(r.prompt0) && r.scooped && /turn to the truck/.test(r.prompt1), `holding F digs; the prompt then says to turn to the truck ("${r.prompt1}")`);
  assert(!r.back.full && r.back.oops === 0 && r.back.spills === 0, 'letting go over the pile drops the sand back on it, no oops');
  assert(r.spill.oops === 1 && r.spill.spills === 1 && r.spill.load === 0, 'letting go away from the truck spills the sand (one oops)');
  assert(r.gone && r.over && r.one.load === 1 && r.one.fill > 0.3, `the spilled sand can be scooped again, and over the truck it goes in (load ${r.one.load}, sand ${r.one.fill})`);
  assert(r.load === 3 && r.stage === 'toTruck' && r.cp === 'haul' && r.truckOpen && r.diggerShut, `three scoops fill the truck: checkpoint "${r.cp}", now the truck`);
  await shot('m13_full.png');

  // ---------------------------------------------------------------- haul
  r = await ev(() => {
    const T = window.__m13, G = T.G, K = G.input.keys, m = T.m(), t = m.truck;
    T.press('KeyC'); G.step(40); const out = G.player.state !== 'drive';
    T.press('KeyC'); G.step(20);
    const inT = m._in(t), keys = G.ui.keys.textContent, traffic = G.props.vehicles().includes(t);
    // out through the gate: straight ahead, north
    K.add('KeyW'); T.until(() => t.pos.z < 470, 600); K.clear(); G.step(20);
    const gate = +t.pos.z.toFixed(1);
    const parked = (G.player.exitCar(), G.player.car = G.car, G.step(5), G.props.vehicles().includes(t));
    T.press('KeyC'); G.step(5);
    return { out, inT, keys, traffic, parked, gate, stage: m.stage, wp: !!G.ui.waypoint && Math.hypot(G.ui.waypoint.pos.x - m.ringAt.x, G.ui.waypoint.pos.z - m.ringAt.z) < 1 };
  });
  assert(r.out && r.inT && /tip the sand/.test(r.keys), `C out of the digger, C into the dump truck, which has its own keys: "${r.keys}"`);
  assert(r.traffic && r.parked, 'traffic sees the truck, driven or parked');
  assert(r.gate < 470 && r.stage === 'haul' && r.wp, `the truck drives out through the open gate (z ${r.gate}), the arrow points to the park`);

  r = await ev(() => {
    const T = window.__m13, G = T.G, m = T.m(), t = m.truck, R = m.ringAt;
    t.place(R.x + 12, R.z, Math.PI / 2); G.step(5);
    const far = G.ui.promptText; T.press('KeyF'); G.step(5); const stay = m.stage;
    t.place(R.x + 1, R.z + 1, -2.4); G.step(5);
    const near = G.ui.promptText; T.press('KeyF'); G.step(60);
    const tip = { stage: m.stage, hinge: +t.model.parts.hinge.rotation.x.toFixed(2), cam: G.camera.position.distanceTo(m.tipCam.pos) < 3 };
    T.until(() => m.stage === 'toCrane', 600);
    return { far, stay, near, tip, stage: m.stage, pad: m.pad.visible, cp: m.checkpoint, truckShut: t.enterable === false, craneOpen: m.crane.enterable !== false, card: m.hud.cardEl.classList.contains('on'), fill: t.model.parts.load.visible };
  });
  assert(!/tip/.test(r.far) && r.stay === 'haul', 'outside the ring F does not tip');
  assert(/Press <b>F<\/b> to tip/.test(r.near) && r.tip.stage === 'tip' && r.tip.hinge < -0.5 && r.tip.cam, `in the ring (any way round) F tips the bed (${r.tip.hinge}), seen from the side`);
  await shot('m13_tip.png');
  assert(r.stage === 'toCrane' && r.pad && !r.fill && r.cp === 'stack' && r.truckShut && r.craneOpen && r.card, 'the sand becomes the plot\'s sand bed; checkpoint "stack"; the plan card shows; now the crane');

  // ---------------------------------------------------------------- stack
  r = await ev(() => {
    const T = window.__m13, G = T.G, K = G.input.keys, m = T.m(), c = m.crane;
    T.press('KeyC'); G.step(20);
    G.player.teleport(c.exitSpot(new (c.pos.constructor)())); G.step(10); T.press('KeyC'); G.step(60);
    const inC = m._in(c), keys = G.ui.keys.textContent, cam = G.camera.position.distanceTo(m.craneCam.pos) < 0.5;
    const t0 = c.T.clone(); K.add('KeyW'); G.step(40); K.delete('KeyW'); G.step(5);
    const away = (c.T.x - t0.x) * c.fwd.x + (c.T.z - t0.z) * c.fwd.z, swing = c.hookSpeed > 0.3 || Math.hypot(c.H.x - c.T.x, c.H.z - c.T.z) > 0.2;
    T.until(() => c.hookSpeed < 0.5, 400);
    return { inC, keys, cam, away: +away.toFixed(2), swing, stage: m.stage, cols: m.cols.join(','), shape: m.hud.cardEl.querySelectorAll('.bplan .b').length, strip: m.hud.cardEl.querySelectorAll('.bstrip .b').length };
  });
  assert(r.inC && r.stage === 'stack' && /move the hook/.test(r.keys) && r.cam, `C gets in the crane, its keys show, the camera looks at the build ("${r.keys}")`);
  assert(r.away > 1 && r.swing, `W moves the hook away from you (${r.away} m) and it swings behind the boom`);
  assert(r.shape === 6 && r.strip === 6 && r.cols.split(',').length === 6, `the plan card is a picture: the playground's 6 bricks and their order (${r.cols})`);
  await shot('m13_crane.png');

  r = await ev(() => {
    const T = window.__m13, G = T.G, m = T.m(), c = m.crane, want = m.cols[0], other = m.palCols.find((x) => x !== want);
    const pw = m.pallets.find((p) => p.c === want), po = m.pallets.find((p) => p.c === other), nw = T.pile(pw), no = T.pile(po);
    // a drop in the middle of nowhere: it falls and hops home
    T.grab(want); const held = T.pile(pw) === nw - 1 && !!m.carry;
    T.hook(pw.at.x + 3.5, pw.at.z + 3.5); T.press('KeyF');
    const fell = !m.carry && m.hops.length === 1; T.until(() => !m.hops.length, 400);
    const drop = { oops: m.oops, home: T.pile(pw) === nw };
    // the wrong colour on the spot: back it goes
    T.grab(other); const s = T.slot(); T.hook(s.x, s.z); T.press('KeyF'); G.step(2);
    const said = m.hud.sayEl.textContent; T.until(() => !m.hops.length, 400);
    const wrong = { oops: m.oops, placed: m.placed, home: T.pile(po) === no, said };
    // the right one, steered 1.5 m off: it still snaps onto the spot
    T.grab(want); const ok = T.put(1.2, 0.9), b = m.bricks[0];
    return { held, fell, drop, wrong, ok, placed: m.placed, snap: b && +b.position.distanceTo(s).toFixed(3), color: b && b.userData.color === want, card: m.hud.cardEl.querySelector('.bstrip .b.done') !== null };
  });
  assert(r.held && r.fell && r.drop.home && r.drop.oops === 2, 'F away from everything drops the brick: it falls, hops back to its pallet, one oops');
  assert(r.wrong.placed === 0 && r.wrong.home && r.wrong.oops === 3 && /red|blue|yellow/.test(r.wrong.said), `the wrong colour is not placed, goes back to its pallet, Fred says the right colour ("${r.wrong.said}")`);
  assert(r.ok && r.placed === 1 && r.snap < 0.01 && r.color, `the right brick near the glowing spot snaps exactly onto it (${r.snap} m off)`);
  assert(r.card, 'the plan card ticks the first brick off');
  await shot('m13_placed.png');

  r = await ev(() => {
    const T = window.__m13, G = T.G, m = T.m(), coins = G.save.coins, out = [];
    let maths = null;
    const ask = G.quiz.ask.bind(G.quiz); G.quiz.ask = (o, done) => { maths = { title: o.title, text: o.q && o.q.text, answer: o.q && o.q.answer, placed: m.placed }; ask(o, done); };
    for (let i = 1; i < m.cols.length; i++) { out.push(T.grab(m.cols[i]) && T.put()); }
    G.quiz.ask = ask;
    G.step(10);
    const p = G.save.progress.m13 || {};
    return { out: out.join(','), maths, coinsAfter: G.save.coins - coins, stage: m.stage, oops: m.oops, done: p.done, stars: p.stars, results: m.hud.resultsEl.classList.contains('on'), note: m.hud.resultsEl.textContent,
      builds: JSON.stringify(G.save.builds), mine: m.cols.join(','), pallets: m.pallets.every((q) => !q.grp.visible) };
  });
  assert(r.out === 'true,true,true,true,true' && r.stage === 'done', 'the other five bricks go on, one after another');
  assert(r.maths && r.maths.placed === 3 && /Builder maths/.test(r.maths.title) && r.maths.answer === 3, `halfway, a maths card asks how many more bricks (${r.maths && r.maths.text} → ${r.maths && r.maths.answer})`);
  assert(r.done && r.stars === 3 && r.results && /3 oopses/.test(r.note), `the win: three stars with 3 oopses, and the results card ("${r.note}")`);
  assert(r.builds === JSON.stringify([r.mine.split(',')]) && r.pallets, 'the finished playground is saved (save.builds) and the pallets with the spare bricks go');
  await shot('m13_results.png');

  r = await ev(() => {
    const T = window.__m13, G = T.G, m = T.m(), kit = m.kit, site = G.g.landmarks.buildingSite;
    G.step(60); T.press('KeyF'); G.step(5); // the card takes F after a moment
    const gone = !G.missions.active, w = G.world;
    // the build in the city: bricks on the plot and solid to stand on
    const P = { x: -24, z: -120 };
    const here = G.scene.children.filter((o) => o.isGroup && Math.abs(o.position.x - P.x) < 0.1 && Math.abs(o.position.z - P.z) < 0.1);
    const bricks = here.reduce((n, o) => n + o.children.filter((c) => c.userData.color).length, 0);
    return { gone, extras: kit.extras.some((v) => v === m.digger || v === m.truck || v === m.crane), traffic: G.props.vehicles().includes(m.truck), barrier: site.barrier.isOpen, little: m.little.visible,
      bricks, solid: w.pointInside(P.x, 0.8, P.z + 2.4), freeplay: G.player.state !== 'drive' };
  });
  assert(r.gone && !r.extras && !r.traffic && r.freeplay, 'F closes the card: the digger, truck and crane are gone, the hero is on foot, traffic forgets the truck');
  assert(!r.barrier && r.little, 'the site barrier is down again and the little excavator is back');
  assert(r.bricks === 6 && r.solid, `the playground stays in the park (${r.bricks} bricks), solid to climb`);

  // ---------------------------------------------------------------- it stays: after a reload, and the next build
  await page.reload(); await page.waitForFunction(() => window.__game);
  await ev(() => {
    window.__freeze = true; const g = window.__game;
    g.save.quality = 'Low'; g.save.time = 'Always Day'; g.applyQuality('Low'); g.setMode('play'); g.step(2);
    window.__render = g.renderer.render.bind(g.renderer); g.renderer.render = () => {};
  });
  await setup();
  r = await ev(() => {
    const T = window.__m13, G = T.G, P = { x: -24, z: -120 };
    const here = G.scene.children.filter((o) => o.isGroup && Math.abs(o.position.x - P.x) < 0.1 && Math.abs(o.position.z - P.z) < 0.1);
    const bricks = here.reduce((n, o) => n + o.children.filter((c) => c.userData.color).length, 0);
    G.player.teleport(new (G.player.pos.constructor)(P.x + 14, 0.6, P.z + 3)); G.player.yaw = -Math.PI / 2; G.cam.yaw = Math.PI / 2; G.cam.pitch = 0.35; G.cam.first = true; G.step(30);
    return { bricks, builds: (G.save.builds || []).length, active: !!G.missions.active, stars: (G.save.progress.m13 || {}).stars };
  });
  assert(r.bricks === 6 && r.builds === 1 && !r.active && r.stars === 3, 'after a reload the playground is still in the park, in free play');
  await shot('m13_freeplay.png');

  r = await ev(() => {
    const T = window.__m13, G = T.G;
    G.missions.start('m13'); G.setMode('play'); G.step(5);
    const m = T.m(), o = { k: m.k, plan: m.plan.id, n: m.cols.length, x: m.P.x, z: m.P.z };
    G.missions.stop(); G.step(2);
    return o;
  });
  assert(r.k === 1 && r.plan === 'statue' && r.n === 5 && r.z === -142, `the next run builds the next plan: the ${r.plan} on the next plot (z ${r.z})`);

  // ---------------------------------------------------------------- checkpoints
  r = await ev(() => {
    const T = window.__m13, G = T.G, out = {};
    G.missions.start('m13', 'haul'); G.setMode('play'); G.step(10);
    let m = T.m(); out.haul = { stage: m.stage, inT: m._in(m.truck), load: m.load, cp: m.checkpoint };
    G.step(5); out.saved = G.missions.savedCheckpoint('m13');
    G.missions.start('m13', 'stack'); G.setMode('play'); G.step(10);
    m = T.m(); out.stack = { stage: m.stage, inC: m._in(m.crane), pad: m.pad.visible, card: m.hud.cardEl.classList.contains('on'), cp: m.checkpoint };
    G.step(5); out.saved2 = G.missions.savedCheckpoint('m13');
    out.list = m.constructor.checkpoints.join(',');
    G.missions.stop(); G.step(2);
    return out;
  });
  assert(r.list === 'start,haul,stack', 'checkpoints: start, haul, stack');
  assert(r.haul.stage === 'haul' && r.haul.inT && r.haul.load === 3 && r.saved === 'haul', 'retry from "haul": in the full truck at the site, and the save keeps the checkpoint');
  assert(r.stack.stage === 'stack' && r.stack.inC && r.stack.pad && r.stack.card && r.saved2 === 'stack', 'retry from "stack": in the crane at the plot, sand down, plan on screen');

  // ---------------------------------------------------------------- ages 4–6: a pattern, no maths card
  r = await ev(() => {
    const T = window.__m13, G = T.G, age = G.save.age; G.save.age = 5;
    let asked = 0; const ask = G.quiz.ask.bind(G.quiz); G.quiz.ask = (o, d) => { asked++; ask(o, d); };
    G.missions.start('m13', 'stack'); G.setMode('play'); G.step(10);
    const m = T.m(), cols = m.cols.slice(), out = { cols: cols.join(','), q: m.hud.cardEl.textContent.includes('❓') };
    for (let i = 0; i < cols.length; i++) T.grab(cols[i]) && T.put();
    out.asked = asked; out.stage = m.stage;
    G.quiz.ask = ask; G.missions.stop(); G.save.age = age; G.step(2);
    // a pattern repeats: colour i is colour i - p for some p in 1…3
    out.pattern = [1, 2, 3].some((p) => cols.every((c, i) => i < p || c === cols[i - p]));
    return out;
  });
  assert(r.pattern && r.q, `ages 4–6 build a pattern (${r.cols}), the last brick a ❓ on the plan`);
  assert(r.asked === 0 && r.stage === 'done', 'ages 4–6: no maths card, the pattern is the puzzle');

  // ---------------------------------------------------------------- seeded colours
  r = await ev(() => {
    const T = window.__m13, G = T.G;
    const plan = () => { G.missions.start('m13'); G.step(2); const m = T.m(), c = m.cols.join(',') + ' / ' + m.palCols.join(','); G.missions.stop(); G.step(1); return [c, m.constructor]; };
    const [a, Cls] = plan(), [b] = plan();
    Cls.seed = 4242; const [c] = plan(); Cls.seed = null;
    return { a, b, c };
  });
  assert(r.a === r.b && r.c !== r.a, `the plan's colours and pallets are seeded: ?test gives the same (${r.a}), another seed others (${r.c})`);
};
