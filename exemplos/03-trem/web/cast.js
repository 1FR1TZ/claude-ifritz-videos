// Original cast for "O trem que derrubou a Chihiro": fans in Taisho-inspired haori colours (own palettes, no series
// patterns), a "conductor-hunter" in a dark high-collar uniform, an original crowned tortoise, effects.
import { bodyFront, INK, SKINS, mul, shade, fxStars, fxBurst, fxPuff } from './toonbase.js';
export { bodyFront };

export const O = {
  fanA: { jacket: '#6a4fb0', pants: '#2f3550', boots: '#3a2a22', hat: 'hair', hair: '#1f1a20', skin: SKINS[1], buttons: '#e8c45a', sword: true, sash: '#b48ae6' },
  fanB: { jacket: '#d9603b', pants: '#3b3f52', boots: '#3a2a22', hat: 'hair', hair: '#4a2c22', skin: SKINS[0], dress: '#e8a33a' },
  fanC: { jacket: '#2f7a6a', pants: '#2a2f3d', boots: '#1a1a22', hat: 'cap', cap: '#c0353a', skin: SKINS[2], sword: true },
  hunter2: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#7a2a2a', buttons: '#e8c45a', belt: null, sash: '#3f9ad0', sword: true, skin: SKINS[0] },
  hunter3: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#e2b23c', buttons: '#e8c45a', belt: null, sash: '#e2453c', sword: true, skin: SKINS[2] },
  fanD: { jacket: '#c25a7a', pants: '#3b3f52', boots: '#5a3b2a', hat: 'hair', hair: '#2e2026', skin: SKINS[3], dress: '#7b5ac9' },
  fanE: { jacket: '#22283a', pants: '#22283a', boots: '#f4f1ea', hat: 'hair', hair: '#3a2420', skin: SKINS[1], build: 'kid', sword: true, haori: { base: '#3a5a3a', accent: '#c9d98a', kind: 'stripes' } },
  fanF: { jacket: '#e2b23c', pants: '#4a4f6a', boots: '#f4f1ea', hat: 'hair', hair: '#1c1820', skin: SKINS[0], build: 'kid' },
  hunter: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#2a1a30', buttons: '#e8c45a', belt: null, sash: '#7b5ac9', sword: true, skin: SKINS[1] },
  elThunder: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#3a2a20', buttons: '#e8c45a', sword: true, skin: SKINS[1], haori: { base: '#e07a2a', accent: '#fff3d0', kind: 'zigzag', hem: '#7a3a1a' } },
  elWater: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#1a1a2a', buttons: '#e8c45a', sword: true, skin: SKINS[0], haori: { base: '#2a4a8a', accent: '#9fd8ff', kind: 'waves' } },
  elSun: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#5a2a1a', buttons: '#e8c45a', sword: true, skin: SKINS[2], haori: { base: '#8a1f2a', accent: '#f6c945', kind: 'suns', hem: '#3a0a10' } },
  elPetal: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#2a1a30', buttons: '#e8c45a', sword: true, skin: SKINS[0], haori: { base: '#f2b8c8', accent: '#ffffff', kind: 'petals' } },
  elStripe: { jacket: '#22283a', pants: '#22283a', boots: '#f1efe6', hat: 'hair', hair: '#1f2a1f', buttons: '#e8c45a', sword: true, skin: SKINS[3], build: 'stout', haori: { base: '#3a5a3a', accent: '#c9d98a', kind: 'stripes' } },
  oni1: { jacket: '#3a1a3a', pants: '#2a1020', boots: '#1a0a10', hat: 'hair', hair: '#1a1020', skin: '#d8d0e0', build: 'stout', demon: { horn: '#efe6d0', mark: '#c0304a', crescent: '#ffd43b' } },
  oni2: { jacket: '#1f2f4a', pants: '#141c2e', boots: '#0a0a14', hat: 'hair', hair: '#5a1a2a', skin: '#e6c8cf', demon: { horn: '#c0304a', mark: '#7a2a8a', crescent: '#ffd43b' } },
  oni3: { jacket: '#4a1a1a', pants: '#2a0e0e', boots: '#0a0a0a', hat: 'hair', hair: '#2a2a2a', skin: '#c8d0c0', demon: { horn: '#f0e8d8', mark: '#2a6a4a', crescent: '#c8ccd4' } },
  oni4: { jacket: '#2a3a2a', pants: '#1a221a', boots: '#0a0a0a', hat: 'hair', hair: '#3a2a4a', skin: '#d0c8e0', build: 'stout', demon: { horn: '#d8d0c0', mark: '#c0304a', crescent: '#c8ccd4' } },
  usher: { jacket: '#8c2f3a', pants: '#2a2f3d', boots: '#1a1a22', hat: 'cap', cap: '#8c2f3a', buttons: '#e8c45a', skin: SKINS[2], build: 'stout' },
};
const masked = new Set(['fanA', 'fanC', 'fanD', 'fanE', 'usher']);

