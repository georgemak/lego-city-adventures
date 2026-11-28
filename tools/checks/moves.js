// On foot: start spot, walk and run speeds, a modest jump, stepping up onto low things, no wall climbing, getting out of the water.
module.exports = async (page, assert, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  // run n frames with keys held (and one-frame presses), camera fixed at yaw; returns what happened
  const play = (o) => ev((o) => {
    const g = window.__game, p = g.player;
    if (o.at) { p.teleport({ x: o.at[0], y: o.at[1], z: o.at[2] }); p.pos.set(...o.at); g.cam.first = true; g.step(20); }
    g.input.keys.clear(); (o.keys || []).forEach((k) => g.input.keys.add(k));
    const st = new Set(), y0 = p.pos.y; let maxSp = 0, maxY = -1e9, maxZ = -1e9, minZ = 1e9;
    for (let i = 0; i < o.n; i++) {
      g.cam.yaw = o.yaw; g.cam.idle = 0; if (o.press && o.press[i]) g.input.pressed.add(o.press[i]);
      g.step(1); st.add(p.state); maxSp = Math.max(maxSp, Math.hypot(p.vel.x, p.vel.z)); maxY = Math.max(maxY, p.pos.y); maxZ = Math.max(maxZ, p.pos.z); minZ = Math.min(minZ, p.pos.z);
    }
    g.input.keys.clear(); g.step(30);
    return { st: [...st], maxSp: +maxSp.toFixed(2), rise: +(maxY - y0).toFixed(2), maxY: +maxY.toFixed(2), maxZ: +maxZ.toFixed(2), minZ: +minZ.toFixed(2), end: p.state, pos: p.pos.toArray().map((v) => +v.toFixed(2)) };
  }, o);

  let r = await ev(() => { const g = window.__game, p = g.player; g.goHome(); g.step(30); return { st: p.state, pos: p.pos.toArray().map((v) => +v.toFixed(2)), inside: !!g.world.pointInside(p.pos.x, p.pos.y + 1, p.pos.z) }; });
  assert(r.st === 'ground' && Math.abs(r.pos[1] - 0.2) < 0.05 && Math.abs(r.pos[2] - 27) < 0.5, 'player starts standing on the pavement outside the start building ' + JSON.stringify(r.pos));
  await shot('moves_start.png');

  const LAWN = [0, 0.2, -142]; // open grass in the park
  r = await play({ at: LAWN, keys: ['KeyW'], n: 90, yaw: Math.PI });
  assert(r.maxSp > 8.5 && r.maxSp < 9.5, 'walking tops out near 9 m/s (' + r.maxSp + ')');
  r = await play({ at: LAWN, keys: ['KeyW', 'ShiftLeft'], n: 90, yaw: Math.PI });
  assert(r.maxSp > 13.5 && r.maxSp < 14.5, 'Shift runs at about 14 m/s (' + r.maxSp + ')');
  r = await play({ at: LAWN, keys: ['Space'], press: { 0: 'Space' }, n: 80, yaw: Math.PI });
  assert(r.st.includes('air') && r.rise > 1.5 && r.rise < 2.5 && r.end === 'ground', 'Space jumps about 2 m and lands again (' + r.rise + ' m), holding it does nothing more');
  assert(r.st.every((s) => s === 'ground' || s === 'air'), 'no leftover swing or zip states: ' + r.st.join(','));

  // the fountain rim is about 1 m above the park: walking into it climbs up
  r = await play({ at: [0, 0.2, -252 + 12], keys: ['KeyW'], n: 120, yaw: 0 });
  assert(r.st.includes('mantle') && r.maxY > 1.1, 'walking into the fountain steps up onto its rim (' + r.maxY + ' m)');
  await shot('moves_fountain.png');

  // a building wall is not climbable
  r = await play({ at: [0, 0.2, 27], keys: ['KeyW', 'Space'], press: { 0: 'Space', 40: 'Space', 80: 'Space' }, n: 140, yaw: 0 });
  assert(r.maxY < 3 && r.minZ > 22.5 + 0.6, 'running and jumping at the start building does not climb it (max ' + r.maxY + ' m, z ' + r.minZ + ')');

  // falling in the river puts the player back on the promenade
  r = await ev(() => { const g = window.__game, p = g.player; p.teleport({ x: 200, y: 6, z: 1000 }); p.pos.set(200, 6, 1000); g.step(90); return { st: p.state, pos: p.pos.toArray().map((v) => +v.toFixed(2)) }; });
  assert(r.st === 'ground' && Math.abs(r.pos[1] - 0.2) < 0.05 && r.pos[2] <= 892 + 6, 'falling in the water climbs back out onto the promenade ' + JSON.stringify(r.pos));
};
