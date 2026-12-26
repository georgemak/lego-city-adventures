// Side quest Garbage Day: the truck's arm lifts a stinky bin on the right (not the left), a bag thrown into the back
// counts, the container tips into the depot pit, and cleaning everything wins.   node tools/checks/run.cjs sq-garbage
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game, S = window.__sq.garbage(), truck = S.truck;
    G.missions.start('sq-garbage'); G.step(3);
    const m = G.missions.active;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.player.teleport({ x: 322, y: 0.3, z: -180 }); G.player.pos.set(322, 0.2, -180); G.step(3);
    const offer = G.ui.promptText;
    G.input.pressed.add('KeyC'); G.step(3);
    const inTruck = G.player.state === 'drive' && G.player.car === truck;
    const bin = S.stink.items.find((it) => it.kind === 'bin');
    truck.pos.set(bin.home.x + 3, 0, bin.home.z); truck.yaw = 0; truck.speed = 0; G.step(5);   // bin on the right (−x)
    const lift = G.ui.promptText; G.input.pressed.add('KeyF'); G.step(1); G.step(60 * 4);
    const lifted = { done: bin.done, load: m.load };
    const bin2 = S.stink.items.find((it) => it.kind === 'bin' && !it.done);
    truck.pos.set(bin2.home.x - 3, 0, bin2.home.z); truck.yaw = 0; G.step(5); const wrong = G.ui.promptText;
    G.step(70); const gh = m.ghost, ghost = { vis: gh.visible, d: Math.hypot(gh.position.x - bin2.home.x, gh.position.z - bin2.home.z), road: G.world.groundHeight(gh.position.x, gh.position.z) };
    truck.pos.set(gh.position.x, 0, gh.position.z); truck.yaw = gh.rotation.y; truck.speed = 0; G.step(5); ghost.prompt = G.ui.promptText; // park in the ghost
    const bag = S.stink.items.find((it) => it.kind === 'bag');
    truck.pos.set(bag.home.x + 6, 0, bag.home.z); truck.yaw = 0; G.step(3);
    G.input.pressed.add('KeyC'); G.step(5);
    G.player.teleport({ x: bag.home.x + 1, y: 0.4, z: bag.home.z }); G.player.pos.set(bag.home.x + 1, bag.home.y + 0.2, bag.home.z); G.step(10);
    G.input.pressed.add('KeyF'); G.step(2); const carrying = !!m.carry;
    G.player.teleport({ x: truck.pos.x, y: 0.4, z: truck.pos.z - 4.5 }); G.player.pos.set(truck.pos.x, 0.25, truck.pos.z - 4.5); G.step(10);
    G.input.pressed.add('KeyF'); G.step(2); G.step(90);
    const thrown = { done: bag.done, load: m.load };
    G.player.teleport({ x: truck.pos.x + 2, y: 0.4, z: truck.pos.z }); G.step(3); G.input.pressed.add('KeyC'); G.step(3);
    truck.pos.set(344, 0.2, -168); truck.yaw = 0; truck.speed = 0; G.step(5);
    G.input.pressed.add('KeyF'); G.step(1); G.step(60 * 4); const dumped = m.load;
    for (const it of S.stink.items) it.done = true; G.step(70);
    return { offer, inTruck, lift, lifted, wrong, ghost, carrying, thrown, dumped, done: finish(), progress: G.save.progress['sq-garbage'], stinkGone: !window.__sq.garbage().stink };
  });
  assert(r.offer.includes('garbage truck') && r.inTruck, 'C gets into the garbage truck at the depot');
  assert(r.lift.includes('lift') && r.lifted.done && r.lifted.load === 1, 'a bin on the right is lifted and emptied by the arm');
  assert(r.wrong.includes('right'), 'a bin on the left side gets the "goes on the right" hint');
  assert(r.ghost.vis && Math.abs(r.ghost.d - 3) < 0.01 && r.ghost.road < 0.1 && r.ghost.prompt.includes('lift'), 'a ghost truck on the road beside the next bin: parked in it, the arm reaches the bin');
  assert(r.carrying && r.thrown.done && r.thrown.load === 2, 'a bag is picked up and thrown into the back');
  assert(r.dumped === 0, 'tipping into the depot pit empties the container');
  assert(r.done && r.progress && r.progress.done && r.stinkGone, 'cleaning everything wins and the stink is gone');
  await shot('sq_garbage.png');
};
