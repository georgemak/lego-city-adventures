// The parked car: solid on foot, get in with the special key, drive, steer, turbo, handbrake, horn, get out, top speed, drift, back to start.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  let r = await ev(() => { const g = window.__game; g.goHome(); g.step(20); return { prompt: g.ui.promptText, reach: g.car.inReach(g.player.pos), car: g.car.pos.toArray(), yaw: g.car.yaw }; });
  assert(r.car[0] === -4 && r.car[1] === 0 && r.car[2] === 33.6 && Math.abs(r.yaw + Math.PI / 2) < 1e-6, 'car starts parked at the kerb, facing west with the traffic');
  assert(!r.reach && r.prompt === '', 'no prompt at the start spot, 7.7 m from the car');
  // walk south straight at its side: it is solid
  r = await ev(() => {
    const g = window.__game, p = g.player; p.teleport({ x: -4, y: 0.2, z: 29 }); p.pos.set(-4, 0.2, 29); g.step(10); g.input.keys.add('KeyW');
    let maxZ = 0; for (let i = 0; i < 60; i++) { g.cam.yaw = Math.PI; g.cam.idle = 0; g.step(1); maxZ = Math.max(maxZ, p.pos.z); } g.input.keys.clear(); g.step(2);
    return { maxZ: +maxZ.toFixed(2), prompt: g.ui.promptText, st: p.state };
  });
  assert(r.maxZ < 32.2, 'walking into the parked car stops at its side (z=' + r.maxZ + ')');
  assert(r.prompt.includes('Press'), 'prompt shows next to the car: ' + r.prompt);
  await shot('car_prompt.png');
  // special key: hop in
  r = await ev(() => { const g = window.__game; g.input.pressed.add('KeyC'); g.step(1); g.step(10); return { st: g.player.state, driven: g.car.driven, keys: g.ui.keys.textContent }; });
  assert(r.st === 'drive' && r.driven, 'C puts the player in the car');
  assert(r.keys.includes('get out'), 'key bar switches to driving controls');
  // drive off west along the street
  r = await ev(() => { const g = window.__game; g.input.keys.add('KeyW'); for (let i = 0; i < 120; i++) g.step(1); return { pos: g.car.pos.toArray().map((v) => +v.toFixed(2)), speed: g.car.speed }; });
  assert(r.pos[0] < -25 && Math.abs(r.pos[2] - 33.6) < 3, 'car drove west along the street ' + JSON.stringify(r.pos));
  assert(r.speed > 15, 'car got up to speed: ' + r.speed.toFixed(1));
  await shot('car_drive.png');
  // steer right: the car faces west, so it swings round to the north
  r = await ev(() => { const g = window.__game, y0 = g.car.yaw; g.input.keys.add('KeyD'); g.step(30); g.input.keys.delete('KeyD'); g.step(10); return { turned: +(g.car.yaw - y0).toFixed(2) }; });
  assert(r.turned < -0.3, 'steering right turns the car clockwise (' + r.turned + ' rad)');
  // turbo, handbrake, horn
  r = await ev(() => { const g = window.__game; g.input.keys.add('ShiftLeft'); g.step(30); const turbo = g.car.turbo; g.input.keys.delete('ShiftLeft'); g.input.keys.add('Space'); g.input.pressed.add('Space'); let air = false; for (let i = 0; i < 20; i++) { g.step(1); air = air || !g.car.grounded; } const hb = g.car.handbrake; g.input.keys.delete('Space'); g.step(60); g.input.pressed.add('KeyB'); g.step(1); return { turbo, air, hb }; });
  assert(r.turbo, 'Shift gives turbo'); assert(!r.air && r.hb, 'Space is the handbrake, not a hop');
  // brake to a stop, hop out
  r = await ev(() => { const g = window.__game; g.input.keys.delete('KeyW'); g.input.keys.add('KeyS'); for (let i = 0; i < 200 && g.car.speed > 0.5; i++) g.step(1); g.input.keys.delete('KeyS'); g.step(3); const carPos = g.car.pos.clone(); g.input.pressed.add('KeyC'); g.step(1); g.step(60); return { st: g.player.state, driven: g.car.driven, d: g.player.pos.distanceTo(carPos), keys: g.ui.keys.textContent, prompt: g.ui.promptText }; });
  assert(r.st === 'ground' && !r.driven, 'C again puts the player back on foot');
  assert(r.d > 1.5 && r.d < 4, 'player stands beside the car (' + r.d.toFixed(2) + ' m)');
  assert(r.keys.includes('walk') && r.prompt.includes('Press'), 'on-foot key bar and prompt are back');
  await shot('car_exit.png');
  // H: player back at the start, car back in its spot
  r = await ev(() => { const g = window.__game; g.input.pressed.add('KeyH'); g.step(1); g.step(30); return { p: g.player.pos.toArray().map((v) => +v.toFixed(1)), car: g.car.pos.toArray() }; });
  assert(r.p[0] === 0 && r.p[2] === 27 && r.car[0] === -4 && r.car[2] === 33.6, 'H returns the player to the start and the car to its spot');
  // top speed, and too much gas in a fast turn drifts and then grips again (in an empty space, so nothing is in the way)
  r = await ev(() => {
    const g = window.__game, c = g.car, p = g.player, K = g.input.keys, W = g.world, keep = [W.collideSphere, W.groundHeight, W.keepOnLand, g.props.dynamic];
    W.collideSphere = function () { const q = this.res; q.ground = q.wall = q.ceil = false; return q; }; W.groundHeight = () => 0; W.keepOnLand = () => false; g.props.dynamic = () => null;
    const go = (v, keys, n) => { K.clear(); c.place(0, 0, 0); if (p.state !== 'drive') p.enterCar(c); c.vel.set(0, 0, v); keys.forEach((k) => K.add(k)); let b = 0; for (let i = 0; i < n; i++) { g.step(1); if (c.speed > 4) b = Math.max(b, Math.abs(Math.atan2(c.slip, c.speed)) * 57.3); } return b; };
    go(0, ['KeyW'], 480); const top = c.speed * 3.6;
    const slow = go(8, ['KeyW', 'KeyD'], 40), coast = go(20, ['KeyD'], 60), gas = go(20, ['KeyW', 'KeyD'], 90);
    K.delete('KeyD'); g.step(30); const after = Math.abs(Math.atan2(c.slip, c.speed)) * 57.3, hb = go(20, ['KeyD', 'Space'], 45); go(20, ['Space'], 45); const held = c.speed;
    K.clear(); [W.collideSphere, W.groundHeight, W.keepOnLand, g.props.dynamic] = keep; p.exitCar(); g.goHome(); g.step(30);
    return { top, slow, coast, gas, after, hb, held };
  });
  assert(Math.abs(r.top - 100) < 1, 'top speed is 100 km/h (' + r.top.toFixed(1) + ')');
  assert(r.gas > 12 && r.gas < 35 && r.gas > r.coast + 4 && r.slow < 8, 'gas + turn at speed drifts a bit: ' + r.gas.toFixed(0) + '° (coasting ' + r.coast.toFixed(0) + '°, slow ' + r.slow.toFixed(0) + '°)');
  assert(r.after < 4, 'and it grips again when the wheel is straight (' + r.after.toFixed(1) + '°)');
  assert(r.hb > 20 && r.held < 15, 'the handbrake slides it round (' + r.hb.toFixed(0) + '°) and slows it down (20 to ' + r.held.toFixed(1) + ' m/s)');
  // drive at the start building: bonk, no tunnelling
  r = await ev(() => { const g = window.__game, p = g.player; p.teleport({ x: -4, y: 0.2, z: 30.5 }); p.pos.set(-4, 0.2, 30.5); g.step(2); g.input.pressed.add('KeyC'); g.step(1); g.input.keys.add('KeyW'); g.input.keys.add('KeyD'); g.step(240); g.input.keys.clear(); const c = g.car.pos; return { st: p.state, inside: !!g.world.pointInside(c.x, c.y + 1, c.z), pos: c.toArray().map((v) => +v.toFixed(1)) }; });
  assert(r.st === 'drive' && !r.inside, 'car never ends up inside a building ' + JSON.stringify(r.pos));
};
