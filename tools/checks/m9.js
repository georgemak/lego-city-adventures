// Mission 9, City Sights Tour: meet Gigi, drive the double-decker, open the doors only in a bay (and the bus won't move
// while they are open), tourists hop on with tickets and pay, hop off at their stop, photos at slow speed (missed when
// fast), happiness for corners and red lights, "That was our stop!", the timetable, the maths moment with the real
// counts, a retry from the last stop, and the end of the tour.   node tools/checks/run.cjs m9
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    const G = window.__game, g = G.g;
    g.missions.unlockAll = true;
    window.__m9 = {
      G, g, m: () => G.missions.active,
      until(fn, n = 900) { for (let i = 0; i < n && !fn(); i++) G.step(1); return !!fn(); },
      press(k) { G.input.pressed.add(k); G.step(1); },
      obj() { const o = this.m().hud._last.obj; return o || ''; },
      // serve the stop the bus is in: F, wait for everyone, catch up with the clock, F again
      serve() {
        const m = this.m(); this.press('KeyF'); G.step(2); const counts = { ...m.lastCounts }, stage = m.stage;
        this.until(() => /close the doors|watch the clock/.test(this.obj()), 1500);
        m.clock = Math.max(m.clock, m.due); G.step(3); this.press('KeyF');
        this.until(() => m.stage === 'drive', 900);
        return { counts, stage };
      },
      noTraffic() { for (const c of g.props.cars) { c.p = c.L.lo + 5; c.v = 0; c.max = 0; } },
    };
    window.__m9.noTraffic();
  });

  let r = await ev(() => {
    const T = window.__m9, G = T.G;
    T.g.save.coins = 20;
    const how = G.missions.start('m9'); G.setMode('play'); G.step(5);
    const m = T.m();
    return { how, stage: m.stage, gigi: !!m.gigi.parent && m.gigi.parent !== m.bus.root };
  });
  assert(r.how === 'started' && r.stage === 'meet' && r.gigi, 'Mission 9 starts at Tower Square with Gigi by the tour stop');

  // meet Gigi, get in, the doors, the first tourists
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), p = G.player, b = m.bus;
    p.teleport(p.pos.clone().set(m.gigi.position.x + 1.5, 0.5, m.gigi.position.z)); G.step(15); T.press('KeyF'); G.step(3);
    const met = m.stage, onTop = m.gigi.parent === b.root;
    const at = b.frontDoor(p.pos.clone()); p.teleport(at.setY(0.5)); G.step(5); T.press('KeyC'); G.step(3);
    const driving = p.state === 'drive' && p.car === b;
    const coins0 = T.g.save.coins;
    T.press('KeyF'); G.step(20);
    const opened = b.doorsOpen, kneel = b.kneel;
    const x0 = b.pos.x, z0 = b.pos.z; for (let i = 0; i < 60; i++) { G.input.keys.add('KeyW'); G.step(1); } G.input.keys.clear(); G.step(1);
    const moved = Math.hypot(b.pos.x - x0, b.pos.z - z0);
    T.until(() => /close the doors/.test(T.obj()), 1200);
    const aboard = m.aboard.length, top = m.aboard.every((t) => t.seat.top), paid = T.g.save.coins - coins0, tickets = m.aboard.map((t) => t.dest).sort().join('');
    T.press('KeyF'); G.step(5);
    return { met, onTop, driving, opened, kneel: +kneel.toFixed(2), moved: +moved.toFixed(2), aboard, top, paid, tickets, stage: m.stage, started: m.started, clock: Math.round(m.clock), target: m.target, doors: b.doorsOpen };
  });
  assert(r.met === 'getIn' && r.onTop, 'talking to Gigi: she climbs onto the top deck');
  assert(r.driving && r.opened && r.kneel > 0.05, `C gets in, F opens the doors and the bus kneels (${r.driving}, ${r.opened}, ${r.kneel})`);
  assert(r.moved < 0.3, 'with the doors open the bus does not move (' + r.moved + ' m)');
  assert(r.aboard === 6 && r.top && r.paid === 12, `six tourists hop on, top deck first, paying 2 coins each (${r.aboard}, ${r.paid})`);
  assert(r.tickets === '123456', 'their tickets are for the six stops ahead (' + r.tickets + ')');
  assert(r.stage === 'drive' && r.started && r.clock === 600 && r.target === 1 && !r.doors, `doors shut: the tour starts at 10:00, next stop the Park Gate (${r.stage}, ${r.clock}, ${r.target})`);
  await shot('m9_board.png');

  // the timetable, doors only in a bay, and serving the Park Gate stop
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus;
    const rows = m._rows(), ok = rows.every((x, i) => x.due % 5 === 0 && (i === 0 || x.due > rows[i - 1].due));
    b.place(70, -42 - 4.6, -Math.PI / 2); G.step(5); T.press('KeyF'); G.step(3);
    const outOfBay = b.doorsOpen || m.stage !== 'drive';
    b.place(8, -42 - 7.9, -Math.PI / 2); G.step(3);
    const bay = m._bay(1);
    const before = m.aboard.length, wantOff = m.aboard.filter((t) => t.dest === 1).length, waiting = m.waiting.length, coins0 = T.g.save.coins;
    const { stage } = T.serve();
    const after = m.aboard.length;
    return { rowsOk: ok, rows: rows.map((x) => x.due).join(','), outOfBay, inBay: bay.in, stage, before, wantOff, waiting, after, offNow: m.aboard.filter((t) => t.dest === 1).length, paid: T.g.save.coins - coins0, next: m.target };
  });
  assert(r.rowsOk, 'the timetable is in order, every time on a 5-minute mark (' + r.rows + ')');
  assert(!r.outOfBay, 'outside a bay the doors stay shut');
  assert(r.inBay && r.stage === 'serve', 'in the Park Gate bay the doors open');
  assert(r.offNow === 0 && r.after === r.before - r.wantOff + r.waiting && r.paid === r.waiting * 2, `the ${r.wantOff} with Park tickets hop off, ${r.waiting} hop on and pay (${r.before} → ${r.after})`);
  assert(r.next === 2, 'next stop: Prison Island Lookout');

  // photos: slow past a sight takes them, fast misses them; corners, red lights, the happiness floor
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus;
    const drive = (x, z, yaw, v, n) => { b.place(x, z, yaw); for (let i = 0; i < n; i++) { b.vel.set(Math.sin(yaw) * v, 0, Math.cos(yaw) * v); b.speed = v; G.step(1); } };
    const h0 = m.happy, p0 = m.photos;
    drive(-121.4, -330, Math.PI, 6, 60); // up avenue 3, slowly, by the duck pond
    const photo = m.done.has('duck') && m.photos === p0 + 1, h1 = m.happy;
    drive(130.6, 150, Math.PI, 15, 240); // past the hospital, too fast
    const missed = m.done.has('hospital') && m.photos === p0 + 1;
    const calm = () => { for (const k in m.cd) m.cd[k] = 0; b.knocks = 0; b.decel = 0; b.lateral = 0; m.happy = 80; };
    calm(); b.place(130.6, 60, Math.PI); b.lateral = 8; b.vel.set(0, 0, -8); m._rules(0.016); const corner = 80 - m.happy;
    // a red light: rolling east into the crossing of avenue 5 and street 12 while the streets have red
    calm(); b.place(42, 126 + 4.6, Math.PI / 2); b.vel.set(10, 0, 0); m.inBox = false; G.props.phase = 2; m._rules(0.016);
    const red = 80 - m.happy;
    m.happy = 15; m._mood(-10); const floor = m.happy;
    m.happy = 75; m.inBox = false;
    return { photo, gained: h1 - h0, missed, corner, red, floor };
  });
  assert(r.photo && r.gained >= 5, `slowly past the giant duck: photos and +5 happiness (${r.photo}, ${r.gained})`);
  assert(r.missed, 'too fast past the hospital: the photo is missed');
  assert(r.corner === 4, 'a fast corner sends hats flying (−' + r.corner + ')');
  assert(r.red === 10, 'a red light upsets the tourists (−' + r.red + ')');
  assert(r.floor === 20, 'on Easy happiness never drops below 20');

  // "That was our stop!", and the maths moment with the real counts
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus, Q = G.quiz;
    const islanders = m.aboard.filter((t) => t.dest === 2).length;
    b.place(350 + 45, -798 + 7.9, Math.PI / 2); for (let i = 0; i < 5; i++) { b.vel.set(4, 0, 0); G.step(1); }
    const missed = m.target === 3 && m.missed === 1 && m.aboard.filter((t) => t.dest === 2).length === 0 && m.aboard.filter((t) => t.grumpy).length === islanders;
    const asked = [], ask = Q.ask; Q.ask = function (o, done) { asked.push(o.q); return ask.call(this, o, done); };
    b.place(378 - 7.9, -400, 0); G.step(3); T.serve();                   // Red Bridge: no question
    const n1 = asked.length;
    b.place(378 - 7.9, 440, 0); G.step(3); const blue = T.serve();       // Blue Bridge: a question
    Q.ask = ask;
    const q = asked[asked.length - 1], c = blue.counts;
    const fits = !!q && ((q.kind === 'sub' && q.a === c.before && q.b === c.off) || (q.kind === 'add' && q.a === c.before - c.off) || (q.kind === 'mul' && q.a === c.on && q.b === 2));
    return { islanders, missed, n1, asked: asked.length, q: q && q.text, counts: c, fits, cp: m.cp, stage: m.stage, target: m.target };
  });
  assert(r.missed, `driving past Prison Island Lookout: "That was our stop!" and the ${r.islanders} islanders ride on, grumpy`);
  assert(r.n1 === 0 && r.asked === 1 && r.fits, `the maths moment at the Blue Bridge uses the real numbers: ${r.q} ${JSON.stringify(r.counts)}`);
  assert(r.cp === 'stop5' && r.stage === 'drive' && r.target === 5, `each departure is a checkpoint (${r.cp}, ${r.stage}, ${r.target})`);

  // leaving the bus fails; the retry puts it back at the last stop with the same tourists
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), p = G.player;
    const was = m.aboard.length, dests = m.aboard.map((t) => t.dest).sort().join();
    p.exitCar(); G.ui.setDriving(false); G.step(5); p.teleport(p.pos.clone().set(m.bus.pos.x - 150, 0.5, m.bus.pos.z)); G.step(10);
    const failed = m.stage === 'failed', card = !!document.querySelector('#m9hud .card.on');
    G.step(45); T.press('KeyF'); G.step(10);
    return { failed, card, stage: m.stage, aboard: m.aboard.length, same: m.aboard.map((t) => t.dest).sort().join() === dests, was, driving: p.state === 'drive' && p.car === m.bus, target: m.target, cardGone: !document.querySelector('#m9hud .card.on') };
  });
  assert(r.failed && r.card, 'walking away from the bus fails with a card');
  assert(r.stage === 'drive' && r.driving && r.aboard === r.was && r.same && r.target === 5 && r.cardGone, `F retries from the Blue Bridge stop with the same tourists aboard (${r.stage}, ${r.aboard}/${r.was}, ${r.target})`);

  // the end: back at Tower Square everyone hops off, results, coins and the sticker
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus, s = T.g.save;
    while (m.target !== 0) { for (const t of m.waiting) { t.dispose(); m.all.splice(m.all.indexOf(t), 1); } m.waiting = []; m.leg++; m._nextLeg(); }
    b.place(0, 126 + 7.9, Math.PI / 2); G.step(3); T.press('KeyF'); G.step(2);
    T.until(() => m.stage === 'results', 1500);
    const results = m.stage === 'results', h1 = document.querySelector('#m9hud .card.on h1'), left = m.aboard.length;
    const coins0 = s.coins; G.step(70); T.press('KeyF'); G.step(5);
    return { results, left, title: h1 && h1.textContent, done: !G.missions.active, prog: s.progress && s.progress.m9, tip: s.coins - coins0, sticker: (s.stickers || []).includes('tourGuide'), hud: !!document.getElementById('m9hud'), bus: !!b.root.parent };
  });
  assert(r.results && r.left === 0 && /TOUR/.test(r.title || ''), `back at Tower Square everyone hops off and the tour report shows (${r.title})`);
  assert(r.done && r.prog && r.tip > 0 && r.sticker, `F finishes: Mission 9 done, a tip, the Tour Guide sticker (${JSON.stringify(r.prog)}, +${r.tip})`);
  assert(!r.hud && !r.bus, 'the tour HUD and the bus are gone afterwards');
};
