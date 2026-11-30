// Procedural canvas textures: building facades, shops, roads, billboards, sprites.
import * as THREE from 'three';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
export function canvasTex(c, { srgb = true, repeat = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  return t;
}

const LIT = ['#ffd98a', '#ffe9b8', '#fff2d6', '#ffc56e', '#cfe6ff', '#ffe0a0'];

function glass(g, x, y, w, h, glint = true) {
  const lg = g.createLinearGradient(0, y, 0, y + h);
  lg.addColorStop(0, '#a6d6f8'); lg.addColorStop(0.55, '#4f82b6'); lg.addColorStop(1, '#2a4567');
  g.fillStyle = lg; g.fillRect(x, y, w, h);
  if (glint) {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = 'rgba(255,255,255,0.3)';
    g.beginPath(); g.moveTo(x + w * 0.1, y + h); g.lineTo(x + w * 0.55, y); g.lineTo(x + w * 0.8, y); g.lineTo(x + w * 0.35, y + h); g.fill();
    g.restore();
  }
}
function speckle(g, w, h, n, rnd, colors) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[(rnd() * colors.length) | 0];
    g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
  }
}

// n x n brick studs over a square canvas, each with a soft shadow and a shiny rim
function studs(g, S, n, k = 1) {
  const p = S / n, r = p * 0.3;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i + 0.5) * p, y = (j + 0.5) * p;
    g.fillStyle = `rgba(0,0,0,${0.2 * k})`; g.beginPath(); g.arc(x + r * 0.16, y + r * 0.22, r * 1.06, 0, 7); g.fill();
    g.fillStyle = `rgba(255,255,255,${0.16 * k})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.lineWidth = Math.max(1, r * 0.16); g.strokeStyle = `rgba(255,255,255,${0.4 * k})`; g.beginPath(); g.arc(x, y, r * 0.92, 2.6, 5.2); g.stroke();
  }
}
// courses of big bricks: a wall of w x h px with 16 px courses and 32 px bricks, each a little raised
function courses(g, w, h, base) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0, r = 0; y < h; y += 16, r++) {
    g.fillStyle = 'rgba(255,255,255,0.34)'; g.fillRect(0, y + 1, w, 1.5);
    g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(0, y + 14.5, w, 1.5);
    for (let x = r % 2 ? 16 : 0; x < w; x += 32) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x, y, 1.5, 16); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(x + 1.5, y, 1, 16); }
  }
}

// style: 0 brick, 1 stone, 2 glass, 3 strip, 4 deco. One tile = 8 windows x 8 floors (24m x 28m).
export function facadeTextures(style, rnd, aniso) {
  const S = 512, C = 64;
  const [cm, g] = makeCanvas(S, S);
  const [ce, e] = makeCanvas(S, S);
  e.fillStyle = '#000'; e.fillRect(0, 0, S, S);
  const lit = () => rnd() < 0.42;
  const litCol = () => LIT[(rnd() * LIT.length) | 0];

  if (style === 0) {
    courses(g, S, S, '#efece6');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x = c * C, y = r * C, wx = x + 17, wy = y + 11, ww = 30, wh = 38;
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
      g.fillStyle = '#ffffff'; g.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
      glass(g, wx, wy, ww, wh);
      g.fillStyle = '#ffffff'; g.fillRect(wx + ww / 2 - 1, wy, 2, wh); g.fillRect(wx, wy + wh / 2 - 1, ww, 2);
      g.fillStyle = '#f6f1e6'; g.fillRect(wx - 6, wy + wh + 3, ww + 12, 4);
      g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(wx - 6, wy + wh + 7, ww + 12, 3);
      if (lit()) { e.fillStyle = litCol(); e.fillRect(wx, wy, ww, wh); e.fillStyle = '#000'; e.fillRect(wx + ww / 2 - 1, wy, 2, wh); e.fillRect(wx, wy + wh / 2 - 1, ww, 2); }
    }
  } else if (style === 1) {
    courses(g, S, S, '#f0ece2');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x = c * C, y = r * C, wx = x + 15, wy = y + 8, ww = 34, wh = 46;
      g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(wx - 5, wy - 7, ww + 10, 5);
      g.fillStyle = 'rgba(0,0,0,0.32)'; g.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
      glass(g, wx, wy, ww, wh);
      g.fillStyle = '#f4efe4'; g.fillRect(wx, wy + 14, ww, 2); g.fillRect(wx + ww / 2 - 1, wy + 14, 2, wh - 14);
      g.fillStyle = '#ffffff'; g.fillRect(wx - 4, wy + wh + 2, ww + 8, 3);
      if (lit()) { e.fillStyle = litCol(); e.fillRect(wx, wy, ww, wh); e.fillStyle = '#000'; e.fillRect(wx, wy + 14, ww, 2); }
    }
  } else if (style === 2) {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x = c * C, y = r * C;
      const lg = g.createLinearGradient(0, y, 0, y + C);
      lg.addColorStop(0, '#c2e4fb'); lg.addColorStop(0.8, '#6ea3d2'); lg.addColorStop(1, '#4a7aa8');
      g.fillStyle = lg; g.fillRect(x, y, C, C);
      if (rnd() < 0.35) { g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(x + 6, y + C); g.lineTo(x + 40, y); g.lineTo(x + 58, y); g.lineTo(x + 24, y + C); g.fill(); }
      if (rnd() < 0.18) { g.fillStyle = 'rgba(0,20,60,0.2)'; g.fillRect(x, y, C, C - 10); }
      g.fillStyle = '#3f6c98'; g.fillRect(x, y + C - 9, C, 9);
      if (lit()) { e.fillStyle = rnd() < 0.5 ? '#bcd6ff' : '#ffe9b8'; e.globalAlpha = 0.85; e.fillRect(x + 2, y + 4, C - 4, C - 15); e.globalAlpha = 1; }
    }
    g.fillStyle = '#eef5fa';
    for (let x = 0; x < S; x += 32) g.fillRect(x - 1, 0, 2, S);
    for (let y = 0; y < S; y += C) g.fillRect(0, y, S, 3);
    e.fillStyle = '#000';
    for (let x = 0; x < S; x += 32) e.fillRect(x - 1, 0, 2, S);
  } else if (style === 3) {
    courses(g, S, S, '#f3f0ea');
    for (let r = 0; r < 8; r++) {
      const y = r * C;
      g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(0, y + 12, S, 36);
      glass(g, 0, y + 14, S, 32, false);
      g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(0, y + 48, S, 4);
      for (let c = 0; c < 8; c++) {
        const x = c * C;
        if (rnd() < 0.3) { g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(x + 4, y + 46); g.lineTo(x + 26, y + 14); g.lineTo(x + 40, y + 14); g.lineTo(x + 18, y + 46); g.fill(); }
        if (lit()) { e.fillStyle = litCol(); e.fillRect(x + 2, y + 14, C - 4, 32); }
      }
      g.fillStyle = '#f3efe6';
      for (let x = 0; x < S; x += 16) g.fillRect(x - 1, y + 12, 2, 36);
    }
    e.fillStyle = '#000';
    for (let x = 0; x < S; x += 16) e.fillRect(x - 1, 0, 2, S);
  } else {
    courses(g, S, S, '#ece4d3');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const x = c * C, y = r * C;
      g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(x, y, 2, C); g.fillRect(x + 62, y, 2, C);
      for (const ox of [11, 36]) {
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x + ox - 1, y + 5, 19, 48);
        glass(g, x + ox, y + 6, 17, 46);
        if (lit()) { e.fillStyle = litCol(); e.fillRect(x + ox, y + 6, 17, 46); }
      }
      g.fillStyle = '#9a8a68'; g.fillRect(x + 9, y + 54, 46, 9);
      g.strokeStyle = '#d8c9a2'; g.lineWidth = 1.5; g.beginPath();
      for (let k = 0; k < 4; k++) { g.moveTo(x + 11 + k * 11, y + 62); g.lineTo(x + 16.5 + k * 11, y + 55); g.lineTo(x + 22 + k * 11, y + 62); }
      g.stroke();
    }
  }
  return { map: canvasTex(cm, { aniso }), emissiveMap: canvasTex(ce, { aniso }) };
}

const SHOPS = [
  ['PIZZA', '#e8452c', '🍕'], ['TOYS', '#2c9be8', '🧸'], ['ICE CREAM', '#ff7eb6', '🍦'], ['COMICS', '#8a4be8', '💥'],
  ['PETS', '#35b85a', '🐶'], ['DONUTS', '#ff9a1f', '🍩'], ['BOOKS', '#1fb8a6', '📚'], ['TACOS', '#e8b01f', '🌮'],
];
// 4 shops per atlas, each 256px = 12m wide, 4.4m tall
export function shopTextures(set, aniso) {
  const [cm, g] = makeCanvas(1024, 128);
  const [ce, e] = makeCanvas(1024, 128);
  e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 128);
  for (let s = 0; s < 4; s++) {
    const [name, col, emo] = SHOPS[set * 4 + s];
    const x = s * 256;
    g.fillStyle = '#cfc8bb'; g.fillRect(x, 0, 256, 128);
    g.fillStyle = col; g.fillRect(x, 0, 256, 30);
    for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? '#ffffff' : col; g.fillRect(x + k * 16, 30, 16, 11); }
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x, 41, 256, 3);
    g.font = 'bold 24px "Arial Black", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,0.55)'; g.strokeText(name, x + 128, 16);
    g.fillStyle = '#fff'; g.fillText(name, x + 128, 16);
    e.font = g.font; e.textAlign = 'center'; e.textBaseline = 'middle'; e.fillStyle = '#fff3c0'; e.fillText(name, x + 128, 16);
    // display window
    g.fillStyle = '#3b3b44'; g.fillRect(x + 10, 48, 160, 66);
    glass(g, x + 13, 51, 154, 60);
    g.font = '38px "Segoe UI Emoji", sans-serif';
    g.fillText(emo, x + 50, 86); g.fillText(emo, x + 92, 90); g.fillText(emo, x + 134, 86);
    e.fillStyle = 'rgba(255,225,160,0.75)'; e.fillRect(x + 13, 51, 154, 60);
    // door
    g.fillStyle = '#3b3b44'; g.fillRect(x + 184, 46, 56, 82);
    glass(g, x + 188, 50, 48, 76);
    g.fillStyle = '#e8d9a8'; g.fillRect(x + 190, 86, 4, 12);
    e.fillStyle = 'rgba(255,225,160,0.55)'; e.fillRect(x + 188, 50, 48, 76);
    g.fillStyle = '#9d968a'; g.fillRect(x, 118, 180, 10);
  }
  return { map: canvasTex(cm, { aniso }), emissiveMap: canvasTex(ce, { aniso }) };
}

export function lobbyTextures(aniso) {
  const [cm, g] = makeCanvas(256, 128);
  const [ce, e] = makeCanvas(256, 128);
  e.fillStyle = '#000'; e.fillRect(0, 0, 256, 128);
  g.fillStyle = '#e2dbcd'; g.fillRect(0, 0, 256, 128);
  g.fillStyle = 'rgba(0,0,0,0.1)'; for (let y = 0; y < 128; y += 16) g.fillRect(0, y, 256, 1);
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, 0, 256, 6);
  for (const [x, w] of [[14, 60], [182, 60]]) {
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x - 2, 26, w + 4, 78); glass(g, x, 28, w, 74);
    e.fillStyle = 'rgba(255,230,170,0.7)'; e.fillRect(x, 28, w, 74);
  }
  g.fillStyle = '#4a4036'; g.fillRect(96, 30, 64, 98);
  glass(g, 100, 34, 27, 94); glass(g, 129, 34, 27, 94);
  g.fillStyle = '#c9a24a'; g.fillRect(92, 20, 72, 10);
  e.fillStyle = 'rgba(255,230,170,0.8)'; e.fillRect(100, 34, 56, 94);
  return { map: canvasTex(cm, { aniso }), emissiveMap: canvasTex(ce, { aniso }) };
}

export function roofTexture(rnd) {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#b9bbc0'; g.fillRect(0, 0, 256, 256);
  speckle(g, 256, 256, 3000, rnd, ['#b7b9be', '#bbbdc2']); // (the same random draws as ever: they decide the whole city)
  studs(g, 256, 4);
  return canvasTex(c, { aniso: 2 });
}

// Road tile = 20m x 20m, lanes run along V
export function roadTexture(rnd, aniso) {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#3d4049'; g.fillRect(0, 0, 256, 256);
  speckle(g, 256, 256, 2500, rnd, ['#353840', '#454852', '#40434c', '#4b4e58']);
  g.fillStyle = '#f2c230'; g.fillRect(124, 0, 3, 256); g.fillRect(130, 0, 3, 256);
  g.fillStyle = '#e9e9e9'; g.fillRect(62, 20, 3, 90); g.fillRect(191, 20, 3, 90); g.fillRect(62, 148, 3, 90); g.fillRect(191, 148, 3, 90);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, 5, 256); g.fillRect(251, 0, 5, 256);
  return canvasTex(c, { aniso });
}
export function crossTexture(rnd, aniso) {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#3d4049'; g.fillRect(0, 0, 256, 256);
  speckle(g, 256, 256, 2500, rnd, ['#353840', '#454852', '#40434c', '#4b4e58']);
  g.fillStyle = '#ececec';
  for (let k = 0; k < 9; k++) {
    const p = 22 + k * 24;
    g.fillRect(p, 6, 13, 30); g.fillRect(p, 220, 13, 30); g.fillRect(6, p, 30, 13); g.fillRect(220, p, 30, 13);
  }
  return canvasTex(c, { aniso });
}
export function sidewalkTexture(rnd, aniso) {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = '#bfc0c0'; g.fillRect(0, 0, 256, 256);
  speckle(g, 256, 256, 1500, rnd, ['#bdbebe', '#c1c2c2']);
  studs(g, 256, 8, 0.8);
  g.fillStyle = 'rgba(0,0,0,0.16)';
  for (let k = 0; k < 256; k += 64) { g.fillRect(k, 0, 2, 256); g.fillRect(0, k, 256, 2); }
  return canvasTex(c, { aniso });
}
export function grassTexture(rnd, aniso) {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = '#4fae45'; g.fillRect(0, 0, 512, 512); // a green baseplate
  for (let i = 0; i < 3500; i++) {
    g.fillStyle = ['#4dab43', '#52b248', '#4fae45', '#54b54a', '#4ba941'][(rnd() * 5) | 0];
    g.fillRect(rnd() * 512, rnd() * 512, 3, 3 + rnd() * 4);
  }
  studs(g, 512, 14, 0.8);
  return canvasTex(c, { aniso });
}

export function waterNormalTexture() {
  const S = 256, [c, g] = makeCanvas(S, S);
  const img = g.createImageData(S, S), d = img.data;
  const H = (x, y) => {
    const u = (x / S) * Math.PI * 2, v = (y / S) * Math.PI * 2;
    return Math.sin(u * 3 + v * 2) * 0.5 + Math.sin(u * 7 - v * 5 + 1.3) * 0.25 + Math.sin(u * 2 - v * 9 + 4) * 0.2 + Math.sin(u * 13 + v * 11) * 0.1;
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * 2.2, dy = (H(x, y + 1) - H(x, y - 1)) * 2.2;
    const l = Math.hypot(dx, dy, 1), i = (y * S + x) * 4;
    d[i] = (-dx / l * 0.5 + 0.5) * 255; d[i + 1] = (-dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return canvasTex(c, { srgb: false, aniso: 4 });
}

export function glowTexture() {
  const [c, g] = makeCanvas(128, 128);
  const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.35, 'rgba(255,255,255,0.45)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
  return canvasTex(c, { repeat: false });
}

const ADS = [
  ['🍕', 'EAT MORE', 'PIZZA!', '#e8452c', '#ffe14d'], ['🦖', 'DINO DENTIST', 'ROAR-ING SMILES!', '#2fa84f', '#ffffff'],
  ['🍌', 'BANANA PHONE', 'RING RING!', '#ffd61f', '#7a3cc9'], ['🐱', 'CAT YOGA', 'MEOW-MASTE', '#ff7eb6', '#ffffff'],
  ['🧦', 'STINKY SOCKS', '50% SMELLIER!', '#1fb8a6', '#fff27a'], ['🚀', 'MOON BURGERS', 'OUT OF THIS WORLD', '#3a3fd1', '#ffd61f'],
  ['🦆', 'QUACK COLA', 'FIZZY & QUACKY', '#ff8a1f', '#ffffff'], ['🤖', 'ROBOT HUGS', 'BEEP BOOP SQUEEZE', '#8a4be8', '#b8ffea'],
];
export const AD_COUNT = ADS.length;
export function billboardTexture(i) {
  const [emo, a, b, bg, fg] = ADS[i % ADS.length];
  const [c, g] = makeCanvas(512, 256);
  const lg = g.createLinearGradient(0, 0, 512, 256); lg.addColorStop(0, bg); lg.addColorStop(1, '#ffffff');
  g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  g.globalAlpha = 0.25; g.fillStyle = lg; g.fillRect(0, 0, 512, 256); g.globalAlpha = 1;
  g.save(); g.translate(110, 128); g.fillStyle = 'rgba(255,255,255,0.22)';
  for (let k = 0; k < 12; k++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(260, -30); g.lineTo(260, 30); g.fill(); }
  g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '150px "Segoe UI Emoji", sans-serif'; g.fillText(emo, 112, 136);
  g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,0.6)'; g.fillStyle = fg;
  let fs = 52; g.font = `900 ${fs}px "Arial Black", Impact, sans-serif`;
  while (g.measureText(a).width > 280 && fs > 20) { fs -= 2; g.font = `900 ${fs}px "Arial Black", Impact, sans-serif`; }
  g.lineWidth = 8; g.strokeText(a, 355, 96); g.fillText(a, 355, 96);
  fs = 34; g.font = `900 ${fs}px "Arial Black", Impact, sans-serif`;
  while (g.measureText(b).width > 280 && fs > 14) { fs -= 2; g.font = `900 ${fs}px "Arial Black", Impact, sans-serif`; }
  g.lineWidth = 6; g.fillStyle = '#ffffff'; g.strokeText(b, 355, 162); g.fillText(b, 355, 162);
  g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 246);
  return canvasTex(c, { repeat: false, aniso: 4 });
}

export function textTexture(text, { w = 512, h = 128, color = '#fff', stroke = '#222', bg = null, font = 'Impact, "Arial Black", sans-serif', size = 90, italic = true } = {}) {
  const [c, g] = makeCanvas(w, h);
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let fs = size; const setF = () => { g.font = `${italic ? 'italic ' : ''}900 ${fs}px ${font}`; };
  setF(); while (g.measureText(text).width > w - 30 && fs > 12) { fs -= 3; setF(); }
  g.lineWidth = Math.max(6, fs * 0.2); g.strokeStyle = stroke; g.strokeText(text, w / 2, h / 2 + 2);
  g.fillStyle = color; g.fillText(text, w / 2, h / 2 + 2);
  return canvasTex(c, { repeat: false });
}
