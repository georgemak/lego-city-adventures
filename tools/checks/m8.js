// Mission 8, Fire Rescue: call 1's bin and the extinguisher (practice: it waits for the extinguisher and can't be lost,
// and wandering off brings the hero back to the truck); the water cannon (only when parked near a fire, an arc that
// falls, hits that put fires out) and its key bar, which gains keys as they are taught; the tank and the hydrant
// (drains, fills, the hose comes off when the truck drives away); fires that wait for the truck and then grow and
// spread; the ladder rescue ("Rescue first!" as soon as they call, and no hydrant line until they are safe); the
// danger fail, the left-the-truck fail and the retry; night, fireworks and the win; a clean quit; and the cost of ten
// burning fires.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g, K = G.input.keys;
    g.missions.unlockAll = true;
    window.__m8 = {
      G, g,
      m: () => g.missions.active,
      start(cp) { g.missions.start('m8', cp); G.setMode('play'); G.step(5); return this.m(); },
      stepUntil(cond, max = 900) { for (let i = 0; i < max && !cond(); i++) G.step(1); return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      hold(code, n) { for (let i = 0; i < n; i++) { K.add(code); G.step(1); } K.delete(code); G.step(1); },
      stand(x, z) { const p = g.player; p.teleport(p.pos.clone().set(x, 0.5, z)); G.step(20); },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
      // park the truck at this call's stop and wait for the call to begin
      arrive() { const m = this.m(), c = m.call.stop; this.stepUntil(() => m.stage !== 'alarm', 400); m.truck.place(c.x, c.z, c.yaw); G.step(20); return m.stage; },
      // aim the ladder straight at a fire (the arc worked out the way the assist does) and hold F until it is out
      douse(slot, max = 900) {
        const m = this.m(), t = m.truck, v = new g.player.pos.constructor(), w = v.clone();
        let n = 0;
        for (; n < max && slot.burning; n++) {
          t.mouthPos(v); m.fires.centre(slot, w);
          const dx = w.x - v.x, dz = w.z - v.z, d = Math.hypot(dx, dz), h = w.y - v.y, s2 = 26 * 26, disc = s2 * s2 - 19 * (19 * d * d + 2 * h * s2);
          const pitch = disc > 0 ? Math.atan((s2 - Math.sqrt(disc)) / (19 * d)) : 0.6;
          // like the mouse: the nozzle tips first, then the ladder lifts for what the nozzle cannot reach
          const top = (25 * Math.PI) / 180; if (pitch - m.aim.pitch > top) m.aim.pitch = Math.min((70 * Math.PI) / 180, pitch - top);
          m.aim.yaw = Math.atan2(dx, dz) - t.yaw; m.aim.tilt = pitch - m.aim.pitch; t.setAim(m.aim.yaw, m.aim.pitch, m.aim.ext, m.aim.tilt);
          K.add('KeyF'); G.step(1);
        }
        K.delete('KeyF'); G.step(1);
        return n / 60;
      },
      // put out every fire (the tank topped up: this is about aiming, the hydrant has its own test)
      fightAll(max = 3000) { const m = this.m(); let n = 0; while (n < max) { const s = m.fires.slots.find((x) => x.burning); if (!s) break; m.tank.fill(); n += this.douse(s) * 60 + 1; if (m.stage === 'failed') break; } return !m.fires.burning; },
    };
    window.__m8.noTraffic();
  });

  // ---------- call 1: the station, the truck, the extinguisher
  let r = await ev(() => {
    const T = window.__m8, g = T.g; T.kids = g.scene.children.length; T.lights = 0; g.scene.traverse((o) => { if (o.isLight) T.lights++; });
    const m = T.start(), p = g.player, st = g.landmarks.fireStation;
    const first = { stage: m.stage, call: m.call.id, inStation: Math.hypot(p.pos.x - m.truck.pos.x, p.pos.z - m.truck.pos.z) < 8, shirt: p.model.mA.color.getHexString() };
    T.stepUntil(() => m.stage !== 'alarm', 400);
    const doors = st.isOpen, board = m.stage;
    T.stand(m.truck.pos.x + 2.5, m.truck.pos.z); T.press('KeyC'); T.G.step(3);
    const drive = { driving: m.driving, stage: m.stage, siren: m.truck.siren, route: !!m.guide.points };
    const binHp = m.fires.slots[0].hp; T.G.step(120); const waits = m.fires.slots[0].hp === binHp; // 230 m away: no growing yet
    T.arrive(); const fight = m.stage;
    const hp1 = m.fires.slots[0].hp; T.G.step(60 * 20); const parked = m.fires.slots[0].hp === hp1 && m.stage === 'fight'; // 20 s at the hut, still in the truck
    return { first, doors, board, drive, waits, fight, parked, noHose: (() => { T.press('KeyF'); return !m.hoseOn; })() };
  });
  assert(r.first.stage === 'alarm' && r.first.call === 'call1' && r.first.inStation, 'call 1 starts with the alarm in the fire station, next to the truck');
  assert(r.first.shirt === '20242e', 'the hero wears the black firefighter suit');
  assert(r.doors && r.board === 'board', 'the station doors roll up and the hero is told to get in');
  assert(r.drive.driving && r.drive.stage === 'drive' && r.drive.siren && r.drive.route, 'C gets in: siren on, a route to the hot-dog hut');
  assert(r.waits, 'the fire does not grow while the truck is more than 150 m away');
  assert(r.fight === 'fight' && r.noHose, 'parking at the hut starts the fire fight; call 1 has no water cannon');
  assert(r.parked, 'call 1 is practice: parked at the hut, the bin does not grow until the extinguisher is out');
  r = await ev(() => {
    const T = window.__m8, g = T.g, m = T.m(), p = g.player, bin = m.fires.slots[0];
    T.press('KeyC'); T.G.step(30);
    T.stand(m.truck.pos.x + 160, m.truck.pos.z); const back = { stage: m.stage, d: Math.hypot(p.pos.x - m.truck.pos.x, p.pos.z - m.truck.pos.z), said: m.hud.textEl.textContent }; // wandered off
    const ls = m.truck.lockerSpot(p.pos.clone()); T.stand(ls.x, ls.z);
    const prompt = g.ui.promptText; T.press('KeyF'); const has = m.ext.has;
    const b0 = bin.hp; T.G.step(60 * 40); const practice = { grew: bin.hp > b0 + 20, top: bin.hp, stage: m.stage }; bin.hp = b0; // 40 s holding it, not spraying
    T.stand(bin.pos.x - 3.5, bin.pos.z + 1); p.yaw = Math.atan2(bin.pos.x - p.pos.x, bin.pos.z - p.pos.z);
    const hp = bin.hp; let n = 0;
    for (; n < 600 && bin.burning; n++) { T.G.input.keys.add('KeyF'); T.G.step(1); }
    T.G.input.keys.delete('KeyF'); T.G.step(1);
    const out = !bin.burning, secs = n / 60, soot = m.fires.soot.count;
    T.stepUntil(() => m.stage === 'clear', 120); const clear = m.stage;
    T.stepUntil(() => m.call.n === 2, 600);
    return { back, prompt, has, practice, hp, out, secs, soot, clear, next: m.call.id };
  });
  assert(r.back.stage === 'fight' && r.back.d < 6 && r.back.said.includes('fire truck'), `walking 160 m off on call 1 brings the hero back to the truck (${r.back.d.toFixed(1)} m), no fail: "${r.back.said}"`);
  assert(r.prompt.includes('extinguisher') && r.has, 'F at the side locker takes the extinguisher');
  assert(r.practice.grew && r.practice.top < 99 && r.practice.stage === 'fight', `then the bin grows, but stops short of the fail point (${r.practice.top.toFixed(0)} hp after 40 s): call 1 can't be lost`);
  assert(r.out && r.secs < 5, `foam puts out the bin (${r.hp.toFixed(0)} hp in ${r.secs.toFixed(1)} s), a soot mark stays (${r.soot})`);
  assert(r.clear === 'clear' && r.next === 'call2', 'all clear, then call 2 comes in');

  // ---------- call 2: the water cannon
  r = await ev(() => {
    const T = window.__m8, g = T.g, m = T.m(), p = g.player, t = m.truck;
    T.stepUntil(() => m.stage !== 'alarm', 400);
    T.stand(t.pos.x + 3, t.pos.z); T.press('KeyC'); T.G.step(3);
    const c = m.call.stop;
    t.place(c.x - 40, c.z, c.yaw); T.G.step(5); T.press('KeyF'); const farNo = !m.hoseOn;       // too far away
    t.place(c.x, c.z, c.yaw); t.vel.set(6, 0, 0); t.speed = 6; T.G.step(1); T.press('KeyF'); const movingNo = !m.hoseOn; // still rolling
    T.stepUntil(() => t.stopped && m.stage === 'fight', 200);
    const prompt = g.ui.promptText; T.press('KeyF'); T.G.step(60);
    const on = { hose: m.hoseOn, state: p.state, onLadder: p.pos.y > 3, keys: m.hud.keysEl.textContent };
    // the stream falls in an arc: a drop shot level comes down on the road
    m.aim.pitch = 0; m.aim.tilt = 0; t.setAim(m.aim.yaw, 0, 0, 0); T.G.step(60);
    const tank0 = m.tank.level; T.hold('KeyF', 30); const fell = [...Array(300).keys()].some((i) => m.cannon.life[i] > 0 && m.cannon.v[i * 3 + 1] < -3);
    const used = tank0 - m.tank.level;
    const eng = m.fires.byId('engine'), hp0 = eng.hp, secs = T.douse(eng);
    return { farNo, movingNo, prompt, on, fell, used, hp0, secs, out: !eng.burning };
  });
  assert(r.farNo && r.movingNo, 'no water cannon too far from a fire or while the truck rolls');
  assert(r.prompt.includes('water cannon') && r.on.hose && r.on.state === 'hose' && r.on.onLadder, 'parked by the fire, F starts hose mode and the hero rides up the ladder');
  assert(r.on.keys.includes('aim') && r.on.keys.includes('spray') && !r.on.keys.includes('ladder') && !r.on.keys.includes('longer') && !r.on.keys.includes('shorter'), `call 2's key bar shows only aiming and spraying (${r.on.keys})`);
  assert(r.fell, 'the water falls with gravity');
  assert(Math.abs(r.used - 2.5) < 0.6, `spraying uses the tank (${r.used.toFixed(1)} in half a second)`);
  assert(r.out && r.secs < 7, `water on the burning car puts it out (${r.hp0.toFixed(0)} hp in ${r.secs.toFixed(1)} s)`);
  r = await ev(() => {
    const T = window.__m8, m = T.m(); T.fightAll(); T.stepUntil(() => m.stage === 'clear', 200);
    T.press('KeyC'); const back = T.m().driving;
    T.stepUntil(() => m.call.n === 3, 600);
    return { back, call: m.call.id };
  });
  assert(r.back && r.call === 'call3', 'C goes back to driving; call 2 cleared, on to call 3');

  // ---------- spreading (call 3: the kitchen windows are linked)
  r = await ev(() => {
    const T = window.__m8, m = T.m(), f = m.fires, w1 = f.byId('win1'), w2 = f.byId('win2');
    T.arrive();
    const hp = w1.hp; T.G.step(60); const grows = w1.hp > hp;
    w1.hp = 100; const lit = w2.burning; T.G.step(Math.round(60 * (m.L.spreadAfter - 1))); const early = w2.burning;
    T.G.step(150); const spread = w2.burning, at = w2.hp;
    return { grows, lit, early, spread, at, count: m.spreads[2] };
  });
  assert(r.grows, 'with the truck there, the fire grows');
  assert(!r.lit && !r.early && r.spread && r.at >= 29 && r.count === 1, `a window left at full size lights its linked neighbour at 30 hp (spreads counted: ${r.count})`);
  r = await ev(() => {
    const T = window.__m8, m = T.m();
    T.press('KeyF'); T.G.step(30); const keys = m.hud.keysEl.textContent; const ok = T.fightAll(); T.stepUntil(() => m.stage === 'clear', 200);
    return { ok, stage: m.stage, keys };
  });
  assert(r.keys.includes('ladder') && r.keys.includes('longer') && !r.keys.includes('shorter'), 'call 3 adds the ladder keys (W/S, Space) to the key bar');
  assert(r.ok && r.stage === 'clear', 'the ladder and the water cannon put out the kitchen and the rocket');

  // ---------- call 4: hydrant and the ladder rescue
  r = await ev(() => {
    const T = window.__m8, g = T.g, m = T.m(), t = m.truck, p = g.player;
    T.press('KeyC'); T.stepUntil(() => m.call.n === 4, 600);
    const say = m.say; T.said = []; m.say = function (w, text, now) { T.said.push({ text, saved: !!m.rescue && m.rescue.saved }); return say.call(this, w, text, now); };
    T.arrive();
    const R = m.rescue, help = { calling: R.calling, obj: m.objText, wp: !!g.ui.waypoint && g.ui.waypoint.pos === R.pos, fires: m.fires.burning };
    const low = m.tank.low, glow = m.hydrants.list.some((h) => h.glow.visible);
    const h = m.hydrants.list[0];
    T.press('KeyC'); T.G.step(30);
    T.stand(h.x + 0.8, h.z + 0.8); const prompt = g.ui.promptText; T.press('KeyF');
    const hose = m.hoseLine.on, l0 = m.tank.level; T.G.step(60); const filled = m.tank.level - l0;
    // drive away: the hose comes off
    T.stand(t.pos.x + 2.6, t.pos.z); T.press('KeyC'); T.hold('KeyW', 40); const off = !m.hoseLine.on && !m.filling;
    const c = m.call.stop; t.place(c.x, c.z, c.yaw); T.G.step(20);
    return { help, low, glow, prompt, hose, filled, off };
  });
  assert(r.help.calling && r.help.fires > 0 && r.help.obj.includes('Rescue first') && r.help.wp, `the worker calls as the truck arrives: "${r.help.obj}" and the pointer is on them, with ${r.help.fires} fires still burning`);
  assert(r.low && r.glow, 'call 4 starts with a low tank and the hydrants glow blue');
  assert(r.prompt.includes('fill') && r.hose && Math.abs(r.filled - 25) < 3, `F at the hydrant connects the hose and fills the tank (+${r.filled.toFixed(1)} a second)`);
  assert(r.off, 'driving off pulls the hose off');
  r = await ev(() => {
    const T = window.__m8, g = T.g, m = T.m(), t = m.truck, R = m.rescue, p = g.player;
    m.tank.fill(); T.press('KeyF'); T.G.step(20);
    const hose = { obj: m.objText, keys: m.hud.keysEl.textContent };
    T.fightAll();
    const calling = R.calling, waiting = R.state;
    // swing the basket to the window
    const s = R.spot(p.pos.clone()), o = t.turntablePos(p.pos.clone());
    const dx = s.x - o.x, dz = s.z - o.z, dh = s.y - o.y, hd = Math.hypot(dx, dz);
    m.aim.yaw = Math.atan2(dx, dz) - t.yaw; m.aim.pitch = Math.atan2(dh, hd); m.aim.ext = Math.max(0, Math.hypot(hd, dh) - 5.2); t.setAim(m.aim.yaw, m.aim.pitch, m.aim.ext);
    T.stepUntil(() => R.near(t.tipPos(p.pos.clone())), 600);
    const near = R.near(t.tipPos(p.pos.clone())), prompt = g.ui.promptText;
    T.hold('KeyF', 60); const half = R.state; T.hold('KeyF', 80); const riding = R.state, keys = m.hud.keysEl.textContent;
    m.aim.pitch = 0; m.aim.ext = 0; t.setAim(m.aim.yaw, 0, 0);
    T.stepUntil(() => R.saved, 900);
    const time = m.rescueTimes[3], wpGone = !g.ui.waypoint;
    T.stepUntil(() => m.stage === 'clear', 200);
    delete m.say; const early = T.said.filter((s) => !s.saved && s.text.includes('blue hydrant')).length, radio = T.said.slice(0, 3).map((s) => s.text).join(' / ');
    return { hose, calling, waiting, near, prompt, half, riding, keys, saved: R.saved, time, wpGone, stage: m.stage, early, radio };
  });
  assert(r.early === 0 && r.radio.includes('window'), `call 4 gives one instruction: no hydrant line until the worker is safe (${r.radio})`);
  assert(r.hose.obj.includes('basket') && !r.hose.keys.includes('shorter'), `in hose mode: "${r.hose.obj}", and no Shift on the key bar yet`);
  assert(r.calling && r.waiting === 'waiting', 'the worker calls for help from the window');
  assert(r.near && r.prompt.includes('Hold') && r.half === 'waiting' && r.riding === 'riding', 'with the basket at the window, holding F for 2 s helps them in');
  assert(r.keys.includes('shorter'), 'once they ride the basket, Shift joins the key bar for the way down');
  assert(r.saved && r.time > 0 && r.stage === 'clear' && r.wpGone, `lowering the ladder brings them down safe (rescue took ${r.time && r.time.toFixed(1)} s); the pointer goes`);

  // ---------- the danger fail and the retry
  r = await ev(() => {
    const T = window.__m8, m = T.m();
    m.begin('call3'); T.arrive();
    T.press('KeyC'); T.G.step(30); T.stand(m.truck.pos.x + 160, m.truck.pos.z); const left = m.stage === 'failed' && m.hud.cardEl.textContent.includes('fire truck');
    m.begin('call3'); T.arrive();
    for (const s of m.fires.slots) m.fires.light(s, 100), (s.hp = 100);
    const meter = m.fires.danger; T.stepUntil(() => m.stage === 'failed', 60 * 12);
    const failed = m.stage, card = m.hud.cardEl.textContent;
    m.tank.level = 3; T.G.step(40); T.press('KeyF');
    return { left, meter, failed, card, retry: m.stage, call: m.call.id, tank: m.tank.level === m.tank.max, slots: m.fires.slots.map((s) => s.hp) };
  });
  assert(r.left, 'from call 2 on, walking 160 m off still fails: "Don\'t forget your fire truck!"');
  assert(r.meter >= 0.999 && r.failed === 'failed' && r.card.includes('too big'), 'danger at 100% for too long: "The fire got too big!"');
  assert(r.retry === 'alarm' && r.call === 'call3' && r.tank, 'F retries the same call with a full tank');

  // ---------- call 5: night, the cat, the fireworks and the win
  r = await ev(() => {
    const T = window.__m8, g = T.g, m = T.m(), t = m.truck, p = g.player;
    m.begin('call5'); T.G.step(400);
    const night = g.sky.tod > 0.6;
    T.arrive(); T.press('KeyF'); T.G.step(30); T.fightAll();
    const R = m.rescue, s = R.spot(p.pos.clone()), o = t.turntablePos(p.pos.clone()), dx = s.x - o.x, dz = s.z - o.z, dh = s.y - o.y, hd = Math.hypot(dx, dz);
    m.aim.yaw = Math.atan2(dx, dz) - t.yaw; m.aim.pitch = Math.atan2(dh, hd); m.aim.ext = Math.max(0, Math.hypot(hd, dh) - 5.2); t.setAim(m.aim.yaw, m.aim.pitch, m.aim.ext);
    T.stepUntil(() => R.near(t.tipPos(p.pos.clone())), 600); T.hold('KeyF', 140);
    m.aim.pitch = 0; m.aim.ext = 0; t.setAim(m.aim.yaw, 0, 0); T.stepUntil(() => R.saved, 900);
    T.stepUntil(() => m.stage === 'fireworks', 400); const fw = m.stage;
    T.stepUntil(() => m.stage === 'finale', 900); const home = Math.hypot(p.pos.x - (-221.4), p.pos.z - 80.5) < 8;
    T.stepUntil(() => m.stage === 'results', 900); T.G.step(70);
    const card = m.hud.cardEl.textContent, stars = m.stars, coins = m.coins;
    T.press('KeyF');
    const save = g.save;
    return { night, cat: R.saved, fw, home, card, stars, coins, done: !g.missions.active && save.progress.m8 && save.progress.m8.done, sticker: (save.stickers || []).includes('goldenHelmet') };
  });
  assert(r.night, 'call 5 happens at night');
  assert(r.cat && r.fw === 'fireworks', 'the cat comes down the ladder; with the last fire out the fireworks start');
  assert(r.home && r.card.includes('Golden Helmet'), 'back at the station the Captain rings the bell, then the results');
  assert(r.done && r.sticker && r.coins === 25 + 5 * r.stars, `the win saves the mission, ${r.stars} stars, ${r.coins} coins and the Golden Helmet sticker`);

  // ---------- quitting mid-call leaves nothing behind
  r = await ev(() => {
    const T = window.__m8, g = T.g;
    const m = T.start('call4'); T.arrive(); T.press('KeyF'); T.G.step(30); T.G.input.keys.add('KeyF'); T.G.step(30); T.G.input.keys.delete('KeyF');
    const busy = { water: m.cannon.alive, fires: m.fires.flames.count };
    T.press('KeyH'); T.press('KeyH'); T.G.step(5);
    let lights = 0; g.scene.traverse((o) => { if (o.isLight) lights++; });
    const p = g.player;
    return { busy, active: !!g.missions.active, kids: g.scene.children.length - T.kids, lights: lights - T.lights, state: p.state, car: p.car === g.car, hud: !!document.getElementById('m8hud'), sky: !Object.prototype.hasOwnProperty.call(g.sky, 'update'), carHook: !g.car.update.on };
  });
  assert(r.busy.water > 0 && r.busy.fires > 0 && !r.active, 'H quits in the middle of a call');
  assert(r.kids === 0 && r.lights === 0 && !r.hud && r.car && r.state !== 'hose' && r.sky, `nothing is left behind: fires, water, hose, people, lights, HUD (${r.kids} extra objects)`);

  // ---------- the cost of ten burning fires
  r = await ev(() => {
    const T = window.__m8, G = T.G, g = T.g;
    const m = T.start('call5'); T.arrive();
    const R = window.__render || G.renderer.render.bind(G.renderer);
    m.fires.clear(); G.step(2); R(g.scene, g.camera); const base = G.renderer.info.render.calls;
    for (let k = 0; k < 10; k++) m.fires.add({ id: 'p' + k, pos: { x: -20 + k * 5, y: 1.5, z: 895 }, hp: 100 });
    G.step(2); R(g.scene, g.camera); const calls = G.renderer.info.render.calls - base;
    const t0 = performance.now(); G.step(60); const ms = (performance.now() - t0) / 60;
    T.press('KeyH');
    return { calls, ms };
  });
  assert(r.calls < 20, `ten burning fires add ${r.calls} draw calls (under 20)`);
  assert(r.ms < 33, `a game step with ten fires takes ${r.ms.toFixed(1)} ms`);
  await shot('m8-end.png');
};
