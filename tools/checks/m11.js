// Mission 11, Air Ambulance: start on the hospital roof, board with Dr. Ada, the landing camera (the ring and the boat on
// screen), land in the park ring (not outside it),
// Ada fetches the patient, a bump costs comfort, land on the roof pad and Nurse Noor takes over; the winch over the
// sailing boat (only when hovering over it, and it waits while the helicopter drifts); the bridge and the island
// helipad; a maths moment; the win; a retry from a later call.   node tools/checks/run.cjs m11
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    window.__m11 = {
      G, m: () => G.missions.active,
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) G.step(1); return !!fn(); },
      press(k) { G.input.pressed.add(k); G.step(1); },
      // land at x, z (on whatever is there)
      land(x, z) { const h = this.m().heli; h.place(x, z, h.yaw); G.step(3); },
      // fly to the hospital roof and wait until the next call (or the end)
      deliver() {
        const m = this.m(), k = m.k; this.land(179, 168);
        this.until(() => !G.missions.active || (m.k > k && (m.stage === 'call' || m.stage === 'done')), 1500);
      },
    };
  });

  let r = await ev(() => {
    const T = window.__m11, G = T.G, p = G.player;
    const how = G.missions.start('m11'); G.setMode('play'); G.step(5);
    const m = T.m(), h = m.heli;
    const r0 = { how, stage: m.stage, heliY: +h.pos.y.toFixed(1), heroY: +p.pos.y.toFixed(1), ada: !!m.ada, noor: !!m.noor, medic: !!h.model.winch, label: h.label };
    T.press('KeyC'); G.step(5);
    return { ...r0, flying: m.flying, after: m.stage, adaIn: m.ada.root.parent === h.root, k: m.k, card: m.hud.cardEl.classList.contains('on') };
  });
  assert(r.how === 'started' && r.stage === 'board' && r.heliY > 26 && r.heroY > 26, `Mission 11 starts on the hospital roof by the air ambulance (heli ${r.heliY} m, hero ${r.heroY} m)`);
  assert(r.medic && r.label === 'air ambulance', 'the air ambulance has the medic livery and a winch');
  assert(r.flying && r.adaIn && r.after === 'call' && r.k === 0 && r.card, 'C gets in, Dr. Ada climbs aboard, call 1 comes in');
  await shot('m11_roof.png');

  // call 1: the park
  r = await ev(() => {
    const T = window.__m11, G = T.G, m = T.m(), h = m.heli, c = { x: 60, z: -150 };
    // coming in to land: the camera tilts down, so the ring under the helicopter is on screen
    G.cam.pitch = 0.3; for (let i = 0; i < 150; i++) { h.pos.set(c.x + 3, 10, c.z); h.vel.set(0, 0, 0); h.landed = false; G.step(1); }
    G.camera.updateMatrixWorld(); const ring = m.ring.position.clone().project(G.camera), tilt = G.cam.pitch;
    T.land(c.x + 25, c.z); const outside = m.stage;
    T.land(c.x, c.z); const treat = m.stage, adaOut = m.ada.root.parent !== h.root;
    T.until(() => m.stage === 'toHospital', 1500);
    const aboard = m.patientAboard, comfort0 = m.comfort;
    // a bump on the way
    const up = h.update; h.update = function (dt, input) { up.call(this, dt, input); this.events.push({ type: 'bonk', impact: 8 }); };
    G.step(1); h.update = up; G.step(1);
    const comfort1 = m.comfort, coins0 = G.save.coins, asked = [];
    const ask = G.quiz.ask; G.quiz.ask = function (o, done) { asked.push(o.title); return ask.call(this, o, done); };
    T.deliver();
    G.quiz.ask = ask;
    return { tilt, ring: [ring.x, ring.y], outside, treat, adaOut, aboard, comfort0, comfort1, k: m.k, stage: m.stage, scores: m.scores.slice(), paid: G.save.coins - coins0, asked, adaBack: m.ada.root.parent === h.root };
  });
  assert(r.tilt > 0.75 && Math.abs(r.ring[0]) < 1 && r.ring[1] > -0.6 && r.ring[1] < 1, `coming in to land, the camera tilts down (${r.tilt.toFixed(2)}) and the ring is on screen (${r.ring.map((v) => v.toFixed(2))})`);
  assert(r.outside === 'call', 'landing outside the ring does nothing');
  assert(r.treat === 'treat' && r.adaOut, 'inside the ring: Dr. Ada hops out to the patient');
  assert(r.aboard && r.comfort0 === 100, 'Ada walks the patient back: patient aboard, comfort 100');
  assert(r.comfort1 === 90, 'a bonk costs 10 comfort (' + r.comfort1 + ')');
  assert(r.k === 1 && r.stage === 'call' && r.scores.length === 1 && r.scores[0] === 90 && r.paid >= 8, `on the roof pad Nurse Noor takes the patient: fee paid (+${r.paid}), call 2 (${r.stage})`);
  assert(r.asked.length === 1 && r.adaBack, 'a maths moment after the first patient, and Ada is back aboard');

  // call 2: the winch over the boat
  r = await ev(() => {
    const T = window.__m11, G = T.G, m = T.m(), h = m.heli, c = { x: -120, z: 990 };
    const hold = (dx, n) => { // hover so the winch's pulley is dx metres east of the boat, 15 m up
      for (let i = 0; i < n; i++) { const p = m._pulley(new h.pos.constructor()); h.pos.x += c.x + dx - p.x; h.pos.z += c.z - p.z; h.pos.y = -2 + 15; h.vel.set(0, 0, 0); h.landed = false; G.step(1); }
    };
    hold(30, 5); T.press('KeyF'); G.step(2); const far = m.stage;
    G.cam.pitch = 0.3; hold(0, 150); G.camera.updateMatrixWorld(); const boat = m.scene.boat.getWorldPosition(new h.pos.constructor()).project(G.camera);
    T.press('KeyF'); G.step(2); const down = m.stage, wp = !!G.ui.waypoint;
    hold(0, 20); const len1 = m.winch.len;
    hold(12, 30); const len2 = m.winch.len, steady = m.hud.objText;
    for (let i = 0; i < 900 && m.stage !== 'toHospital'; i += 10) hold(0, 10);
    const up = m.stage, aboard = m.patientAboard, short = m.winch.len;
    return { boat: [boat.x, boat.y], wp, far, down, len1, len2, steady, up, aboard, short };
  });
  assert(r.far === 'call', 'away from the boat F does nothing');
  assert(Math.abs(r.boat[0]) < 1 && r.boat[1] > -0.6 && r.boat[1] < 1, `hovering over the boat, the camera looks down past the helicopter: the boat is on screen (${r.boat.map((v) => v.toFixed(2))})`);
  assert(r.down === 'winchDown' && !r.wp, 'hovering over the boat: F lowers the basket (and the pointer label no longer covers the boat)');
  assert(Math.abs(r.len2 - r.len1) < 0.01 && /steady/i.test(r.steady), 'drifting away pauses the winch: "Hold steady"');
  assert(r.up === 'toHospital' && r.aboard && r.short < 0.6, 'the sailor rides the basket up and is aboard');
  await shot('m11_winch.png');

  // deliver, then the bridge and the island
  r = await ev(() => {
    const T = window.__m11, G = T.G, m = T.m(), s = G.save, asked = [];
    const ask = G.quiz.ask; G.quiz.ask = function (o, done) { asked.push(o.title); return ask.call(this, o, done); };
    T.deliver(); const k2 = m.k, q2 = asked.length;
    T.land(500, -378); const bridge = m.stage, heliY = +m.heli.pos.y.toFixed(1);
    T.until(() => m.stage === 'toHospital', 1500);
    T.deliver(); const k3 = m.k, q3 = asked.length;
    T.land(490, -815.4); const island = m.stage, islandY = +m.heli.pos.y.toFixed(1);
    T.until(() => m.stage === 'toHospital', 1500);
    T.deliver();
    G.quiz.ask = ask;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    T.until(card, 600); const done = finish();
    const p = G.player;
    return { k2, q2, bridge, heliY, k3, q3, island, islandY, done, prog: s.progress && s.progress.m11, sticker: (s.stickers || []).includes('flyingDoctor'),
      heroY: +p.pos.y.toFixed(1), inHeli: p.state === 'drive' && p.car && p.car.label === 'air ambulance', extras: G.scene.children.filter((o) => o.name === 'm11').length };
  });
  assert(r.k2 === 2 && r.q2 === 0, 'call 3 comes in after the sailor (no question this time)');
  assert(r.bridge === 'treat' && r.heliY > 13, `landing on the Red Bridge deck (${r.heliY} m) works`);
  assert(r.k3 === 3 && r.q3 === 1, 'a maths moment after the third patient');
  assert(r.island === 'treat' && r.islandY > 14, `landing on Prison Island's roof helipad (${r.islandY} m) works`);
  assert(r.done && r.prog && r.prog.done && r.sticker, `all four safe: Mission 11 done with the Flying Doctor sticker (${JSON.stringify(r.prog)})`);
  assert(r.heroY < 3 && !r.inHeli, `afterwards the hero is back on the ground, out of the air ambulance (${r.heroY} m)`);

  // a retry from call 3 starts in the air ambulance on the roof
  r = await ev(() => {
    const T = window.__m11, G = T.G;
    G.missions.start('m11', 'call3'); G.step(5);
    const m = T.m(), p = G.player, out = { k: m.k, stage: m.stage, flying: m.flying, scores: m.scores.length, roof: m.heli.pos.y > 26 };
    G.missions.stop(); G.step(2);
    return out;
  });
  assert(r.k === 2 && r.stage === 'call' && r.flying && r.scores === 2 && r.roof, 'a retry from call 3 starts in the air ambulance on the roof');
};
