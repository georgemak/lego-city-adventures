// Mission 3, Ambulance Rescue: the siren (R), traffic pulling over, the red-light rule, the care routine with the
// stretcher, the present while Sam gets the stretcher, an empty heart and its retry, two patients, the night call, the
// four calls and an old five-call save, the win, and a clean quit.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    window.__m3 = {
      G, g, m: () => g.missions.active,
      start(seed, cp) { g.missions.get('m3').cls.seed = seed; g.missions.start('m3', cp); G.setMode('play'); G.step(5); return this.m(); },
      stepUntil(cond, max = 900) { for (let i = 0; i < max && !cond(); i++) G.step(1); return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      hold(code, n) { for (let i = 0; i < n; i++) { G.input.keys.add(code); G.step(1); } G.input.keys.delete(code); G.step(1); },
      drop() { const m = this.m(); m.amb.frozen = false; m.amb.place(m.stop.x, m.stop.z, m.stop.yaw); G.step(4); },   // park at the scene
      // put the hero next to a point and press F when the care button is up
      stand(x, z) { const p = g.player; if (p.state === 'drive') p.exitCar(); p.teleport({ x, y: 0.25, z }); p.pos.set(x, 0.25, z); G.step(6); },
      care() { // get out and help every patient
        const m = this.m(); g.player.state === 'drive' && this.press('KeyC'); G.step(20);
        for (const pt of m.pats) {
          const per = pt.person; this.stand(per.pos.x + 1.6, per.pos.z + 1.4);
          if (pt.phase === 'check') this.press('KeyF');
          G.step(3);
          for (let i = 0; i < 400 && pt.phase === 'treat'; i++) {
            const t = pt.def.treat;
            if (t.type === 'hold') { G.input.keys.add('KeyF'); G.step(1); }
            else if (t.type === 'press') { if (i % 12 === 0) G.input.pressed.add('KeyF'); G.step(1); }
            else { const cyc = pt.beat % 2.2; if (cyc > 0.9 && cyc < 1.2) G.input.pressed.add('KeyF'); G.step(1); }
          }
          G.input.keys.delete('KeyF'); G.step(2);
        }
      },
      // let Sam (and the hero, for the last stretcher) load everyone; ends when the ambulance is ready to go
      load() {
        const m = this.m();
        for (let i = 0; i < 1500 && m.stage === 'wheel'; i++) {
          if (m.grab && !m.loadAsk) { // the hero's stretcher: grab it, then walk it to the back doors
            const st = m.grab.st, r = m.amb.rear({ set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } }, 3.9);
            if (!m.grab.held) { this.stand(st.pos.x, st.pos.z); this.press('KeyF'); } else this.stand(r.x, r.z);
          }
          if (m.loadAsk) { const r = m.amb.rear({ set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } }, 3.9); this.stand(r.x, r.z); this.press('KeyF'); }
          G.step(1);
        }
        return m.stage;
      },
    };
  });

  // start: the hero stands by the ambulance in the bay, C gets in, the first call starts with the siren on
  let r = await ev(() => {
    const T = window.__m3, m = T.start(4);
    const before = { stage: m.stage, d: Math.hypot(T.g.player.pos.x - m.amb.pos.x, T.g.player.pos.z - m.amb.pos.z), prompt: T.g.ui.promptText, bay: [m.amb.pos.x, m.amb.pos.z].map((v) => Math.round(v)) };
    T.press('KeyC'); T.G.step(5);
    return { before, stage: m.stage, driving: m.driving, siren: m.amb.siren, wp: !!T.g.ui.waypoint, heart: m.heart, pats: m.pats.length, hosp: !!T.g.landmarks.hospital,
      call: m.call.id, tip: document.querySelector('#m3hud .talk').textContent.includes('siren with R'), heartT: m.heartT };
  });
  assert(r.hosp && r.before.bay[0] === 134 && r.before.bay[1] === 168, 'the hospital stands and the ambulance waits in its bay ' + JSON.stringify(r.before.bay));
  assert(r.before.stage === 'getIn' && r.before.d < 6 && r.before.prompt.includes('ambulance'), 'hero starts beside the ambulance with a prompt (' + r.before.d.toFixed(1) + ' m)');
  assert(r.driving && r.stage === 'toScene' && r.siren && r.wp && r.pats === 1, 'C gets in: call 1 starts, siren on, scene marked');
  assert(r.call === 'hotdogs' && r.tip && r.heartT > 140, 'call 1 is the short hot-dog drive, with the siren tip and extra heart (' + r.heartT.toFixed(0) + ' s)');
  await shot('m3_call.png');

  // R toggles the siren and the lights flash
  r = await ev(() => {
    const T = window.__m3, m = T.m(), col = () => m.amb.lampA.map((x) => x.color.getHexString()).join();
    const on = m.amb.siren; T.G.step(20); const a = new Set(); for (let i = 0; i < 30; i++) { T.G.step(1); a.add(col()); }
    T.press('KeyR'); const off = m.amb.siren; T.press('KeyR'); return { on, off, flashes: a.size, back: m.amb.siren };
  });
  assert(r.on && !r.off && r.back && r.flashes >= 2, 'R switches the siren off and on; the lights flash (' + r.flashes + ' patterns)');

  // traffic pulls over: a car ahead in the same lane stops within 3 s and moves towards the kerb
  r = await ev(() => {
    const T = window.__m3, m = T.m(), a = m.amb, cars = T.g.props.cars;
    const c = cars.find((x) => x.L.vert && x.L.k === 6 && x.dir < 0) || cars.find((x) => x.L.vert && x.L.k !== 4 && x.L.k !== 5);
    const x = -378 + 84 * c.L.k + (c.dir < 0 ? 4.6 : -4.6);
    a.place(x, 600, Math.PI); // facing north
    c.p = 600 - 30; c.lat = -c.dir * 4.6; c.dir = -1; c.v = 10; c.lat = 4.6; c.x = x; c.z = c.p; c.max = 12;
    const lat0 = c.x;
    T.G.step(180); // the ambulance waits with the siren on: the car ahead must pull over and stop
    return { speed: c.v, moved: Math.abs(c.x - lat0), yieldFlag: c.max, held: c._m3max !== undefined };
  });
  assert(r.held && r.speed < 1 && r.moved > 1.5, 'a car ahead pulls over for the siren (speed ' + r.speed.toFixed(1) + ', moved ' + r.moved.toFixed(1) + ' m)');

  // red light: slowly with the siren is fine, fast is not
  r = await ev(() => {
    const T = window.__m3, m = T.m(), a = m.amb, ax = (k) => -378 + k * 84, sz = (k) => -882 + k * 84;
    const run = (v) => {
      a.place(ax(7) + 4.6, sz(14) + 34, Math.PI); a.frozen = false; a.setSiren(true);
      T.G.input.keys.clear(); T.g.props.phase = 9; const c0 = m.comfort; m.aboard = true; m.lineCD = 9;
      for (let i = 0; i < 150; i++) { a.vel.set(0, 0, -v); a.speed = v; T.g.props.phase = 9; T.G.step(1); if (a.pos.z < sz(14) - 6) break; }
      const r = { drop: c0 - m.comfort }; m.aboard = false; return r;
    };
    const slow = run(10); const fast = run(20);
    return { slow, fast };
  });
  assert(r.slow.drop === 0 && r.fast.drop >= 1, 'with the siren: 10 m/s over a red is fine, 20 m/s costs a smiley (' + JSON.stringify(r) + ')');

  // with the siren off a red light only brings a reminder; a crash with a patient on board costs heart and a smiley
  r = await ev(() => {
    const T = window.__m3, m = T.m(), a = m.amb, ax = (k) => -378 + k * 84, sz = (k) => -882 + k * 84;
    a.place(ax(7) + 4.6, sz(14) + 34, Math.PI); a.frozen = false; a.setSiren(false); m.aboard = true; m.sirenTold = 0; m.lineCD = 0;
    const c0 = m.comfort;
    for (let i = 0; i < 150; i++) { a.vel.set(0, 0, -12); a.speed = 12; T.g.props.phase = 9; T.G.step(1); if (a.pos.z < sz(14) - 6) break; }
    const told = m.sirenTold > 0, noCost = m.comfort === c0;
    a.place(ax(7) + 4.6, sz(14) + 20, Math.PI); m.crashT = 0; m.comfort = 3; const h1 = m.heart;
    const real = a.update; a.update = function (dt, i) { real.call(this, dt, i); this.events.push({ type: 'bonk', impact: 9 }); };
    T.G.step(2); delete a.update;
    const r = { told, noCost, dh: h1 - m.heart, smileys: m.comfort }; m.aboard = false; a.setSiren(true); return r;
  });
  assert(r.told && r.noCost, 'siren off at a red light: a reminder, no smiley lost');
  assert(r.dh > 7 && r.smileys === 2, 'a crash with the patient on board: heart −' + r.dh.toFixed(0) + ', one smiley lost');

  // walking more than 120 m away from the ambulance
  r = await ev(() => {
    const T = window.__m3; T.g.missions.stop();
    const m = T.start(4); T.press('KeyC'); T.G.step(5); T.drop(); T.G.step(3);
    T.press('KeyC'); T.G.step(8); T.stand(m.amb.pos.x - 140, m.amb.pos.z + 2); T.G.step(3);
    return { stage: m.stage, text: document.querySelector('#m3hud .card').textContent };
  });
  assert(r.stage === 'failed' && r.text.includes('forget'), 'walking 140 m away from the ambulance fails the call');
  await ev(() => { window.__m3.g.missions.stop(); });

  // stopped at a scene with its nose in the lane: traffic queues behind the ambulance instead of shoving it away
  r = await ev(() => {
    const T = window.__m3, m = T.start(4); T.press('KeyC'); T.G.step(5); T.drop(); T.press('KeyC'); T.G.step(10);
    const a = m.amb, s = m.stop, k = Math.round((s.z + 882) / 84), c = T.g.props.cars.find((x) => !x.L.vert && x.L.k === k);
    a.place(s.x, s.z + 3, s.yaw); T.G.step(2); // 3 m out from the kerb of the westbound lane
    c.dir = -1; c.p = a.pos.x + 30; c.lat = -4.6; c.v = 10; c.max = 12;
    const x0 = a.pos.x, z0 = a.pos.z; T.G.step(360);
    const out = { moved: Math.hypot(a.pos.x - x0, a.pos.z - z0), gap: c.x - a.pos.x, v: c.v, stage: m.stage }; T.g.missions.stop(); return out;
  });
  assert(r.moved < 0.1 && r.gap > 4 && r.v < 1 && r.stage === 'care', 'a car queues behind the stopped ambulance (gap ' + r.gap.toFixed(1) + ' m, ambulance moved ' + r.moved.toFixed(2) + ' m)');

  // the care routine on call 1 (seeded place): check, hold to bandage, stretcher, load, drive, hand over
  r = await ev(() => {
    const T = window.__m3; T.g.missions.stop();
    const m = T.start(4); T.press('KeyC'); T.G.step(5);
    T.drop(); const stage = m.stage;
    T.G.step(5);
    return { stage, s2: m.stage, place: m.place.label };
  });
  assert(r.stage === 'getOut' || r.s2 === 'getOut', 'stopping at the scene asks the hero to get out (' + r.place + ')');
  r = await ev(() => {
    const T = window.__m3, m = T.m();
    m.heart = 50; const h0 = m.heart; T.care();
    return { phase: m.pats[0].phase, stage: m.stage, heart: m.heart, h0 };
  });
  assert(r.phase === 'done' && r.stage === 'wheel' && r.heart > r.h0 + 20, 'check and treat the patient: the heart goes up (' + r.h0.toFixed(0) + ' → ' + r.heart.toFixed(0) + ')');
  // while Sam gets the stretcher: a teddy floats over the patient and is on the F button; F gives it for a bit more heart
  r = await ev(() => {
    const T = window.__m3, m = T.m(), pt = m.pats[0], q = (s) => document.querySelector(s); T.G.step(2);
    const before = { open: m.giftOpen, mark: pt.mark.visible, lab: q('#m3hud .act').classList.contains('on') && q('#m3hud .lab').textContent, obj: q('#m3hud .obj').textContent };
    const h0 = m.heart; T.press('KeyF'); T.G.step(2);
    return { before, dh: m.heart - h0, given: pt.given, mark: pt.mark.visible, act: q('#m3hud .act').classList.contains('on'), stage: m.stage, talk: q('#m3hud .talk').textContent };
  });
  assert(r.before.open && r.before.mark && r.before.lab === 'Press F: Give a teddy' && r.before.obj.includes('teddy'), 'while Sam gets the stretcher a teddy floats over the patient and F offers it ' + JSON.stringify(r.before));
  assert(r.given && r.dh > 9 && !r.mark && !r.act && r.stage === 'wheel' && r.talk.includes('teddy'), 'F gives the teddy: heart +' + r.dh.toFixed(0) + ', the icon goes, Sam carries on');
  r = await ev(() => { const T = window.__m3, stage = T.load(); const m = T.m(); return { stage, aboard: m.aboard, comfort: m.comfort, doors: m.amb.doorsTo, closed: !m.giftOpen && m.pats.every((p) => !p.mark.visible) }; });
  assert(r.stage === 'getBack' && r.aboard && r.comfort === 3 && r.closed, 'Sam wheels the stretcher, the hero pushes it in; present time is over (stage ' + r.stage + ', aboard ' + r.aboard + ')');
  await shot('m3_loaded.png');
  r = await ev(() => {
    const T = window.__m3, m = T.m(), a = m.amb;
    if (!m.driving) T.press('KeyC'); T.G.step(4); if (T.g.player.state !== 'drive') T.press('KeyC'); T.G.step(6);
    const stage = m.stage;
    a.place(134.4, 168, Math.PI); T.G.step(6);
    const hand = m.stage; const rec = m.records[0];
    const next = T.stepUntil(() => m.callIdx === 1 && m.stage === 'toScene', 1500);
    return { stage, hand, heart: rec && rec.heart, rec: !!rec, next, idx: m.callIdx, comfort: rec && rec.comfort, gifts: rec && rec.gifts };
  });
  assert(r.stage === 'toHospital', 'back in the ambulance: off to the hospital with the patient aboard');
  assert(r.hand === 'handover' && r.rec && r.gifts === '🧸', 'stopping in the bay hands the patient over (heart frozen at ' + (r.heart || 0).toFixed(0) + ', presents ' + r.gifts + ')');
  assert(r.next, 'call 2 starts after the hand-over');

  // let the heart run out on a call: fail card, F retries the same call with a full heart
  r = await ev(() => {
    const T = window.__m3, m = T.m(); m.heart = 0.01; T.G.step(3);
    const failed = m.stage === 'failed', card = !document.querySelector('#m3hud .card').classList.contains('hidden');
    const idx = m.callIdx; T.G.step(45); T.press('KeyF'); T.G.step(5);
    return { failed, card, idx, idx2: m.callIdx, heart: m.heart, stage: m.stage, driving: m.driving, pos: [Math.round(m.amb.pos.x), Math.round(m.amb.pos.z)] };
  });
  assert(r.failed && r.card, 'an empty heart shows the fail card');
  assert(r.idx2 === r.idx && r.heart > 99 && r.stage === 'toScene' && r.driving && r.pos[0] === 134, 'F retries the same call with a full heart, ambulance back in the bay');

  // call 3: two patients, both treated and both loaded before the doors shut
  r = await ev(() => {
    const T = window.__m3; T.g.missions.stop();
    const m = T.start(4, 'call3'); T.G.step(3);
    const stopBlocked = m.traffic.blocks.length, b = m.traffic.blocks[0];
    T.G.step(240); // traffic has had time to reach the accident
    const inside = T.g.props.cars.filter((c) => Math.hypot(c.x - b.x, c.z - b.z) < b.r - 2).length; T.drop();
    T.care(); const phases = m.pats.map((p) => p.phase), marks = m.pats.filter((p) => p.mark.visible).length;
    m.heart = 50; for (const pt of m.pats) { const q = pt.person.fig.root.position; T.stand(q.x + 1, q.z + 1); T.press('KeyF'); } // a present for each
    const gave = m.pats.filter((p) => p.given).length, gain = m.heart - 50;
    const beforeLoad = m.aboard, st = T.load();
    return { n: m.pats.length, phases, beforeLoad, stage: st, aboard: m.aboard, doors: m.amb.doorsTo, blocks: stopBlocked, inside, marks, gave, gain };
  });
  assert(r.n === 2 && r.phases.every((p) => p === 'done') && r.blocks === 1 && r.inside === 0, 'call 3 has two patients and no traffic inside the accident (' + r.phases + ', ' + r.inside + ' cars inside)');
  assert(r.marks === 2 && r.gave === 2 && r.gain > 18, 'two presents to give, one each: heart +' + r.gain.toFixed(0));
  assert(r.stage === 'getBack' && r.aboard && r.doors === 0, 'both are loaded before the doors shut');
  await shot('m3_call4.png');

  // call 4, the last: night, then the player's sky comes back after quitting
  r = await ev(() => {
    const T = window.__m3; T.g.missions.stop();
    const tod0 = T.g.sky.tod; const m = T.start(4, 'call4'); for (let i = 0; i < 400; i++) T.G.step(1);
    const night = T.g.sky.night, cars = T.g.props.cars.length, b0 = m.traffic.old ? m.traffic.old.n0 : 0;
    T.g.missions.stop(); T.G.step(2);
    return { night, after: T.g.sky.night, tod0, tod1: T.g.sky.tod, cars, b0, cars2: T.g.props.cars.length, hook: Object.prototype.hasOwnProperty.call(T.g.sky, 'update') };
  });
  assert(r.night > 0.8 && r.cars > r.b0 && r.cars2 === r.b0, 'call 4 turns to night with more traffic (' + r.night.toFixed(2) + ', cars ' + r.b0 + ' → ' + r.cars + ')');
  assert(r.after < 0.2 && !r.hook, 'the sky goes back to the player’s setting after the mission (night ' + r.after.toFixed(2) + ')');

  // four calls: hot dogs first (the tutorial), the night pier call last, one checkpoint each
  r = await ev(() => {
    const T = window.__m3, M = T.g.missions, out = [];
    for (const cp of M.get('m3').cls.checkpoints) {
      M.stop(); const m = T.start(4, cp); if (m.stage === 'getIn') { T.press('KeyC'); T.G.step(3); }
      out.push({ cp, back: m.checkpoint, id: m.call.id, night: !!m.call.night && m.nightOn, num: document.querySelector('#m3hud .num').textContent });
    }
    M.stop(); return out;
  });
  assert(r.map((x) => x.cp).join() === 'start,call2,call3,call4' && r.map((x) => x.id).join() === 'hotdogs,ladder,bikes,wheel' && r.every((x, i) => x.back === x.cp && x.num === `🚑 Call ${i + 1}/4`), 'four calls, one checkpoint each: ' + r.map((x) => `${x.cp} ${x.id} "${x.num}"`).join(', '));
  assert(r.map((x) => x.night).join() === 'false,false,false,true', 'only the last call is at night (' + r.map((x) => x.night).join() + ')');

  // a save from the five-call mission ('call5') does not crash: picking it starts afresh and drops that checkpoint
  r = await ev(() => {
    const T = window.__m3, g = T.g, M = g.missions; M.stop();
    g.save.progress = { ...(g.save.progress || {}), m3: { done: true, stars: 2, cp: 'call5' } };
    const saved = M.savedCheckpoint('m3'), m = T.start(4, saved), stage = m.stage; T.G.step(3);
    const p = g.save.progress.m3; M.stop();
    const m2 = T.start(4, 'call5'), direct = m2.call.id; M.stop(); delete g.save.progress.m3;
    return { saved: saved === undefined, stage, cp: p.cp === undefined, kept: p.done && p.stars === 2, direct };
  });
  assert(r.saved && r.stage === 'getIn' && r.cp && r.kept && r.direct === 'wheel', 'an old five-call save (call5) starts afresh and forgets that checkpoint; call5 itself falls back to the last call ' + JSON.stringify(r));

  // the whole mission: finish every call quickly, then win with the results card
  r = await ev(() => {
    const T = window.__m3, g = T.g, m = T.start(4, 'start'), coins0 = g.save.coins || 0;
    T.press('KeyC'); T.G.step(4);
    const calls = [];
    for (let k = 0; k < 6 && m.stage !== 'finale' && m.stage !== 'results'; k++) {
      T.stepUntil(() => m.stage === 'toScene' && m.driving, 800);
      T.drop(); T.care(); T.load();
      if (g.player.state !== 'drive') T.press('KeyC'); T.G.step(4);
      m.amb.place(134.4, 168, Math.PI); T.G.step(6);
      calls.push([m.callIdx, m.stage]);
      T.stepUntil(() => m.stage === 'finale' || m.stage === 'results' || (m.stage === 'toScene' && m.callIdx > k), 1800);
    }
    T.stepUntil(() => m.stage === 'results', 900);
    const results = m.stage === 'results', stars = m.stars;
    T.G.step(60); T.press('KeyF'); T.G.step(2);
    return { results, stars, calls, recs: m.records.length, skipped: m.records.every((x) => x.gifts === '') && m.retries === 0, done: !!(g.save.progress.m3 && g.save.progress.m3.done), coins: (g.save.coins || 0) - coins0, sticker: (g.save.stickers || []).includes('lifesaver'), active: !!g.missions.active };
  });
  assert(r.results && r.stars >= 1 && r.calls.length === 4 && r.recs === 4, 'all four calls done: results card, ' + r.stars + ' stars ' + JSON.stringify(r.calls));
  assert(r.skipped && r.stars === 3, 'no presents given at all: still no fail and 3 stars (presents are only extra)');
  assert(r.done && !r.active && r.coins >= 25 && r.sticker, 'F finishes: m3 saved as done, coins +' + r.coins + ' and the Lifesaver sticker');

  // H stops the mission at any time and undoes everything
  r = await ev(() => {
    const T = window.__m3, g = T.g, orig = g.car.update, proto = Object.getPrototypeOf(g.props)._updateCars, m = T.start(9);
    const hooked = g.car.update !== orig; T.press('KeyC'); T.G.step(5); T.drop(); T.press('KeyC'); T.G.step(10);
    const amb = m.amb, marks = m.pats.map((p) => p.mark); T.press('KeyH'); T.press('KeyH'); T.G.step(2);
    return { marks: marks.length > 0 && marks.every((s) => !s.parent), hooked, active: !!g.missions.active, restored: g.car.update === orig, traffic: g.props._updateCars === proto, ambGone: !amb.root.parent, state: g.player.state, carOk: g.player.car === g.car, hud: !!document.getElementById('m3hud'), people: !m.sam.fig.root.parent };
  });
  assert(r.hooked && !r.active && r.restored && r.traffic && r.ambGone && r.carOk && !r.hud && r.people && r.marks && r.state !== 'drive', 'H stops it: hooks undone, ambulance, people, presents and HUD gone ' + JSON.stringify(r));
};
