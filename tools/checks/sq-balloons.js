// Side quest Balloons for Pip: the invitation's colours, a wrong colour is refused, three or more make jumps float,
// a crash pops one, arriving at the party wins coins and a party hat.   node tools/checks/run.cjs sq-balloons
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, press = (k) => { G.input.pressed.add(k); G.step(1); G.step(2); };
    const jump = () => { G.player.teleport({ x: 0, y: 0.5, z: -270 }); G.player.pos.set(0, 0.45, -270); G.step(30); G.input.pressed.add('Space'); G.step(1); let n = 0; for (let i = 0; i < 300 && G.player.state !== 'ground'; i++) { G.step(1); n++; } return n; };
    const plain = jump();
    G.save.coins = 20; G.save.balloonRuns = 0; G.missions.start('sq-balloons'); G.step(3);
    const m = G.missions.active;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.player.teleport({ x: 0, y: 0.5, z: -281 }); G.player.pos.set(0, 0.45, -281.4); G.step(20);
    press('KeyF'); const pick = m.stage, coins = G.save.coins;
    press('Digit4'); const refused = m.bunch.count === 0;   // green is not on the invitation
    for (const k of ['Digit1', 'Digit1', 'Digit2', 'Digit2', 'Digit3']) press(k);
    const carry = m.stage, count = m.bunch.count;
    const floaty = jump();
    G.car.pos.set(0, 0, -262); G.car.yaw = 0; G.player.teleport({ x: 2.5, y: 0.5, z: -262 }); G.player.pos.set(2.5, 0.45, -262); G.step(3);
    G.input.pressed.add('KeyC'); G.step(3);
    G.car.pos.set(0, 0, 45); G.car.yaw = Math.PI; G.car.speed = 0; G.step(5);          // drive straight at the start building
    G.input.keys.add('KeyW'); for (let i = 0; i < 120; i++) G.step(1); G.input.keys.clear(); G.step(20);
    const afterCrash = m.bunch.count;
    G.car.pos.set(216, 0, -504); G.car.speed = 0; G.car.yaw = Math.PI; G.step(10);
    G.step(60 * 4.5);
    const out = { pick, coins, refused, carry, count, plain, floaty, afterCrash, done: finish(), progress: G.save.progress['sq-balloons'], coinsEnd: G.save.coins, hat: !!G.player.model.head.userData.partyHat };
    // a second party, for a 4-year-old: three balloons, and they take the place of the first party's on the table
    G.input.pressed.add('KeyC'); G.step(3); G.save.age = 4; G.missions.start('sq-balloons'); G.step(3);
    const m2 = G.missions.active; out.sizes = [4, 7, null, 9].map((a) => { G.save.age = a; return Object.values(m2._order(true)).reduce((x, y) => x + y, 0); }).join(); G.save.age = 4;
    G.player.teleport({ x: 0, y: 0.5, z: -281 }); G.player.pos.set(0, 0.45, -281.4); G.step(20); press('KeyF');
    for (const [id, k] of Object.entries(m2.need)) for (let i = 0; i < k; i++) press('Digit' + (['red', 'blue', 'yellow', 'green', 'purple'].indexOf(id) + 1));
    G.car.pos.set(0, 0, -262); G.car.yaw = 0; G.player.teleport({ x: 2.5, y: 0.5, z: -262 }); G.player.pos.set(2.5, 0.45, -262); G.step(3);
    G.input.pressed.add('KeyC'); G.step(3); G.car.pos.set(216, 0, -504); G.car.speed = 0; G.car.yaw = Math.PI; G.step(10); G.step(60 * 4.5);
    out.second = { total: m2._total(), delivered: m2.delivered, tied: window.__sq.balloons().party.tied.length, done: finish() }; G.save.age = 7;
    return out;
  });
  assert(r.pick === 'pick' && r.coins === 15, 'F at the cart pays 5 and opens the colour picker');
  assert(r.refused, 'a colour not on the invitation is refused');
  assert(r.carry === 'carry' && r.count === 5, 'the right colours make a bunch of 5');
  assert(r.floaty > r.plain * 1.3, 'with balloons the jump floats (' + r.plain + ' → ' + r.floaty + ' frames)');
  assert(r.afterCrash === r.count - 1, 'a crash pops exactly one balloon (' + r.afterCrash + ')');
  assert(r.done && r.progress && r.progress.done, 'arriving at the party wins');
  assert(r.coinsEnd === r.coins + 10 && r.hat, 'Pip pays 10 and the hero wears a party hat');
  assert(r.sizes === '3,5,5,7', 'orders by age: 3 balloons at 4, 5 at 7 (or no age), 7 at 9 (' + r.sizes + ')');
  assert(r.second.done && r.second.total === 3 && r.second.delivered === 3, 'a 4-year-old picks and delivers three balloons');
  assert(r.second.tied === r.second.delivered, 'a second party: only its own balloons are on the table, they do not pile up (' + r.second.tied + ')');
  await shot('sq_balloons.png');
};
