// Mission 1's own HUD pieces: what to do, what Ivy says, the light ahead, the speedometer, warnings, and the
// fail / licence cards. Built here (not in ui.js) so the lesson is self-contained; it sits on top of the game HUD.
// REQUEST(WP-A): objective, say, trafficLight, speedo, counter and the cards belong in ui.js for every adventure.

const CSS = `
#m1hud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; color: #1d1530; }
#m1hud .obj { position: absolute; left: 14px; top: 14px; max-width: 46vw; padding: 8px 16px; border-radius: 16px; background: #ffe14d; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; font-size: 21px; font-weight: 900; opacity: 0; transform: translateY(-10px); transition: opacity .25s, transform .25s; }
#m1hud .obj.on { opacity: 1; transform: none; }
#m1hud .say { position: absolute; left: 14px; top: 78px; display: flex; gap: 10px; align-items: flex-start; max-width: min(460px, 46vw); padding: 10px 16px 10px 10px; border-radius: 20px; background: #fff; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; opacity: 0; transform: translateX(-20px); transition: opacity .25s, transform .25s; }
#m1hud .say.on { opacity: 1; transform: none; }
#m1hud .say .face { flex: none; width: 52px; height: 52px; border-radius: 50%; background: #7fd6b4; border: 3px solid #1d1530; font-size: 32px; line-height: 50px; text-align: center; }
#m1hud .say b { display: block; font-size: 15px; color: #12a37f; }
#m1hud .say p { margin: 2px 0 0; font-size: 20px; font-weight: 900; line-height: 1.25; }
#m1hud .light { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 12px 6px; border-radius: 18px; background: #20242e; border: 4px solid #1d1530; box-shadow: 0 5px 0 #1d1530; color: #fff; opacity: 0; transition: opacity .2s; }
#m1hud .light.on { opacity: 1; }
#m1hud .light i { width: 34px; height: 34px; border-radius: 50%; background: #3a3f4c; border: 2px solid #11131a; }
#m1hud .light i.r.lit { background: #ff3b30; box-shadow: 0 0 18px #ff3b30; }
#m1hud .light i.y.lit { background: #ffc21f; box-shadow: 0 0 18px #ffc21f; }
#m1hud .light i.g.lit { background: #35e06a; box-shadow: 0 0 18px #35e06a; }
#m1hud .light span { font-size: 15px; font-weight: 900; }
#m1hud .light.stop i.r.lit { animation: m1blink .45s ease-in-out infinite alternate; }
@keyframes m1blink { from { transform: scale(1); } to { transform: scale(1.18); } }
#m1hud .speed { position: absolute; left: 14px; bottom: 14px; width: 150px; height: 120px; opacity: 0; transition: opacity .2s; }
#m1hud .speed.on { opacity: 1; }
#m1hud .speed svg { position: absolute; inset: 0; }
#m1hud .speed .num { position: absolute; left: 0; right: 0; top: 50px; text-align: center; font: italic 900 40px Impact, "Arial Black", sans-serif; color: #fff; -webkit-text-stroke: 2px #1d1530; paint-order: stroke fill; }
#m1hud .speed .unit { position: absolute; left: 0; right: 0; top: 94px; text-align: center; font-size: 13px; font-weight: 900; color: #fff; -webkit-text-stroke: 1px #1d1530; paint-order: stroke fill; }
#m1hud .speed .limit { position: absolute; right: -40px; top: 10px; width: 50px; height: 50px; border-radius: 50%; background: #fff; border: 7px solid #e8352c; box-sizing: border-box; font: 900 20px/36px "Arial Black", sans-serif; text-align: center; display: none; }
#m1hud .speed .limit.on { display: block; }
#m1hud .speed .limit.over { animation: m1blink .3s ease-in-out infinite alternate; }
#m1hud .warn { position: absolute; right: 14px; top: 326px; padding: 6px 14px; border-radius: 999px; background: #fff; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 18px; font-weight: 900; display: none; }
#m1hud .warn.on { display: block; }
#m1hud .warn.hot { background: #ffcfc9; }
#m1hud .card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(.6); width: min(520px, 90vw); padding: 18px 26px 20px; border-radius: 28px; background: #fff; border: 5px solid #1d1530; box-shadow: 0 10px 0 #1d1530; text-align: center; opacity: 0; transition: opacity .25s, transform .3s cubic-bezier(.2,1.6,.4,1); }
#m1hud .card.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
#m1hud .card h1 { margin: 0; font: italic 900 64px/1 Impact, "Arial Black", sans-serif; color: #ff5a1f; -webkit-text-stroke: 3px #1d1530; paint-order: stroke fill; text-shadow: 0 5px 0 #1d1530; transform: rotate(-3deg); }
#m1hud .card .why { margin: 12px 0 6px; font-size: 26px; font-weight: 900; }
#m1hud .card .hint { margin: 0 0 14px; padding: 8px 12px; border-radius: 14px; background: #eef4ff; border: 2px dashed #9fb4d8; font-size: 18px; }
#m1hud .card .keys { font-size: 18px; font-weight: 900; }
#m1hud .card .keys b { display: inline-block; padding: 1px 10px; border-radius: 8px; background: #ffe14d; border: 3px solid #1d1530; }
#m1hud .lic { display: flex; gap: 16px; align-items: center; margin: 14px 0; padding: 12px; border-radius: 16px; background: linear-gradient(135deg, #dff3ff, #fff6d6); border: 3px solid #1d1530; text-align: left; }
#m1hud .lic .pic { flex: none; width: 86px; height: 104px; border-radius: 12px; border: 3px solid #1d1530; display: flex; align-items: center; justify-content: center; font-size: 56px; }
#m1hud .lic .who { font: italic 900 30px Impact, "Arial Black", sans-serif; letter-spacing: .02em; }
#m1hud .lic .row { font-size: 15px; font-weight: 900; }
#m1hud .lic .stamp { margin-top: 6px; display: inline-block; padding: 2px 10px; border-radius: 8px; border: 3px solid #35b85a; color: #35b85a; font-weight: 900; transform: rotate(-6deg); }
#m1hud .stars { font-size: 44px; letter-spacing: 6px; color: #e0a800; -webkit-text-stroke: 2px #1d1530; paint-order: stroke fill; }
#m1hud .stars .off { color: #d8d4e0; }
#m1hud .coins { font-size: 22px; font-weight: 900; margin-bottom: 10px; }
`;

