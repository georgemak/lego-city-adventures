// The adventure select screen: PLAY! leads to it, Free Play starts the city, locked missions stay shut, a coming-soon
// mission points the way there, finishing Driving Lessons unlocks the next ones (the City Tour as two cards, North and
// South), the helicopter missions also need Sky Tour, Build It! needs Special Delivery, keys move between the cards,
// and the screen also opens from the pause menu.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  // run.cjs starts in play mode: go back to the start menu and press PLAY!
  let r = await ev(() => {
    const g = window.__game; g.setMode('menu'); g.step(1);
    document.getElementById('playBtn').click(); g.step(2);
    const tiles = [...document.querySelectorAll('#select .tile')];
    return {
      mode: g.mode, shown: !document.getElementById('select').classList.contains('hidden'), hud: document.getElementById('hud').classList.contains('hidden'),
      missions: document.querySelectorAll('#selMissions .tile').length, side: document.querySelectorAll('#selSide .tile').length,
      locked: tiles.filter((t) => t.classList.contains('locked')).map((t) => t.dataset.id), focus: document.activeElement && document.activeElement.id,
      coins: document.getElementById('selCoins').textContent,
    };
  });
  assert(r.mode === 'select' && r.shown && r.hud, 'PLAY! opens the adventure select screen, HUD hidden');
  assert(r.missions === 15 && r.side === 7, `15 missions and 7 side quests listed (${r.missions}, ${r.side})`);
  assert(r.locked.join() === 'm2,m3,m4,m5,m6,m7,m8,m9,m9s,m10,m11,m12,m13,m14', 'only Driving Lessons and the side quests are open at first: locked ' + r.locked.join());
  assert(r.coins.includes('20'), 'a new game starts with 20 coins: ' + r.coins);
  await shot('select.png');

  // a locked mission does nothing but explain why
  r = await ev(() => {
    const g = window.__game; document.querySelector('#select .tile[data-id="m2"]').click(); g.step(1);
    return { mode: g.mode, info: document.getElementById('selInfo').textContent };
  });
  assert(r.mode === 'select' && r.info.includes('Finish Driving Lessons first'), 'a locked mission stays shut and says why');

  // Free Play: straight into the city, no adventure running
  r = await ev(() => {
    const g = window.__game; document.getElementById('freeBtn').click(); g.step(2);
    return { mode: g.mode, active: !!g.missions.active, preview: !!g.missions.preview, wp: !!g.ui.waypoint };
  });
  assert(r.mode === 'play' && !r.active && !r.preview && !r.wp, 'Free Play starts the city with no adventure and no pointer');

  // from pause: the adventure button opens the screen, Esc goes back to pause, the world stays still
  r = await ev(() => {
    const g = window.__game; g.setMode('pause'); document.getElementById('advBtn').click(); g.step(1);
    const a = g.mode, t0 = g.props.phase; g.step(30); const still = g.props.phase === t0;
    g.input.pressed.add('Escape'); g.step(1);
    return { a, still, b: g.mode };
  });
  assert(r.a === 'select' && r.still && r.b === 'pause', 'pause → adventures opens the screen with the world frozen, Esc returns to pause');

  // Driving Lessons is built: picking it starts the lesson (and leaving it again is clean)
  r = await ev(() => {
    const g = window.__game; g.openSelect('pause'); g.step(1);
    document.querySelector('#select .tile[data-id="m1"]').click(); g.step(2);
    const a = g.missions.active, started = { mode: g.mode, id: a && a.meta.id, stage: a && a.stage };
    g.missions.stop(); g.goHome(); g.step(2);
    return started;
  });
  assert(r.mode === 'play' && r.id === 'm1' && r.stage === 'meet', 'picking Driving Lessons starts the lesson ' + JSON.stringify(r));

  // a coming-soon adventure (any side quest that is not built yet) points the way and cheers when you get there
  r = await ev(() => {
    const g = window.__game, soon = g.missions.list.find((a) => !a.cls && g.missions.isUnlocked(a));
    if (!soon) return { none: true };
    g.openSelect('pause'); g.step(1);
    document.querySelector(`#select .tile[data-id="${soon.id}"]`).click(); g.step(2);
    const wp = g.ui.waypoint, at = wp && { x: wp.pos.x, z: wp.pos.z, label: wp.label };
    g.player.teleport({ x: at.x + 3, y: 0.2, z: at.z }); g.player.pos.set(at.x + 3, 0.2, at.z); g.step(5);
    return { title: soon.title, mode: g.mode, at, banner: document.querySelector('#banner .sub').textContent, after: !!g.ui.waypoint, preview: !!g.missions.preview };
  });
  if (!r.none) {
    assert(r.mode === 'play' && r.at && r.at.label.includes(r.title), 'picking ' + r.title + ' points to where it starts ' + JSON.stringify(r.at));
    assert(!r.after && !r.preview && r.banner.includes('starts here soon'), 'arriving there clears the pointer and says it starts here soon');
  }

  // finishing Driving Lessons unlocks the jobs, but not the escape or the jailbreak yet
  r = await ev(() => {
    const g = window.__game; g.goHome(); g.step(2); // away from the driving school, so the next pick is not "arrived" at once
    g.missions.complete('m1', { stars: 2, coins: 15 }); g.openSelect('pause'); g.step(1);
    const tiles = [...document.querySelectorAll('#select .tile')], tour = (id) => { const t = document.querySelector(`#select .tile[data-id="${id}"]`); return t && `${t.querySelector('.num').textContent} ${t.querySelector('.t').textContent}`; };
    return {
      tours: [tour('m9'), tour('m9s')], next: tiles.findIndex((t) => t.dataset.id === 'm9s') - tiles.findIndex((t) => t.dataset.id === 'm9'),
      locked: tiles.filter((t) => t.classList.contains('locked')).map((t) => t.dataset.id), stars: document.querySelector('#select .tile[data-id="m1"] .stars').textContent,
      coins: g.save.coins, saved: JSON.parse(localStorage.getItem('brickcity.test') || '{}').progress,
    };
  });
  assert(r.locked.join() === 'm5,m6,m10,m11,m12,m13,m14', 'after Driving Lessons only the police chapter after Prisoner Transport, the two helicopter missions, Build It! and Harbour Patrol stay locked: ' + r.locked.join());
  assert(r.tours.join() === '9N City Tour North,9S City Tour South' && r.next === 1 && !r.locked.includes('m9') && !r.locked.includes('m9s'), `the City Tour is two open cards side by side (${r.tours.join(' / ')})`);
  assert(r.stars === '⭐⭐☆' && r.coins === 35, `stars and coins are kept (${r.stars}, ${r.coins} coins)`);
  assert(r.saved && r.saved.m1 && r.saved.m1.done, 'progress is saved');
  await shot('select_unlocked.png');

  // the helicopter missions also need Sky Tour, the flying lesson
  r = await ev(() => {
    const M = window.__game.missions, m11 = M.get('m11'), out = { m10: M.lockReason(M.get('m10')) };
    M.record('m3', { stars: 1 }); out.m3only = M.isUnlocked(m11); out.reason = M.lockReason(m11);
    M.record('sq-heli', { stars: 2 }); out.both = M.isUnlocked(m11);
    delete M.save.progress.m3; delete M.save.progress['sq-heli'];
    M.save.progress.m11 = { done: true, stars: 2 }; out.oldSave = M.isUnlocked(m11); delete M.save.progress.m11; // finished before Sky Tour was needed
    return out;
  });
  assert(r.m10 === 'Finish Jailbreak Patrol and Sky Tour first!' && !r.m3only && r.reason === 'Finish Sky Tour first!' && r.both, `Air Ambulance and The Big Break-Out need Sky Tour too (${r.m10} / ${r.reason})`);
  assert(r.oldSave, 'an old save that already finished Air Ambulance keeps it open');

  // Prisoner Transport opens The Great Escape and The Brick Trail; Jailbreak Patrol needs The Brick Trail, so the
  // villain's mission can be skipped
  r = await ev(() => {
    const M = window.__game.missions, m5 = M.get('m5'), m6 = M.get('m6'), m12 = M.get('m12'), out = { m12: M.lockReason(m12), m6: M.lockReason(m6) };
    M.record('m4', { stars: 1 }); out.after4 = [M.isUnlocked(m5), M.isUnlocked(m12), M.isUnlocked(m6)].join();
    M.record('m12', { stars: 2 }); out.after12 = M.isUnlocked(m6) && !M.isDone('m5');
    delete M.save.progress.m4; delete M.save.progress.m12;
    M.save.progress.m6 = { done: true, stars: 2 }; out.oldSave = M.isUnlocked(m6); delete M.save.progress.m6; // finished when it needed The Great Escape
    return out;
  });
  assert(r.m12 === 'Finish Prisoner Transport first!' && r.m6 === 'Finish The Brick Trail first!', `The Brick Trail needs Prisoner Transport, Jailbreak Patrol needs The Brick Trail (${r.m12} / ${r.m6})`);
  assert(r.after4 === 'true,true,false' && r.after12, `after Prisoner Transport, The Great Escape and The Brick Trail open; The Brick Trail alone opens Jailbreak Patrol (${r.after4})`);
  assert(r.oldSave, 'an old save that already finished Jailbreak Patrol keeps it open');

  // Build It! opens after Special Delivery
  r = await ev(() => {
    const M = window.__game.missions, m13 = M.get('m13'), out = { reason: M.lockReason(m13) };
    M.record('m7', { stars: 1 }); out.open = M.isUnlocked(m13); delete M.save.progress.m7;
    return out;
  });
  assert(r.reason === 'Finish Special Delivery first!' && r.open, `Build It! needs Special Delivery (${r.reason})`);

  // keys: down moves from Free Play to a mission card, Space picks it
  r = await ev(() => {
    const g = window.__game, k = g.input.keys;
    const first = document.activeElement.id;
    k.add('ArrowDown'); g.step(1); k.clear(); g.step(1);
    const id = document.activeElement.dataset.id;
    g.input.pressed.add('Space'); g.step(2);
    // a built adventure starts, one still coming soon shows its pointer: either way it is the card in focus
    const picked = (g.missions.active && g.missions.active.meta.id) || (g.missions.preview && g.missions.preview.meta.id);
    return { first, id, mode: g.mode, picked };
  });
  assert(r.first === 'freeBtn' && /^m\d+$/.test(r.id || ''), `arrow down moves from Free Play (${r.first}) to a mission card (${r.id})`);
  assert(r.mode === 'play' && r.picked === r.id, 'Space picks the card in focus');
  await ev(() => { const g = window.__game; g.missions.stop(); g.save.progress = {}; g.save.coins = 20; });

  // an adventure left at a checkpoint says it carries on from there
  r = await ev(() => {
    const g = window.__game; g.save.progress = { m1: { done: true, stars: 3 }, m7: { cp: 'd2' } }; g.setMode('select');
    const info = (id) => { g.ui._selInfo(document.querySelector(`#select .tile[data-id="${id}"]`)); return document.getElementById('selInfo').textContent; };
    const out = { m7: info('m7'), m9: info('m9'), badge: document.querySelector('#select .tile[data-id="m7"] .badge').textContent }; g.save.progress = {}; g.setMode('menu'); return out;
  });
  assert(r.m7.includes('Carries on from where you stopped') && !r.m9.includes('Carries on') && r.badge === '⏩', 'a saved checkpoint shows on the select screen (⏩ on the tile): ' + r.m7);
};
