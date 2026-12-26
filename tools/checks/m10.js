// Mission 10, The Big Break-Out: board the police helicopter, a warm-up hoop while Sky Tour is not done (none after it),
// the searchlight (too high = no lock), five fugitives pinned down one after another (a police car or boat makes each
// arrest), Sid picked up from his roof by landing, flown back to the helipad, and a clean finish. Also the Normal fail
// card's retry.   node tools/checks/run.cjs m10
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    window.__m10 = {
      G, m: () => G.missions.active,
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) G.step(1); return !!fn(); },
      press(k) { G.input.pressed.add(k); G.step(1); },
      // hover the helicopter so its searchlight spot (45° forward from the nose) sits on the fugitive, alt metres above
      // them; if a building is in the way, come round from another side
      hover(alt, n) {
        const m = this.m(), h = m.heli, f = m.f;
        for (let i = 0; i < n; i++) {
          const fx = Math.sin(h.yaw), fz = Math.cos(h.yaw), ahead = 1.3 + alt + 0.75;
          h.pos.set(f.pos.x - fx * ahead, f.pos.y + alt, f.pos.z - fz * ahead); h.vel.set(0, 0, 0); h.landed = false;
          G.step(1);
          if (m.stage !== 'hunt') break;
          if (alt < 80 && !m.light.lit(f.pos)) h.yaw += Math.PI / 4;
        }
      },
    };
  });

  let r = await ev(() => {
    const T = window.__m10, G = T.G, p = G.player;
    const how = G.missions.start('m10'); G.setMode('play'); G.step(5);
    const m = T.m(), h = m.heli;
    const r0 = { how, stage: m.stage, enterable: h.enterable, near: Math.hypot(p.pos.x - h.pos.x, p.pos.z - h.pos.z), landed: h.landed, box: document.querySelector('#sqhud .say .txt').textContent };
    const said = [], say = m.say; m.say = function (who, text) { said.push(text); return say.call(this, who, text); };
    G.step(5); T.press('KeyC'); G.step(5);
    const warm = m.stage === 'warmup' && !!m.hoop && m.hoop.g.visible, k = G.input.keys;
    // Sky Tour not done yet: the warm-up hoop, flown with the keys the Chief names
    k.add('Space'); T.until(() => m.wstep >= 1, 600); k.delete('Space');
    k.add('KeyD'); T.until(() => m.wstep >= 2, 600); k.delete('KeyD');
    k.add('KeyW'); T.until(() => m.stage !== 'warmup', 600); k.delete('KeyW'); m.say = say;
    return { ...r0, flying: m.flying, warm, said: said.join(' | '), clock: m.time, after: m.stage, who: m.f && m.f.id, area: !!m.area, caught: m.caught };
  });
  assert(r.how === 'started' && r.stage === 'board' && r.enterable && r.near < 9 && r.landed, `Mission 10 starts by the police helicopter on its pad (${r.stage}, ${r.near.toFixed(1)} m)`);
  assert(/^Pilot \S/.test(r.box) && !r.box.includes('{name}'), `the speech box shows the hero's name, not {name} (${r.box})`);
  assert(r.flying && r.warm, 'C gets in: Sky Tour is not done yet, so first a warm-up hoop by the pad');
  assert(/Space to go up/.test(r.said) && /A or D to turn/.test(r.said) && /W to fly forward/.test(r.said), 'the Chief says how to go up, turn and fly forward: ' + r.said);
  assert(r.after === 'hunt' && r.who === 'rusty' && r.area && r.clock < 0.1, `through the hoop: the Chief calls in Rusty, a search circle shows, and the clock starts only now (${r.clock.toFixed(2)} s)`);

  // too high: no lock; low: the lock fills and the police car comes
  r = await ev(() => {
    const T = window.__m10, m = T.m();
    T.hover(120, 120);
    const high = { lock: m.lock, ok: m.light.ok, obj: m.hud.objText };
    T.hover(25, 40); const lit = m.light.lit(m.f.pos), spotted = m.f.spotted, speed = m.f.speed;
    T.hover(25, 300);
    const f = m.f, got = { stage: m.stage, caught: m.caught, car: f.extra.length === 1 && !f.extra[0].boat, hands: f.actor.pose };
    T.until(() => m.stage === 'hunt' && m.f.id === 'burt', 400);
    return { high, lit, spotted, speed, got, next: m.f.id };
  });
  assert(r.high.lock === 0 && !r.high.ok && /Too high/.test(r.high.obj), 'at 120 m the searchlight is too faint: no lock');
  assert(r.lit && r.spotted && r.speed > 4.5, 'low down the spot finds Rusty, and she runs faster');
  assert(r.got.stage === 'gotcha' && r.got.caught === 1 && r.got.car && r.got.hands === 'handsUp', 'the lock fills: GOTCHA, a police car glides in, hands up');
  assert(r.next === 'burt', 'next: Big Burt');

  // Burt in his boat, Flo in the park, Max in his car
  r = await ev(() => {
    const T = window.__m10, m = T.m(), out = {};
    T.hover(25, 300); out.burt = { caught: m.caught, boat: m.f.extra.length === 1 && m.f.extra[0].boat };
    T.until(() => m.stage === 'hunt', 400); out.flo = m.f.id;
    T.hover(30, 300); out.floCaught = m.caught;
    T.until(() => m.stage === 'hunt', 400); out.max = m.f.id;
    T.hover(30, 300); out.maxCaught = m.caught; out.maxOut = !!m.f.actor && m.f.actor.pose === 'handsUp';
    T.until(() => m.stage === 'hunt', 400); out.sid = m.f.id;
    return out;
  });
  assert(r.burt.caught === 2 && r.burt.boat, 'Burt in the speedboat: the police boat makes the arrest');
  assert(r.flo === 'flo' && r.floCaught === 3, 'Sticky Flo caught in the park');
  assert(r.max === 'max' && r.maxCaught === 4 && r.maxOut, 'Muddy Max: the car stops and Max climbs out with his hands up');
  assert(r.sid === 'sid', 'last: Sly Sid on a rooftop');
  await shot('m10_hunt.png');

  // Sid: light, land on his roof, he climbs in, fly him home
  r = await ev(() => {
    const T = window.__m10, G = T.G, m = T.m(), h = m.heli, s = G.save;
    T.hover(20, 300);
    const pickup = m.stage === 'pickup', ring = !!m.ring;
    h.pos.set(m.f.pos.x + 30, m.roof.y + 20, m.f.pos.z); G.step(3); const farStage = m.stage;
    // land 7 m from Sid, towards the middle of his roof
    const rx = m.roof.x - m.f.pos.x, rz = m.roof.z - m.f.pos.z, rd = Math.hypot(rx, rz), ux = rd > 1 ? rx / rd : 1, uz = rd > 1 ? rz / rd : 0;
    h.pos.set(m.f.pos.x + ux * 7, m.roof.y, m.f.pos.z + uz * 7); h.vel.set(0, 0, 0); h.landed = true; G.step(2);
    const climb = m.stage === 'climb';
    T.until(() => m.stage === 'home', 600);
    const aboard = m.f.actor.root.parent === h.root;
    h.place(-182, 438, Math.PI); G.step(3);
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    T.until(card, 30);
    return { pickup, ring, farStage, climb, aboard, done: finish(), prog: s.progress && s.progress.m10, sticker: (s.stickers || []).includes('skyCop'),
      enterable: h.enterable, light: G.scene.children.filter((o) => o.material && o.material.blending === 2 && o.visible).length, flying: G.player.state === 'drive' };
  });
  assert(r.pickup && r.ring && r.farStage === 'pickup', 'Sid is pinned down on his roof: land in the green ring');
  assert(r.climb && r.aboard, 'landing next to him: Sid climbs aboard');
  assert(r.done && r.prog && r.prog.done && r.sticker, `landing on the helipad finishes the mission with the Sky Cop sticker (${JSON.stringify(r.prog)})`);
  assert(r.light === 0, 'the searchlight is gone afterwards');

  // after Sky Tour there is no warm-up: C goes straight to the hunt
  r = await ev(() => {
    const T = window.__m10, G = T.G; G.save.progress['sq-heli'] = { done: true, stars: 3 };
    G.missions.start('m10'); G.step(3); const m = T.m(), hoop = !!m.hoop; T.press('KeyC'); G.step(5);
    const out = { hoop, stage: m.stage, hoops: G.scene.children.filter((o) => o.children.length === 6 && o.children[0].geometry && o.children[0].geometry.type === 'TorusGeometry').length };
    G.missions.stop(); delete G.save.progress['sq-heli'];
    return out;
  });
  assert(!r.hoop && r.stage === 'hunt' && r.hoops === 0, `after Sky Tour C goes straight to the hunt, with no hoop left in the sky (${r.stage}, ${r.hoops})`);

  // Normal's fail card: F starts again from the pad
  r = await ev(() => {
    const T = window.__m10, G = T.G;
    G.missions.start('m10'); G.step(3);
    const m1 = T.m(); m1._fail(); G.step(60); T.press('KeyF'); G.step(3);
    const m2 = T.m(), out = { fresh: m2 !== m1, stage: m2 && m2.stage };
    G.missions.stop(); G.step(2);
    return out;
  });
  assert(r.fresh && r.stage === 'board', 'after a fail, F starts the break-out again');
};
