// Mission 2, Taxi Dash: seeded fares with one RUSH fare, getting in, boarding, a red-light penalty, delivery and pay,
// a missed pickup and its retry, a RUSH stunt, the win, and a clean quit.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  // helpers that stay on the page for the steps below
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    window.__m2 = {
      G, g,
      m: () => g.missions.active,
      start(seed) { g.missions.get('m2').cls.seed = seed; g.missions.start('m2'); G.setMode('play'); G.step(5); return this.m(); },
      // park the taxi on a stop (kerb spot), standing still, and let a few frames pass
      parkAt(s) { const m = this.m(); m.taxi.place(s.x, s.z, s.yaw); G.step(3); },
      stepUntil(cond, max = 600) { for (let i = 0; i < max && !cond(); i++) G.step(1); return cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      // AI cars near a spot go to the far end of their lane, so a run through a red light is not stopped by a queue there
      clearCars(x, z) { for (const c of g.props.cars) if (Math.hypot(c.x - x, c.z - z) < 90) { c.p = Math.abs(c.p - c.L.lo) > Math.abs(c.p - c.L.hi) ? c.L.lo : c.L.hi; c.v = 0; } G.step(1); },
    };
  });

  // seeded fares: the same three every time, exactly one RUSH, and it is fare 2 or 3
  let r = await ev(() => {
    const T = window.__m2;
    const plan = () => {
      const m = T.m(); let from = m.taxi.pos;
      for (let i = 0; i < 3; i++) { m.fares[i] = m._makeFare(i, from); from = m.fares[i].drop; }
      return { sig: m.fares.map((f) => `${f.who.id}@${f.pick.id}>${f.drop.id}${f.rush ? '!' : ''}`).join(' '), rush: m.fares.map((f) => f.rush) };
    };
    T.start(7); const a = plan(); T.g.missions.stop();
    T.start(7); const b = plan(); T.g.missions.stop();
    return { a: a.sig, b: b.sig, rush: a.rush };
  });
  assert(r.a === r.b, 'same seed, same fares: ' + r.a);
  assert(r.rush.filter(Boolean).length === 1 && !r.rush[0], 'exactly one RUSH fare and not the first: ' + JSON.stringify(r.rush));

  // start: hero beside the taxi, C gets in, the first pickup is marked
  r = await ev(() => {
    const T = window.__m2, m = T.start(3), p = T.g.player;
    const before = { stage: m.stage, d: Math.hypot(p.pos.x - m.taxi.pos.x, p.pos.z - m.taxi.pos.z), prompt: T.g.ui.promptText };
    T.press('KeyC'); T.G.step(5);
    const f = m.fare, sg = m.sign.group, said = document.querySelector('#m2hud .talk').textContent;
    return { before, stage: m.stage, driving: m.driving, wp: !!T.g.ui.waypoint, passenger: !!m.passenger, left: m.left,
      name: f.pick.name, said: said.includes(f.pick.name), sign: sg.visible && Math.hypot(sg.position.x - f.pick.px, sg.position.z - f.pick.pz) < 4 };
  });
  assert(r.before.stage === 'getIn' && r.before.d < 6 && r.before.prompt.includes('taxi'), 'hero starts beside the taxi with a prompt (' + r.before.d.toFixed(1) + ' m)');
  assert(r.driving && r.stage === 'toPickup' && r.wp && r.passenger && r.left > 20, 'C gets in; pickup marked with a passenger and a timer (' + r.left.toFixed(0) + ' s)');
  assert(r.sign && r.said && /^the taxi stop (by|near) /.test(r.name), 'a taxi-stop sign stands at the pickup, and Dot names it after a landmark: ' + r.name);
  await shot('m2_pickup.png');

  // stop in the yellow ring: the passenger walks to the door and gets in, the lamp turns red
  r = await ev(() => {
    const T = window.__m2, m = T.m(); T.parkAt(m.fare.pick);
    const boarding = m.stage === 'boarding';
    const ok = T.stepUntil(() => m.stage === 'toDropoff', 600);
    return { boarding, ok, lamp: m.taxi.lampMat.color.getHexString(), rush: m.fare.rush, drop: m.fare.drop.id, sign: m.sign.group.visible };
  });
  assert(r.boarding && r.ok && !r.sign, 'stopping in the pickup ring boards the passenger; the stop sign goes');
  assert(r.lamp === 'ff3b30' && !r.rush, 'roof lamp is red (busy) on a normal fare to ' + r.drop);

  // a red light on a normal fare costs 3 coins and 3 seconds, but never the mission
  r = await ev(() => {
    const T = window.__m2, m = T.m(), t = m.taxi, ax = (k) => -378 + k * 84, sz = (k) => -882 + k * 84;
    T.clearCars(ax(7), sz(14)); const left0 = m.left; t.place(ax(7) + 4.6, sz(14) + 22, Math.PI); t.vel.set(0, 0, -16); t.speed = 16;
    T.g.props.phase = 9; // avenues red
    for (let i = 0; i < 70; i++) { T.G.input.keys.add('KeyW'); T.G.step(1); } T.G.input.keys.clear(); T.G.step(1);
    return { red: m.broken.redLight || 0, pen: m.pen, lost: left0 - m.left, stage: m.stage };
  });
  assert(r.red === 1 && r.pen >= 3 && r.stage === 'toDropoff', 'red light: −3 coins, still on the fare (pen ' + r.pen + ', stage ' + r.stage + ')');
  assert(r.lost > 3.5, 'red light also costs 3 seconds (' + r.lost.toFixed(1) + ' s gone)');

  // deliver: stop at the drop-off, get paid, the next fare starts
  r = await ev(() => {
    const T = window.__m2, m = T.m(); T.parkAt(m.fare.drop);
    const paid = m.stage === 'alighting', total = m.total;
    const next = T.stepUntil(() => m.stage === 'toPickup', 400);
    return { paid, total, next, idx: m.fareIdx, rec: m.records[0] };
  });
  assert(r.paid && r.total >= 3 && r.rec.pen >= 3, 'paid on arrival: fare ' + r.total + ' coins after ' + r.rec.pen + ' coins of penalties');
  assert(r.next && r.idx === 1, 'fare 2 starts after the drop-off');

  // let the pickup timer run out: fail card, F retries with a new passenger at the same taxi spot
  r = await ev(() => {
    const T = window.__m2, m = T.m(), who = m.fare.who.id, cp = { ...m.cp };
    m.left = 0.01; T.G.step(2);
    const failed = m.stage === 'failed', card = !document.querySelector('#m2hud .card').classList.contains('hidden');
    T.G.step(45); T.press('KeyF'); T.G.step(2);
    return { failed, card, stage: m.stage, who0: who, who1: m.fare.who.id, back: Math.hypot(m.taxi.pos.x - cp.x, m.taxi.pos.z - cp.z), driving: m.driving };
  });
  assert(r.failed && r.card, 'pickup timer out: fail card shows');
  assert(r.stage === 'toPickup' && r.who1 !== r.who0 && r.back < 1 && r.driving, 'F retries: new passenger (' + r.who0 + ' → ' + r.who1 + '), taxi back at the checkpoint');
  await shot('m2_retry.png');

  // play on to the RUSH fare: rules cost nothing, a red light is a WHOOSH bonus instead
  r = await ev(() => {
    const T = window.__m2, m = T.m(), ax = (k) => -378 + k * 84, sz = (k) => -882 + k * 84;
    for (let guard = 0; guard < 3 && !(m.fare.rush && m.stage === 'toDropoff'); guard++) {
      T.parkAt(m.fare.pick); T.stepUntil(() => m.stage === 'toDropoff', 600);
      if (m.fare.rush) break;
      T.parkAt(m.fare.drop); T.stepUntil(() => m.stage === 'toPickup' || m.stage === 'results', 400);
    }
    T.clearCars(ax(7), sz(14)); const t = m.taxi; t.place(ax(7) + 4.6, sz(14) + 22, Math.PI); t.vel.set(0, 0, -16); t.speed = 16; T.g.props.phase = 9;
    for (let i = 0; i < 70; i++) { T.G.input.keys.add('KeyW'); T.G.step(1); } T.G.input.keys.clear(); T.G.step(1);
    return { rush: m.fare.rush, pen: m.pen, stunts: m.stunts.coins, idx: m.fareIdx };
  });
  assert(r.rush && r.pen === 0 && r.stunts >= 1, 'RUSH fare ' + (r.idx + 1) + ': no penalty for a red light, stunt coins ' + r.stunts);

  // finish every fare: results card, F wins, coins saved, the taxi is gone and the hero car is back to normal
  r = await ev(() => {
    const T = window.__m2, g = T.g, m = T.m(), coins0 = g.save.coins || 0;
    for (let guard = 0; guard < 4 && m.stage !== 'results'; guard++) {
      if (m.stage === 'toPickup') { T.parkAt(m.fare.pick); T.stepUntil(() => m.stage === 'toDropoff', 600); }
      if (m.stage === 'toDropoff') { T.parkAt(m.fare.drop); T.stepUntil(() => m.stage === 'toPickup' || m.stage === 'results', 400); }
    }
    const results = m.stage === 'results', total = m.total, stars = m.stars, taxi = m.taxi, sign = m.sign.group;
    T.G.step(60); T.press('KeyF'); T.G.step(2);
    return { results, total, stars, done: !!(g.save.progress.m2 && g.save.progress.m2.done), coins: (g.save.coins || 0) - coins0,
      active: !!g.missions.active, taxiGone: !taxi.root.parent && !sign.parent, carOk: g.player.car === g.car, hud: !!document.getElementById('m2hud') };
  });
  assert(r.results && r.stars >= 1, 'all three delivered: results card, ' + r.stars + ' stars, ' + r.total + ' coins');
  assert(r.done && r.coins === r.total && !r.active, 'F finishes: m2 saved as done and the coins added');
  assert(r.taxiGone && r.carOk && !r.hud, 'clean up: taxi, stop sign and HUD removed, the hero car is the player\'s car again');

  // H stops the mission at any time and undoes the car hook
  r = await ev(() => {
    const T = window.__m2, g = T.g, orig = g.car.update, m = T.start(5);
    const hooked = g.car.update !== orig; T.press('KeyC'); T.G.step(5);
    T.press('KeyH'); T.press('KeyH'); T.G.step(2);
    return { hooked, active: !!g.missions.active, restored: g.car.update === orig, state: g.player.state, carOk: g.player.car === g.car, taxiGone: !m.taxi.root.parent };
  });
  assert(r.hooked && !r.active && r.restored && r.taxiGone && r.carOk && r.state !== 'drive', 'H stops it: no taxi, car update restored, hero on foot');
};
