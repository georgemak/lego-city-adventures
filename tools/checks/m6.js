// Mission 6, Jailbreak Patrol (adventures/missions/06-jailbreak-patrol.md, acceptance checks 1–7): the patrol rings and
// the siren; the alarm; release times, routes and ETA labels; bump, siren-tag and both Flo catches; the bridge guard
// save and the fail card; retry from the snapshot and Helper mode; the feasibility bot (seeds 1–5 on Easy, at 70% of
// top speed, no rubber band and no bridge guard save, ≥ 15 s to spare per villain); the win ceremony; the Easy /
// Normal card; a clean quit. Also: the pointer stays on the villain being chased, the fail lines, the strip clear of the objective.
const path = require('path');

module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await page.addScriptTag({ path: path.join(__dirname, 'lib', 'm6-bot.js') });
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    if (g.save.progress) delete g.save.progress.m6; // a fresh start (no Easy / Normal question)
    const K = G.input.keys;
    window.__m6 = {
      G, g, ax: (k) => -378 + k * 84, sz: (k) => -882 + k * 84,
      m: () => g.missions.active,
      kids: g.scene.children.length,
      max0: g.props.cars.map((c) => c.max), // the traffic's own speeds (noTraffic parks it)
      // checkpoint 'start' or 'alarm'; data: { seed, normal }
      start(cp, data) {
        g.missions.start('m6', cp); G.setMode('play');
        if (data) this.m().begin(cp, data);
        G.step(3); return this.m();
      },
      stepUntil(cond, max = 900) { for (let i = 0; i < max && !cond(); i++) G.step(1); return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      hold(code, n) { for (let i = 0; i < n; i++) { K.add(code); G.step(1); } K.clear(); G.step(1); },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
      // the police car somewhere, rolling at v m/s the way it points
      roll(x, z, yaw, v) { const c = this.m().car; c.place(x, z, yaw); c.vel.set(Math.sin(yaw) * v, 0, Math.cos(yaw) * v); c.speed = v; },
      // the police car at a villain's route position `back` metres behind them, facing along the route
      behind(v, back, speed) { const p = v.route.at(Math.max(0, v.s - back), {}); this.roll(p.x, p.z, p.yaw, speed); },
      // straight into the chase: past the alarm cut-scene
      chase(data) { const m = this.start('alarm', data); this.noTraffic(); this.stepUntil(() => m.stage === 'chase', 400); return m; },
      until(clock) { const m = this.m(); this.stepUntil(() => m.clock >= clock, 60 * 400); },
      v(id) { return this.m().vs.find((x) => x.id === id); },
    };
  });

  // ---------- 1. the patrol: three rings in order, the siren, the alarm
  let r = await ev(() => {
    const T = window.__m6, m = T.start('start'), p = T.g.player;
    T.noTraffic();
    const first = { stage: m.stage, driving: m.driving, siren: m.car.siren, uniform: p.model.mA.color.getHexString(), k: m.k, banner: !!T.g.ui };
    const ring = (i) => { const c = [[-126, 126], [126, -42], [-42, -462]][i]; T.roll(c[0] + 4.6, c[1] + 3, 0, 0); T.G.step(2); };
    ring(0); const k1 = m.k;
    ring(1); const k2 = m.k, prompt = T.g.ui.promptText;
    T.press('KeyR'); T.G.step(2); const k3 = m.k, siren = m.car.siren;
    T.press('KeyR'); // siren off again: the alarm should turn it on by itself
    ring(2); const alarm = m.stage, cp = m.cp, gate = T.g.landmarks.prison.gate.want;
    const strip = m.vs.length;
    T.stepUntil(() => m.stage === 'chase', 400);
    return { first, k1, k2, prompt, k3, siren, alarm, cp, strip, gate, chase: m.stage, sirenOn: m.car.siren, snap: !!m.snap };
  });
  assert(r.first.stage === 'patrol' && r.first.driving && !r.first.siren && r.first.k === 0, 'the patrol starts in the police car at the station, siren off');
  assert(r.first.uniform === '0a3463', 'the hero wears the police uniform');
  assert(r.k1 === 1 && r.k2 === 1 && /siren/i.test(r.prompt), 'ring 1 counts; ring 2 waits for the siren (' + r.prompt.replace(/<[^>]+>/g, '') + ')');
  assert(r.siren && r.k3 === 2, 'R turns the siren on and ring 2 counts');
  assert(r.alarm === 'alarming' && r.cp === 'alarm' && r.strip === 4, 'ring 3 sets off the alarm (checkpoint "alarm", 4 villains on Easy)');
  assert(r.chase === 'chase' && r.sirenOn && r.snap, 'after the cut-scene the chase starts with the siren on by itself');
  await shot('m6_alarm.png');

  // ---------- 2. release times, routes, ETA labels
  r = await ev(() => {
    const T = window.__m6, m = T.chase({ seed: 1 }), out = {};
    const tune = m.tune, keep = tune.rubber; tune.rubber = false;
    for (const [id, at] of [['rusty', 5], ['burt', 20], ['raven', 35], ['flo', 45]]) {
      T.until(at - 0.2); const before = T.v(id).state; T.until(at + 0.3); out[id] = [before, T.v(id).state];
    }
    const urgent = { id: m.urgent.id, rusty: T.v('rusty').eta(), flo: T.v('flo').eta() };
    // on the route: the model is where the route says, on the road (not inside a building)
    const off = m.vs.map((v) => { const p = v.route.at(v.s, {}); return Math.hypot(v.pos.x - p.x, v.pos.z - p.z) - Math.abs(v.lat); });
    const labels1 = m._marks().pins.filter((p) => p.kind === 'villain').map((p) => p.label);
    const e1 = T.v('rusty').eta(); T.until(m.clock + 10); const e2 = T.v('rusty').eta();
    const strip = m.hud.root.querySelectorAll('.chip').length;
    tune.rubber = keep;
    const box = (q) => m.hud.root.querySelector(q).getBoundingClientRect(), so = box('.strip'), ob = box('.obj');
    return { out, off: Math.max(...off), labels1, e1, e2, strip, urgent, gap: Math.round(ob.top - so.bottom), burtPos: [T.v('burt').pos.x, T.v('burt').pos.z] };
  });
  assert(Object.values(r.out).every(([a, b]) => a === 'waiting' && b === 'running'), 'the villains break out at 5 / 20 / 35 / 45 s: ' + JSON.stringify(r.out));
  assert(r.off < 0.5, 'every villain is on its route line (' + r.off.toFixed(2) + ' m)');
  assert(r.labels1.length === 4 && r.labels1.every((l) => /\d:\d\d/.test(l)), 'the minimap shows each villain with a countdown: ' + r.labels1.join(', '));
  assert(Math.abs(r.e1 - r.e2 - 10) < 0.6, 'the countdown counts down: ' + r.e1.toFixed(1) + ' s → ' + r.e2.toFixed(1) + ' s after 10 s');
  assert(r.urgent.id === 'rusty' && r.urgent.flo < r.urgent.rusty, `the pointer stays on Rusty when Flo breaks out with a smaller countdown (${r.urgent.flo.toFixed(0)} s < ${r.urgent.rusty.toFixed(0)} s)`);
  assert(r.gap >= 0, 'the objective sits under the villain strip, not behind it (' + r.gap + ' px apart)');
  await shot('m6_chase.png');

  // ---------- 3. catches: bump, siren tag, Flo (slow siren car), Flo (on foot), and not too fast
  r = await ev(() => {
    const T = window.__m6, m = T.chase({ seed: 2 }), res = {};
    T.until(21);
    const rusty = T.v('rusty'); T.behind(rusty, 7, rusty.v + 7);
    T.stepUntil(() => rusty.state !== 'running', 90); res.bump = [rusty.state, rusty.how]; res.next = m.urgent && m.urgent.id;
    T.G.step(30); res.snapAfter = m.snap.caught;
    T.until(30); // Burt out of the prison yard and on street 1
    // siren tag: 10 m behind Burt with the siren on, for 4 s
    const burt = T.v('burt'); let n = 0;
    for (; n < 60 * 6 && burt.state === 'running'; n++) { T.behind(burt, 10, burt.v); T.G.step(1); }
    res.tag = [burt.state, burt.how, +(n / 60).toFixed(1)];
    T.G.step(100); res.backup = !!(rusty.backup || rusty.state === 'gone');
    // Flo: a fast car next to her does nothing; a slow one with the siren on catches her
    T.until(52); const flo = T.v('flo');
    const side = (v, d, sp) => { const p = flo.route.at(flo.s, {}); T.roll(p.x - Math.cos(p.yaw) * d, p.z + Math.sin(p.yaw) * d, p.yaw, sp); };
    for (let i = 0; i < 20; i++) { side(flo, 4, 14); T.G.step(1); }
    res.fast = flo.state;
    for (let i = 0; i < 20 && flo.state === 'running'; i++) { side(flo, 4, 4); T.G.step(1); }
    res.slow = [flo.state, flo.how];
    return res;
  });
  assert(r.bump[0] === 'caught' && r.bump[1] === 'bump', 'ramming Rusty\'s truck catches her (' + r.bump + ')');
  assert(r.next === 'burt', 'then the pointer goes on to the next villain (' + r.next + ')');
  assert(r.snapAfter === 1, 'a catch is a checkpoint (the snapshot holds 1 caught)');
  assert(r.tag[0] === 'caught' && r.tag[1] === 'tag' && r.tag[2] >= 3.9 && r.tag[2] < 4.5, 'staying 10 m behind Burt with the siren on tags him in ' + r.tag[2] + ' s');
  assert(r.backup, 'a backup police car takes the villain away');
  assert(r.fast === 'running', 'a fast police car next to Flo does not catch her');
  assert(r.slow[0] === 'caught' && r.slow[1] === 'siren', 'a slow police car with the siren on catches Flo');
  await shot('m6_catch.png');

  r = await ev(() => {
    const T = window.__m6, m = T.chase({ seed: 3 }), p = T.g.player;
    T.until(50); const flo = T.v('flo');
    p.exitCar(); T.g.ui.setDriving(false); T.G.step(2);
    const q = flo.route.at(flo.s + 3, {});
    p.teleport(p.pos.clone().set(q.x - Math.cos(q.yaw) * 2, 0.6, q.z + Math.sin(q.yaw) * 2)); T.G.step(1);
    let prompt = '';
    for (let i = 0; i < 40 && flo.state === 'running'; i++) { T.G.step(1); if (T.g.ui.promptText.includes('catch')) { prompt = T.g.ui.promptText; T.press('KeyF'); } }
    // back in the car: C next to it
    const c = m.car; p.teleport(p.pos.clone().set(c.pos.x + 3, 0.6, c.pos.z)); T.G.step(2);
    const carPrompt = T.g.ui.promptText; T.press('KeyC'); T.G.step(2);
    return { state: flo.state, how: flo.how, prompt, carPrompt, back: m.driving };
  });
  assert(r.state === 'caught' && r.how === 'foot' && r.prompt.includes('F'), 'on foot, F next to Flo catches her');
  assert(r.carPrompt.includes('police car') && r.back, 'C gets back into the police car');

  // ---------- 4. the bridge guard save (Easy), then the fail card
  r = await ev(() => {
    const T = window.__m6, m = T.chase({ seed: 4 });
    T.until(6); const rusty = T.v('rusty'), gate = m.bridges.gates.north;
    rusty.s = rusty.route.length - 90;
    T.stepUntil(() => rusty.state === 'held', 60 * 15);
    const held = { state: rusty.state, gate: gate.want, saveUsed: m.saveUsed, left: +(rusty.route.length - rusty.s).toFixed(1) };
    let n = 0; while (rusty.state === 'held' && n < 60 * 30) { T.G.step(1); n++; }
    const heldFor = n / 60;
    T.stepUntil(() => m.stage !== 'chase', 60 * 20);
    return { held, heldFor, stage: m.stage, why: m.failWhy, said: m.hud.textEl.textContent, card: m.hud.cardEl.classList.contains('on'), text: m.hud.cardEl.textContent };
  });
  assert(r.held.state === 'held' && r.held.gate === 0 && r.held.saveUsed && r.held.left < 12, 'the first villain at a bridge finds the barrier down (' + r.held.left + ' m before the gate)');
  assert(Math.abs(r.heldFor - 15) < 0.5, 'the guard holds her for ' + r.heldFor.toFixed(1) + ' s');
  assert(r.stage === 'failed' && /Rusty got away/.test(r.why) && r.card && /smallest number/.test(r.text), 'the next escape is a fail, with the hint card');
  assert(/^Oh no, Rusty got away.*from the start of the chase/.test(r.said), 'nobody caught yet: Sparky says "' + r.said + '"');
  await shot('m6_fail.png');

  // ---------- 5. retry: the snapshot comes back exactly; two fails turn on Helper mode
  r = await ev(() => {
    const T = window.__m6, m = T.chase({ seed: 5 });
    T.until(22); const rusty = T.v('rusty');
    T.behind(rusty, 7, rusty.v + 7); T.stepUntil(() => rusty.state === 'caught', 90);
    // the state at the catch (the snapshot)
    const at = { car: [m.car.pos.x, m.car.pos.z, m.car.yaw], vs: m.vs.map((v) => [v.state === 'caught' ? 'gone' : v.state, v.pos.x, v.pos.z]), clock: m.clock };
    T.until(m.clock + 8);
    const escape = () => { m.saveUsed = true; const b = T.v('burt'); b.s = b.route.length - 1; T.stepUntil(() => m.stage === 'failed', 30); };
    escape(); const failed = m.stage, fails1 = m.snap.fails, said = m.hud.textEl.textContent;
    T.G.step(40); T.press('KeyF');
    const back = { stage: m.stage, car: [m.car.pos.x, m.car.pos.z, m.car.yaw], vs: m.vs.map((v) => [v.state, v.pos.x, v.pos.z]), clock: m.clock, siren: m.car.siren, saveUsed: m.saveUsed, gates: m.bridges.gates.north.want };
    const dCar = Math.hypot(back.car[0] - at.car[0], back.car[1] - at.car[1]);
    const dVs = Math.max(...back.vs.map((v, i) => (v[0] === 'gone' || v[0] === 'waiting' ? 0 : Math.hypot(v[1] - at.vs[i][1], v[2] - at.vs[i][2]))));
    const same = back.vs.every((v, i) => v[0] === at.vs[i][0]);
    const helper0 = m.helper;
    T.G.step(30); escape(); T.G.step(40); T.press('KeyF'); T.G.step(120);
    return { failed, fails1, said, back, dCar, dVs, same, dClock: Math.abs(back.clock - at.clock), helper0, helper: m.helper, mult: T.v('burt').mult, stage: m.stage, retries: m.retries };
  });
  assert(r.failed === 'failed' && r.fails1 === 1 && /^Oh no, Burt got away.*from your last catch/.test(r.said), 'Burt over the bridge (no save left) is a fail: "' + r.said + '"');
  assert(r.back.stage === 'chase' && r.dCar < 0.5 && r.dVs < 0.5 && r.same && r.dClock < 0.05, `F restores the last catch: car ${r.dCar.toFixed(2)} m, villains ${r.dVs.toFixed(2)} m, same caught list`);
  assert(r.back.siren && !r.back.saveUsed && r.back.gates === 1, 'after a retry the siren is on and the bridge guard save is fresh');
  assert(!r.helper0 && r.helper && r.mult < 0.9 && r.retries === 2, 'two fails turn on Helper mode (villains at ' + (r.mult * 100).toFixed(0) + '%)');

  // ---------- 6. the feasibility bot: seeds 1–5, Easy, 70% of top speed, no rubber band, no bridge guard save
  const slack = {};
  for (const seed of [1, 2, 3, 4, 5]) {
    r = await ev((seed) => {
      const T = window.__m6, G = T.G, g = T.g;
      // the seed decides everything: Math.random (traffic), the mission's own random, where the traffic starts, the lights
      const random = Math.random; let h = (seed * 7919 + 12345) >>> 0;
      Math.random = () => { h = (h + 0x6d2b79f5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const m = T.start('alarm', { seed });
      const tune = m.tune, keep = { rubber: tune.rubber, save: tune.save }; tune.rubber = false; tune.save = false;
      let a = seed * 9301 + 49297; const rnd = () => ((a = (a * 16807) % 2147483647) / 2147483647);
      g.props.cars.forEach((c, i) => { c.p = c.L.lo + rnd() * (c.L.hi - c.L.lo); c.v = 0; c.lat = 0; c.max = T.max0[i]; });
      g.props.phase = rnd() * 16;
      T.stepUntil(() => m.stage === 'chase', 400);
      const B = window.__m6bot(G), trace = []; let top = 0;
      for (let i = 0; i < 60 * 300 && m.stage === 'chase'; i++) {
        B.frame(); G.step(1); top = Math.max(top, Math.hypot(m.car.vel.x, m.car.vel.z));
        if (i % 180 === 0) trace.push(`${m.clock.toFixed(0)}s ${B.target ? B.target.id : '-'} (${m.car.pos.x.toFixed(0)},${m.car.pos.z.toFixed(0)}) ${m.car.speed.toFixed(0)}m/s`);
      }
      B.off(); tune.rubber = keep.rubber; tune.save = keep.save; Math.random = random;
      return { stage: m.stage, clock: m.clock, why: m.failWhy || '', top, save: m.saveEver, order: B.log, trace, vs: m.vs.map((v) => ({ id: v.id, how: v.how, slack: v.caughtNominal })) };
    }, seed);
    const min = Math.min(...r.vs.map((v) => (v.slack == null ? -1 : v.slack)));
    for (const v of r.vs) (slack[v.id] = slack[v.id] || []).push(v.slack == null ? null : +v.slack.toFixed(0));
    const ok = (r.stage === 'cheer' || r.stage === 'ceremony') && !r.save && min >= 15 && r.top < 19.6;
    assert(ok, `bot, seed ${seed}: ${r.why || 'all caught by ' + r.clock.toFixed(0) + ' s'}, least spare ${min.toFixed(0)} s, top ${r.top.toFixed(1)} m/s (` + r.vs.map((v) => `${v.id} ${v.slack == null ? '—' : v.slack.toFixed(0)} s ${v.how || ''}`).join(', ') + ')');
    if (!ok) console.log('     ' + r.trace.join(' · '));
  }
  console.log('     bot slack per villain (s, seeds 1–5): ' + JSON.stringify(slack));

  // ---------- 7. the win: ceremony, medal, results, sticker; then a clean quit
  r = await ev(() => {
    const T = window.__m6, m = T.m(), p = T.g.player;
    T.stepUntil(() => m.stage === 'ceremony', 400);
    const jail = (m.jail || []).length;
    T.G.step(110); const medal = !!m.medal && m.medal.parent === p.model.body;
    T.stepUntil(() => m.stage === 'results', 400);
    const card = m.hud.cardEl.classList.contains('on') && m.hud.cardEl.textContent;
    T.G.step(70); T.press('KeyF'); T.G.step(2);
    const s = T.g.save;
    return { jail, medal, card, stars: m.stars, active: !!T.g.missions.active, done: T.g.missions.isDone('m6'), sticker: (s.stickers || []).includes('heroMedal'), kids: T.g.scene.children.length, kids0: T.kids, huds: document.querySelectorAll('#m6hud, #m6map, #m6big').length };
  });
  assert(r.jail === 4 && r.medal, 'the ceremony: villains in the jail cell, a medal on the hero');
  assert(r.card && /★|⭐/.test(r.card) && r.stars === 3, 'the results card shows 3 stars for a clean bot run');
  assert(!r.active && r.done && r.sticker, 'F finishes: the mission is done and the Hero medal sticker is saved');
  assert(r.kids === r.kids0 && r.huds === 0, `nothing is left behind after the win (scene ${r.kids} / ${r.kids0} objects)`);
  await shot('m6_win.png');

  // ---------- on a replay the Easy / Normal card takes the number keys, A / D and F (the stick and a pad button), or a click
  r = await ev(() => {
    const T = window.__m6, g = T.g, G = T.G;
    const card = (how) => { g.missions.start('m6'); G.setMode('play'); G.step(3); const m = T.m(), st = m.stage; how(); G.step(2); const res = `${st} ${m.stage} ${m.normal ? 'normal' : 'easy'}`; g.missions.stop(); G.step(2); return res; };
    return {
      key2: card(() => G.input.pressed.add('Digit2')), f: card(() => G.input.pressed.add('KeyF')),
      dF: card(() => { T.hold('KeyD', 2); G.input.pressed.add('KeyF'); }), dAF: card(() => { T.hold('KeyD', 2); T.hold('KeyA', 2); G.input.pressed.add('KeyF'); }),
      click: card(() => document.querySelectorAll('#m6hud .card .opts > div')[1].click()),
    };
  });
  assert(Object.values(r).every((x) => x.startsWith('choose patrol')) && r.key2.endsWith('normal') && r.f.endsWith('easy') && r.dF.endsWith('normal') && r.dAF.endsWith('easy') && r.click.endsWith('normal'),
    'the Easy / Normal card: 2, D then F, or a click on Normal picks Normal; F, or A then F, picks Easy ' + JSON.stringify(r));

  r = await ev(() => {
    const T = window.__m6, g = T.g; g.missions.stop();
    const lanes = g.props.cars.map((c) => c.L.hi).join();
    const m = T.chase({ seed: 1, normal: true });
    const five = m.vs.length, normal = m.normal, save = m.tune.save;
    const box = (q) => m.hud.root.querySelector(q).getBoundingClientRect(), gap = Math.round(box('.obj').top - box('.strip').bottom);
    T.until(26); const rusty = T.v('rusty'); T.behind(rusty, 7, rusty.v + 7); T.stepUntil(() => rusty.state === 'caught', 90); T.G.step(120);
    const busy = { backup: !!rusty.backup, gates: !!m.bridges };
    T.press('KeyH'); T.press('KeyH'); T.G.step(2);
    return { five, normal, save, gap, busy, active: !!g.missions.active, kids: g.scene.children.length, kids0: T.kids, huds: document.querySelectorAll('#m6hud, #m6map, #m6big').length, wp: !!g.ui.waypoint, lanes: g.props.cars.map((c) => c.L.hi).join() === lanes, driving: g.player.state === 'drive' && g.player.car !== g.car };
  });
  assert(r.five === 5 && r.normal && !r.save && r.gap >= 0, 'Normal: five villains, no bridge guard save; the strip still clears the objective (' + r.gap + ' px)');
  assert(r.busy.backup && r.busy.gates && !r.active && r.kids === r.kids0 && r.huds === 0 && !r.wp && r.lanes && !r.driving,
    `H in the middle of the chase quits cleanly: villains, backup cars, bridge gates, markers and HUD gone (scene ${r.kids} / ${r.kids0})`);
};
