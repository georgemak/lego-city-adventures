// Mission 4, Prisoner Transport: the Chief, the cell and loading Rusty; the barrier; red lights and the siren; bolts and
// the break-out, the chase and taping the door; Rusty getting away and the retry; Raven's cameo; the prison hand-over
// and win; a clean quit.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    const K = G.input.keys;
    window.__m4 = {
      G, g, ax: (k) => -378 + k * 84, sz: (k) => -882 + k * 84,
      m: () => g.missions.active,
      start(cp) { g.missions.start('m4', cp); G.setMode('play'); G.step(5); return this.m(); },
      stepUntil(cond, max = 900) { for (let i = 0; i < max && !cond(); i++) G.step(1); return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      // stand the hero somewhere, on foot
      stand(x, z) { const p = g.player; p.teleport(p.pos.clone().set(x, 0.5, z)); G.step(20); },
      // put the van somewhere, rolling at v m/s the way it points
      roll(x, z, yaw, v) { const t = this.m().van; t.place(x, z, yaw); t.vel.set(Math.sin(yaw) * v, 0, Math.cos(yaw) * v); t.speed = v; },
      hold(code, n) { for (let i = 0; i < n; i++) { K.add(code); G.step(1); } K.clear(); G.step(1); },
      // quietly away from traffic, with the rules not judging the crossing it stands in
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
    };
    window.__m4.noTraffic();
  });

  // ---------- at the station
  let r = await ev(() => {
    const T = window.__m4; T.kids = T.g.scene.children.length;
    const m = T.start(), p = T.g.player;
    T.stand(m.chief.pos.x + 2.4, m.chief.pos.z);
    const before = { stage: m.stage, prompt: T.g.ui.promptText, shirt: p.model.mA.color.getHexString(), rusty: m.rusty.pose };
    T.press('KeyF'); const s1 = m.stage;
    return { before, s1 };
  });
  assert(r.before.stage === 'brief' && r.before.prompt.includes('Chief') && r.before.rusty === 'sit', 'the mission starts by the Chief, Rusty sits in the cell');
  assert(r.before.shirt !== 'e8352c', 'the hero wears the police uniform');
  assert(r.s1 === 'cell', 'F talks to the Chief');
  r = await ev(() => {
    const T = window.__m4, m = T.m(), L = T.g.landmarks.policeStation, p = T.g.player;
    T.stand(-164.8, 404.6); const prompt = T.g.ui.promptText;
    T.press('KeyF'); const opening = L.cell.isOpen;
    const out = T.stepUntil(() => m.stage === 'load', 600), cuffed = m.rusty.cuffed;
    T.stand(m.van.pos.x - 6.5, m.van.pos.z + 1); T.stepUntil(() => m.rusty.distTo(p.pos) < 3, 400);
    const follows = m.rusty.distTo(p.pos);
    T.press('KeyF'); T.stepUntil(() => m.climbing, 10); const door = m.climbing;
    const done = T.stepUntil(() => m.stage === 'board', 400);
    return { prompt, opening, out, cuffed, follows, door, done, hidden: !m.rusty.visible };
  });
  assert(r.prompt.includes('cell') && r.opening && r.out && r.cuffed, 'F opens the cell; Rusty walks out and is cuffed');
  assert(r.follows < 3 && r.door && r.done && r.hidden, 'Rusty follows the hero to the van and F loads her (' + r.follows.toFixed(1) + ' m behind)');
  r = await ev(() => {
    const T = window.__m4, m = T.m(), b = T.g.landmarks.policeStation.barrier;
    T.stand(m.van.pos.x, m.van.pos.z + 3); const prompt = T.g.ui.promptText;
    T.press('KeyC'); T.G.step(5);
    const boarded = { driving: m.driving, stage: m.stage, cp: m.cp, left: Math.round(m.gps.remaining), bolts: m.hud.rattleEl.classList.contains('on'), wp: !!T.g.ui.waypoint };
    T.stepUntil(() => b.k === 1, 120); const open = b.isOpen && b.k === 1;
    T.hold('KeyW', 110); const out = m.van.pos.x;
    m.van.place(-121.4, 340, Math.PI); T.G.step(90);
    return { prompt, boarded, open, out, shut: !b.isOpen && b.k === 0 };
  });
  assert(r.prompt.includes('van') && r.boarded.driving && r.boarded.stage === 'drive' && r.boarded.cp === 'drive', 'C gets in the van and the drive starts');
  assert(r.boarded.left > 1700 && r.boarded.left < 2200 && r.boarded.bolts && r.boarded.wp, 'the route to the prison is ' + r.boarded.left + ' m, with the bolts and the pointer shown');
  assert(r.open && r.out > -138 && r.shut, 'the barrier lifts for the van, it drives out (x ' + r.out.toFixed(0) + '), and the barrier drops behind it');
  await shot('m4_drive.png');

  // ---------- red lights and the siren
  const cross = (speed, siren) => ev(([speed, siren]) => {
    const T = window.__m4, m = T.m(); T.noTraffic();
    m.loose = 0; m.maxLoose = 0; m.rules.reset(); m.van.setSiren(siren);
    T.g.props.phase = 9; // avenues are red
    T.roll(T.ax(3) + 4.6, T.sz(14) + 24, Math.PI, speed); T.G.step(1); m.rules.cd = 0;
    for (let i = 0; i < 200 && m.van.pos.z > T.sz(14) - 14; i++) { T.g.props.phase = 9; m.van.vel.set(0, 0, -speed); m.van.speed = speed; T.G.step(1); }
    const loose = m.loose; m.van.setSiren(false); m.loose = 0; m.van.vel.set(0, 0, 0);
    return { loose, stage: m.stage };
  }, [speed, siren]);
  r = await cross(12, false); assert(r.loose === 1 && r.stage === 'drive', 'a red light without the siren shakes one bolt out');
  r = await cross(10, true); assert(r.loose === 0, 'slowly over a red light with the siren on is fine');
  r = await cross(19, true); assert(r.loose === 1, 'too fast over a red light with the siren on shakes a bolt out');
  r = await ev(() => {
    const T = window.__m4, m = T.m(), c = T.g.props.cars.find((x) => x.L.vert && x.L.k === 3);
    T.g.props.phase = 1; T.roll(T.ax(3) + 4.6, 250, Math.PI, 0); m.rules.reset();
    const save = { p: c.p, dir: c.dir, v: c.v, max: c.max, lat: c.lat };
    Object.assign(c, { p: 225, dir: -1, v: 8, max: 8, lat: 4.6 });
    T.press('KeyR'); const on = m.van.siren;
    for (let i = 0; i < 150; i++) T.G.step(1);
    const out = { on, lat: c.lat, v: c.v };
    T.press('KeyR'); Object.assign(c, save); return { ...out, off: !m.van.siren };
  });
  assert(r.on && r.off, 'R turns the siren on and off');
  assert(r.lat > 6 && r.v < 2, 'a car ahead pulls over for the siren (lane offset ' + r.lat.toFixed(1) + ', ' + r.v.toFixed(1) + ' m/s)');

  // ---------- bolts, the break-out and the chase
  r = await ev(() => {
    const T = window.__m4, m = T.m(), log = [];
    T.noTraffic(); T.g.props.phase = 1; T.roll(T.ax(3) + 4.6, 250, Math.PI, 0); m.loose = 0; m.maxLoose = 0; m.rules.reset();
    for (let k = 0; k < 4 && m.stage === 'drive'; k++) { // crash into the building on the corner four times
      T.roll(T.ax(3) + 4.6, 250, Math.PI / 2, 20); m.rules.cd = 0; T.stepUntil(() => m.loose > k || m.stage !== 'drive', 120); log.push(m.loose);
    }
    const R = m.rusty, at = R.pos.clone();
    const burst = { stage: m.stage, frozen: m.van.frozen, visible: R.visible, tape: m.van.model.parts.tape.visible, clock: m.clockT };
    T.G.step(120);
    return { log, burst, ran: R.pos.distanceTo(at), escapes: m.escapes, door: m.van.door, prompt: T.g.ui.promptText };
  });
  assert(JSON.stringify(r.log) === '[1,2,3,4]' && r.burst.stage === 'chase' && r.burst.frozen && r.burst.visible, 'the fourth crash bursts the door: Rusty is out and the van stops ' + JSON.stringify(r.log));
  assert(r.ran > 6 && r.escapes === 1 && r.door > 0.8 && r.prompt.includes('get out'), 'Rusty runs (' + r.ran.toFixed(0) + ' m in 2 s), the door hangs open, the hero is told to get out');
  await shot('m4_chase.png');
  r = await ev(() => {
    const T = window.__m4, m = T.m(), R = m.rusty, p = T.g.player;
    T.press('KeyC'); T.G.step(40); const onFoot = p.state !== 'drive';
    T.press('KeyC'); T.G.step(5); const locked = p.state !== 'drive'; // the van cannot be driven without her
    T.stand(R.pos.x + 1.8, R.pos.z); T.stepUntil(() => T.g.ui.promptText.includes('catch') || m.stage === 'reload', 60);
    T.press('KeyF'); const caught = { stage: m.stage, cuffed: R.cuffed };
    const back = m.van.backDoor(p.pos.clone()); T.stand(back.x, back.z); T.stepUntil(() => R.distTo(p.pos) < 3.5, 900);
    T.press('KeyF'); T.stepUntil(() => m.stage === 'board', 400);
    const again = { stage: m.stage, tape: m.van.model.parts.tape.visible, loose: m.loose, frozen: m.van.frozen };
    const v = m.van; T.stand(v.pos.x + Math.cos(v.yaw) * 3, v.pos.z - Math.sin(v.yaw) * 3); T.press('KeyC'); T.G.step(5);
    return { onFoot, locked, caught, again, stage: m.stage, driving: m.driving };
  });
  assert(r.onFoot && r.locked, 'C gets out, and the van stays locked while Rusty is loose');
  assert(r.caught.stage === 'reload' && r.caught.cuffed, 'touching Rusty and pressing F catches her');
  assert(r.again.stage === 'board' && r.again.tape && r.again.loose === 0 && !r.again.frozen && r.stage === 'drive' && r.driving, 'loading her again tapes the door and resets the bolts; the drive goes on');

  // ---------- Rusty gets away: fail, then back on the road with her inside (the retry forgets that try's escape)
  r = await ev(() => {
    const T = window.__m4, m = T.m();
    m.loose = 3; m._bump('crash'); const chase = m.stage; m.clockT = 0.02; T.G.step(3);
    const failed = m.stage, card = m.hud.cardEl.classList.contains('on') && m.hud.cardEl.textContent;
    T.G.step(45); T.press('KeyF'); T.G.step(3);
    return { chase, failed, card, stage: m.stage, driving: m.driving, loose: m.loose, hidden: !m.rusty.visible, z: m.van.pos.z, cp: m.cp, tape: m.van.model.parts.tape.visible };
  });
  assert(r.chase === 'chase' && r.failed === 'failed' && String(r.card).includes('got away'), 'the clock running out fails with "Rusty got away!"');
  assert(r.stage === 'drive' && r.driving && r.loose === 0 && r.hidden && r.cp === 'drive' && Math.abs(r.z - 400) < 2 && !r.tape, 'F retries on the road with Rusty back inside; the failed try is forgotten (no tape)');
  r = await ev(() => {
    const T = window.__m4, m = T.m();
    m.loose = 3; m._bump('crash'); T.press('KeyC'); T.G.step(10); T.stand(m.rusty.pos.x + 130, m.rusty.pos.z); T.G.step(2);
    const far = m.stage; T.G.step(45); T.press('KeyF'); T.G.step(3); return { far, stage: m.stage };
  });
  assert(r.far === 'failed' && r.stage === 'drive', 'Rusty more than 120 m away also fails, and retries');
  r = await ev(() => {
    const T = window.__m4, m = T.m();
    m.van.vel.set(0, 0, 0); T.press('KeyC'); T.G.step(30); T.stand(m.van.pos.x, m.van.pos.z - 170); T.G.step(3);
    const left = m.stage, why = m.hud.cardEl.textContent; T.G.step(45); T.press('KeyF'); T.G.step(3); return { left, why, stage: m.stage };
  });
  assert(r.left === 'failed' && r.why.includes('leave the van') && r.stage === 'drive', 'walking off and leaving the van fails, and retries');

  // ---------- Raven, halfway, and a new way when the hero drives off the route
  r = await ev(() => {
    const T = window.__m4, m = T.m(), x = T.ax(6) + 4.6; T.noTraffic(); T.g.props.phase = 1;
    m.loose = 0; m.rules.reset(); T.roll(x, T.sz(8) + 60, Math.PI, 12);
    let waved = false, side = null;
    const keep = () => { T.g.props.phase = 1; m.van.vel.set(0, 0, -12); m.van.speed = 12; };
    const came = (() => { for (let i = 0; i < 400 && !m.raven; i++) { keep(); T.G.step(1); } return !!m.raven; })();
    const R = m.raven;
    for (let i = 0; i < 900 && m.raven; i++) { keep(); if (m.van.pos.z < T.sz(6) + 30) m.van.pos.z += 84; T.G.step(1); if (R.waved && !waved) { waved = true; side = R.pos.x - m.van.pos.x; } }
    return { came, waved, side, gone: !m.raven && !R.model.root.parent, once: m.ravenSeen };
  });
  assert(r.came && r.waved && r.side < -2, 'Raven overtakes on the left by the park and waves (' + (r.side || 0).toFixed(1) + ' m to the side)');
  assert(r.gone && r.once, 'Raven turns off and is gone, once only');
  r = await ev(() => {
    const T = window.__m4, m = T.m();
    T.roll(T.ax(6) - 10, T.sz(5) - 4.6, -Math.PI / 2, 0); T.G.step(5); const cp = m.cp;
    T.roll(T.ax(8) + 4.6, T.sz(12) + 30, Math.PI, 0); m.gps.t = 0; T.G.step(3); const off = m.gps.off, way = m.gps.points.length, left = Math.round(m.gps.remaining);
    const last = m.gps.points[m.gps.points.length - 1];
    m.loose = 3; m._bump('crash'); m.clockT = 0; T.G.step(3); T.G.step(45); T.press('KeyF'); T.G.step(3);
    return { cp, off, way, left, end: Math.hypot(last.x + 336, last.z + 798), x: m.van.pos.x, z: m.van.pos.z, stage: m.stage };
  });
  assert(r.cp === 'halfway', 'the park corner is the halfway checkpoint');
  assert(r.off && r.way > 2 && r.left > 1000 && r.end < 15, 'off the route the GPS finds a new way to the prison (' + r.left + ' m)');
  assert(r.stage === 'drive' && Math.abs(r.x - 108) < 2 && Math.abs(r.z + 466.6) < 2, 'a later fail restarts from halfway');

  // ---------- the prison: gate, yard, hand-over, win
  r = await ev(() => {
    const T = window.__m4, m = T.m(), gate = T.g.landmarks.prison.gate;
    T.roll(-336, -802.6, -Math.PI / 2, 0); T.G.step(3);
    const at = m.stage, opening = gate.isOpen;
    T.G.step(120); const open = gate.k === 1;
    T.roll(-336, -806, Math.PI, 0); T.hold('KeyW', 75); T.hold('KeyS', 40);
    const inside = m.van.pos.z; m.van.place(-336, -831, Math.PI); T.G.step(5);
    return { at, opening, open, inside, stage: m.stage };
  });
  assert(r.at === 'gate' && r.opening && r.open, 'stopping outside the prison opens the gate');
  assert(r.inside < -814 && r.stage === 'handover', 'the van drives in through the gate (z ' + r.inside.toFixed(0) + ') and stops in the yard');
  r = await ev(() => {
    const T = window.__m4, m = T.m(), g = T.g, coins0 = g.save.coins || 0, R = m.rusty; let seen = false;
    const done = T.stepUntil(() => { seen = seen || R.visible; return m.stage === 'results'; }, 1800);
    const inCell = !R.visible, stars = m.stars, shot = m.hud.cardEl.textContent;
    T.G.step(80); T.press('KeyF'); T.G.step(3);
    return { done, seen, inCell, stars, shot, saved: !!(g.save.progress.m4 && g.save.progress.m4.done), coins: (g.save.coins || 0) - coins0, active: !!g.missions.active,
      badge: (g.save.stickers || []).includes('policeBadge'), home: Math.hypot(g.player.pos.x, g.player.pos.z - 27), shirt: g.player.model.mA.color.getHexString(), car: g.player.car === g.car,
      m5: g.missions.get('m5').requires.every((q) => g.missions.isDone(q)) };
  });
  assert(r.done && r.seen && r.inCell && r.shot.includes('PRISON SAFE'), 'the guards walk Rusty inside and the results show');
  assert(r.stars === 3 && r.coins === 30 && r.saved && r.badge && !r.active, 'F finishes: three stars (she only ran in the failed try), 30 coins, the badge, m4 saved');
  assert(r.m5 && r.home < 3 && r.car, 'Mission 5 is unlocked and the hero is home with the own car');
  await shot('m4_done.png');

  // ---------- a smooth ride is three stars; quitting leaves nothing behind
  r = await ev(() => {
    const T = window.__m4, g = T.g, orig = g.car.update, m = T.start('drive');
    const fresh = { stage: m.stage, driving: m.driving };
    m.escapes = 0; m.maxLoose = 1; m._showResults(); const stars = m.stars; m.stage = 'drive';
    const hooked = g.car.update !== orig; T.roll(-121.4, 300, Math.PI, 0); T.G.step(5);
    T.press('KeyH'); T.press('KeyH'); T.G.step(3);
    const L = g.landmarks;
    return { fresh, stars, hooked, active: !!g.missions.active, restored: g.car.update === orig, hud: !!document.getElementById('m4hud'), map: !!document.getElementById('m4map'),
      kids: g.scene.children.length - T.kids, shut: !L.policeStation.barrier.isOpen && !L.policeStation.cell.isOpen && !L.prison.gate.isOpen, car: g.player.car === g.car, state: g.player.state, wp: g.ui.waypoint };
  });
  assert(r.fresh.stage === 'drive' && r.fresh.driving && r.stars === 3, 'starting at the drive checkpoint works; a smooth ride is three stars');
  assert(r.hooked && !r.active && r.restored && !r.hud && !r.map && r.car && r.state !== 'drive' && !r.wp, 'H quits: HUD, pointer and car hook gone, hero on foot');
  assert(r.kids === 0 && r.shut, 'nothing is left in the world (' + r.kids + ' extra objects) and the gates are shut');
};
