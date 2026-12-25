// A small HUD for the side quests: objective line, coin pill, meters, toasts, a speech box, a choice panel,
// a picture card and full-screen tints. It lives inside #hud so it hides with the rest of the HUD on menus.
// REQUEST(WP-A): fold these into ui.js (ui.objective / meter / counter / toast / choose / say) and drop this file.

const CSS = `
#sqhud { position: absolute; inset: 0; pointer-events: none; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; }
#sqhud .obj { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); padding: 8px 20px; border-radius: 999px; background: rgba(29, 21, 48, 0.82); border: 3px solid #ffe14d; font-size: 20px; font-weight: 900; white-space: nowrap; display: none; }
#sqhud .obj.on { display: block; animation: sqpop 0.35s cubic-bezier(0.2, 1.6, 0.4, 1); }
#sqhud .left { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
#sqhud .pill { padding: 5px 14px; border-radius: 999px; background: #ffe14d; color: #1d1530; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 18px; font-weight: 900; white-space: nowrap; }
#sqhud .meter { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 14px; background: rgba(29, 21, 48, 0.78); border: 2px solid rgba(255, 255, 255, 0.7); font-size: 16px; font-weight: 900; }
#sqhud .meter .ico { font-size: 22px; }
#sqhud .meter .bar { width: 150px; height: 14px; border-radius: 8px; background: rgba(255, 255, 255, 0.2); overflow: hidden; border: 2px solid #1d1530; }
#sqhud .meter .fill { display: block; height: 100%; border-radius: 6px; background: var(--c, #35b85a); transition: width 0.15s; }
#sqhud .toasts { position: absolute; left: 50%; top: 30%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; }
#sqhud .toast { padding: 6px 18px; border-radius: 16px; background: #fff; color: #1d1530; border: 3px solid #1d1530; box-shadow: 0 4px 0 #1d1530; font-size: 22px; font-weight: 900; animation: sqtoast 1.8s ease-out forwards; }
@keyframes sqtoast { 0% { opacity: 0; transform: translateY(10px) scale(0.7); } 12% { opacity: 1; transform: translateY(0) scale(1.08); } 20% { transform: scale(1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translateY(-18px); } }
@keyframes sqpop { 0% { transform: translateX(-50%) scale(0.6); } 100% { transform: translateX(-50%) scale(1); } }
#sqhud .say { position: absolute; left: 50%; bottom: 58px; transform: translateX(-50%); display: none; align-items: center; gap: 12px; max-width: 78vw; padding: 10px 20px 10px 12px; border-radius: 22px; background: #fff; color: #1d1530; border: 4px solid #1d1530; box-shadow: 0 6px 0 #1d1530; }
#sqhud .say.on { display: flex; animation: sqpop 0.3s ease-out; }
#sqhud .say .face { flex: none; width: 54px; height: 54px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; border: 3px solid #1d1530; background: var(--c, #ffe14d); }
#sqhud .say .who { font-size: 15px; font-weight: 900; color: var(--c2, #e8352c); }
#sqhud .say .txt { font-size: 22px; font-weight: 900; line-height: 1.2; }
#sqhud .choice { position: absolute; left: 50%; bottom: 150px; transform: translateX(-50%); display: none; flex-direction: column; align-items: center; gap: 10px; padding: 12px 18px 14px; border-radius: 24px; background: rgba(255, 255, 255, 0.96); color: #1d1530; border: 4px solid #1d1530; box-shadow: 0 7px 0 #1d1530; }
#sqhud .choice.on { display: flex; animation: sqpop 0.3s ease-out; }
#sqhud .choice .ttl { font: italic 900 26px Impact, "Arial Black", sans-serif; color: #2c9be8; -webkit-text-stroke: 1px #1d1530; paint-order: stroke fill; letter-spacing: 0.03em; }
#sqhud .choice .opts { display: flex; gap: 10px; }
#sqhud .choice .opt { position: relative; min-width: 92px; padding: 8px 10px 6px; border-radius: 16px; border: 4px solid #1d1530; background: #fff8dc; display: flex; flex-direction: column; align-items: center; font-weight: 900; font-size: 16px; box-shadow: 0 4px 0 #1d1530; }
#sqhud .choice .opt .ico { font-size: 38px; line-height: 1.1; }
#sqhud .choice .opt .k { position: absolute; left: -10px; top: -10px; width: 24px; height: 24px; border-radius: 50%; background: #ffe14d; border: 3px solid #1d1530; font-size: 15px; line-height: 24px; text-align: center; }
#sqhud .choice .opt.hi { background: #ffe14d; transform: translateY(-4px) scale(1.06); }
#sqhud .choice .opt.off { opacity: 0.4; }
#sqhud .choice .help { font-size: 14px; font-weight: 900; color: #6a6480; }
#sqhud .card { position: absolute; left: 18px; top: 50%; transform: translateY(-50%); display: none; min-width: 190px; max-width: 300px; padding: 12px 16px; border-radius: 20px; background: #fff; color: #1d1530; border: 4px solid #1d1530; box-shadow: 0 6px 0 #1d1530; font-size: 18px; font-weight: 900; text-align: center; }
#sqhud .card.on { display: block; }
#sqhud .card h4 { margin: 0 0 6px; font: italic 900 24px Impact, "Arial Black", sans-serif; color: #ff5a1f; -webkit-text-stroke: 1px #1d1530; paint-order: stroke fill; }
#sqhud .card .big { font-size: 46px; line-height: 1.15; }
#sqhud .tint { position: absolute; inset: 0; opacity: 0; transition: opacity 0.35s; }
#sqhud .results { position: absolute; left: 50%; top: 22%; transform: translateX(-50%); display: none; flex-direction: column; align-items: center; gap: 4px; min-width: 300px; padding: 14px 26px 12px; border-radius: 26px; background: #fff; color: #1d1530; border: 5px solid var(--c, #ffe14d); box-shadow: 0 6px 0 #1d1530; text-align: center; }
#sqhud .results.on { display: flex; animation: sqpop 0.35s cubic-bezier(0.2, 1.6, 0.4, 1); }
#sqhud .results .ttl { font: italic 900 30px Impact, "Arial Black", sans-serif; color: var(--c, #ff5a1f); -webkit-text-stroke: 1px #1d1530; paint-order: stroke fill; letter-spacing: 0.03em; }
#sqhud .results .stars { font-size: 44px; letter-spacing: 6px; line-height: 1.1; }
#sqhud .results .got { font-size: 24px; font-weight: 900; color: #c98a00; }
#sqhud .results .note { font-size: 17px; font-weight: 900; color: #4a4466; max-width: 420px; }
#sqhud .results .keys { font-size: 15px; font-weight: 900; color: #6a6480; margin-top: 4px; }
`;

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export class SideHud {
  constructor() {
    if (!document.getElementById('sqcss')) { const st = document.createElement('style'); st.id = 'sqcss'; st.textContent = CSS; document.head.appendChild(st); }
    const host = document.getElementById('hud') || document.getElementById('ui') || document.body;
    const el = (this.el = document.createElement('div'));
    el.id = 'sqhud';
    el.innerHTML = `<div class="tint"></div><div class="obj"></div><div class="left"><div class="pill coins"></div></div>
      <div class="toasts"></div><div class="card"></div><div class="choice"><div class="ttl"></div><div class="opts"></div><div class="help"></div></div>
      <div class="say"><div class="face"></div><div><div class="who"></div><div class="txt"></div></div></div>
      <div class="results"></div>`;
    host.appendChild(el);
    const q = (s) => el.querySelector(s);
    this.objEl = q('.obj'); this.leftEl = q('.left'); this.coinEl = q('.coins'); this.toastEl = q('.toasts');
    this.cardEl = q('.card'); this.choiceEl = q('.choice'); this.sayEl = q('.say'); this.tintEl = q('.tint'); this.resultsEl = q('.results');
    this.meters = new Map(); this.sayT = 0; this.tintT = 0; this.objText = ''; this.choiceState = null;
    this.coins(null);
  }

  objective(text) {
    if (text === this.objText) return;
    this.objText = text || '';
    this.objEl.textContent = this.objText;
    this.objEl.classList.remove('on'); void this.objEl.offsetWidth;
    if (this.objText) this.objEl.classList.add('on');
  }

  coins(n) { this.coinEl.style.display = n == null ? 'none' : ''; if (n != null) this.coinEl.textContent = `🪙 ${n}`; }

  // a bar (value 0..1) or, with `text`, a counter pill. null removes it.
  meter(id, o) {
    let m = this.meters.get(id);
    if (!o) { if (m) { m.remove(); this.meters.delete(id); } return; }
    if (!m) {
      m = document.createElement('div'); m.className = 'meter';
      m.innerHTML = '<span class="ico"></span><span class="lbl"></span><span class="bar"><span class="fill"></span></span>';
      this.leftEl.appendChild(m); this.meters.set(id, m);
    }
    m.querySelector('.ico').textContent = o.icon || '';
    m.querySelector('.lbl').textContent = o.label || o.text || '';
    const bar = m.querySelector('.bar');
    bar.style.display = o.text != null ? 'none' : '';
    if (o.text == null) { const f = bar.firstChild; f.style.width = `${Math.round(Math.max(0, Math.min(1, o.value || 0)) * 100)}%`; f.style.setProperty('--c', o.color || '#35b85a'); }
  }

  toast(text, color = '#1d1530') {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = text; t.style.color = color;
    this.toastEl.appendChild(t); setTimeout(() => t.remove(), 1900);
    while (this.toastEl.children.length > 3) this.toastEl.firstChild.remove();
  }

  say(who, text, secs = 4) {
    this.sayEl.style.setProperty('--c', who.color || '#ffe14d'); this.sayEl.style.setProperty('--c2', who.nameColor || '#e8352c');
    this.sayEl.querySelector('.face').textContent = who.face || '🙂';
    this.sayEl.querySelector('.who').textContent = who.name || '';
    this.sayEl.querySelector('.txt').textContent = text;
    this.sayEl.classList.remove('on'); void this.sayEl.offsetWidth; this.sayEl.classList.add('on');
    this.sayT = secs;
  }

  // a picture card on the left (invitation, order of the day …). html is trusted (built by us).
  card(title, html) {
    if (!title && !html) { this.cardEl.classList.remove('on'); return; }
    this.cardEl.innerHTML = `${title ? `<h4>${esc(title)}</h4>` : ''}${html || ''}`;
    this.cardEl.classList.add('on');
  }

  // Big numbered buttons. Pick with the number keys, or A/D (left stick) and Action. poll() returns the index once.
  choose(title, options, help = 'Press 1 2 3 4 — or A / D and F', refresh = false) {
    const keepHi = refresh && this.choiceState ? this.choiceState.hi : 0;
    this.choiceEl.querySelector('.ttl').textContent = title;
    this.choiceEl.querySelector('.help').textContent = help;
    const box = this.choiceEl.querySelector('.opts'); box.innerHTML = '';
    options.forEach((o, i) => {
      const b = document.createElement('div'); b.className = 'opt' + (o.off ? ' off' : '');
      b.innerHTML = `<span class="k">${i + 1}</span><span class="ico">${esc(o.icon || '')}</span><span>${esc(o.label || '')}</span>`;
      box.appendChild(b);
    });
    this.choiceEl.classList.add('on');
    // refresh = the same panel redrawn (a pick was made): no swallowed first press, keep the highlight
    const st = (this.choiceState = { n: options.length, hi: keepHi, held: 1, els: [...box.children], fresh: !refresh });
    this._hi();
    return st;
  }
  _hi() { const s = this.choiceState; if (s) s.els.forEach((e, i) => e.classList.toggle('hi', i === s.hi)); }
  pollChoice(input) {
    const s = this.choiceState; if (!s) return -1;
    if (s.fresh) { s.fresh = false; return -1; } // the press that opened the panel does not pick
    for (let i = 0; i < s.n; i++) if (input.pressed.has('Digit' + (i + 1)) || input.pressed.has('Numpad' + (i + 1))) { s.hi = i; this._hi(); return i; }
    const x = input.moveX;
    if (Math.abs(x) > 0.5) { if (s.held <= 0) { s.hi = (s.hi + (x > 0 ? 1 : -1) + s.n) % s.n; this._hi(); s.held = 1; } } else s.held = 0;
    if (input.actionPressed) return s.hi;
    return -1;
  }
  closeChoice() { this.choiceEl.classList.remove('on'); this.choiceState = null; }

  // the end of a quest: { title, color, stars (1–3), coins earned, note }. null hides it.
  results(r) {
    if (!r) { this.resultsEl.classList.remove('on'); return; }
    this.resultsEl.style.setProperty('--c', r.color || '#ffe14d');
    const stars = Math.max(1, Math.min(3, r.stars || 1));
    this.resultsEl.innerHTML = `<div class="ttl">${esc(r.title || 'Well done!')}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`
      + (r.coins > 0 ? `<div class="got">🪙 +${r.coins}</div>` : '') + (r.note ? `<div class="note">${esc(r.note)}</div>` : '')
      + '<div class="keys">Press <b>F</b> to finish</div>';
    this.resultsEl.classList.remove('on'); void this.resultsEl.offsetWidth; this.resultsEl.classList.add('on');
  }

  tint(color, secs = 1, alpha = 0.35) {
    this.tintEl.style.background = color.startsWith('radial') ? color : `radial-gradient(ellipse at center, transparent 35%, ${color})`;
    this.tintEl.style.opacity = alpha; this.tintT = secs;
  }

  update(dt) {
    if (this.sayT > 0) { this.sayT -= dt; if (this.sayT <= 0) this.sayEl.classList.remove('on'); }
    if (this.tintT > 0) { this.tintT -= dt; if (this.tintT <= 0) this.tintEl.style.opacity = 0; }
  }

  clear() {
    this.objective(''); this.card(); this.closeChoice(); this.coins(null); this.results(null);
    for (const id of [...this.meters.keys()]) this.meter(id, null);
    this.sayEl.classList.remove('on'); this.sayT = 0;
  }
}
