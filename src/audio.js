// All sound is synthesized: no audio files needed.
const MELODY = [
  [4, null, 7, null, 12, null, 7, 4], [2, 4, null, 7, null, null, null, null],
  [4, null, 9, null, 12, null, 9, 4], [2, 4, null, 9, null, null, null, null],
  [5, null, 9, null, 12, null, 9, 5], [4, 5, null, 9, null, null, 7, null],
  [7, null, 11, null, 14, null, 11, 7], [5, 7, null, 11, null, 14, 12, 11],
];
const ROOTS = [0, 0, -3, -3, -7, -7, -5, -5]; // C, Am, F, G (relative to C3)
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

export class AudioSys {
  constructor() {
    this.ctx = null; this.muted = false; this.musicOn = true; this.voiceOn = true;
    this._step = 0; this._next = 0; this._voice = null; this.intense = 0;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.9;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 0.8; this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = this.musicOn ? 0.5 : 0; this.music.connect(this.master);
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = nb;
    // wind loop for the feeling of speed (running, driving fast)
    const ws = ctx.createBufferSource(); ws.buffer = nb; ws.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 500; wf.Q.value = 0.7;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    ws.connect(wf); wf.connect(this.windGain); this.windGain.connect(this.sfx); ws.start();
    this.windFilter = wf;
    this._next = ctx.currentTime + 0.15;
    this._timer = setInterval(() => this._schedule(), 90);
  }

