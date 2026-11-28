// Browser-side helper for the checks: drives the hero's car by holding keys, one frame at a time.
// Loaded into the page with page.addScriptTag; defines window.__autopilot(game) → { go, stop, reverseTo, press, log }.
// Steering: A turns the car left (yaw up), D right (yaw down). Lights: in Mission 1's city stage it brakes for any
// light that is not green, using the mission's own light widget state.
window.__autopilot = function (G) {
  const K = G.input.keys, A = { log: [], last: '' };
  const mission = () => G.missions.active;
  A.watch = () => {
    const m = mission(), s = m ? m.stage + (m.stage === 'city' ? ':' + m.target : '') : 'none';
    if (s !== A.last) { A.log.push(s); A.last = s; }
  };
  A.press = (k) => { G.input.pressed.add(k); G.step(1); A.watch(); };
  const ang = (x, z) => { const c = G.car; const d = Math.atan2(x - c.pos.x, z - c.pos.z) - c.yaw; return Math.atan2(Math.sin(d), Math.cos(d)); };
  const steer = (d) => { K.delete('KeyA'); K.delete('KeyD'); if (d > 0.04) K.add('KeyA'); else if (d < -0.04) K.add('KeyD'); };
  const speedTo = (v) => { const s = G.car.speed; K.delete('KeyW'); K.delete('KeyS'); if (s < v - 0.5) K.add('KeyW'); else if (s > v + 1.5) K.add('KeyS'); };
  A.lights = true;
  // drive to (x, z) at speed v; false if the mission failed/finished on the way or it took too long
  A.go = (x, z, v, r = 2.2, max = 3000) => {
    for (let i = 0; i < max; i++) {
      const c = G.car, m = mission();
      if (Math.hypot(x - c.pos.x, z - c.pos.z) < r) { K.delete('KeyS'); return true; } // keep going (W/A/D) into the next leg
      if (!m || m.stage === 'failed' || m.stage === 'licence') { K.clear(); return false; }
      let vv = v;
      if (A.lights && m.stage === 'city') {
        const st = m.hud._last.light || '', d = m.hud._last.ldist;
        if (st && st[0] !== 'G' && d < 14) vv = d < 2.5 ? 0 : 3;
      }
      steer(ang(x, z));
      if (vv === 0) { K.delete('KeyW'); if (G.car.speed > 0.3) K.add('KeyS'); else K.delete('KeyS'); } else speedTo(vv);
      G.step(1); A.watch();
    }
    K.clear();
    return false;
  };
  A.release = () => { K.clear(); G.step(1); };
  A.stop = (n = 60) => {
    for (let i = 0; i < 240 && Math.abs(G.car.speed) > 0.2; i++) { K.clear(); K.add(G.car.speed > 0 ? 'KeyS' : 'KeyW'); G.step(1); }
    K.clear(); G.step(n); A.watch();
  };
  A.reverseTo = (z) => { for (let i = 0; i < 400 && G.car.pos.z > z; i++) { K.clear(); if (G.car.speed > -3) K.add('KeyS'); G.step(1); } A.stop(70); };
  return A;
};