const ARC = 'M 20 92 A 58 58 0 1 1 130 92'; // the speedometer's dial

export class Hud {
  constructor(parent) {
    if (!document.getElementById('m1-style')) { const s = document.createElement('style'); s.id = 'm1-style'; s.textContent = CSS; document.head.appendChild(s); }
    const el = (this.root = document.createElement('div'));
    el.id = 'm1hud';
    el.innerHTML = `
      <div class="obj"></div>
      <div class="say"><div class="face">👩‍🏫</div><div><b>Instructor Ivy</b><p></p></div></div>
      <div class="light"><i class="r"></i><i class="y"></i><i class="g"></i><span></span></div>
      <div class="speed"><svg viewBox="0 0 150 120"><path d="${ARC}" fill="none" stroke="#1d1530" stroke-width="16" stroke-linecap="round"/>
        <path d="${ARC}" fill="none" stroke="#5b6374" stroke-width="10" stroke-linecap="round"/>
        <path class="bar" d="${ARC}" fill="none" stroke="#35e06a" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>
        <path class="mark" d="${ARC}" fill="none" stroke="#ff3b30" stroke-width="16" pathLength="100" stroke-dasharray="0 100"/></svg>
        <div class="num">0</div><div class="unit">km/h</div><div class="limit">30</div></div>
      <div class="warn">⚠️ 0/3</div>
      <div class="card"></div>`;
    parent.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.obj = q('.obj'); this.sayEl = q('.say'); this.sayText = q('.say p'); this.lightEl = q('.light'); this.lightDist = q('.light span');
    this.lamps = { R: q('.light .r'), Y: q('.light .y'), G: q('.light .g') };
    this.speedEl = q('.speed'); this.num = q('.speed .num'); this.bar = q('.speed .bar'); this.mark = q('.speed .mark'); this.limitEl = q('.speed .limit');
    this.warnEl = q('.warn'); this.cardEl = q('.card');
    this.sayT = 0; this._last = {};
  }

