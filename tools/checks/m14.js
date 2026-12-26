// Mission 14, Harbour Patrol: the police boat (floats at the water line, steers, drifts; the shore, the causeway,
// Prison Island and the jetty stop it), then one whole run driven with the keys: the five buoys (each control taught as
// it comes), the swimmer (a throw from too far misses and comes back, a slow close one reels her in, she is dropped at
// the pier), Bella's tow (rushing snaps the rope, it hooks on again), Big Burt (three bumps, towed to the jetty, hop
// out), the results card and the clean-up. Then a retry from a checkpoint, the seed, and leaving with H.
//   node tools/checks/run.cjs m14
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g, K = G.input.keys;
    g.missions.unlockAll = true;
    const T = (window.__m14 = {
      G, K, m: () => G.missions.active, b: () => G.missions.active.boat, said: [], queued: 0,
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) T.step(); return !!fn(); },
      press(k) { G.input.pressed.add(k); T.step(); },
      // one frame, and whether a road car would have queued behind the boat (props.js, the player's vehicles)
      step() {
        G.step(1); const m = T.m(); if (!m || !m.afloat) return;
        const b = m.boat;
        for (const c of G.props.cars) {
          const L = c.L, gap = (L.vert ? b.pos.z - c.z : b.pos.x - c.x) * c.dir, off = L.vert ? b.pos.x - c.x : b.pos.z - c.z;
          if (Math.abs(off) < 2.8 && gap > 0 && gap < 13) T.queued++;
        }
      },
      // drive with the keys towards pos() at speed v (or v(distance, angle off the nose)) until done()
      go(pos, v, done, n = 3600) {
        for (let i = 0; i < n; i++) {
          const m = T.m(); if (!m || done()) { K.delete('KeyS'); return true; }
          const b = m.boat, p = pos(), d = Math.hypot(p.x - b.pos.x, p.z - b.pos.z);
          let a = Math.atan2(p.x - b.pos.x, p.z - b.pos.z) - b.yaw; a = Math.atan2(Math.sin(a), Math.cos(a));
          K.delete('KeyA'); K.delete('KeyD'); if (a > 0.05) K.add('KeyA'); else if (a < -0.05) K.add('KeyD');
          const want = typeof v === 'function' ? v(d, a) : v; K.delete('KeyW'); K.delete('KeyS');
          if (b.speed < want - 0.4) K.add('KeyW'); else if (b.speed > want + 1.2) K.add('KeyS');
          T.step();
        }
        K.clear(); return false;
      },
      stop() { const b = T.b(); for (let i = 0; i < 150 && Math.abs(b.speed) > 0.6; i++) { K.clear(); K.add(b.speed > 0 ? 'KeyS' : 'KeyW'); T.step(); } K.clear(); },
      hear() { const m = T.m(), say = m._say0 || (m._say0 = m.say); T.said = []; m.say = function (who, text) { T.said.push(text); return say.call(this, who, text); }; },
      // how far the boat is from the bow of Bella's sailing boat
      bows: (m) => { const q = m.bella.bow({ set(x, y, z) { this.x = x; this.z = z; return this; } }); return Math.hypot(m.boat.pos.x - q.x, m.boat.pos.z - q.z); },
    });
  });

  // ---------------------------------------------------------------- the boat
  let r = await ev(() => {
    const T = window.__m14, G = T.G, p = G.player, K = T.K;
    const how = G.missions.start('m14'); G.setMode('play'); G.step(5);
    const m = T.m(), b = m.boat;
    const r0 = { how, stage: m.stage, near: Math.hypot(p.pos.x - b.pos.x, p.pos.z - b.pos.z), heroY: +p.pos.y.toFixed(2), prompt: G.ui.promptText, y: b.pos.y, rootY: b.root.position.y };
    T.hear(); T.press('KeyC'); G.step(2);
    const r1 = { afloat: m.afloat, stage: m.stage, keys: G.ui.keys.innerHTML, said: T.said.join(' | ') };
    // W: away from the jetty, floating the whole time
    const x0 = b.pos.x; let ys = [], hi = 0; K.add('KeyW');
    for (let i = 0; i < 100; i++) { G.step(1); ys.push(b.root.position.y); hi = Math.max(hi, Math.abs(b.pos.y + 2)); }
    const r2 = { speed: b.speed, moved: x0 - b.pos.x, lo: Math.min(...ys), top: Math.max(...ys), hi, camY: G.camera.position.y };
    // D turns right (the yaw goes down) and the tail slides out a little
    const y0 = b.yaw; K.add('KeyD'); let slip = 0; for (let i = 0; i < 90; i++) { G.step(1); slip = Math.max(slip, Math.abs(b.slip)); }
    const r3 = { turned: y0 - b.yaw, slip }; K.clear();
    // land and walls: drive at them flat out from a few metres away
    const ram = (x, z, yaw, n = 150) => { b.place(x, z, yaw); const hits = []; K.add('KeyW'); for (let i = 0; i < n; i++) { G.step(1); for (const e of b.events) hits.push(e.what); } K.clear(); return { x: b.pos.x, z: b.pos.z, y: b.pos.y, hits: [...new Set(hits)].join(',') }; };
    const shore = ram(410, -860, -Math.PI / 2), causeway = ram(420, -822, 0), island = ram(480, -852, 0), jetty = ram(436, -818, Math.PI / 2);
    G.missions.stop(); G.step(2);
    return { r0, r1, r2, r3, shore, causeway, island, jetty, after: { boats: G.g.missions.active ? 1 : 0 } };
  });
  assert(r.r0.how === 'started' && r.r0.stage === 'board' && r.r0.near < 6.5 && Math.abs(r.r0.heroY - 0.5) < 0.05 && /drive the police boat/.test(r.r0.prompt), `Mission 14 starts on the Prison Island jetty beside the police boat (${r.r0.near.toFixed(1)} m), "Press C to drive the police boat"`);
  assert(r.r0.y === -2 && r.r0.rootY > -2.2 && r.r0.rootY < -1.75, `the boat floats at the water line (WATER_Y = −2, hull at ${r.r0.rootY.toFixed(2)})`);
  assert(r.r1.afloat && r.r1.stage === 'buoys' && /<b>W<\/b> go/.test(r.r1.keys) && !/steer/.test(r.r1.keys) && /Hold W/.test(r.r1.said), 'C gets in: the key bar shows the boat\'s own keys, only W so far, and the Chief says "Hold W to go"');
  assert(r.r2.speed > 8 && r.r2.moved > 9 && r.r2.hi === 0 && r.r2.lo > -2.2 && r.r2.top < -1.75 && r.r2.top - r.r2.lo > 0.02, `W drives it off (${r.r2.speed.toFixed(1)} m/s after 1.7 s) on the flat water, bobbing gently (${r.r2.lo.toFixed(2)}…${r.r2.top.toFixed(2)})`);
  assert(r.r2.camY > 0.5, `the camera follows above the water, not stuck at the waves (${r.r2.camY.toFixed(1)} m)`);
  assert(r.r3.turned > 0.8 && r.r3.slip > 0.5, `D turns it right, a wide turn (${r.r3.turned.toFixed(2)} rad in 1.5 s), and the tail drifts out (${r.r3.slip.toFixed(1)} m/s)`);
  assert(r.shore.x > 396 && r.shore.hits.includes('land') && r.shore.y === -2, `the city's shore stops it, with a bump (x ${r.shore.x.toFixed(1)}, the shore at 394)`);
  assert(r.causeway.z < -806 && /land|wall/.test(r.causeway.hits), `the causeway stops it (z ${r.causeway.z.toFixed(1)}, the causeway from −805)`);
  assert(r.island.z < -833 && r.island.hits.includes('land'), `Prison Island stops it (z ${r.island.z.toFixed(1)}, the island from −832)`);
  assert(r.jetty.x < 445 && r.jetty.hits.includes('wall'), `the jetty stops it (x ${r.jetty.x.toFixed(1)}, the jetty from 446)`);
  await shot('m14_boat.png');

  // ---------------------------------------------------------------- 1. the buoys
  r = await ev(() => {
    const T = window.__m14, G = T.G, s = G.save;
    G.missions.start('m14'); G.step(5); s.coins = 50; G.missions.active._coins0 = 50;
    const m = T.m(), b = m.boat, gates = m.harbour.gates, keys = [];
    T.hear(); G.step(20); T.press('KeyC'); T.queued = 0;
    for (let i = 0; i < gates.length; i++) { T.go(() => gates[i], (d, a) => (Math.abs(a) > 0.6 ? 8 : 16), () => m.gate > i); T.step(); T.step(); keys.push(G.ui.keys.innerHTML); }
    T.K.clear();
    return { stage: m.stage, gate: m.gate, keys, said: T.said.join(' | '), badge: m.badges.buoys, cp: m.checkpoint, saved: s.progress && s.progress.m14 && s.progress.m14.cp, t: m.t };
  });
  assert(r.gate === 5 && r.stage === 'swimmer', `driving between the five buoys with the keys (${r.t.toFixed(0)} s), then the swimmer`);
  assert(/A and D/.test(r.said) && /steer/.test(r.keys[0]) && !/slow down/.test(r.keys[1]) && /slow down/.test(r.keys[2]) && /S slows you down/.test(r.said), 'A/D are taught at the first buoy and S at the third, each added to the key bar');
  assert(r.badge, 'through all five without a bump: the buoy badge is kept');
  assert(r.cp === 'swimmer' && r.saved === 'swimmer', 'the checkpoint "swimmer" is saved');

  // ---------------------------------------------------------------- 2. the swimmer
  r = await ev(() => {
    const T = window.__m14, G = T.G, m = T.m(), b = m.boat, s = m.swimmer, DROP = { x: 309, z: -925 };
    const d0 = Math.hypot(s.pos.x - DROP.x, s.pos.z - DROP.z); T.until(() => false, 90); const d1 = Math.hypot(s.pos.x - DROP.x, s.pos.z - DROP.z);
    const sd = () => Math.hypot(b.pos.x - s.pos.x, b.pos.z - s.pos.z);
    T.go(() => s.pos, (d) => (d < 45 ? 3 : 14), () => sd() < 17); T.stop(); T.hear();
    const far0 = sd(); T.press('KeyF'); const far = m.ring.state; T.until(() => m.ring.state === 'home', 120);
    const miss = { stage: m.stage, home: m.ring.state, said: T.said.join(' | ') };
    T.go(() => s.pos, 2.5, () => sd() < 6.5); T.stop(); G.step(10);
    const prompt = G.ui.promptText; T.press('KeyF'); const near = m.ring.state;
    T.until(() => m.stage === 'drop', 600);
    const aboard = s.actor.seat === b.root;
    T.go(() => DROP, (d) => (d < 20 ? 2.5 : 14), () => m.stage !== 'drop');
    const coins = G.save.coins - 50, landed = { y: +s.actor.pos.y.toFixed(2), seat: !!s.actor.seat };
    T.until(() => m.stage === 'bella', 400);
    return { d0, d1, far0, far, miss, prompt, near, aboard, coins, landed, stage: m.stage, cp: m.checkpoint };
  });
  assert(r.d1 > r.d0 + 0.5, `the swimmer drifts away from the pier (${r.d0.toFixed(1)} → ${r.d1.toFixed(1)} m)`);
  assert(r.far === 'miss' && r.miss.home === 'home' && r.miss.stage === 'swimmer' && /Missed/.test(r.miss.said), `F from ${r.far0.toFixed(0)} m away: the ring falls short and comes back, "Missed! … throw again" (${r.far}, ${r.miss.home}, ${r.miss.said})`);
  assert(/throw the ring/.test(r.prompt) && r.near === 'flying' && r.aboard, `slow and close: "Press F", the ring flies to her, she is pulled in and sits on the boat (${r.prompt}, ${r.near}, ${r.aboard})`);
  assert(r.coins === 3 && r.landed.y === 0.5 && !r.landed.seat && r.stage === 'bella' && r.cp === 'tow', 'back at the pier she hops off (+3 coins), and Bella calls: checkpoint "tow"');
  await shot('m14_swimmer.png');

  // ---------------------------------------------------------------- 3. Bella's tow: too fast snaps the rope, hook on again
  r = await ev(() => {
    const T = window.__m14, G = T.G, m = T.m(), b = m.boat, MOOR = { x: 326, z: -915 };
    const bow = () => m.bella.bow({ set(x, y, z) { this.x = x; this.z = z; return this; } });
    T.go(bow, 9, () => T.bows(m) < 8.5); const fastF = { speed: b.speed }; T.press('KeyF'); fastF.busy = m.tow.busy;
    T.go(bow, 2.5, () => T.bows(m) < 7); T.stop(); G.step(10); T.press('KeyF'); T.until(() => m.stage === 'tow', 60);
    const hooked = m.stage; T.hear();
    // flat out: the rope strains, Bella shouts, and it snaps
    let peak = 0, warn = ''; T.go(() => MOOR, 16, () => { peak = Math.max(peak, b.speed); if (m.strain > 0.5 && !warn) warn = m.hud.objText; return m.stage !== 'tow'; }, 60 * 40);
    const snap = { stage: m.stage, snaps: m.snaps, badge: m.badges.tow, rope: m.tow.state, said: T.said.join(' | '), peak, warn };
    T.go(bow, (d) => (d < 22 ? 2.5 : 10), () => T.bows(m) < 7); T.stop(); G.step(10); T.press('KeyF'); T.until(() => m.stage === 'tow', 60);
    const again = m.stage;
    T.go(() => MOOR, 6, () => m.stage !== 'tow', 60 * 90); const moor = m.stage, coins = G.save.coins - 50;
    T.until(() => m.stage === 'burt', 300);
    return { fastF, hooked, snap, again, moor, coins, wind: m.bella.wind, stage: m.stage, cp: m.checkpoint, bella: Math.hypot(m.bella.pos.x - MOOR.x, m.bella.pos.z - MOOR.z) };
  });
  assert(r.fastF.speed > 6 && !r.fastF.busy, `F while going fast by Bella (${r.fastF.speed.toFixed(1)} m/s) does not throw the hook`);
  assert(r.hooked === 'tow', 'stopped by her bow, F hooks the rope on');
  assert(r.snap.stage === 'bella' && r.snap.snaps === 1 && !r.snap.badge && r.snap.rope !== 'on' && /Too fast/.test(r.snap.warn) && /snapped/.test(r.snap.said) && r.snap.peak < 10.5, `towing flat out (top ${r.snap.peak.toFixed(1)} m/s with a boat on tow): "Too fast!", then the rope snaps`);
  assert(r.again === 'tow', 'back by her bow, F hooks her on again');
  assert(r.moor === 'moor' && r.coins === 6 && r.wind === 1 && r.bella < 5, 'towed home slowly: she ties up at her mooring, the wind is back (+3 coins)');
  assert(r.stage === 'burt' && r.cp === 'burt', 'then the Chief calls in Big Burt: checkpoint "burt"');
  await shot('m14_tow.png');

  // ---------------------------------------------------------------- 4. Big Burt, then home to the jetty
  r = await ev(() => {
    const T = window.__m14, G = T.G, m = T.m(), b = m.boat, u = m.burt, LOOP = { x: 482, z: -882 };
    const a0 = u.a; G.step(60); const lap = { moved: Math.abs(u.a - a0) * 36, r: Math.hypot(u.pos.x - LOOP.x, u.pos.z - LOOP.z), lights: b.lights };
    const sh = G.props.prisonIsland.shark, finn = Math.hypot(sh.position.x - LOOP.x, sh.position.z - LOOP.z);
    T.hear(); const counts = [];
    T.go(() => u.pos, 16, () => { if (m.bumps !== counts[counts.length - 1]) counts.push(m.bumps); if (m.bumps === 2 && !T.slow) { T.slow = true; m.chaseT += 90; } return m.stage !== 'burt'; }, 60 * 120);
    const caught = { stage: m.stage, bumps: m.bumps, said: T.said.join(' | ') };
    T.until(() => u.actor.cuffed, 200); const cuffed = u.actor.cuffed && u.stopped;
    T.go(() => u.pos, (d) => (d < 20 ? 3 : 10), () => m.stage !== 'caught', 60 * 30); const home = m.stage; T.step();
    const corner = m._wp && m._wp.pos.x === 436;
    T.go(() => m._wp.pos, (d) => (d < 20 && !(b.pos.x > 430 && b.pos.z < -842) ? 2.5 : 9), () => b.atDock && Math.abs(b.speed) < 3, 60 * 120); T.stop(); G.step(5);
    const dock = { obj: m.hud.objText, keys: G.ui.keys.innerHTML, burt: Math.hypot(u.pos.x - b.pos.x, u.pos.z - b.pos.z) };
    T.press('KeyC'); G.step(30);
    const p = G.player, out = { stage: m.stage, state: p.state, y: +p.pos.y.toFixed(2), burtY: +u.actor.pos.y.toFixed(2), cuffed: u.actor.cuffed };
    return { lap, finn, counts: counts.join(','), caught, cuffed, home, corner, dock, out };
  });
  assert(r.lap.moved > 7 && Math.abs(r.lap.r - 36) < 1 && r.lap.lights, `Burt zooms round his circuit off Prison Island (${r.lap.moved.toFixed(0)} m in 1 s), and the boat's lights flash`);
  assert(Math.abs(r.finn - 13) < 1, `Finn the shark swims round inside Burt's circuit (${r.finn.toFixed(1)} m from its middle)`);
  assert(r.counts === '0,1,2,3' && r.caught.stage === 'caught' && /Mind my paint/.test(r.caught.said) && /give up/.test(r.caught.said), `three bumps, one at a time (${r.counts}), and Burt gives up`);
  assert(r.cuffed && r.home === 'home', 'cuffs on, and the rope goes on his bow: tow him to the jetty');
  assert(r.corner, 'from the bay the pointer first leads round the corner of Prison Island');
  assert(/hop out/.test(r.dock.obj) && /<b>C<\/b> hop out/.test(r.dock.keys) && r.dock.burt < 16, `at the jetty: "Press C to hop out", C in the key bar, Burt in tow (${r.dock.burt.toFixed(1)} m behind)`);
  assert(r.out.stage === 'handover' && r.out.state !== 'drive' && r.out.y === 0.5 && r.out.burtY === 0.5 && r.out.cuffed, 'C: the hero hops onto the jetty, and Burt too, cuffed, for Guard Gus');
  await shot('m14_burt.png');

  // ---------------------------------------------------------------- the results card and the clean-up
  r = await ev(() => {
    const T = window.__m14, G = T.G, m = T.m(), s = G.save, w = G.world, kit = m.kit, boat = m.boat;
    T.until(() => !!document.querySelector('#sqhud .results.on'), 600);
    const card = document.querySelector('#sqhud .results.on'), text = card ? card.innerText : '', t = m.t;
    G.step(50); G.input.pressed.add('KeyF'); G.step(2);
    const p = G.player, sh = G.props.prisonIsland.shark;
    return { text, t, queued: T.queued, done: !G.missions.active, prog: s.progress && s.progress.m14, sticker: (s.stickers || []).includes('harbourHero'),
      extras: kit.extras.includes(boat), inScene: !!boat.root.parent, ray: Object.prototype.hasOwnProperty.call(w, 'rayDist'), state: p.state, car: p.car === G.car, y: +p.pos.y.toFixed(2),
      shark: Math.hypot(sh.position.x - 428, sh.position.z + 832), shirt: s.shirt };
  });
  assert(/⭐⭐/.test(r.text) && !/⭐⭐⭐/.test(r.text) && /\+26/.test(r.text) && /🛟 ✅/.test(r.text) && /⛵ ❌/.test(r.text) && /Next ⭐: tow Bella home without snapping the rope/.test(r.text), 'the results card: 2 stars (buoys ✅, a snap ❌, a slow catch ❌), +26 coins, and what the next star needs: ' + r.text.replace(/\n/g, ' / '));
  assert(r.done && r.prog && r.prog.done && r.prog.stars === 2 && !r.prog.cp && r.sticker, `F finishes: Mission 14 done with 2 stars and the Harbour Hero sticker (${JSON.stringify(r.prog)})`);
  assert(!r.extras && !r.inScene && !r.ray && r.state !== 'drive' && r.car && r.y >= 0.4, 'clean-up: the boat is gone, the camera is the World\'s own again, the hero stands on land out of the boat');
  assert(Math.abs(r.shark - 9) < 1, 'Finn swims back to his own circle by the jetty');
  assert(r.queued === 0, 'no road car ever queued behind the boat (it never comes within a lane\'s 13 m)');
  assert(r.t > 120 && r.t < 400, `a whole run, driven flat out by the robot, takes ${Math.floor(r.t / 60)}:${String(Math.round(r.t % 60)).padStart(2, '0')}`);

  // ---------------------------------------------------------------- a retry from a checkpoint, the seed, and H
  r = await ev(() => {
    const T = window.__m14, G = T.G, cls = () => G.missions.active.constructor;
    G.missions.start('m14', 'tow'); G.step(5);
    let m = T.m(); const tow = { stage: m.stage, afloat: m.afloat, swimmer: m.swimmer, seed: m.seed, bella: [m.bella.pos.x, m.bella.pos.z] };
    G.missions.start('m14', 'tow'); G.step(5); m = T.m(); const same = m.bella.pos.x === tow.bella[0] && m.bella.pos.z === tow.bella[1];
    cls().seed = 7; G.missions.start('m14', 'tow'); G.step(5); m = T.m(); const other = { seed: m.seed, moved: Math.hypot(m.bella.pos.x - tow.bella[0], m.bella.pos.z - tow.bella[1]) }; cls().seed = null;
    // leaving with H (twice) from out on the water
    G.missions.start('m14', 'burt'); G.step(5); m = T.m(); const boat = m.boat, burt = m.stage, n0 = G.scene.children.length;
    T.press('KeyH'); G.step(2); T.press('KeyH'); G.step(3);
    const p = G.player;
    return { tow, same, other, burt, left: !G.missions.active, state: p.state, y: +p.pos.y.toFixed(1), gone: !boat.root.parent && !G.g.missions.active, ray: Object.prototype.hasOwnProperty.call(G.world, 'rayDist'), fewer: G.scene.children.length < n0 };
  });
  assert(r.tow.stage === 'bella' && r.tow.afloat && r.tow.swimmer === null, 'a retry from "tow" starts in the boat by the pier, with Bella calling');
  assert(r.tow.seed === 1414 && r.same && r.other.seed === 7 && r.other.moved > 3, `?test plays the same harbour (seed 1414, Bella in the same place); another seed moves her (${r.other.moved.toFixed(0)} m)`);
  assert(r.burt === 'burt' && r.left && r.state !== 'drive' && r.y >= 0 && r.gone && !r.ray && r.fewer, 'H twice out on the water leaves: the hero is back on land, the boat and the harbour are gone');
};
