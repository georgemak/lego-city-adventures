// Mission 9, City Sights Tour, as two adventures: City Tour North (m9) and City Tour South (m9s). On North: meet Gigi,
// drive the double-decker, open the doors only in a bay (and the bus won't move while they are open), tourists hop on
// with tickets and pay, hop off at their stop, F for a photo near a sight at slow speed (never far from one, never too
// fast, never with the F that opens or shuts the doors), happiness for corners and red lights, "That was our stop!", the
// timetable, the maths moments with the real counts, a retry from the last stop, the end of the tour with the photo album. Then each loop whole at the planned speed (its stops, length and planned time, on time, never a
// silent wait, maths after its own stops), the Diner's clock question by age, a new seed each tour, each loop's own
// checkpoints, and an old save from the seven-stop tour.   node tools/checks/run.cjs m9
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
      // the maths card fits the counts at the stop the bus just left
      fits(q, c) { return !!q && ((q.kind === 'sub' && q.a === c.before && q.b === c.off) || (q.kind === 'add' && q.a === c.before - c.off) || (q.kind === 'mul' && q.a === c.on && q.b === 2)); },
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
  assert(r.tickets === '112233', 'their tickets are for the three stops ahead (' + r.tickets + ')');
  assert(r.stage === 'drive' && r.started && r.clock === 600 && r.target === 1 && !r.doors, `doors shut: the tour starts at 10:00, next stop the Park Gate (${r.stage}, ${r.clock}, ${r.target})`);
  await shot('m9_board.png');

  // the timetable, doors only in a bay, and serving the Park Gate stop, with a maths moment as the bus leaves
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus, Q = G.quiz, asked = [], ask = Q.ask;
    const rows = m._rows(), ok = rows.every((x, i) => x.due % 5 === 0 && (i === 0 || x.due > rows[i - 1].due));
    b.place(30, -42 - 4.6, -Math.PI / 2); G.step(5); T.press('KeyF'); G.step(3); // short of the bay, with no sight in reach
    const outOfBay = b.doorsOpen || m.stage !== 'drive';
    b.place(8, -42 - 7.9, -Math.PI / 2); G.step(3);
    const bay = m._bay(1);
    const before = m.aboard.length, wantOff = m.aboard.filter((t) => t.dest === 1).length, waiting = m.waiting.length, coins0 = T.g.save.coins;
    Q.ask = function (o, done) { asked.push(o.q); return ask.call(this, o, done); };
    const { stage, counts } = T.serve();
    Q.ask = ask;
    const after = m.aboard.length, q = asked[0];
    return { asked: asked.length, q: q && q.text, counts, fits: T.fits(q, counts), rowsOk: ok, rows: rows.map((x) => x.due).join(','), outOfBay, inBay: bay.in, stage, before, wantOff, waiting, after, offNow: m.aboard.filter((t) => t.dest === 1).length, paid: T.g.save.coins - coins0, next: m.target };
  });
  assert(r.rowsOk, 'the timetable is in order, every time on a 5-minute mark (' + r.rows + ')');
  assert(!r.outOfBay, 'outside a bay the doors stay shut');
  assert(r.inBay && r.stage === 'serve', 'in the Park Gate bay the doors open');
  assert(r.offNow === 0 && r.after === r.before - r.wantOff + r.waiting && r.paid === r.waiting * 2, `the ${r.wantOff} with Park tickets hop off, ${r.waiting} hop on and pay (${r.before} → ${r.after})`);
  assert(r.next === 2, 'next stop: Prison Island Lookout');
  assert(r.asked === 1 && r.fits, `leaving the Park Gate, the maths moment uses the real numbers: ${r.q} ${JSON.stringify(r.counts)}`);

  // photos: near a sight and slow, a prompt, and F snaps it (flash, album, happiness); F with no sight near or too fast
  // snaps nothing, and fast past a sight misses it. Then corners, red lights, the happiness floor
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus;
    const drive = (x, z, yaw, v, n, f) => { b.place(x, z, yaw); for (let i = 0; i < n; i++) { b.vel.set(Math.sin(yaw) * v, 0, Math.cos(yaw) * v); b.speed = v; if (i === f) G.input.pressed.add('KeyF'); G.step(1); } };
    const h0 = m.happy;
    drive(-121.4, -330, Math.PI, 6, 60); // up avenue 3, slowly, by the duck pond
    const asks = G.ui.promptText, waits = m.album.length === 0 && !m.done.has('duck'), told = m.hud._last.obj;
    drive(-121.4, -340, Math.PI, 6, 10, 4); // F
    const duck = m.album.join() === 'duck' && m.done.has('duck'), flash = !!document.querySelector('#m9hud .flash.on'), h1 = m.happy, after = G.ui.promptText;
    drive(298.6, -650, Math.PI, 6, 30, 10); // up avenue 8, slowly, no sight in reach: F does nothing
    const far = { prompt: G.ui.promptText, album: m.album.length, stage: m.stage, doors: b.doorsOpen };
    drive(382.6, -150, Math.PI, 15, 360, 20); // up avenue 9 past the City Depot, too fast, and F on the way
    const missed = m.done.has('depot') && m.album.join() === 'duck';
    const calm = () => { for (const k in m.cd) m.cd[k] = 0; b.knocks = 0; b.decel = 0; b.lateral = 0; m.happy = 80; };
    calm(); b.place(130.6, 60, Math.PI); b.lateral = 8; b.vel.set(0, 0, -8); m._rules(0.016); const corner = 80 - m.happy;
    // a red light: rolling east into the crossing of avenue 5 and street 12 while the streets have red
    calm(); b.place(42, 126 + 4.6, Math.PI / 2); b.vel.set(10, 0, 0); m.inBox = false; G.props.phase = 2; m._rules(0.016);
    const red = 80 - m.happy;
    m.happy = 15; m._mood(-10); const floor = m.happy;
    m.happy = 75; m.inBox = false;
    return { asks, waits, told, duck, flash, after, gained: h1 - h0, far, missed, corner, red, floor };
  });
  assert(r.waits && /Press <b>F<\/b> for a photo of the Giant Duck!/.test(r.asks || ''), `slowly by the giant duck, no photo by itself, a prompt instead (${r.asks})`);
  assert(r.duck && r.flash && r.gained === 5 && !r.after, `F snaps the giant duck: a flash, into the album, +5 happiness (${r.duck}, ${r.flash}, +${r.gained})`);
  assert(!r.far.prompt && r.far.album === 1 && r.far.stage === 'drive' && !r.far.doors, `F far from any sight snaps nothing and opens nothing (${JSON.stringify(r.far)})`);
  assert(r.missed, 'too fast past the City Depot: F snaps nothing and the photo is missed');
  assert(r.corner === 4, 'a fast corner sends hats flying (−' + r.corner + ')');
  assert(r.red === 10, 'a red light upsets the tourists (−' + r.red + ')');
  assert(r.floor === 20, 'on Easy happiness never drops below 20');

  // "That was our stop!", and the maths moment at the Red Bridge with the real counts
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus, Q = G.quiz;
    const islanders = m.aboard.filter((t) => t.dest === 2).length;
    // stopped just short of the island bay: F is the camera, not the doors
    b.place(335, -798 + 7.9, Math.PI / 2); b.vel.set(0, 0, 0); G.step(3);
    const short = { prompt: G.ui.promptText }; T.press('KeyF'); G.step(2);
    Object.assign(short, { island: m.album.includes('island'), stage: m.stage, doors: b.doorsOpen });
    b.place(350 + 45, -798 + 7.9, Math.PI / 2); for (let i = 0; i < 5; i++) { b.vel.set(4, 0, 0); G.step(1); }
    const missed = m.target === 3 && m.missed === 1 && m.aboard.filter((t) => t.dest === 2).length === 0 && m.aboard.filter((t) => t.grumpy).length === islanders;
    const asked = [], ask = Q.ask; Q.ask = function (o, done) { asked.push(o.q); return ask.call(this, o, done); };
    // in the Red Bridge bay, with the bridge in reach: F opens the doors, and neither it nor the F that shuts them snaps
    b.place(378 - 7.9, -400, 0); G.step(3); const bay = { near: (m._nearSight() || {}).id, prompt: G.ui.promptText };
    const red = T.serve(); bay.snapped = m.album.includes('redBridge'); // Red Bridge: a question
    Q.ask = ask;
    const q = asked[asked.length - 1], c = red.counts;
    return { short, bay, islanders, missed, asked: asked.length, q: q && q.text, counts: c, fits: T.fits(q, c), cp: m.cp, stage: m.stage, target: m.target };
  });
  assert(/photo of Prison Island/.test(r.short.prompt || '') && r.short.island && r.short.stage === 'drive' && !r.short.doors, `stopped short of the island bay, F snaps Prison Island and the doors stay shut (${JSON.stringify(r.short)})`);
  assert(r.bay.near === 'redBridge' && /open the doors/.test(r.bay.prompt || '') && !r.bay.snapped, `in the Red Bridge bay F is the doors, never a photo, both ways (${JSON.stringify(r.bay)})`);
  assert(r.missed, `driving past Prison Island Lookout: "That was our stop!" and the ${r.islanders} islanders ride on, grumpy`);
  assert(r.asked === 1 && r.fits, `the maths moment at the Red Bridge uses the real numbers: ${r.q} ${JSON.stringify(r.counts)}`);
  assert(r.cp === 'stop4' && r.stage === 'drive' && r.target === 0, `each departure is a checkpoint, and from the Red Bridge the bus goes home (${r.cp}, ${r.stage}, ${r.target})`);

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
  assert(r.stage === 'drive' && r.driving && r.aboard === r.was && r.same && r.target === 0 && r.cardGone, `F retries from the Red Bridge stop with the same tourists aboard (${r.stage}, ${r.aboard}/${r.was}, ${r.target})`);

  // the end: back at Tower Square everyone hops off, results, coins and the sticker
  r = await ev(() => {
    const T = window.__m9, G = T.G, m = T.m(), b = m.bus, s = T.g.save;
    while (m.target !== 0) { for (const t of m.waiting) { t.dispose(); m.all.splice(m.all.indexOf(t), 1); } m.waiting = []; m.leg++; m._nextLeg(); }
    b.place(0, 126 + 7.9, Math.PI / 2); G.step(3); T.press('KeyF'); G.step(2);
    T.until(() => m.stage === 'results', 1500);
    const results = m.stage === 'results', h1 = document.querySelector('#m9hud .card.on h1'), left = m.aboard.length;
    const al = document.querySelector('#m9hud .card.on .album'), album = al && { text: al.firstChild.textContent, photos: [...al.querySelectorAll('.ph:not(.no) small')].map((x) => x.textContent).join(), frames: al.querySelectorAll('.ph.no').length, kept: m.album.join() };
    const coins0 = s.coins; G.step(70); T.press('KeyF'); G.step(5);
    return { album, results, left, title: h1 && h1.textContent, done: !G.missions.active, prog: s.progress && s.progress.m9, tip: s.coins - coins0, sticker: (s.stickers || []).includes('tourGuide'), hud: !!document.getElementById('m9hud'), bus: !!b.root.parent };
  });
  assert(r.results && r.left === 0 && /TOUR/.test(r.title || ''), `back at Tower Square everyone hops off and the tour report shows (${r.title})`);
  assert(r.album && r.album.kept === 'duck,island' && r.album.text === '📸 Photo album: 2 of 9 sights' && r.album.photos === 'The Giant Duck,Prison Island' && r.album.frames === 7,
    `the report's photo album shows the photos kept through the retry, with an empty frame for each sight missed (${JSON.stringify(r.album)})`);
  assert(r.done && r.prog && r.tip > 0 && r.sticker, `F finishes: Mission 9 done, a tip, the Tour Guide sticker (${JSON.stringify(r.prog)}, +${r.tip})`);
  assert(!r.hud && !r.bus, 'the tour HUD and the bus are gone afterwards');

  // each loop whole at the planned speed (11 m/s, then serve the stop): on time everywhere, Gigi speaks whenever the bus
  // must wait, the maths moments come after the loop's own stops, and on South the Diner's clock question fits a 7-year-old
  const LOOPS = { m9: { name: 'North', stops: 'tourSquare,tourPark,tourIsland,tourRedBridge', maths: 'tourPark,tourRedBridge', sights: 9 },
    m9s: { name: 'South', stops: 'tourSquare,tourBlueBridge,tourPier,tourDiner', maths: 'tourBlueBridge,tourDiner', sights: 10 } };
  for (const id of Object.keys(LOOPS)) {
    const want = LOOPS[id];
    r = await ev((id) => {
      const T = window.__m9, G = T.G, Q = G.quiz;
      G.missions.start(id); G.step(5);
      const m = T.m(), p = G.player, b = m.bus, said = [], say = m.say, asked = [], ask = Q.ask;
      m.say = function (who, text, now) { said.push(text); return say.call(this, who, text, now); };
      Q.ask = function (o, done) { asked.push({ at: m.stops[m.at].id, q: o.q }); return ask.call(this, o, done); };
      p.teleport(p.pos.clone().set(m.gigi.position.x + 1.5, 0.5, m.gigi.position.z)); G.step(15); T.press('KeyF'); G.step(3);
      p.teleport(b.frontDoor(p.pos.clone()).setY(0.5)); G.step(5); T.press('KeyC'); G.step(3);
      T.press('KeyF'); T.until(() => /close the doors/.test(T.obj()), 1500); T.press('KeyF'); G.step(3);
      const stops = []; let total = 0;
      for (let leg = 0; leg < m.stops.length && m.stage === 'drive'; leg++) {
        const s = m.target, pts = m.line; let len = 0;
        for (let i = 0; i + 1 < pts.length; i++) len += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z);
        m.clock += len / 11 / 6; total += len;
        const q = (x, z) => { b.place(x, z, 0); return m._bay(s); }, q0 = q(0, 0), fx = q(1, 0).along - q0.along, fz = q(0, 1).along - q0.along;
        b.place(-q0.along * fx + q0.lat * fz, -q0.along * fz - q0.lat * fx, Math.atan2(fx, fz)); G.step(2); // in the middle of the bay
        const on0 = m.onTime, n0 = said.length; T.press('KeyF'); G.step(2);
        let wait = 0; for (let i = 0; i < 3000 && m.stage === 'serve' && !/close the doors/.test(T.obj()); i++) { if (/watch the clock/.test(T.obj())) wait++; G.step(1); }
        stops.push({ s, on: m.onTime > on0, wait: +(wait / 60).toFixed(1), told: said.slice(n0).some((t) => /early/.test(t)) });
        if (m.stage === 'serve') { T.press('KeyF'); T.until(() => m.stage === 'drive', 300); }
      }
      Q.ask = ask; m.say = say;
      const t = asked.find((x) => x.q.kind === 'time'), tt = m.timetable(), al = document.querySelector('#m9hud .card.on .album');
      const out = { stops, results: m.stage === 'results', ids: m.stops.map((x) => x.id).join(), cps: m.constructor.checkpoints.length, km: +(total / 1000).toFixed(2),
        plan: tt[tt.length - 1].due - tt[0].due, maths: asked.map((x) => x.at).join(), album: al && al.firstChild.textContent, time: t && `${t.q.skill} ${t.q.answer}` };
      if (id === 'm9s') { Q.setAge(9); Q.ask = function (o) { out.age9 = `${o.q.skill} ${o.q.answer}`; }; m._maths(3, { before: 9, off: 2, on: 1 }, () => {}); Q.ask = ask; Q.setAge(7); }
      G.missions.stop(); G.step(2);
      return out;
    }, id);
    const n = r.stops.length;
    assert(r.ids === want.stops && r.cps === 5, `City Tour ${want.name} has its own three stops from Tower Square and a checkpoint at each (${r.ids}, ${r.cps})`);
    assert(r.km > 2.7 && r.km < 3.3 && r.plan >= 45 && r.plan <= 55, `City Tour ${want.name} is ${r.km} km, planned at ${r.plan} tour minutes (${r.plan * 6 / 60} minutes)`);
    assert(r.results && n === 4 && r.stops.every((x) => x.on), `at the planned speed the bus is on time at all ${n} stops of ${want.name}: ` + r.stops.map((x) => `${x.s}${x.on ? '✓' : '✗'}`).join(' '));
    assert(r.stops.every((x) => !x.wait || x.told) && Math.max(...r.stops.map((x) => x.wait)) <= 30, `when it is early Gigi says when it leaves, never a silent wait (waits ${r.stops.map((x) => x.wait).join(', ')} s)`);
    assert(r.maths === want.maths, `on ${want.name} Gigi's maths comes after ${want.maths} (${r.maths})`);
    assert(r.album === `📸 Photo album: 0 of ${want.sights} sights`, `${want.name} has its own ${want.sights} sights, and the F at every door snapped none (${r.album})`);
    if (id === 'm9s') assert(r.time === "oclock 10 o'clock" && r.age9 === 'five 10 to 11', `the Diner's clock question fits the child: o'clock at 7 (${r.time}), the time we are back at 9 (${r.age9})`);
  }

  // a new seed each tour (?test always plays seed 9009); the same seed, the same tourists. Each loop keeps its own
  // checkpoints, and an old save from the seven-stop tour (cp 'stop5') starts North from the beginning
  r = await ev(() => {
    const T = window.__m9, G = T.G, M = G.missions, out = {};
    const cls = M.get('m9').cls, looks = (seed) => { cls.seed = seed; M.start('m9'); G.step(2); return T.m().waiting.map((x) => x.look).join(''); };
    out.seeds = [looks(5), looks(5), looks(6)]; cls.seed = null; out.seed = (M.start('m9'), T.m().seed);
    const m = T.m(); m.leg = 1; m.snaps.stop2 = m._snap(); // North as it left the Park Gate
    M.start('m9s'); M.start('m9s', 'stop2'); G.step(2); out.south = T.m().stage; // a fresh South forgets only its own
    M.start('m9', 'stop2'); G.step(2); out.north = [T.m().stage, T.m().target].join();
    M.stop(); G.step(2);
    T.g.save.progress = { ...(T.g.save.progress || {}), m9: { done: true, stars: 2, cp: 'stop5' } };
    out.saved = M.savedCheckpoint('m9');
    G.ui.onPick('m9'); G.step(3); const a = M.active;
    out.old = a && [a.meta.id, a.stage, a.cp].join(); G.step(2); out.kept = JSON.stringify(T.g.save.progress.m9);
    M.stop(); G.step(2);
    return out;
  });
  assert(r.seeds[0] === r.seeds[1] && r.seeds[0] !== r.seeds[2] && r.seed === 9009, `each tour has its own seed, the same seed brings the same tourists (${r.seeds.join(' ')}), ?test plays 9009`);
  assert(r.south === 'meet' && r.north === 'drive,2', `each loop keeps its own checkpoints: South does not pick up North's (${r.south}), North does (${r.north})`);
  assert(r.saved === undefined && r.old === 'm9,meet,start' && r.kept === '{"done":true,"stars":2}', `an old save at 'stop5' starts City Tour North from the beginning and keeps its stars (${r.old}, ${r.kept})`);
};