  // only touch the DOM when something changed
  _set(key, val, fn) { if (this._last[key] === val) return; this._last[key] = val; fn(val); }

  objective(text) {
    this._set('obj', text || '', (t) => { if (t) this.obj.textContent = '🎯 ' + t; this.obj.classList.toggle('on', !!t); });
  }

  say(text, secs) { this.sayText.textContent = text; this.sayEl.classList.add('on'); this.sayT = secs; }

  light(state, dist, stop) {
    this._set('light', state ? state + (stop ? '!' : '') : '', () => {
      this.lightEl.classList.toggle('on', !!state); this.lightEl.classList.toggle('stop', !!stop);
      for (const k in this.lamps) this.lamps[k].classList.toggle('lit', k === state);
    });
    if (state) this._set('ldist', Math.max(0, Math.round(dist)), (d) => { this.lightDist.textContent = d + ' m'; });
  }

  speedo(on, kmh = 0, limit = 0, over = false) {
    this._set('spOn', on, (v) => this.speedEl.classList.toggle('on', v));
    if (!on) return;
    const k = Math.round(kmh);
    this._set('sp', k, () => {
      this.num.textContent = k;
      const f = Math.min(100, (k / 90) * 100);
      this.bar.setAttribute('stroke-dasharray', `${f} 100`);
      this.bar.setAttribute('stroke', over ? '#ff3b30' : k > 60 ? '#ffc21f' : '#35e06a');
    });
    this._set('lim', limit + (over ? '!' : ''), () => {
      this.limitEl.classList.toggle('on', !!limit); this.limitEl.classList.toggle('over', !!over); this.limitEl.textContent = limit;
      const at = (limit / 90) * 100;
      this.mark.setAttribute('stroke-dasharray', limit ? `0 ${at - 0.8} 1.6 100` : '0 100');
    });
  }

  warnings(n, max) {
    this._set('warn', max ? n + '/' + max : '', (t) => {
      this.warnEl.classList.toggle('on', !!t); this.warnEl.textContent = '⚠️ ' + t; this.warnEl.classList.toggle('hot', n >= max - 1 && n > 0);
    });
  }

  failCard(why, hint) {
    this.cardEl.innerHTML = `<h1>OOPS!</h1><div class="why">${why}</div><div class="hint">💡 ${hint}</div>
      <div class="keys">Press <b>F</b> to try again &nbsp;·&nbsp; <b>H</b> to stop the lesson</div>`;
    this.cardEl.classList.add('on');
  }

  licenceCard({ name, shirt, stars, coins, date }) {
    const st = [1, 2, 3].map((i) => `<span class="${i <= stars ? '' : 'off'}">★</span>`).join('');
    this.cardEl.innerHTML = `<h1 style="font-size:48px;color:#35b85a">YOU PASSED!</h1>
      <div class="lic"><div class="pic" style="background:${shirt}">🙂</div>
        <div><div class="row">BRICK CITY DRIVING LICENCE</div><div class="who">${name}</div>
        <div class="row">Passed on ${date} · Learner car</div><div class="stamp">✔ APPROVED</div></div></div>
      <div class="stars">${st}</div><div class="coins">+${coins} 🪙</div>
      <div class="keys">Press <b>F</b> to finish</div>`;
    this.cardEl.classList.add('on');
  }

  hideCard() { this.cardEl.classList.remove('on'); }

  update(dt) {
    if (this.sayT > 0) { this.sayT -= dt; if (this.sayT <= 0) this.sayEl.classList.remove('on'); }
  }

  dispose() { this.root.remove(); const s = document.getElementById('m1-style'); if (s) s.remove(); }
}
