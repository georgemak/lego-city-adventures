// Side quest Sky Tour: the helicopter is locked until the tour, Space climbs through the first hoop, it will not let
// you out in the air, every hoop counts once, holding Shift still lands softly, winning unlocks free flight, and the
// select card shows the stars and the best time.
//   node tools/checks/run.cjs sq-heli
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, heli = window.__sq.heli();
    G.save.heliUnlocked = false; heli.enterable = false;
    G.player.teleport({ x: heli.pos.x + 3, y: 0.4, z: heli.pos.z }); G.player.pos.set(heli.pos.x + 3, 0.25, heli.pos.z); G.step(3);
    const locked = G.ui.promptText;
    G.missions.start('sq-heli'); G.step(3);
    const m = G.missions.active, offer = G.ui.promptText;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.input.pressed.add('KeyC'); G.step(3);
    const flying = G.player.state === 'drive' && G.player.car === heli;
    G.input.keys.add('Space'); for (let i = 0; i < 60 * 8 && m.i === 0; i++) G.step(1); G.input.keys.delete('Space');
    const hoop1 = m.i;
    G.input.pressed.add('KeyC'); G.step(3); const stillIn = G.player.state === 'drive';
    heli.pos.set(0, 120, -250); heli.vel.set(0, 0, 0); heli.yaw = Math.PI; G.step(5);
    G.input.keys.add('KeyW'); G.step(240); const top = heli.speed; G.input.keys.delete('KeyW');
    for (let k = m.i; k < 8 && m.stage === 'hoops'; k++) {
      G.step(1); m.prevD = null;
      for (let j = 0; j < 60 && m.i === k; j++) { const c = m.c.clone(), n = m.n.clone(); if (j === 0) { heli.pos.copy(c).addScaledVector(n, 6); heli.pos.y -= 1.6; } heli.vel.copy(n).multiplyScalar(-25); G.step(1); }
    }
    const hoops = m.i;
    heli.pos.set(-182, 30, 440); heli.vel.set(0, 0, 0); G.input.keys.add('ShiftLeft');
    let t = 0; for (; t < 900 && !card(); t++) G.step(1); G.input.keys.delete('ShiftLeft');
    G.input.pressed.add('KeyC'); G.step(5);
    return { locked, offer, flying, hoop1, stillIn, top, hoops, landSecs: t / 60, done: finish(), progress: G.save.progress['sq-heli'], unlocked: G.save.heliUnlocked && heli.enterable, out: G.player.state };
  });
  assert(!r.locked.includes('helicopter'), 'before the tour the helicopter cannot be taken');
  assert(r.offer.includes('fly the helicopter') && r.flying, 'during the tour C gets into the helicopter');
  assert(r.hoop1 === 1, 'holding Space climbs through the warm-up hoop');
  assert(r.stillIn, 'it does not let you out in the air');
  assert(r.top > 25, 'W flies forward at full speed (' + r.top.toFixed(1) + ' m/s)');
  assert(r.hoops === 8, 'all eight hoops count, the moving blimp one too');
  assert(r.done && r.landSecs < 10 && r.progress && r.progress.done, 'holding Shift lands softly on the pad and wins (' + r.landSecs.toFixed(1) + ' s)');
  assert(r.unlocked && r.out !== 'drive', 'free flight is unlocked and you can get out on the ground');
  await shot('sq_heli.png');

  // the select screen: Sky Tour's card shows its stars, and its best time when it is picked or hovered
  const s = await page.evaluate(() => {
    const G = window.__game; G.openSelect('pause'); G.step(1);
    const tile = document.querySelector('#select .tile[data-id="sq-heli"]'); tile.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    const out = { best: G.save.progress['sq-heli'].best, heliBest: G.save.heliBest, stars: tile.querySelector('.stars').textContent, info: document.getElementById('selInfo').textContent };
    G.setMode('play'); G.step(1);
    return out;
  });
  const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  assert(s.best > 0 && s.best === s.heliBest && /⭐/.test(s.stars) && s.stars.includes('⏱️' + mmss(s.best)) && s.info.includes('Best time ' + mmss(s.best)), `the select card shows Sky Tour's stars and best time (${s.stars}), and says it: ${s.info}`);
};
