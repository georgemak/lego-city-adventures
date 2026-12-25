// Side quest Bubbles Car Wash: pay at the booth, the light stays red until the car ahead is out, hands off and the
// conveyor pulls you through soap, brushes, rinse and dryers; the car comes out clean and shiny.
//   node tools/checks/run.cjs sq-carwash
module.exports = async (page, assert, shot) => {
  const r = await page.evaluate(() => {
    const G = window.__game;
    G.save.coins = 20; G.save.carDirt = 0.8; G.missions.start('sq-carwash'); G.step(3);
    const m = G.missions.active;
    const card = () => !!document.querySelector('#sqhud .results.on'), finish = () => { const shown = card(); G.step(50); G.input.pressed.add('KeyF'); G.step(2); return shown && !G.missions.active; }; // the results card, then F
    G.player.teleport({ x: 84, y: 0.3, z: -40 }); G.car.pos.set(84, 0, -36); G.car.yaw = 0; G.car.speed = 0; G.step(2);
    G.input.pressed.add('KeyC'); G.step(2);
    G.input.keys.add('KeyW'); for (let i = 0; i < 300 && G.car.pos.z < -26; i++) G.step(1);
    G.input.keys.delete('KeyW'); G.input.keys.add('KeyS'); for (let i = 0; i < 120 && Math.abs(G.car.speed) > 0.2; i++) G.step(1);
    G.input.keys.delete('KeyS'); G.step(30);
    const paid = { stage: m.stage, coins: G.save.coins };
    G.step(60 * 8); const green = m.stage;
    for (let i = 0; i < 60 * 25 && m.st8.some((s) => s.state !== 'done'); i++) G.step(1);
    const stations = m.st8.map((s) => s.state).join();
    G.input.keys.add('KeyW'); for (let i = 0; i < 200 && !card(); i++) G.step(1); G.input.keys.delete('KeyW'); G.step(10);
    return { paid, green, stations, done: finish(), progress: G.save.progress['sq-carwash'], dirt: G.save.carDirt, shiny: G.car.mA.roughness < 0.2 };
  });
  assert(r.paid.stage === 'wait' && r.paid.coins === 15, 'stopping at the booth pays 5 and waits for the light');
  assert(r.green === 'wash', 'the light turns green once the car ahead is out');
  assert(r.stations === 'done,done,done,done', 'hands off: the conveyor pulls the car through all four stations');
  assert(r.done && r.progress && r.progress.stars === 3, 'out the exit: the wash is done, 3 stars');
  assert(r.dirt < 0.05 && r.shiny, 'the car is clean and shiny');
  await shot('sq_carwash.png');
};