/** generic person: k = outfit key, o = FrontOpts, mask = wear a face mask */
export const person = (k, o = {}, mask = false) => {
  const out = { ...O[k], mask: mask ? '#a9dcef' : undefined };
  return { key: `${k}|${mask}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, out, { mode: 'stand', seed: k.length * 5 + k.charCodeAt(3), ...o }) };
};

// ---------- original crowned tortoise ("a paciência") ----------
export const tortoise = (o = {}) => ({
  key: 'tort|' + JSON.stringify(o), dw: 700, dh: 500, res: 1,
  draw: (p) => {
    const { step = 0, blink = 0, crown = true, expr = 'proud' } = o;
    const shell = '#5f9a5a', skin = '#c9d98a', dark = mul(shell, [0.7, 0.75, 0.7]);
    p.ol = 10;
    // legs
    for (const [x, ph] of [[230, 0], [300, 0.5], [420, 0.25], [490, 0.75]]) {
      const lift = Math.max(0, Math.sin((step + ph) * Math.PI * 2)) * 14;
      p.ell(x, 450 - lift, 30, 26, skin);
    }
    // head
    const hx = 575, hy = 330 + Math.sin(step * Math.PI * 4) * 4;
    p.line([[500, 380], [hx - 20, hy + 20]], skin, 46);
    p.ell(hx, hy, 62, 52, skin);
    if (blink > 0.5) p.stroke([[hx + 8, hy - 10], [hx + 34, hy - 10]], 7);
    else { p.ell(hx + 20, hy - 10, 13, 16, '#fff', 6); p.dot(hx + 24, hy - 8, 6); }
    if (expr === 'proud') p.arc(hx + 18, hy + 14, 22, 12, 10, 160, 6);
    else p.arc(hx + 18, hy + 26, 20, 10, 200, 340, 6);
    // shell
    p.ell(360, 360, 200, 120, shell, 12, 180, 360);
    p.poly([[160, 360], [560, 360], [540, 400], [180, 400]], dark, 10);
    for (const [cx, cy] of [[290, 300], [430, 300], [360, 265], [230, 345], [490, 345]]) p.ell(cx, cy, 44, 30, mul(shell, [1.12, 1.12, 1.05]), 6);
    if (crown) { // simple three-point crown
      p.poly([[hx - 40, hy - 46], [hx - 40, hy - 96], [hx - 18, hy - 70], [hx, hy - 106], [hx + 18, hy - 70], [hx + 40, hy - 96], [hx + 40, hy - 46]], '#f6c945', 6);
      p.dot(hx, hy - 106, 7, '#e2453c');
    }
  },
});

// ---------- effects ----------
export const fxQ = () => ({
  key: 'q', dw: 400, dh: 600, res: 1,
  draw: (p, g) => {
    g.font = 'bold 520px Arial Black, Arial, sans-serif'; g.textAlign = 'center';
    g.lineWidth = 30; g.strokeStyle = INK; g.lineJoin = 'round'; g.strokeText('?', 200, 560); g.fillStyle = '#ffe066'; g.fillText('?', 200, 560);
  },
});
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 12, 40, 240) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
export const fxSteam = (t, seed = 0) => ({ // puffy steam cloud
  key: 'steam|' + Math.round(t * 20) + '|' + seed, dw: 500, dh: 400, res: 0.6,
  draw: (p) => {
    const a = Math.max(0, 1 - t);
    for (let i = 0; i < 6; i++) {
      const ang = i * 1.1 + seed, r = (40 + 30 * (i % 3)) * (0.6 + t);
      p.ell(250 + Math.cos(ang) * 70 * (0.5 + t), 260 - t * 120 + Math.sin(ang) * 40, r, r * 0.85, `rgba(246,244,240,${a.toFixed(2)})`, 0);
    }
  },
});
export const fxTrophyCard = (kind) => ({ // flying record trophy with an icon (not a real award design)
  key: 'tro|' + kind, dw: 300, dh: 420, res: 0.9,
  draw: (p) => {
    p.ol = 9;
    p.poly([[70, 60], [230, 60], [210, 200], [150, 250], [90, 200]], '#f6c945');
    p.arc(70, 120, 40, 50, 90, 270, 12, '#d9a92e'); p.arc(230, 120, 40, 50, -90, 90, 12, '#d9a92e');
    p.poly([[130, 250], [170, 250], [180, 330], [120, 330]], '#e0b53a');
    p.poly([[80, 330], [220, 330], [230, 400], [70, 400]], '#3a3040');
    if (kind === 'speed') { p.stroke([[110, 150], [190, 110]], 10, INK); p.stroke([[100, 120], [150, 100]], 8, INK); }
    else { p.poly([[150, 90], [165, 130], [205, 130], [172, 155], [185, 195], [150, 170], [115, 195], [128, 155], [95, 130], [135, 130]], '#fff3b0', 5); }
  },
});

// messenger crow (original), flapping; facing right
export const crow = (t) => ({
  key: 'crow|' + Math.round((t % 1) * 12), dw: 500, dh: 300, res: 0.8,
  draw: (p) => {
    const fl = Math.sin((t % 1) * Math.PI * 2); p.ol = 7;
    const blk = '#1c1a26', blu = '#2c2a3e';
    p.poly([[180, 170], [120, 150], [60, 190], [150, 185]], blk); // tail
    p.poly([[230, 150], [140, 150 - 90 * fl], [300, 140]], blu); // far wing
    p.ell(240, 165, 95, 45, blk);
    p.ell(335, 135, 40, 36, blk);
    p.poly([[368, 130], [420, 140], [368, 150]], '#e8c45a', 5);
    p.dot(345, 126, 7, '#fff'); p.dot(347, 126, 3.5, '#000');
    p.poly([[250, 160], [170, 160 + 110 * fl], [330, 150]], blk); // near wing
  },
});
// blue water-arc slash (generic swordsman effect)
export const fxSlash = (t, col = '#6ad0ff') => ({
  key: 'slash|' + Math.round(t * 24) + col, dw: 800, dh: 800, res: 0.5,
  draw: (p, g) => {
    const a0 = -2.6, a1 = -2.6 + 3.6 * Math.min(1, t * 1.6), fade = 1 - Math.max(0, (t - 0.6) / 0.4);
    g.globalAlpha = Math.max(0, fade); g.lineCap = 'round';
    for (const [w, c] of [[70, '#1d1420'], [52, col], [22, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(400, 420, 300, a0, a1); g.stroke(); }
    for (let k = 0; k < 5; k++) { const a = a0 + (a1 - a0) * (k + 0.5) / 5; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(400 + Math.cos(a) * 360, 420 + Math.sin(a) * 360, 14, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  },
});