  setMuted(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.9; if (m) this.hush(); }
  setMusic(on) { this.musicOn = on; if (this.music) this.music.gain.value = on ? 0.5 : 0; }
  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); this.hush(); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }

  tone(freq, dur, o = {}) {
    const ctx = this.ctx; if (!ctx) return;
    const t = (o.at != null ? o.at : ctx.currentTime) + (o.delay || 0);
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.to), t + dur);
    const vol = o.vol != null ? o.vol : 0.3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + (o.attack || 0.006));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(o.dest || this.sfx);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  noise(dur, o = {}) {
    const ctx = this.ctx; if (!ctx) return;
    const t = (o.at != null ? o.at : ctx.currentTime) + (o.delay || 0);
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const g = ctx.createGain(); const vol = o.vol != null ? o.vol : 0.3;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(o.dest || this.sfx);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }

  _schedule() {
    const ctx = this.ctx; if (!ctx || ctx.state !== 'running') return;
    const stepDur = 60 / 124 / 2;
    if (this._next < ctx.currentTime - 0.5) this._next = ctx.currentTime + 0.05;
    while (this._next < ctx.currentTime + 0.25) {
      const s = this._step % 64, bar = (s / 8) | 0, i = s % 8, t = this._next, m = this.music;
      const root = 48 + ROOTS[bar];
      if (i === 0 || i === 3 || i === 6) this.tone(midi(root - 12), stepDur * 1.3, { at: t, type: 'triangle', vol: 0.22, dest: m });
      if (i === 4) this.tone(midi(root), stepDur * 1.2, { at: t, type: 'triangle', vol: 0.18, dest: m });
      const n = MELODY[bar][i];
      if (n != null) {
        this.tone(midi(72 + n), stepDur * 1.5, { at: t, type: 'square', vol: 0.045, dest: m });
        this.tone(midi(84 + n), stepDur * 0.9, { at: t, type: 'sine', vol: 0.05, dest: m });
      }
      if (i === 0 || i === 4) this.tone(120, 0.14, { at: t, to: 40, vol: 0.3, dest: m });
      if (i === 2 || i === 6) this.noise(0.09, { at: t, f: 1800, q: 0.8, vol: 0.12, dest: m });
      if (i % 2 === 1 || this.intense > 0.5) this.noise(0.03, { at: t, f: 7000, type: 'highpass', vol: 0.05, dest: m });
      if (this.intense > 0.5 && (i === 3 || i === 7)) this.tone(90, 0.1, { at: t, to: 45, vol: 0.22, dest: m });
      this._next += stepDur; this._step++;
    }
  }

  wind(speed) {
    if (!this.windGain) return;
    const v = Math.min(1, Math.max(0, (speed - 12) / 34));
    this.windGain.gain.value += (v * 0.22 - this.windGain.gain.value) * 0.1;
    this.windFilter.frequency.value = 350 + v * 900;
  }

  jump() { this.tone(260, 0.18, { to: 640, vol: 0.22 }); }
  land(big) { this.tone(big ? 110 : 150, 0.16, { to: 45, vol: big ? 0.5 : 0.3 }); this.noise(0.1, { f: 320, type: 'lowpass', vol: big ? 0.3 : 0.15 }); }
  coin(n) { const b = 880 * Math.pow(2, Math.min(n, 12) / 12); this.tone(b, 0.09, { type: 'square', vol: 0.09 }); this.tone(b * 1.5, 0.2, { type: 'square', vol: 0.09, delay: 0.07 }); }
  boing() { this.tone(170, 0.12, { to: 520, vol: 0.35 }); this.tone(520, 0.32, { to: 240, vol: 0.3, delay: 0.1 }); this.tone(300, 0.2, { to: 420, vol: 0.2, delay: 0.38 }); }
  honk() { this.tone(392, 0.28, { type: 'square', vol: 0.1 }); this.tone(494, 0.28, { type: 'square', vol: 0.1 }); }
  splash() { this.noise(0.7, { f: 2600, to: 280, type: 'lowpass', vol: 0.5 }); }
  pop() { this.tone(950, 0.07, { to: 180, type: 'square', vol: 0.2 }); }
  whoosh() { this.noise(0.32, { f: 380, to: 1700, q: 1.4, vol: 0.3 }); }
  cheer() { this.noise(0.9, { f: 900, to: 2600, q: 0.6, vol: 0.2 }); [0, 4, 7].forEach((n, i) => this.tone(midi(76 + n), 0.3, { type: 'triangle', vol: 0.12, delay: i * 0.08 })); }
  fanfare() {
    [0, 4, 7, 12].forEach((n, i) => this.tone(midi(72 + n), 0.2, { type: 'square', vol: 0.14, delay: i * 0.13 }));
    [0, 4, 7, 12].forEach((n) => this.tone(midi(72 + n), 0.9, { type: 'triangle', vol: 0.16, delay: 0.56 }));
    this.noise(0.5, { f: 6000, type: 'highpass', vol: 0.12, delay: 0.56 });
  }
  wham() { this.tone(95, 0.28, { to: 38, vol: 0.55 }); this.noise(0.22, { f: 900, to: 180, type: 'lowpass', vol: 0.45 }); }
  boom() { this.tone(140, 0.4, { to: 38, vol: 0.5 }); this.noise(0.45, { f: 500, to: 90, type: 'lowpass', vol: 0.45 }); }
  step() { this.noise(0.04, { f: 700, type: 'lowpass', vol: 0.14 }); }
  hup() { this.tone(330, 0.1, { to: 560, type: 'triangle', vol: 0.18 }); }
  hello(n = 0) { this.tone(midi(79 + n), 0.12, { type: 'triangle', vol: 0.16 }); this.tone(midi(84 + n), 0.2, { type: 'triangle', vol: 0.16, delay: 0.11 }); }
  door() { this.tone(180, 0.09, { to: 90, vol: 0.3 }); this.noise(0.07, { f: 400, type: 'lowpass', vol: 0.25, delay: 0.05 }); }
  // the car's engine: one humming oscillator whose pitch follows the speed
  engine(on, speed, turbo) {
    const ctx = this.ctx; if (!ctx) return;
    if (!this._eng) {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0;
      o.connect(f); f.connect(g); g.connect(this.sfx); o.start();
      this._eng = { o, g };
    }
    const a = Math.min(Math.abs(speed), 36), e = this._eng;
    e.g.gain.value += ((on ? 0.05 + a * 0.002 : 0) - e.g.gain.value) * 0.15;
    e.o.frequency.value = 46 + a * 3.4 + (turbo ? 16 : 0);
  }
  firework() { this.tone(300, 0.35, { to: 1400, vol: 0.12 }); this.noise(0.5, { f: 1200, to: 200, type: 'lowpass', vol: 0.35, delay: 0.35 }); }

  // A line waits for the one being spoken instead of cutting it off. At most two lines wait (the oldest is dropped),
  // so the voice never falls far behind the game. `now` is for what must be heard at once (a fail, an answer):
  // it stops the line being spoken and drops the waiting ones.
  speak(text, pitch = 1, rate = 1, now = false) {
    if (!this.voiceOn || this.muted || !window.speechSynthesis) return;
    const line = { text: text.replace(/[^\w\s.,!?'-]/g, ''), pitch, rate }, q = this._lines || (this._lines = []);
    if (now) { q.length = 0; this._say(line, true); return; }
    if (!this._talking) { this._say(line, false); return; }
    if (q.some((l) => l.text === line.text) || this._talking.text === line.text) return;
    q.push(line); if (q.length > 2) q.shift();
  }
  hush() {
    if (this._lines) this._lines.length = 0;
    this._talking = null; clearTimeout(this._sayTimer);
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  _say(line, cut) {
    try {
      const ss = window.speechSynthesis;
      if (cut) ss.cancel();
      const u = new SpeechSynthesisUtterance(line.text);
      if (!this._voice) {
        const vs = ss.getVoices();
        this._voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
      }
      if (this._voice) u.voice = this._voice;
      u.pitch = line.pitch; u.rate = line.rate; u.volume = 0.95;
      const me = { u, text: line.text };
      const done = () => {
        if (this._talking !== me) return; // a line cut off by `now` or hush()
        this._talking = null; clearTimeout(this._sayTimer);
        const next = this._lines.shift();
        if (next && this.voiceOn && !this.muted) this._say(next, false);
      };
      u.onend = u.onerror = done;
      clearTimeout(this._sayTimer); // some browsers never send onend: hand on the queue after a generous guess
      this._sayTimer = setTimeout(done, ((2 + line.text.length / 9) / line.rate) * 1000);
      this._talking = me;
      ss.speak(u);
    } catch (e) { this._talking = null; /* speech not available */ }
  }
}
