// Mission 5, The Great Escape: Raven on the bike and the van on its way (red lights too); the hook zone, and hooking
// the van at a red light; too late at the prison road; the hook, the snapped chain, ripping the door off and Rusty's
// leap; what a police car sees, the spot meter and the chase; the cones on the minimap; caught and the retry; the
// garage door, the win; a clean quit; hiding and losing the police; the chain snapping at corners and when the brake
// comes too late; Normal, and Helper mode after two fails.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g, K = G.input.keys;
    window.__m5 = {
      G, g, ax: (k) => -378 + k * 84, sz: (k) => -882 + k * 84,
      m: () => g.missions.active,
      start(cp) { g.missions.start('m5', cp); G.setMode('play'); G.step(5); return this.m(); },
      stepUntil(cond, max = 900, each) { for (let i = 0; i < max && !cond(); i++) { if (each) each(); G.step(1); } return !!cond(); },
      press(code) { G.input.pressed.add(code); G.step(1); },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
      // the van on avenue 6 going north (the route's long straight), z: where; the bike `back` m behind its back door
      line(z, back, v = 13) {
        const m = this.m(), x = this.ax(6) + 4.6, s = m.vanPath.project(x, z).s, at = m.vanPath.at(s);
        m.van.place(at.x, at.z, Math.PI); m.van.follow(m.vanPath, { s, cruise: m.T.van }); m.van.speed = v; m.van.vel.set(0, 0, -v);
        m.bike.place(at.x, at.z + 2.7 + back, Math.PI); m.bike.vel.set(0, 0, -v); m.bike.speed = v;
        m.queue.length = 0; m.sayT = 0;
      },
      // ride on with the throttle open and the avenues green
      ride(n, key = 'KeyW') { for (let i = 0; i < n; i++) { g.props.phase = 1; K.add(key); G.step(1); } K.clear(); },
      // the whole rescue: hook, brake, Rusty on the pillion; returns when the escape starts
      rescue() {
        const m = this.m(); this.noTraffic(); this.line(this.sz(11) - 10, 6);
        this.stepUntil(() => m.stage === 'hook', 60, () => { g.props.phase = 1; K.add('KeyW'); });
        G.input.pressed.add('KeyF'); this.ride(1);
        this.stepUntil(() => m.stage === 'yank', 60, () => { g.props.phase = 1; K.add('KeyW'); }); K.clear();
        this.stepUntil(() => m.stage !== 'yank', 30, () => K.add('KeyS')); K.clear();
        this.stepUntil(() => m.stage === 'escape', 400);
        return m;
      },
    };
    window.__m5.noTraffic();
  });

  // ---------- on the bike, the van on its way
  let r = await ev(() => {
    const T = window.__m5, g = T.g, G = T.G, p = g.player;
    T.kids = g.scene.children.length; T.heads = p.model.head.children.length;
    g.save.progress = {}; g.missions.unlockAll = false;
    const locked = g.missions.start('m5');
    g.missions.complete('m4', { stars: 1 }); G.openSelect('pause'); G.step(1);
    const tile = document.querySelector('#select .tile[data-id="m5"]'), open = tile && !tile.classList.contains('locked');
    tile.click(); G.step(5); G.setMode('play'); g.missions.unlockAll = true;
    const m = T.m(), b = m.bike;
    return {
      locked, open, id: m && m.meta.id, stage: m.stage, cp: m.cp, riding: m.riding, onBike: p.car === b, shirt: p.model.mA.color.getHexString(),
      helmet: p.model.head.children.length - T.heads, cap: p.model.head.children[1].visible, far: Math.hypot(b.pos.x - m.van.pos.x, b.pos.z - m.van.pos.z), vanS: m.van.s, level: m.level, doorOn: m.van.model.parts.panel.visible,
    };
  });
  assert(r.locked === 'locked' && r.open && r.id === 'm5', 'The Great Escape stays locked until Prisoner Transport is done, then starts from the select screen');
  assert(r.stage === 'call' && r.cp === 'start' && r.riding && r.onBike && r.shirt === '20242e' && r.helmet >= 3 && !r.cap, 'the hero is Raven (dark suit, helmet) on the motorbike');
  assert(r.far > 300 && r.vanS < 1 && r.doorOn && r.level === 'easy', 'the van sets off from the station with its back door on, ' + Math.round(r.far) + ' m away; Easy by default');
  r = await ev(() => {
    const T = window.__m5, m = T.m(), b = T.g.landmarks.policeStation.barrier; let opened = false, maxOff = 0;
    T.noTraffic();
    for (let i = 0; i < 1200; i++) { T.G.step(1); opened = opened || b.k === 1; if (m.van.s > 30) maxOff = Math.max(maxOff, m.vanPath.project(m.van.pos.x, m.van.pos.z, m.van.s).d); }
    return { opened, s: m.van.s, maxOff, x: m.van.pos.x, stage: m.stage };
  });
  assert(r.opened && r.s > 80 && r.x > -130, 'the van drives out through the barrier and along the route (' + Math.round(r.s) + ' m in 20 s)');
  assert(r.maxOff < 1.5, 'it keeps to its lane (at most ' + r.maxOff.toFixed(2) + ' m off)');
  r = await ev(() => {
    const T = window.__m5, m = T.m(), g = T.g, G = T.G, v = m.van, x = T.ax(6) + 4.6, z0 = T.sz(11);
    T.noTraffic(); m.bike.place(T.ax(6) - 30, T.sz(11) + 120, 0);
    const s = m.vanPath.project(x, z0 + 60).s, at = m.vanPath.at(s);
    v.place(at.x, at.z, Math.PI); v.follow(m.vanPath, { s, cruise: m.T.van }); v.speed = 13; v.vel.set(0, 0, -13);
    for (let i = 0; i < 360; i++) { g.props.phase = 9; G.step(1); } // avenues red
    const stop = { speed: v.speed, gap: v.pos.z - z0 };
    for (let i = 0; i < 240; i++) { g.props.phase = 1; G.step(1); } // green
    return { stop, past: z0 - v.pos.z, stage: m.stage };
  });
  assert(r.stop.speed < 0.3 && r.stop.gap > 6 && r.stop.gap < 16, 'the van stops at a red light (' + r.stop.gap.toFixed(1) + ' m before the crossing\'s middle)');
  assert(r.past > 15, 'and drives on when it turns green');

  // ---------- at a red light: the hook zone on the road behind the van, and the hook works on the stopped van
  r = await ev(() => {
    const T = window.__m5, m = T.m(), g = T.g, G = T.G, v = m.van, b = m.bike, z = m.zone, red = (n) => { for (let i = 0; i < n; i++) { g.props.phase = 9; G.step(1); } };
    T.noTraffic(); T.line(T.sz(11) + 60, 30); red(360);
    b.place(v.pos.x, v.pos.z + 2.7 + 14, v.yaw); red(20);
    const far = { stage: m.stage, on: z.visible, color: z.material.color.getHexString(), back: Math.hypot(z.position.x - v.pos.x, z.position.z - v.pos.z) };
    b.place(v.pos.x, v.pos.z + 2.7 + 6, v.yaw); red(20);
    const near = { stage: m.stage, van: v.speed, bike: b.speed, color: z.material.color.getHexString(), prompt: g.ui.promptText };
    G.input.pressed.add('KeyF'); red(1); T.stepUntil(() => m.stage === 'yank', 60, () => { g.props.phase = 9; });
    const yank = { stage: m.stage, on: z.visible };
    T.stepUntil(() => m.stage !== 'yank', 30, () => { g.props.phase = 9; G.input.keys.add('KeyS'); }); G.input.keys.clear();
    const rip = m.stage; T.start();
    const M = T.m(); return { far, near, yank, rip, again: M.stage, door: M.van.model.parts.panel.visible && !M.loose };
  });
  assert((r.far.stage === 'catch' || r.far.stage === 'call') && r.far.on && r.far.color === 'ffe14d' && Math.abs(r.far.back - 9.2) < 0.1, 'a yellow ring on the road ' + r.far.back.toFixed(1) + ' m behind the van shows where the hook can catch');
  assert(r.near.stage === 'hook' && r.near.van < 0.1 && r.near.bike < 0.5 && r.near.color === '35e06a' && r.near.prompt.includes('hook'), 'waiting in it behind the van at a red light, the ring turns green: press F');
  assert(r.yank.stage === 'yank' && !r.yank.on && r.rip === 'jump', 'F hooks the stopped van (the ring goes), S rips the door off');
  assert(r.again === 'call' && r.door, 'and a fresh start puts the door back on');

  // ---------- too late
  r = await ev(() => {
    const T = window.__m5, m = T.m(), v = m.van, s = m.sLate - 30, at = m.vanPath.at(s);
    T.noTraffic(); v.place(at.x, at.z, Math.atan2(at.dx, at.dz)); v.follow(m.vanPath, { s, cruise: m.T.van });
    T.stepUntil(() => m.stage === 'failed', 600, () => { T.g.props.phase = 1; });
    const failed = m.stage, card = m.hud.root.textContent;
    T.G.step(45); T.press('KeyF'); T.G.step(3);
    return { failed, card, stage: m.stage, cp: m.cp, s: m.van.s, riding: m.riding };
  });
  assert(r.failed === 'failed' && r.card.includes('Too late!') && r.card.includes('red lights'), 'the van reaching the prison road fails: "Too late!"');
  assert(r.stage === 'call' && r.cp === 'start' && r.s < 1 && r.riding, 'F tries again from the start');

  // ---------- the hook: a miss, a snapped chain, then the door comes off
  r = await ev(() => {
    const T = window.__m5, m = T.m();
    T.noTraffic(); T.line(T.sz(11) - 10, 20); T.ride(5);
    const far = { stage: m.stage }; T.press('KeyF'); far.thrown = m.chain.busy; far.still = m.stage;
    T.line(T.sz(11) - 10, 6);
    T.stepUntil(() => m.stage === 'hook', 60, () => { T.g.props.phase = 1; T.G.input.keys.add('KeyW'); }); T.ride(2);
    const hook = { stage: m.stage, prompt: T.g.ui.promptText, back: m._behind().back };
    T.G.input.pressed.add('KeyF'); T.ride(1); hook.thrown = m.stage;
    T.stepUntil(() => m.stage === 'yank', 60, () => { T.g.props.phase = 1; T.G.input.keys.add('KeyW'); }); T.G.input.keys.clear(); T.G.step(1);
    hook.on = m.chain.attached; hook.alert = m.van.cruise; hook.pull = m.hud.root.textContent.includes('PULL');
    // drop 15 m behind: the chain snaps
    const v = m.van, b = m.bike; b.place(v.pos.x, v.pos.z + 2.7 + 16, v.yaw); b.vel.copy(v.vel); b.speed = v.speed; T.G.step(2);
    const snap = { stage: m.stage, chain: m.chain.state }; T.G.step(40); snap.home = m.chain.state;
    return { far, hook, snap };
  });
  assert(r.far.stage === 'catch' && r.far.still === 'catch', 'far behind the van the hook is not ready yet (stage ' + r.far.still + ')');
  assert(r.hook.stage === 'hook' && r.hook.prompt.includes('hook') && r.hook.thrown === 'throw', 'right behind the van (' + r.hook.back.toFixed(1) + ' m) F throws the hook');
  assert(r.hook.on && r.hook.pull && r.hook.alert === 16, 'the hook grabs the back door, PULL! shows, and the van speeds up');
  assert(r.snap.stage === 'catch' && r.snap.chain === 'back' && r.snap.home === 'home', 'falling 15 m behind snaps the chain and the hook flies home');
  r = await ev(() => {
    const T = window.__m5, m = T.m(), G = T.G;
    T.noTraffic(); m.alertT = 0; T.line(T.sz(11) - 10, 6);
    T.stepUntil(() => m.stage === 'hook', 60, () => { T.g.props.phase = 1; G.input.keys.add('KeyW'); });
    G.input.pressed.add('KeyF'); T.ride(1);
    T.stepUntil(() => m.stage === 'yank', 60, () => { T.g.props.phase = 1; G.input.keys.add('KeyW'); }); G.input.keys.clear();
    const t0 = m.st; T.stepUntil(() => m.stage !== 'yank', 30, () => G.input.keys.add('KeyS')); G.input.keys.clear();
    const rip = { stage: m.stage, loose: !!m.loose && !!m.loose.pivot.parent, van: m.van.stopped, t: m.st + t0 };
    const R = m.rusty; let high = 0, base = null;
    T.stepUntil(() => m.stage === 'escape', 400, () => { if (m.leap) { base = base ?? R.pos.y; high = Math.max(high, R.pos.y - base); } });
    T.G.step(60);
    return { rip, stage: m.stage, cp: m.cp, seat: !!R.seat, high, door: m.loose && m.loose.rest, cops: m.police && m.police.cops.length, grace: m.graceT, officer: m.officer.visible };
  });
  assert(r.rip.stage === 'jump' && r.rip.loose && r.rip.van, 'S rips the door off and the van stops');
  assert(r.stage === 'escape' && r.cp === 'rescued' && r.seat && r.high > 1.5, 'Rusty leaps (' + r.high.toFixed(1) + ' m high) onto the pillion, the escape begins');
  assert(r.door && r.officer && r.cops === 4 && r.grace > 6, 'the door lies on the road, the officer shouts, 3 patrols + 1 from the station, 8 s head start');
  await shot('m5_escape.png');

  // ---------- what the police see, the spot meter, the chase, the cones on the map
  r = await ev(() => {
    const T = window.__m5, m = T.m(), P = m.police, cop = P.cops[0], c = cop.car, half = P.tune.half, len = P.tune.len;
    const at = (a, d) => ({ x: c.pos.x + Math.sin(c.yaw + a) * d, y: 0, z: c.pos.z + Math.cos(c.yaw + a) * d });
    // a point in the cone that a wall hides
    let walled = null;
    for (let d = 10; d < len - 2 && !walled; d += 2) for (let a = -half * 0.95; a <= half * 0.95 && !walled; a += half * 0.1) if (!P.sees(cop, at(a, d))) walled = { a, d };
    const behind = at(Math.PI, 12);
    return {
      ahead: P.sees(cop, at(0, 15)), far: P.sees(cop, at(0, len + 5)), side: P.sees(cop, at(half + 0.25, 15)), behind: P.sees(cop, behind), clearBehind: P.inSight(cop, behind),
      walled: walled && { ...walled, ray: (() => { const p = at(walled.a, walled.d); return P._clear(c, p, walled.d, p.x - c.pos.x, p.z - c.pos.z); })() },
    };
  });
  assert(r.ahead && !r.far && !r.side, 'a police car sees the bike in its cone, not past its end or outside its edge');
  assert(!r.behind && r.clearBehind, 'nor behind it, though nothing is in between there');
  assert(r.walled && r.walled.ray === false, 'a building hides the bike inside the cone' + (r.walled ? ' (' + r.walled.d + ' m ahead)' : ''));
  r = await ev(() => {
    const T = window.__m5, m = T.m(), g = T.g, P = m.police, cop = P.cops[0], c = cop.car, b = m.bike;
    m.graceT = 0; b.frozen = true; let t = 0, sus = false, q = false;
    T.stepUntil(() => cop.state === 'chase', 300, () => {
      b.place(c.pos.x + Math.sin(c.yaw) * 18, c.pos.z + Math.cos(c.yaw) * 18, c.yaw); t += 1 / 60;
      sus = sus || cop.state === 'suspicious'; q = q || (cop.mark.visible && cop.mark.material.map === P.tex.q);
    });
    T.G.step(1);
    const ex = cop.mark.visible && cop.mark.material.map === P.tex.x, eye = m.hud.root.textContent.includes('CHASE');
    // the minimap's cones: each points where its car looks, in its state's colour
    const H = m.hud, ctx = H.mctx, ui = g.ui, px = (x, y) => Array.from(ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data);
    H.mapT = 0; T.G.step(1);
    const cones = P.cones(), out = [];
    for (const k of cones) {
      const L = Math.max(10, k.len * ui.ms) * 0.7, x = ui.mx(k.x), y = ui.mz(k.z);
      out.push({ state: k.state, yaw: Math.abs(k.yaw - P.cops[out.length].car.yaw) < 1e-9, front: px(x + Math.sin(k.yaw) * L, y + Math.cos(k.yaw) * L), back: px(x - Math.sin(k.yaw) * L, y - Math.cos(k.yaw) * L), world: P.cops[out.length].cone.rotation.y === P.cops[out.length].car.yaw, wc: P.cops[out.length].cone.material.color.getHexString() });
    }
    b.frozen = false;
    return { t, sus, q, ex, eye, state: cop.state, spotted: P.spotted, flash: c.flash, cones: out };
  });
  assert(r.sus && r.q && r.state === 'chase' && r.t > 1.4 && r.t < 2.6, 'in the cone the "?" shows and the spot meter fills, then the chase starts (' + r.t.toFixed(1) + ' s)');
  assert(r.ex && r.eye && r.spotted === 1, 'a chasing car shows "!" and the HUD says CHASE');
  const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const near = (p, c) => p[3] > 40 && Math.abs(p[0] - c[0]) < 60 && Math.abs(p[1] - c[1]) < 60 && Math.abs(p[2] - c[2]) < 60;
  const conesOk = r.cones.every((k) => k.yaw && k.world && near(k.front, hex(k.state === 'chase' ? '#ff3030' : k.state === 'suspicious' ? '#ff8a1f' : '#ffd21f')) && !near(k.back, hex(k.state === 'chase' ? '#ff3030' : '#ffd21f')));
  assert(conesOk, 'on the minimap every police car has a triangle ahead of it (not behind) in its colour: ' + r.cones.map((k) => k.state + ' ' + k.front.slice(0, 3).join('/')).join(', '));
  assert(r.cones[0].state === 'chase' && r.cones[0].wc === 'ff3030' && r.cones.slice(1).every((k) => k.state === 'chase' || k.wc === 'ffd21f'), 'the cones on the road are red for the chasing car, yellow for the others');

  // ---------- caught: two bumps from a chasing car, then back at the van with a head start
  r = await ev(() => {
    const T = window.__m5, m = T.m(), P = m.police, cop = P.cops[0], c = cop.car, b = m.bike;
    const bump = () => { c.stun = 0; c.place(b.pos.x - Math.sin(b.yaw) * 2.2, b.pos.z - Math.cos(b.yaw) * 2.2, b.yaw); T.G.step(1); };
    bump(); const one = { bumps: P.bumps.length, stage: m.stage, caught: P.caught };
    T.G.step(60); bump();
    const two = { stage: m.stage, card: m.hud.root.textContent };
    T.G.step(45); T.press('KeyF'); T.G.step(3);
    const R = m.rescue, bk = m.bike.pos;
    return { one, two, stage: m.stage, cp: m.cp, grace: m.graceT, seat: !!m.rusty.seat, at: Math.hypot(bk.x - R.bike.x, bk.z - R.bike.z), chasing: m.police.chasing, cops: m.police.cops.length };
  });
  assert(r.one.bumps === 1 && r.one.stage === 'escape' && !r.one.caught, 'one bump from a chasing car: the bike wobbles, not caught yet (Easy)');
  assert(r.two.stage === 'failed' && r.two.card.includes('Caught!') && r.two.card.includes('triangles'), 'a second bump within 5 s: "Caught!"');
  assert(r.stage === 'escape' && r.cp === 'rescued' && r.grace > 7.8 && r.seat && r.at < 1 && r.chasing === 0 && r.cops === 4, 'F tries again at the van, Rusty on the pillion, with an 8 s head start');

  // ---------- the garage door, and riding in
  r = await ev(() => {
    const T = window.__m5, m = T.m(), g = T.g, P = m.police, door = g.landmarks.safehouse.door, b = m.bike;
    const D = { x: 304 + 32, z: 808 + 4.5 }; // SAFEHOUSE.door
    m.graceT = 99; b.place(D.x, D.z - 30, 0); P._chase(P.cops[0]); T.G.step(90);
    const chased = { open: door.isOpen, k: door.k, chasing: P.chasing };
    P._lose(P.cops[0]); m.graceT = 99; T.G.step(90);
    const free = { open: door.isOpen, k: door.k };
    const coins = g.save.coins || 0;
    T.ride(240); const stage = m.stage;
    T.stepUntil(() => m.stage === 'results', 400);
    const card = m.hud.root.textContent, stars = m.stars, seat = !!m.rusty.seat;
    T.G.step(70); T.press('KeyF'); T.G.step(3);
    return { chased, free, stage, card, stars, seat, coins: (g.save.coins || 0) - coins, done: g.missions.isDone('m5'), sticker: (g.save.stickers || []).includes('ravensHelmet'),
      active: !!g.missions.active, home: Math.hypot(g.player.pos.x, g.player.pos.z - 27), car: g.player.car === g.car, shirt: g.player.model.mA.color.getHexString(),
      shut: !door.isOpen, kids: g.scene.children.length - T.kids, m6: g.missions.lockReason(g.missions.get('m6')) };
  });
  assert(!r.chased.open && r.chased.k === 0 && r.chased.chasing === 1, 'the garage door stays shut during a chase');
  assert(r.free.open && r.free.k === 1, 'with nobody chasing it rolls up');
  assert(r.stage === 'arrive' && r.card.includes('SAFE AND SOUND') && !r.seat, 'riding in wins: Rusty hops off and the results show');
  assert(r.stars === 2 && r.coins === 30 && r.done && r.sticker, 'spotted once: two stars, 30 coins and Raven\'s Helmet; m5 saved');
  assert(!r.active && r.home < 3 && r.car && r.shirt !== '20242e', 'F finishes: home in the own clothes and car');
  assert(r.m6 === 'Finish The Brick Trail first!', `The Great Escape is optional: Jailbreak Patrol waits for The Brick Trail (${r.m6})`);
  assert(r.shut && r.kids === 0, 'the garage shuts and nothing is left in the world (' + r.kids + ' extra objects)');
  await shot('m5_done.png');

  // ---------- quitting in the middle of a chase leaves nothing behind
  r = await ev(() => {
    const T = window.__m5, g = T.g, orig = g.car.update, traffic = g.props._updateCars, own = Object.prototype.hasOwnProperty.call(g.props, '_updateCars');
    const m = T.start(); T.rescue(); m.police._chase(m.police.cops[1]); T.G.step(30);
    const mid = { stage: m.stage, hooked: g.car.update !== orig, guard: g.props._updateCars !== traffic, loose: !!m.loose };
    T.press('KeyH'); T.press('KeyH'); T.G.step(3);
    const L = g.landmarks;
    return { mid, active: !!g.missions.active, car: g.car.update === orig, traffic: g.props._updateCars === traffic && Object.prototype.hasOwnProperty.call(g.props, '_updateCars') === own,
      hud: !!document.getElementById('m5hud'), kids: g.scene.children.length - T.kids, shirt: g.player.model.mA.color.getHexString(), heads: g.player.model.head.children.length - T.heads, cap: g.player.model.head.children[1].visible,
      mine: g.player.car === g.car, state: g.player.state, wp: g.ui.waypoint, shut: !L.safehouse.door.isOpen && !L.policeStation.barrier.isOpen };
  });
  assert(r.mid.stage === 'escape' && r.mid.hooked && r.mid.guard && r.mid.loose, 'a fresh start runs through to the escape again');
  assert(!r.active && r.car && r.traffic && !r.hud && !r.wp, 'H quits: HUD, pointer, car hook and traffic wrapper gone');
  assert(r.shirt !== '20242e' && r.heads === 0 && r.cap && r.mine && r.state !== 'drive', 'out of the costume, off the bike, the own car back');
  assert(r.kids === 0 && r.shut, 'police cars, van, door, cones, bike and Rusty are gone (' + r.kids + ' extra objects); doors shut');

  // ---------- hiding: the car-wash tunnel hides the bike; the park and the alleys slow the spot meter down
  r = await ev(() => {
    const T = window.__m5, m = T.start('rescued'), P = m.police, cop = P.cops[0], c = cop.car, b = m.bike, ax = T.ax, sz = T.sz;
    T.noTraffic(); m.graceT = 0; b.frozen = true;
    for (const o of P.cops) if (o !== cop) o.coolT = 1e9; // only this one looks
    const fill = (cx, cz, yaw, px, pz) => {
      cop.meter = 0; cop.state = 'patrol'; cop.coolT = 0;
      for (let i = 0; i < 30; i++) { c.place(cx, cz, yaw); b.place(px, pz, 0); T.G.step(1); }
      return { meter: cop.meter, cover: m.cover(b.pos), sees: P.sees(cop, b.pos) };
    };
    const open = fill(ax(6) + 4.6, sz(12) + 30, Math.PI, ax(6) + 4.6, sz(12) + 12);
    const park = fill(ax(3) + 4.6, -258, Math.PI / 2, -100, -258);
    const tunnel = fill(84, 30, Math.PI, 84, 5);
    return { open, park, tunnel, alley: m.cover({ x: 226, z: 395 }), garage: m.cover({ x: 336, z: 832 }) };
  });
  assert(r.open.cover === null && r.open.sees && r.open.meter > 0.2, 'out on the road the spot meter fills (' + r.open.meter.toFixed(2) + ' in 0.5 s)');
  assert(r.park.cover === 'shadow' && r.park.sees && r.park.meter > 0.3 * r.open.meter && r.park.meter < 0.7 * r.open.meter && r.alley === 'shadow', 'in the park and the alleys it fills half as fast (' + r.park.meter.toFixed(2) + ')');
  assert(r.tunnel.cover === 'hidden' && r.tunnel.sees && r.tunnel.meter === 0 && r.garage === 'hidden', 'in the car-wash tunnel nobody sees the bike, even inside a cone');

  // ---------- losing them: out of sight for 6 s and far away, or a chase that goes on too long
  r = await ev(() => {
    const T = window.__m5, m = T.m(), P = m.police, cop = P.cops[0], c = cop.car, b = m.bike;
    b.place(84, 0, 0); c.place(T.ax(5) + 4.6, 300, Math.PI); P._chase(cop); T.G.step(1); // hiding in the tunnel
    const t0 = P.t; T.stepUntil(() => cop.state !== 'chase', 600);
    const lost = { state: cop.state, secs: P.t - t0, far: Math.hypot(c.pos.x - 84, c.pos.z), said: m.hud.root.textContent.includes('Where did they go?') };
    const back = T.stepUntil(() => cop.state === 'patrol', 4000);
    cop.coolT = 0; P._chase(cop); cop.chaseT = P.tune.giveUp - 0.05; T.G.step(6);
    const gaveUp = cop.state; b.frozen = false;
    return { lost, back, gaveUp, chasing: P.chasing };
  });
  assert(r.lost.state === 'back' && r.lost.secs > 5.9 && r.lost.secs < 7 && r.lost.far > 60 && r.lost.said, 'out of sight for 6 s and ' + Math.round(r.lost.far) + ' m away, the police lose the bike: "Where did they go?"');
  assert(r.back, 'and the police car drives back to its loop');
  assert(r.gaveUp === 'back' && r.chasing === 0, 'a chase also ends after 20 s');

  // ---------- the chain also snaps when the van turns a corner, or when the brake comes too late
  r = await ev(() => {
    const T = window.__m5, m = T.start(), G = T.G;
    const hook = () => {
      T.noTraffic(); m.alertT = 0; T.line(T.sz(11) - 10, 6);
      T.stepUntil(() => m.stage === 'hook', 60, () => { T.g.props.phase = 1; G.input.keys.add('KeyW'); }); T.ride(2);
      G.input.pressed.add('KeyF'); T.ride(1);
      T.stepUntil(() => m.stage === 'yank', 60, () => { T.g.props.phase = 1; G.input.keys.add('KeyW'); }); G.input.keys.clear();
      return m.chain.attached;
    };
    const on1 = hook(); m.van.yaw += 0.8; G.step(1);
    const corner = { on: on1, stage: m.stage, chain: m.chain.state, said: m.hud.root.textContent.includes('turned') };
    G.step(40); m.queue.length = 0; m.sayT = 0; m.talkCd = 0;
    const on2 = hook(); T.stepUntil(() => m.stage !== 'yank', 300, () => { T.g.props.phase = 1; G.input.keys.add('KeyW'); }); G.input.keys.clear();
    return { corner, slow: { on: on2, stage: m.stage, said: m.hud.root.textContent.includes('Too slow') } };
  });
  assert(r.corner.on && r.corner.stage === 'catch' && r.corner.chain === 'back' && r.corner.said, 'the van turning a corner while hooked snaps the chain: "The van turned!"');
  assert(r.slow.on && r.slow.stage === 'catch' && r.slow.said, 'no brake within 4 s: "Too slow!", hook it again');

  // ---------- Normal: five patrols, bigger cones, one bump catches; two fails in a row turn on Helper mode (Easy)
  r = await ev(() => {
    const T = window.__m5, g = T.g; g.m5Level = 'normal';
    let m = T.start('rescued');
    const normal = { level: m.level, cops: m.police.cops.length, len: m.police.tune.len, half: Math.round(m.police.tune.half * 180 / Math.PI), spot: m.police.tune.spot, bumps: m.police.tune.bumps };
    const bump = () => { const P = m.police, cop = P.cops[0], c = cop.car, b = m.bike; P._chase(cop); c.stun = 0; c.place(b.pos.x - Math.sin(b.yaw) * 2.2, b.pos.z - Math.cos(b.yaw) * 2.2, b.yaw); T.G.step(1); return m.stage; };
    const one = bump();
    T.G.step(45); T.press('KeyF'); T.G.step(3);
    const two = bump(); const helper = m.helper;
    T.G.step(45); T.press('KeyF'); T.G.step(3);
    const after = { stage: m.stage, level: m.level, cops: m.police.cops.length, spot: m.police.tune.spot };
    g.missions.stop(); g.m5Level = undefined; T.G.step(2);
    return { normal, one, two, helper, after, kids: g.scene.children.length - T.kids };
  });
  assert(r.normal.level === 'normal' && r.normal.cops === 6 && r.normal.len === 50 && r.normal.half === 32 && r.normal.spot === 1.2 && r.normal.bumps === 1, 'Normal: 5 patrols + 1, 50 m cones at 32°, spotted in 1.2 s');
  assert(r.one === 'failed', 'on Normal a single bump from a chasing car is "Caught!"');
  assert(r.two === 'failed' && r.helper && r.after.stage === 'escape' && r.after.level === 'easy' && r.after.cops === 4, 'two fails in a row turn on Helper mode: the retry plays Easy');
  assert(r.kids === 0, 'and stopping leaves nothing behind (' + r.kids + ' extra objects)');
};
