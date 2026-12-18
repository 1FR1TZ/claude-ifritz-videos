// Original cast for "O autor sem rosto": fans in our own hunter-style haori, photographers, publisher staff, a reader, and
// an original crocodile-with-glasses mascot of our own design.
import { spr } from './hands.js';
import { bodyFront, faceSide, INK, SKINS, mul, fxBurst, fxPuff, fxStars, fxCreak } from './toonbase.js';
export { bodyFront };

export const O = {
  // "Treino em casa": our everyman hero (navy tracksuit, black bowl hair) -> bald -> hero suit (teal, purple coat, orange belt)
  // training: dark grey tee with lighter raglan sleeves (bare forearms), dark joggers with a grey side stripe, white sneakers
  heroHair: { jacket: '#202227', pants: '#202227', boots: '#f2f1ec', hat: 'hair', hair: '#1c1824', skin: SKINS[1], buttons: '#7a808a', stripe: '#f1ece0', armStripe: true },
  heroBand: { jacket: '#202227', pants: '#202227', boots: '#f2f1ec', hat: 'hair', hair: '#1c1824', skin: SKINS[1], buttons: '#7a808a', band: '#f6efe0', stripe: '#f1ece0', armStripe: true },
  heroBald: { jacket: '#202227', pants: '#202227', boots: '#f2f1ec', hat: null, skin: SKINS[1], buttons: '#7a808a', stripe: '#f1ece0' },
  // hero suit: mostly yellow, red scarf, red boots
  heroSuit: { jacket: '#f2c230', pants: '#f2c230', boots: '#d8302c', hat: null, skin: SKINS[1], sash: '#2a2a33', haori: { base: '#d8302c', accent: '#d8302c', kind: 'plain' } },
  manA: { jacket: '#c25a3a', pants: '#3a3f52', boots: '#3a2a20', hat: 'hair', hair: '#2a1a14', skin: SKINS[2] },
  manB: { jacket: '#4a7ac2', pants: '#2a2f3d', boots: '#2a2a22', hat: 'cap', cap: '#e8c45a', skin: SKINS[3], build: 'stout' },
  womC: { jacket: '#8a5ac2', pants: '#3a2f45', boots: '#3a2a20', hat: 'hair', hair: '#6a3a20', skin: SKINS[0], hairSides: true, buns: true },
  kidD: { jacket: '#e2853c', pants: '#3a4a6a', boots: '#e8e4da', hat: 'hair', hair: '#e8b23a', skin: SKINS[0], build: 'kid' },
  fanA: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#15131c', skin: SKINS[1], haori: { base: '#2f7a5a', accent: '#a8e0c0', kind: 'waves' }, sash: '#f1ece0' },
  fanB: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#5a3420', skin: SKINS[0], haori: { base: '#c25a8a', accent: '#f2c2da', kind: 'petals' }, buns: true, hairCut: 0.3, hairSides: true },
  fanC: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#e8b23a', skin: SKINS[2], haori: { base: '#e8a23a', accent: '#fff0b0', kind: 'zigzag' } },
  fanD: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#2a1a14', skin: SKINS[3], haori: { base: '#3a5ac2', accent: '#a8c0f2', kind: 'stripes' }, build: 'stout' },
  photoA: { jacket: '#5a6070', pants: '#2a2f3d', boots: '#2a2a22', hat: 'cap', cap: '#c2453c', skin: SKINS[1] },
  photoB: { jacket: '#8a6a4a', pants: '#3a3f52', boots: '#2a2a22', hat: 'hair', hair: '#2a1a14', skin: SKINS[0], glasses: true },
  staffA: { jacket: '#2f3a4e', pants: '#2a2f3d', boots: '#1e1a1a', hat: 'hair', hair: '#15131c', skin: SKINS[1], glasses: true, suit: true, shirt: '#f4f4f0', tie: '#c8202a' },
  staffB: { jacket: '#5a5f6a', pants: '#3a3f52', boots: '#1e1a1a', hat: 'hair', hair: '#6a3a20', skin: SKINS[0], suit: true, shirt: '#dfe9f4', tie: '#2a3a6a' },
  ninjaA: { jacket: '#3d5c3a', pants: '#23252e', boots: '#2a2a33', hat: 'hair', hair: '#2a1a14', skin: SKINS[0], band: '#2f3f6a' },
  ninjaB: { jacket: '#4a4f5e', pants: '#2a2d36', boots: '#2a2a33', hat: 'hair', hair: '#15131c', skin: SKINS[1], band: '#5a2a2a' },
  vet: { jacket: '#2a4a7a', pants: '#1f2a3a', boots: '#2a2a33', hat: 'hair', hair: '#3a2a1a', skin: SKINS[3], band: '#7a5a2a', sash: '#c8a24a' },
  heroi: { jacket: '#e2453c', pants: '#2a2f3d', boots: '#f1ece0', hat: 'hair', hair: '#2a1a14', skin: SKINS[1], hairSides: true, sash: '#ffd43b' },
  animadora: { jacket: '#e2853c', pants: '#3a3f52', boots: '#f1ece0', hat: 'hair', hair: '#2a1a14', skin: SKINS[1], hairSides: true, buns: true },
  produtor: { jacket: '#4a4f5e', pants: '#2a2f3d', boots: '#1e1a1a', hat: 'hair', hair: '#3a2a1a', skin: SKINS[2], suit: true, shirt: '#f4f4f0', tie: '#3a6ac2' },
  mangaka: { jacket: '#4a5a7a', pants: '#2a2d36', boots: '#e8e4da', hat: 'hair', hair: '#1a1620', skin: SKINS[1], hairSides: true, hairCut: 0.36 },
  kid: { jacket: '#e2853c', pants: '#3a4a6a', boots: '#e8e4da', hat: 'hair', hair: '#1a1620', skin: SKINS[1], hairSides: true, hairCut: 0.36, build: 'kid' },
  lenda: { jacket: '#7a5232', pants: '#e8e0cc', boots: '#3a2a1a', hat: 'hair', hair: '#1a1620', skin: SKINS[1], hairSides: true, hairCut: 0.36, belt: '#3a2a1a', haori: { base: '#4f6a3a', accent: '#6f8a5a', kind: 'plain' } },
  editorA: { jacket: '#3a3f4e', pants: '#2a2f3d', boots: '#1e1a1a', hat: 'hair', hair: '#15131c', skin: SKINS[0], suit: true, shirt: '#f4f4f0', tie: '#c8202a', build: 'stout', moustache: '#2a201a' },
  editoraB: { jacket: '#c8785a', pants: '#3a3f52', boots: '#5a3a2a', hat: 'hair', hair: '#5a3420', skin: SKINS[2], glasses: true, hairSides: true, buns: true },
  r1: { jacket: '#3a7a5a', pants: '#2a2f3d', boots: '#f1ece0', hat: 'cap', cap: '#e2453c', skin: SKINS[0] },
  r2: { jacket: '#8a4a7a', pants: '#3a3f52', boots: '#2a2a22', hat: 'hair', hair: '#e8b23a', skin: SKINS[2], hairSides: true },
  r3: { jacket: '#c8a23a', pants: '#2a2d36', boots: '#2a2a22', hat: 'hair', hair: '#2a1a14', skin: SKINS[3], build: 'stout' },
  r4: { jacket: '#3a5ac2', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#6a3a20', skin: SKINS[1] },
  reader: { jacket: '#e2853c', pants: '#3a4a6a', boots: '#f1ece0', hat: 'hair', hair: '#2a1a14', skin: SKINS[2] },
};
// o.hold draws a prop INSIDE the character card, gripped at the raised hand, so it can never float or cut through furniture
export const HOLD = { // [card factory, scale, grip point inside the prop (fraction of its width/height)]
  folder: () => [folder(0), 0.3, 0.5, 0.06], mag: () => [mag(1, 2), 0.32, 0.1, 0.45], magThin: () => [mag(0, 5), 0.4, 0.1, 0.45],
  pencil: () => [pencil(), 0.5, 0.6, 0.38], sheet0: () => [sheet(0), 0.36, 0.08, 0.42], sheet1: () => [sheet(1), 0.36, 0.08, 0.42], sheet2: () => [sheet(2), 0.36, 0.08, 0.42], badge: () => [badge(), 0.5, 0.15, 0.2], phone: () => [phone(1, 1), 0.3, 0.1, 0.5],
  sketch0: () => [sketch(0), 0.34, 0.08, 0.42], sketch1: () => [sketch(1), 0.34, 0.08, 0.42], sketch2: () => [sketch(2), 0.34, 0.08, 0.42],
};
export const person = (k, o = {}) => {
  const hold = o.hold, oo = { ...o }; delete oo.hold;
  if (!hold) return { key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...oo }) };
  return { key: `${k}|${JSON.stringify(o)}`, dw: 900, draw: (p, g) => {
    g.save(); g.translate(150, 0); const out = {};
    bodyFront(p, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...oo, out });
    const [card, s, gx, gy] = HOLD[hold](), [hx, hy] = out.hand;
    const palm = HOLD[hold].palm, sk = O[k].skin ?? '#f2c8a0';
    if (palm) spr(g, 'hands_15', hx + 4, hy + 6, 120, -Math.PI / 2); // flat hand turned palm-up (side view), the prop rests on it
    g.save(); g.translate(hx - card.dw * s * gx, hy - card.dh * s * gy); g.scale(s, s); card.draw(new p.constructor(g), g); g.restore();
    if (!palm) p.dot(hx, hy, 13); g.restore(); } };
};

const txtDraw = (g, s, x, y, size, col, stroke = 18) => { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
const TH = (o) => o.h ?? Math.max(300, Math.round((o.size ?? 200) * 1.6));
export const txt = (s, o = {}) => ({ key: 'tx|' + s + JSON.stringify(o), dw: o.w ?? 900, dh: TH(o), res: 0.9, draw: (p, g) => txtDraw(g, s, (o.w ?? 900) / 2, TH(o) / 2 + (o.size ?? 200) * 0.08, o.size ?? 200, o.col ?? '#ffffff', o.stroke ?? 26) });
export const stamp = (s, col = '#e2453c') => ({ key: 'st|' + s, dw: 1000, dh: 400, res: 0.9, draw: (p, g) => { g.save(); g.translate(500, 200); g.rotate(-0.14); g.lineWidth = 22; g.strokeStyle = col; g.strokeRect(-460, -150, 920, 300); let sz = 200; g.font = `${sz}px Anton`; while (g.measureText(s).width > 820) { sz -= 8; g.font = `${sz}px Anton`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, 0, 10); g.restore(); } });
export const plate = (name) => ({ key: 'np|' + name, dw: 1100, dh: 300, res: 0.9, draw: (p, g) => { p.ol = 10; p.poly([[40, 40], [1060, 40], [1060, 260], [40, 260]], '#f2efe6', 10); let sz = 140; g.font = `${sz}px Anton`; while (g.measureText(name).width > 960) { sz -= 6; g.font = `${sz}px Anton`; } txtDraw(g, name, 550, 160, sz, '#2a1a14', 0); } });
export const camCard = () => ({ key: 'cam', dw: 260, dh: 200, res: 1, draw: (p) => { p.ol = 8; p.poly([[20, 60], [240, 60], [240, 180], [20, 180]], '#2a2a33', 8); p.poly([[70, 30], [140, 30], [150, 60], [60, 60]], '#2a2a33', 8); p.ell(130, 120, 46, 46, '#5a6a8a', 8); p.ell(130, 120, 22, 22, '#9ab8e8', 0); p.poly([[190, 72], [225, 72], [225, 92], [190, 92]], '#f2efe6', 0); } });
export const flash = (t) => ({ key: 'fl|' + Math.round(t * 10), dw: 400, dh: 400, res: 0.7, draw: (p) => { const s = Math.sin(Math.min(1, t) * Math.PI); p.ol = 0; p.ell(200, 200, 180 * s, 180 * s, 'rgba(255,255,240,0.9)', 0); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p.line([[200 + Math.cos(a) * 60, 200 + Math.sin(a) * 60], [200 + Math.cos(a) * 190 * s, 200 + Math.sin(a) * 190 * s]], '#fffbe0', 14, false); } } });
export const mic = () => ({ key: 'mic', dw: 200, dh: 900, res: 0.9, draw: (p) => { p.ol = 8; p.line([[100, 880], [100, 200]], '#4a4e58', 20); p.line([[40, 880], [160, 880]], '#4a4e58', 24); p.ell(100, 150, 46, 62, '#8a8f98', 8); } });
export const tumble = (t) => ({ key: 'tw|' + Math.round(t * 24), dw: 300, dh: 300, res: 0.9, draw: (p) => { p.ol = 6; const r = t * Math.PI * 4; for (let i = 0; i < 9; i++) { const a = r + i * 0.7; p.arc(150 + Math.cos(a) * 20, 150 + Math.sin(a) * 20, 100 - i * 6, 90 - i * 5, i * 40, i * 40 + 260, 7, '#a8844a'); } } });
export const volCard = (k = 0) => ({ key: 'vc' + k, dw: 300, dh: 440, res: 0.9, draw: (p) => { p.ol = 8; p.poly([[20, 20], [280, 20], [280, 420], [20, 420]], ['#1f3a2a', '#3a1f2a', '#1f2a3a'][k % 3], 8); p.poly([[40, 40], [260, 40], [260, 100], [40, 100]], '#f2efe6', 0); p.poly([[40, 360], [260, 360], [260, 376], [40, 376]], '#c2453c', 0); p.arc(150, 230, 70, 70, 0, 360, 6, 'rgba(255,255,255,0.4)'); } });
export const magazine = (face) => ({ key: 'mag|' + face, dw: 600, dh: 820, res: 0.85,
  draw: (p, g) => { p.ol = 10; p.poly([[20, 20], [580, 20], [580, 800], [20, 800]], '#ffd43b', 10); p.poly([[50, 50], [550, 50], [550, 770], [50, 770]], '#f6f2ea', 0); txtDraw(g, 'MAIS INFLUENTES', 300, 120, 74, '#2a1a14', 0);
    if (face === 'croc') crocHead(p, 300, 470, 1.15); else { p.ell(300, 420, 120, 140, '#2a2a33', 0); p.poly([[130, 760], [470, 760], [430, 560], [170, 560]], '#2a2a33', 0); txtDraw(g, '?', 300, 430, 200, '#ffd43b', 14); } } });
// our own crocodile mascot: green, long snout, round glasses
const crocHead = (p, cx, cy, s = 1, jaw = 0) => {
  const G = '#4f9a4a', L = '#8acb6a';
  p.ol = 10;
  p.poly([[cx - 150 * s, cy + 20 * s], [cx + 200 * s, cy + 40 * s + jaw * 60 * s], [cx + 210 * s, cy + 80 * s + jaw * 70 * s], [cx - 140 * s, cy + 90 * s]], L, 10);
  for (let i = 0; i < 6; i++) p.poly([[cx - 60 * s + i * 40 * s, cy + 42 * s + jaw * 30 * s * (i / 5)], [cx - 45 * s + i * 40 * s, cy + 22 * s + jaw * 30 * s * (i / 5)], [cx - 30 * s + i * 40 * s, cy + 42 * s + jaw * 30 * s * (i / 5)]], '#ffffff', 4);
  p.poly([[cx - 160 * s, cy - 70 * s], [cx + 210 * s, cy - 10 * s], [cx + 220 * s, cy + 40 * s], [cx - 160 * s, cy + 40 * s]], G, 10);
  for (let i = 0; i < 6; i++) p.poly([[cx - 60 * s + i * 40 * s, cy + 36 * s], [cx - 45 * s + i * 40 * s, cy + 58 * s], [cx - 30 * s + i * 40 * s, cy + 36 * s]], '#ffffff', 4);
  p.ell(cx + 190 * s, cy - 2 * s, 12 * s, 8 * s, '#2a3a2a', 0);
  for (const dx of [-90, -10]) { p.ell(cx + dx * s, cy - 80 * s, 46 * s, 44 * s, G, 10); p.ell(cx + dx * s, cy - 82 * s, 26 * s, 26 * s, '#ffffff', 0); p.dot(cx + dx * s + 6 * s, cy - 80 * s, 12 * s); p.ell(cx + dx * s, cy - 82 * s, 36 * s, 36 * s, null, 7); }
  p.stroke([[cx - 54 * s, cy - 84 * s], [cx - 46 * s, cy - 84 * s]], 7);
};
export const croc = (o = {}) => ({
  key: 'croc|' + JSON.stringify(o), dw: 700, dh: 1000, res: 0.9,
  draw: (p, g) => {
    if (o.flip) { g.save(); g.translate(700, 0); g.scale(-1, 1); }
    const G = '#4f9a4a', L = '#8acb6a', wave = o.wave ?? 0; p.ol = 10;
    if (!o.headOnly) {
      p.line([[300, 820], [180, 900], [80, 930]], G, 70);
      p.line([[300, 760], [290, 960]], G, 52); p.line([[400, 760], [420, 960]], G, 52);
      p.ell(290, 965, 44, 20, G, 8); p.ell(425, 965, 44, 20, G, 8);
      p.ell(350, 640, 150, 200, G, 10); p.ell(360, 660, 90, 150, L, 0);
      for (let i = 0; i < 4; i++) p.stroke([[300, 560 + i * 50], [420, 560 + i * 50]], 4, '#5aa84f');
      p.line([[230, 560], [170, 650], [190, 720]], G, 40);
      p.line([[470, 560], [560 + wave * 20, 480 - wave * 60], [580 + wave * 40, 380 - wave * 80]], G, 40);
      if (o.pen) p.line([[560, 470], [620, 380]], '#ffd43b', 14);
    }
    crocHead(p, 330, 330, 0.95, o.jaw ?? 0);
    if (o.flip) g.restore();
  },
});
export const crocBite = (t) => ({ // the crocodile clamped on a person's arm, dangling as the arm shakes
  key: 'cb|' + Math.round(t * 24), dw: 900, dh: 700, res: 0.85,
  draw: (p) => { const sw = Math.sin(t * Math.PI * 6) * 30; p.ol = 10; p.line([[60, 200], [460 + sw, 260]], '#e2853c', 60); p.ell(470 + sw, 262, 34, 30, '#f2c49a', 8);
    p.line([[560 + sw, 330], [740 + sw * 1.4, 520], [820 + sw * 1.6, 640]], '#4f9a4a', 70); crocHead(p, 480 + sw, 300, 0.8, 0); } });
export const fxQ = () => txt('?', { w: 500, h: 700, size: 620, col: '#ffd43b', stroke: 34 });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 14, 40, 240) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const sparkle = (t) => ({ key: 'spk|' + Math.round(t * 20), dw: 300, dh: 300, res: 0.8, draw: (p) => { const s = Math.sin(Math.min(1, t) * Math.PI); p.poly([[150, 150 - 120 * s], [162, 138], [150 + 120 * s, 150], [162, 162], [150, 150 + 120 * s], [138, 162], [150 - 120 * s, 150], [138, 138]], '#fff3b0', 6); } });
export const ticket = (k) => ({ key: 'tk' + k, dw: 300, dh: 150, res: 1, draw: (p, g) => { p.ol = 7; p.poly([[10, 10], [290, 10], [290, 140], [10, 140]], ['#ffd43b', '#e2453c', '#f2efe6'][k % 3], 7); g.font = '60px Anton'; g.textAlign = 'center'; g.fillStyle = '#2a1a14'; g.fillText('TICKET', 150, 98); } });
export const whisper = () => txt('PSIU…', { w: 700, h: 300, size: 170, col: '#ffffff', stroke: 22 });
export const katana = () => ({ key: 'kt', dw: 120, dh: 700, res: 1, draw: (p) => { p.ol = 7; p.poly([[52, 40], [68, 40], [70, 500], [50, 500]], '#e8eef4', 7); p.poly([[30, 500], [90, 500], [90, 520], [30, 520]], '#ffd43b', 6); p.poly([[50, 520], [70, 520], [70, 680], [50, 680]], '#2a2a33', 6); } });

// ---- elements themed on the series (our own designs) ----
export const katanaCard = (k = 0) => ({ key: 'kat' + k, dw: 160, dh: 900, res: 0.9, draw: (p) => { p.ol = 8; const bl = ['#e8eef4', '#d8e8f8', '#f4e8e8'][k % 3];
  p.poly([[72, 40], [92, 70], [92, 600], [68, 600]], bl, 8); p.stroke([[82, 80], [82, 590]], 3, '#9ab0c8');
  p.ell(80, 615, 62, 20, ['#2a2a33', '#c8a040', '#6a2a3a'][k % 3], 7); p.poly([[64, 630], [96, 630], [96, 860], [64, 860]], '#2a2a33', 7);
  for (let i = 0; i < 6; i++) p.poly([[64, 650 + i * 36], [96, 668 + i * 36], [64, 686 + i * 36]], ['#e2453c', '#3a6ac2', '#6a3aa0'][k % 3], 0); } });
export const wisteriaCard = () => ({ key: 'wst', dw: 300, dh: 700, res: 0.85, draw: (p) => { p.ol = 0; p.line([[150, 20], [150, 120]], '#5a7a3a', 10, false);
  for (let i = 0; i < 46; i++) { const y = 80 + i * 12, w = 110 * (1 - i / 50); p.ell(150 + Math.sin(i * 2.3) * w, y, 22 - i * 0.3, 18 - i * 0.25, ['#b89ae8', '#a07ad8', '#d0b8f2', '#8a5ac8'][i % 4], 0); } } });
export const crowCard = (t = 0) => ({ key: 'crw|' + Math.round(t * 12), dw: 500, dh: 400, res: 0.85, draw: (p) => { p.ol = 9; const fl = Math.sin(t * Math.PI * 2) * 60;
  p.poly([[250, 200], [60, 120 + fl], [150, 230]], '#1f1a26', 9); p.poly([[250, 200], [440, 120 + fl], [350, 230]], '#1f1a26', 9);
  p.ell(250, 230, 80, 60, '#2a2430', 9); p.ell(250, 160, 50, 46, '#2a2430', 9); p.poly([[290, 160], [350, 172], [292, 182]], '#e8b23a', 6); p.ell(262, 150, 10, 10, '#ffffff', 0); p.dot(265, 150, 5); } });
export const maskCard = () => ({ key: 'msk', dw: 400, dh: 420, res: 0.9, draw: (p) => { p.ol = 10; p.ell(200, 230, 150, 170, '#f2efe6', 10);
  for (const s of [-1, 1]) { p.poly([[200 + s * 90, 100], [200 + s * 150, 10], [200 + s * 125, 120]], '#e2453c', 8); p.ell(200 + s * 60, 210, 34, 22, '#1f1a26', 0); p.stroke([[200 + s * 100, 280], [200 + s * 130, 320]], 8, '#e2453c'); }
  p.arc(200, 320, 60, 24, 20, 160, 8); } });
export const coverCard = () => ({ key: 'cov', dw: 300, dh: 440, res: 0.95, draw: (p, g) => { p.ol = 8; p.poly([[14, 14], [286, 14], [286, 426], [14, 426]], '#1a2a2a', 8);
  for (let i = 0; i < 26; i++) p.ell(40 + (i * 37) % 80, 40 + i * 9, 10, 8, ['#b89ae8', '#a07ad8', '#d0b8f2'][i % 3], 0);
  p.line([[70, 380], [230, 120]], '#e8eef4', 12); p.line([[230, 380], [70, 120]], '#d8e8f8', 12); p.ell(110, 315, 26, 9, '#c8a040', 5); p.ell(190, 315, 26, 9, '#c8a040', 5);
  g.font = '54px Anton'; g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = '#1f1a26'; g.strokeText('DEMON', 150, 92); g.strokeText('SLAYER', 150, 146); g.fillStyle = '#ffffff'; g.fillText('DEMON', 150, 92); g.fillText('SLAYER', 150, 146);
  p.poly([[14, 396], [286, 396], [286, 426], [14, 426]], '#e2453c', 0); } });
// a 3-panel strip "from volume 16": the croc, NHAC!, and its punchline (our own drawing)
export const stripCard = (n = 3) => ({ key: 'strip' + n, dw: 700, dh: 1000, res: 0.85, draw: (p, g) => { p.ol = 9; p.poly([[20, 20], [680, 20], [680, 980], [20, 980]], '#f6f2ea', 9);
  const pan = [[50, 50, 650, 340], [50, 360, 650, 650], [50, 670, 650, 950]];
  pan.forEach(([a, b, c, d], i) => { if (i >= n) return; p.poly([[a, b], [c, b], [c, d], [a, d]], '#ffffff', 7); });
  if (n >= 1) { crocHead(p, 300, 230, 0.6); txtDraw(g, 'OI!', 560, 120, 70, '#ffffff', 10); }
  if (n >= 2) { crocHead(p, 260, 520, 0.6, 0); txtDraw(g, 'NHAC!', 520, 600, 90, '#e2453c', 12); }
  if (n >= 3) { crocHead(p, 150, 890, 0.4);
    p.ell(430, 790, 205, 100, '#ffffff', 7); p.poly([[290, 830], [235, 885], [325, 850]], '#ffffff', 0); p.stroke([[292, 838], [235, 885], [322, 855]], 7);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1f1a26';
    let sz = 70; g.font = `${sz}px Anton`; while (g.measureText('QUANDO EU MORDO,').width > 330) { sz -= 2; g.font = `${sz}px Anton`; }
    g.fillText('QUANDO EU MORDO,', 430, 790 - sz * 0.55); g.fillText('NÃO LARGO!', 430, 790 + sz * 0.6); } } });
export const bubble = (s) => ({ key: 'bb|' + s, dw: 900, dh: 360, res: 0.9, draw: (p, g) => { p.ol = 9; p.ell(450, 160, 420, 130, '#ffffff', 9); p.poly([[300, 270], [250, 350], [380, 280]], '#ffffff', 0); p.stroke([[300, 278], [250, 350], [362, 284]], 9);
  let sz = 92; g.font = `${sz}px Anton`; while (g.measureText(s).width > 740) { sz -= 6; g.font = `${sz}px Anton`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1f1a26'; g.fillText(s, 450, 165); } });
export const clockTxt = (s) => txt(s, { w: 800, h: 360, size: 230, col: '#ffd43b', stroke: 26 });
// bedroom gag props: duvet front, pillow, thought cloud
export const duvetCard = () => ({ key: 'duvet', dw: 700, dh: 300, res: 0.8, draw: (p) => { p.ol = 8;
  p.poly([[20, 290], [20, 90], [80, 40], [200, 22], [350, 30], [500, 20], [620, 40], [680, 90], [680, 290]], '#3a6ac2', 8);
  p.poly([[20, 120], [680, 120], [680, 150], [20, 150]], '#f2efe6', 0);
  for (const x of [170, 360, 540]) p.stroke([[x, 170], [x + 30, 280]], 5, '#2a4f96'); } });
export const pillowCard = () => ({ key: 'pillow', dw: 600, dh: 220, res: 0.8, draw: (p) => { p.ol = 8; p.ell(300, 110, 270, 90, '#ffffff', 8); } });
export const thoughtCard = () => ({ key: 'think', dw: 800, dh: 760, res: 0.85, draw: (p) => { p.ol = 9;
  const blobs = [[400, 300, 300, 240], [210, 230, 150, 130], [590, 230, 150, 130], [260, 420, 150, 120], [540, 420, 150, 120], [400, 130, 170, 110]];
  for (const [x, y, rx, ry] of blobs) p.ell(x, y, rx, ry, '#ffffff', 9);
  for (const [x, y, rx, ry] of blobs) p.ell(x, y, rx - 9, ry - 9, '#ffffff', 0);
  p.ell(200, 600, 50, 40, '#ffffff', 8); p.ell(130, 690, 30, 24, '#ffffff', 7); } });

// ---------- "Selos de mão" cards ----------
export const SEALS = [['子', 'RATO'], ['丑', 'BOI'], ['寅', 'TIGRE'], ['卯', 'COELHO'], ['辰', 'DRAGÃO'], ['巳', 'SERPENTE'], ['午', 'CAVALO'], ['未', 'CARNEIRO'], ['申', 'MACACO'], ['酉', 'PÁSSARO'], ['戌', 'CÃO'], ['亥', 'JAVALI']];
// round seal medallion: gold ring, kanji of the zodiac animal, name banner. lit = glow ring
export const medal = (i, lit = 0) => ({ key: 'md' + i + '|' + Math.round(lit * 4), dw: 420, dh: 470, res: 0.85, draw: (p, g) => {
  p.ol = 9; const on = lit > 0.5;
  if (lit > 0) { g.save(); g.globalAlpha = 0.25 + 0.35 * lit; g.fillStyle = '#ffe07a'; g.beginPath(); g.arc(210, 210, 205, 0, 7); g.fill(); g.restore(); }
  p.ell(210, 210, 175, 175, on ? '#ffcf3a' : '#b8913a', 10); p.ell(210, 210, 140, 140, on ? '#3a2410' : '#2a2018', 7);
  g.font = '900 170px "Noto Sans CJK JP"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = on ? '#ffe9a8' : '#c9b48a'; g.fillText(SEALS[i][0], 210, 218);
  p.poly([[40, 380], [380, 380], [380, 460], [40, 460]], on ? '#e2453c' : '#6a2a2a', 7);
  let sz = 64; g.font = `${sz}px Anton`; while (g.measureText(SEALS[i][1]).width > 320) { sz -= 4; g.font = `${sz}px Anton`; } g.fillStyle = '#ffffff'; g.fillText(SEALS[i][1], 210, 422); } });
// manga-style speed-line burst (white rays on dark), for hooks and twists
export const burstBg = (t = 0, col = '#ffffff') => ({ key: 'bst|' + Math.round((t % 1) * 8) + col, dw: 1600, dh: 1600, res: 0.6, draw: (p, g) => {
  g.save(); g.translate(800, 800); g.fillStyle = col; const n = 72; for (let k = 0; k < n; k++) { const a = (k + (t % 1) * 0.5) / n * Math.PI * 2, w = 0.012 + 0.018 * ((k * 37) % 7) / 7; const r0 = 260 + ((k * 53) % 5) * 40; g.beginPath(); g.moveTo(Math.cos(a - w) * r0, Math.sin(a - w) * r0); g.lineTo(Math.cos(a) * 1150, Math.sin(a) * 1150); g.lineTo(Math.cos(a + w) * r0, Math.sin(a + w) * r0); g.fill(); } g.restore(); } });
// padlock: 0 locked, 1 open
export const padlock = (open = 0) => ({ key: 'pl|' + Math.round(open * 8), dw: 700, dh: 820, res: 0.85, draw: (p, g) => { p.ol = 12;
  // standard "unlocked" icon: the shackle rises straight up; the long left leg stays inside the body, the short right leg pops out
  const lift = 80 * (open <= 0 ? 0 : 1 - (1 - Math.min(1, open)) ** 3), L = 210, R = 430, top = 150 - lift;
  for (const [w, col] of [[54, '#241726'], [34, '#c9d0d8']]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath();
    g.moveTo(L, 420); g.lineTo(L, top + (R - L) / 2); g.arc((L + R) / 2, top + (R - L) / 2, (R - L) / 2, Math.PI, 0); g.lineTo(R, open > 0 ? 330 - lift : 420); g.stroke(); }
  if (open > 0) { g.fillStyle = '#c9d0d8'; g.strokeStyle = '#241726'; g.lineWidth = 10; g.beginPath(); g.rect(R - 17, 330 - lift - 6, 34, 12); g.fill(); }
  p.poly([[120, 360], [520, 360], [520, 780], [120, 780]], '#e8b23a', 12); p.poly([[120, 360], [520, 360], [520, 400], [120, 400]], '#c8902a', 0);
  p.ell(320, 540, 40, 40, '#3a2a14', 0); p.poly([[304, 550], [336, 550], [348, 660], [292, 660]], '#3a2a14', 0); } });
// fireball blown from the mouth: a growing orange sphere with flame tongues
export const fireball = (t) => ({ key: 'fb|' + Math.round(t * 30), dw: 900, dh: 900, res: 0.75, draw: (p, g) => {
  const r = 120 + 300 * Math.min(1, t * 1.4); g.save(); g.translate(450, 450);
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2 + t * 3, L = r * (1.15 + 0.25 * Math.sin(k * 2.3 + t * 20)); g.fillStyle = k % 2 ? '#ff8a2a' : '#ffb43a'; g.beginPath(); g.moveTo(Math.cos(a - 0.25) * r * 0.8, Math.sin(a - 0.25) * r * 0.8); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.lineTo(Math.cos(a + 0.25) * r * 0.8, Math.sin(a + 0.25) * r * 0.8); g.fill(); }
  g.restore(); p.ol = 10; p.ell(450, 450, r, r, '#ff7a1a', 10); p.ell(450 - r * 0.15, 450 - r * 0.15, r * 0.6, r * 0.6, '#ffc94a', 0); p.ell(450 - r * 0.25, 450 - r * 0.25, r * 0.25, r * 0.25, '#fff3c0', 0); } });
// water dragon: a serpentine body of water rising in an S, original head (fins + glowing eyes)
export const waterDragon = (t) => ({ key: 'wd|' + Math.round(t * 40), dw: 900, dh: 1500, res: 0.7, draw: (p, g) => {
  const rise = Math.min(1, t), pts = []; for (let i = 0; i <= 40; i++) { const s = i / 40; if (s > rise) break; pts.push([450 + 230 * Math.sin(s * 5.2 + t * 2), 1480 - s * 1150]); }
  if (pts.length < 2) return;
  p.stroke(pts, 150, '#1f5fa8'); p.stroke(pts, 120, '#3f8fe0'); p.stroke(pts.map(([x, y]) => [x - 18, y]), 34, '#a8dcff');
  for (let i = 2; i < pts.length; i += 3) p.ell(pts[i][0] + 40 * Math.sin(i), pts[i][1], 14, 10, '#e6f6ff', 0);
  const [hx, hy] = pts[pts.length - 1]; p.ol = 9;
  p.poly([[hx - 120, hy + 30], [hx - 60, hy - 120], [hx + 70, hy - 130], [hx + 150, hy - 20], [hx + 120, hy + 70], [hx - 60, hy + 90]], '#3f8fe0', 9);
  p.poly([[hx - 60, hy - 110], [hx - 130, hy - 220], [hx - 10, hy - 125]], '#a8dcff', 7); p.poly([[hx + 50, hy - 125], [hx + 100, hy - 240], [hx + 110, hy - 90]], '#a8dcff', 7);
  p.poly([[hx + 20, hy + 40], [hx + 150, hy + 20], [hx + 130, hy + 80], [hx + 10, hy + 85]], '#1f5fa8', 7);
  p.ell(hx - 10, hy - 50, 26, 18, '#fffbe0', 5); p.ell(hx + 70, hy - 55, 22, 16, '#fffbe0', 5); } });
// chakra orb: blue sphere with swirling lines (our own energy ball)
export const orb = (t) => ({ key: 'orb|' + Math.round((t % 1) * 24), dw: 500, dh: 500, res: 0.8, draw: (p, g) => {
  g.save(); g.globalAlpha = 0.35; g.fillStyle = '#9fd8ff'; g.beginPath(); g.arc(250, 250, 240, 0, 7); g.fill(); g.restore();
  p.ol = 8; p.ell(250, 250, 170, 170, '#3a8ce8', 8); p.ell(250, 250, 120, 120, '#7cc4ff', 0);
  for (let k = 0; k < 5; k++) { const a0 = k * 72 + t * 360; p.arc(250, 250, 150 - k * 18, 60 + k * 10, a0, a0 + 200, 7, '#e8f6ff'); } p.ell(230, 230, 40, 40, '#ffffff', 0); } });
// red glowing eye flare (the copy ninja's eye)
export const eyeGlow = (t) => ({ key: 'eg|' + Math.round((t % 1) * 8), dw: 300, dh: 300, res: 0.8, draw: (p, g) => { const s = 0.8 + 0.2 * Math.sin(t * 6.28); g.save(); g.globalAlpha = 0.5; g.fillStyle = '#ff3a3a'; g.beginPath(); g.arc(150, 150, 120 * s, 0, 7); g.fill(); g.restore(); p.ol = 6; p.ell(150, 150, 46, 46, '#e2202a', 6); p.ell(150, 150, 16, 16, '#1a0a0a', 0); } });
// keyboard hands (seen from above): pecking (0) or flying (1)
export const handsCard = (mode, t) => ({ key: 'hk|' + mode + '|' + Math.round((t % 1) * 12), dw: 900, dh: 500, res: 0.8, draw: (p) => { p.ol = 8;
  const skin = '#f5c9a0';
  if (mode === 0) { const x = 300 + 300 * ((Math.floor(t * 3) * 0.37) % 1), dy = Math.abs(Math.sin(t * 9)) * 40; p.ell(x, 300 - dy, 90, 110, skin, 8); p.poly([[x - 14, 200 - dy], [x + 14, 200 - dy], [x + 12, 90 - dy], [x - 12, 90 - dy]], skin, 7); }
  else for (const s of [-1, 1]) { const cx = 450 + s * 200; p.ell(cx, 320, 130, 95, skin, 8); for (let k = 0; k < 4; k++) { const fx = cx - 75 + k * 50, up = 30 * Math.abs(Math.sin(t * 18 + k + s)); p.poly([[fx - 16, 260], [fx + 16, 260], [fx + 14, 150 + up], [fx - 14, 150 + up]], skin, 7); } }
} });
// soft chakra aura behind a character (blue glow, flickering edge)
export const auraCard = (t) => ({ key: 'aur|' + Math.round((t % 1) * 12), dw: 700, dh: 1000, res: 0.6, draw: (p, g) => {
  const gr = g.createRadialGradient(350, 560, 60, 350, 560, 420); gr.addColorStop(0, 'rgba(160,220,255,0.75)'); gr.addColorStop(0.6, 'rgba(90,170,255,0.35)'); gr.addColorStop(1, 'rgba(90,170,255,0)');
  g.fillStyle = gr; g.beginPath(); g.ellipse(350, 560, 330, 440, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(200,240,255,0.8)'; g.lineWidth = 10; g.lineCap = 'round';
  for (let k = 0; k < 9; k++) { const x = 120 + k * 58, h = 120 + 80 * Math.abs(Math.sin(t * 12 + k * 1.7)); g.beginPath(); g.moveTo(x, 300 - h * 0.2); g.quadraticCurveTo(x + 20, 240 - h * 0.6, x, 200 - h); g.stroke(); } } });

// ---------- v2 effects: fire blast, water dragon, typing props ----------
const flameBlob = (g, x, y, r, t, k, cols) => { // a roundish flame with tongues licking upward
  cols.forEach((c, li) => { const rr = r * (1 - li * 0.22); g.fillStyle = c; g.beginPath();
    for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2, up = Math.max(0, -Math.sin(th)); const n = 1 + 0.16 * Math.sin(th * 5 + t * 9 + k) + 0.1 * Math.sin(th * 9 - t * 13 + k * 2) + up * (0.55 + 0.25 * Math.sin(th * 7 + t * 11 + k)) * Math.abs(Math.sin(th * 3 + t * 6 + k));
      const px = x + Math.cos(th) * rr * n, py = y + Math.sin(th) * rr * n * (1 + up * 0.35) - li * r * 0.05; a ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); }); };
export const fireBlast = (t) => ({ key: 'fbl|' + Math.round(t * 45), dw: 1200, dh: 1200, res: 0.7, draw: (p, g) => {
  const e = Math.min(1, t * 1.6), R = 140 + 260 * e, cx = 600, cy = 560, F = ['#9a1414', '#e2401a', '#ff8a1a', '#ffc43a', '#fff2b0'];
  const gl = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, Math.min(R * 1.5, 540)); gl.addColorStop(0, 'rgba(255,200,90,0.75)'); gl.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gl; g.fillRect(0, 0, 1200, 1200);
  // stream from the mouth (bottom centre) up into the ball
  const w0 = 26, w1 = R * 0.75; g.fillStyle = '#e2401a'; g.beginPath(); g.moveTo(600 - w0, 1190); g.quadraticCurveTo(600 - w1 * 0.6, 900, cx - w1, cy + R * 0.3); g.lineTo(cx + w1, cy + R * 0.3); g.quadraticCurveTo(600 + w1 * 0.6, 900, 600 + w0, 1190); g.fill();
  g.fillStyle = '#ffb43a'; g.beginPath(); g.moveTo(600 - w0 * 0.5, 1190); g.quadraticCurveTo(600 - w1 * 0.3, 900, cx - w1 * 0.55, cy + R * 0.3); g.lineTo(cx + w1 * 0.55, cy + R * 0.3); g.quadraticCurveTo(600 + w1 * 0.3, 900, 600 + w0 * 0.5, 1190); g.fill();
  // the ball: a cluster of flames
  for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28 + t * 1.5, d = R * 0.42; flameBlob(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, R * 0.55, t, k, F.slice(0, 3)); }
  flameBlob(g, cx, cy, R * 0.85, t, 9, F);
  g.fillStyle = 'rgba(255,255,230,0.9)'; g.beginPath(); g.ellipse(cx - R * 0.12, cy - R * 0.05, R * 0.28, R * 0.22, -0.4, 0, 7); g.fill();
  // embers
  for (let k = 0; k < 26; k++) { const a = k * 2.39, d = R * (1.05 + 0.5 * ((k * 0.37 + t * 1.8) % 1)); g.fillStyle = k % 3 ? '#ffd45a' : '#ff7a2a'; g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9 - 60 * t, 6 + (k % 4) * 3, 0, 7); g.fill(); }
} });
// water dragon v2: thick shaded body coiling up out of the lake, open jaw, horns, whiskers, mane, spray
export const waterDragon2 = (t) => ({ key: 'wd2|' + Math.round(t * 45), dw: 1200, dh: 1800, res: 0.7, draw: (p, g) => {
  const grow = Math.min(1, t), path = (s) => [600 + 330 * Math.sin(s * 4.4 + 0.4) * (1 - 0.35 * s), 1760 - s * 1320];
  const n = Math.max(2, Math.floor(70 * grow)), P = []; for (let i = 0; i <= n; i++) P.push(path(i / 70));
  // splash crown at the base
  for (let k = 0; k < 11; k++) { const x = 600 + (k - 5) * 70, h = 120 + 90 * Math.abs(Math.sin(k * 1.7 + t * 8)); g.fillStyle = k % 2 ? '#e6f6ff' : '#9fd8ff'; g.beginPath(); g.moveTo(x - 40, 1800); g.quadraticCurveTo(x - 10, 1800 - h * 0.6, x + (k - 5) * 8, 1800 - h); g.quadraticCurveTo(x + 10, 1800 - h * 0.6, x + 40, 1800); g.fill(); }
  // body: back-to-front discs, dark rim, mid, light belly stripe
  const rad = (i) => 135 - 45 * (i / 70);
  for (let i = 0; i <= n; i++) { const [x, y] = P[i], r = rad(i); g.fillStyle = '#123a78'; g.beginPath(); g.arc(x, y, r + 8, 0, 7); g.fill(); }
  for (let i = 0; i <= n; i++) { const [x, y] = P[i], r = rad(i); g.fillStyle = '#2f7fd8'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  for (let i = 0; i <= n; i++) { const [x, y] = P[i], r = rad(i); g.fillStyle = '#7cc4ff'; g.beginPath(); g.arc(x - r * 0.3, y, r * 0.45, 0, 7); g.fill(); }
  for (let i = 3; i < n; i += 4) { const [x, y] = P[i], r = rad(i); g.strokeStyle = 'rgba(230,246,255,0.85)'; g.lineWidth = 7; g.beginPath(); g.arc(x + r * 0.15, y, r * 0.75, 3.6, 5.6); g.stroke(); }
  // dorsal fins along the back
  for (let i = 6; i < n - 4; i += 7) { const [x, y] = P[i], r = rad(i); g.fillStyle = '#a8dcff'; g.beginPath(); g.moveTo(x + r * 0.6, y - 30); g.lineTo(x + r + 70, y - 10); g.lineTo(x + r * 0.7, y + 30); g.fill(); }
  // spray droplets
  for (let k = 0; k < 40; k++) { const i = (k * 7) % (n + 1), [x, y] = P[i]; const a = k * 2.1 + t * 4, d = 120 + 60 * ((k * 0.31 + t * 2) % 1); g.fillStyle = 'rgba(220,244,255,0.9)'; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 5 + (k % 3) * 4, 0, 7); g.fill(); }
  if (grow < 0.25) return;
  // head at the tip, facing left, jaw open
  const [hx, hy] = P[n], s = 1.0; p.ol = 10;
  p.poly([[hx + 40, hy - 70], [hx + 190, hy - 230], [hx + 120, hy - 60]], '#a8dcff', 8); p.poly([[hx - 10, hy - 80], [hx + 90, hy - 260], [hx + 60, hy - 70]], '#e6f6ff', 8);
  p.poly([[hx + 90, hy - 90], [hx - 60, hy - 120], [hx - 230, hy - 70], [hx - 250, hy - 20], [hx - 120, hy - 10], [hx + 60, hy + 10]], '#2f7fd8', 10);
  p.poly([[hx - 120, hy - 10], [hx - 250, hy - 20], [hx - 230, hy + 40], [hx - 80, hy + 70], [hx + 60, hy + 50]], '#1f5fb0', 10);
  for (let k = 0; k < 4; k++) { p.poly([[hx - 230 + k * 40, hy - 22], [hx - 215 + k * 40, hy + 8], [hx - 200 + k * 40, hy - 22]], '#ffffff', 4); p.poly([[hx - 215 + k * 40, hy + 30], [hx - 200 + k * 40, hy + 2], [hx - 185 + k * 40, hy + 30]], '#ffffff', 4); }
  p.ell(hx - 60, hy - 85, 30, 20, '#fffbe0', 6); p.ell(hx - 55, hy - 85, 10, 12, '#123a78', 0);
  p.stroke([[hx - 200, hy - 50], [hx - 260, hy - 120 + 20 * Math.sin(t * 5)], [hx - 310, hy - 90]], 9, '#e6f6ff'); p.stroke([[hx - 190, hy + 30], [hx - 250, hy + 80 + 20 * Math.sin(t * 5 + 1)], [hx - 290, hy + 120]], 9, '#e6f6ff');
  for (let k = 0; k < 5; k++) p.poly([[hx + 40 + k * 30, hy - 40 + k * 22], [hx + 150 + k * 34, hy - 30 + k * 30 + 20 * Math.sin(t * 6 + k)], [hx + 50 + k * 30, hy + k * 24]], '#7cc4ff', 6);
} });
// a single key cap flying out of the keyboard
export const keyCap = (ch, glow = 0) => ({ key: 'kc|' + ch + glow, dw: 240, dh: 240, res: 0.9, draw: (p, g) => { p.ol = 8; p.poly([[20, 40], [220, 40], [220, 220], [20, 220]], glow ? '#ffd43b' : '#f4f4f0', 8); p.poly([[20, 40], [220, 40], [200, 20], [40, 20]], '#c8ccd4', 6); g.font = '120px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#241726'; g.fillText(ch, 120, 135); } });
export const sweatDrop = () => ({ key: 'swd', dw: 160, dh: 240, res: 0.9, draw: (p) => { p.ol = 7; p.poly([[80, 20], [130, 150], [80, 220], [30, 150]], '#9fd8ff', 7); p.ell(80, 160, 50, 55, '#9fd8ff', 0); p.ell(65, 150, 14, 20, '#ffffff', 0); } });

// ---------- "A Jump recusou Attack on Titan": props and our own giant ----------
// a brown document folder (open = the flap lifted)
export const folder = (open = 0) => ({ key: 'fd|' + Math.round(open * 6), dw: 520, dh: 420, res: 0.9, draw: (p) => { p.ol = 10;
  p.poly([[30, 90], [200, 90], [230, 50], [490, 50], [490, 390], [30, 390]], '#b88a4a', 10);
  if (open > 0) p.poly([[40, 100], [480, 100], [480, 380], [40, 380]], '#f6f2ea', 6);
  p.poly([[30, 130 + 200 * open], [490, 130 + 200 * open], [490, 390], [30, 390]], '#d8a85a', 10);
  p.poly([[180, 200 + 160 * open], [340, 200 + 160 * open], [340, 240 + 160 * open], [180, 240 + 160 * open]], '#f6f2ea', 6); } });
// the rough draft: a page with a gangly giant sketched in crude lines; marks = red strikes from the editor
const sketchGiant = (p, cx, top, s, col = '#3a3540') => { // crude pencil giant: lanky, bald, too-wide grin
  p.ol = 0; const L = (pts, w = 7) => p.stroke(pts.map(([x, y]) => [cx + x * s, top + y * s]), w * s, col);
  L([[-60, 60], [-70, 0], [-40, -40], [20, -45], [60, -10], [62, 50], [30, 95], [-30, 95], [-60, 60]]);
  L([[-35, 45], [0, 62], [38, 44]], 6); for (let i = -3; i <= 3; i++) L([[i * 10, 50 + Math.abs(i) * -1.5], [i * 10, 58]], 4);
  L([[-28, 10], [-14, 10]], 6); L([[16, 8], [30, 8]], 6);
  L([[0, 95], [-6, 300], [-50, 470]]); L([[-6, 300], [40, 470]]); L([[-4, 130], [-110, 260], [-130, 330]]); L([[-4, 130], [100, 230], [150, 180]]);
};
// a manga panel of our own: a huge bald giant with a too-wide grin peeking over a city wall, screentone sky, speed lines
const panelGiant = (p, g, x0, y0, w, h) => {
  p.clip([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], () => {
    g.fillStyle = '#f6f2ea'; g.fillRect(x0, y0, w, h);
    g.fillStyle = 'rgba(40,36,50,0.22)'; for (let yy = y0 + 4; yy < y0 + h * 0.62; yy += 9) for (let xx = x0 + ((yy / 9) % 2) * 4.5; xx < x0 + w; xx += 9) { g.beginPath(); g.arc(xx, yy, 1.8, 0, 7); g.fill(); }
    const cx = x0 + w * 0.5, hy = y0 + h * 0.42, r = w * 0.27;
    for (const sd of [-1, 1]) p.ell(cx + sd * r * 1.02, hy + r * 0.05, r * 0.2, r * 0.3, '#f6f2ea', 4);
    p.ell(cx, hy, r, r * 1.08, '#f6f2ea', 5);
    for (const sd of [-1, 1]) { p.ell(cx + sd * r * 0.36, hy - r * 0.12, r * 0.13, r * 0.09, '#ffffff', 3); p.dot(cx + sd * r * 0.36, hy - r * 0.12, r * 0.045, '#1a1620'); p.stroke([[cx + sd * r * 0.18, hy - r * 0.34], [cx + sd * r * 0.55, hy - r * 0.3]], 4); }
    p.poly([[cx - r * 0.62, hy + r * 0.22], [cx + r * 0.62, hy + r * 0.22], [cx + r * 0.45, hy + r * 0.55], [cx - r * 0.45, hy + r * 0.55]], '#ffffff', 4);
    for (let i = -5; i <= 5; i++) p.stroke([[cx + i * r * 0.1, hy + r * 0.23], [cx + i * r * 0.085, hy + r * 0.54]], 2);
    p.stroke([[cx - r * 0.75, hy - r * 0.1], [cx - r * 0.6, hy + r * 0.05]], 2); p.stroke([[cx + r * 0.75, hy - r * 0.1], [cx + r * 0.6, hy + r * 0.05]], 2);
    for (const sd of [-1, 1]) { p.ell(cx + sd * r * 1.05, y0 + h * 0.66, r * 0.26, r * 0.14, '#f6f2ea', 4); for (let k = 0; k < 3; k++) p.stroke([[cx + sd * r * (0.9 + k * 0.1), y0 + h * 0.6], [cx + sd * r * (0.9 + k * 0.1), y0 + h * 0.66]], 2.5); }
    const wy = y0 + h * 0.64; p.poly([[x0 - 5, wy], [x0 + w + 5, wy], [x0 + w + 5, y0 + h + 5], [x0 - 5, y0 + h + 5]], '#d8d2c6', 5);
    for (let yy = wy + 16, rr = 0; yy < y0 + h; yy += 16, rr++) { p.stroke([[x0, yy], [x0 + w, yy]], 2, '#5a5248'); for (let xx = x0 + (rr % 2) * 18; xx < x0 + w; xx += 36) p.stroke([[xx, yy - 16], [xx, yy]], 2, '#5a5248'); }
    for (let i = 0; i < 6; i++) { const xx = x0 + 10 + i * w / 6; p.poly([[xx, wy - 12], [xx + w / 12, wy - 12], [xx + w / 12, wy], [xx, wy]], '#d8d2c6', 3); }
  });
  p.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], null, 6);
};
const panelSoldier = (p, g, x0, y0, w, h) => { // a tiny cadet looking up, speed lines around
  p.clip([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], () => {
    g.fillStyle = '#f6f2ea'; g.fillRect(x0, y0, w, h);
    const cx = x0 + w / 2, cy = y0 + h * 0.62;
    for (let i = 0; i < 28; i++) { const a = i * Math.PI * 2 / 28; p.stroke([[cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * w * 0.32], [cx + Math.cos(a) * w, cy + Math.sin(a) * w]], 2, '#3a3540'); }
    p.ell(cx, cy - h * 0.14, w * 0.11, w * 0.12, '#f6f2ea', 4); p.poly([[cx - w * 0.12, cy - h * 0.15], [cx + w * 0.12, cy - h * 0.15], [cx + w * 0.1, cy - h * 0.24], [cx - w * 0.1, cy - h * 0.24]], '#2a2430', 3);
    p.poly([[cx - w * 0.13, cy - h * 0.04], [cx + w * 0.13, cy - h * 0.04], [cx + w * 0.16, cy + h * 0.3], [cx - w * 0.16, cy + h * 0.3]], '#8a6a4a', 4);
    p.stroke([[cx - w * 0.13, cy - h * 0.04], [cx + w * 0.1, cy + h * 0.2]], 4, '#2a2430'); p.stroke([[cx + w * 0.13, cy - h * 0.04], [cx - w * 0.1, cy + h * 0.2]], 4, '#2a2430');
    p.dot(cx - w * 0.04, cy - h * 0.15, 3); p.dot(cx + w * 0.04, cy - h * 0.15, 3); p.ell(cx, cy - h * 0.08, w * 0.025, w * 0.03, '#1a1620', 0);
  });
  p.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], null, 6);
};
const panelSfx = (p, g, x0, y0, w, h) => { // a giant hand slamming the wall with a "DOOM" of our own lettering
  p.clip([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], () => {
    g.fillStyle = '#2a2430'; g.fillRect(x0, y0, w, h);
    for (let i = 0; i < 14; i++) p.stroke([[x0 + Math.random() * 0 + i * w / 13, y0], [x0 + w / 2, y0 + h * 0.6]], 2, 'rgba(255,255,255,0.5)');
    p.ell(x0 + w / 2, y0 + h * 0.5, w * 0.3, h * 0.22, '#f6f2ea', 5); for (let k = -1; k <= 2; k++) p.ell(x0 + w / 2 + k * w * 0.13 - w * 0.06, y0 + h * 0.3, w * 0.07, h * 0.12, '#f6f2ea', 4);
    g.font = `${Math.round(h * 0.26)}px Anton`; g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = '#1a1620'; g.strokeText('DOOM', x0 + w / 2, y0 + h * 0.93); g.fillStyle = '#ffffff'; g.fillText('DOOM', x0 + w / 2, y0 + h * 0.93);
  });
  p.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], null, 6);
};
// the draft: a three-panel manga page drawn by us (marks = the editor's red strikes)
export const sketch = (marks = 0, k = 0) => ({ key: 'sk|' + marks + '|' + k, dw: 620, dh: 820, res: 0.9, draw: (p, g) => { p.ol = 10;
  p.poly([[30, 30], [590, 30], [590, 790], [30, 790]], '#fbf8f0', 10);
  panelGiant(p, g, 60, 60, 500, 390); panelSoldier(p, g, 60, 470, 240, 290); panelSfx(p, g, 320, 470, 240, 290);
  if (marks >= 1) { p.stroke([[90, 110], [530, 700]], 26, '#e2202a'); p.stroke([[530, 110], [90, 700]], 26, '#e2202a'); }
  if (marks >= 2) { g.lineWidth = 20; g.strokeStyle = '#e2202a'; g.beginPath(); g.ellipse(310, 420, 260, 340, 0, 0, 7); g.stroke(); } } });
// stack of thick weekly magazines (generic covers, no logos)
const COVERS = ['#e2453c', '#ffd43b', '#3a6ac2', '#2f7a5a', '#c25a8a', '#e2853c'];
export const magStack = (n = 7) => ({ key: 'ms' + n, dw: 700, dh: 900, res: 0.85, draw: (p) => { p.ol = 9;
  for (let i = 0; i < n; i++) { const y = 860 - i * 110, dx = (i % 2 ? 14 : -10); p.poly([[90 + dx, y - 100], [610 + dx, y - 100], [620 + dx, y], [80 + dx, y]], COVERS[i % 6], 9); p.poly([[100 + dx, y - 30], [600 + dx, y - 30], [605 + dx, y - 14], [95 + dx, y - 14]], '#f6f2ea', 0); } } });
// one magazine standing, cover facing us; thick = the big weekly, thin = the small monthly
export const mag = (thick = 1, k = 0) => ({ key: 'mg|' + thick + k, dw: 420, dh: 560, res: 0.9, draw: (p, g) => { p.ol = 9; const d = thick ? 60 : 12;
  p.poly([[40, 40], [380, 40], [380 + d * 0.5, 40 + d * 0.3], [380 + d * 0.5, 520 + d * 0.3], [40 + d * 0.5, 520 + d * 0.3], [40, 520]], '#e8e4da', 9);
  p.poly([[40, 40], [380, 40], [380, 520], [40, 520]], COVERS[k % 6], 9);
  p.poly([[70, 70], [350, 70], [350, 150], [70, 150]], '#f6f2ea', 0);
  if (thick) { p.ell(210, 330, 90, 110, '#f6f2ea', 6); p.ell(210, 290, 40, 40, COVERS[(k + 2) % 6], 5); }
  else panelGiant(p, g, 75, 175, 270, 320); } });
export const bulb = (t = 1) => ({ key: 'blb|' + Math.round(t * 6), dw: 360, dh: 480, res: 0.9, draw: (p, g) => { const s = Math.sin(Math.min(1, t) * Math.PI / 2);
  g.save(); g.globalAlpha = 0.35 * s; g.fillStyle = '#fff3a0'; g.beginPath(); g.arc(180, 190, 170, 0, 7); g.fill(); g.restore();
  p.ol = 9; p.ell(180, 190, 120, 125, s > 0.5 ? '#ffe45a' : '#f6f2ea', 9); p.poly([[125, 300], [235, 300], [225, 380], [135, 380]], '#9aa0aa', 9);
  for (let i = 0; i < 3; i++) p.stroke([[130, 322 + i * 20], [230, 322 + i * 20]], 6);
  for (let i = 0; i < 8; i++) { const a = -Math.PI + i * Math.PI / 7; p.stroke([[180 + Math.cos(a) * 140, 190 + Math.sin(a) * 140], [180 + Math.cos(a) * (140 + 34 * s), 190 + Math.sin(a) * (140 + 34 * s)]], 10, '#ffd43b'); } } });
export const xMark = () => ({ key: 'xm', dw: 300, dh: 300, res: 0.9, draw: (p) => { p.ol = 10; p.line([[50, 50], [250, 250]], '#e2202a', 46); p.line([[250, 50], [50, 250]], '#e2202a', 46); } });
// our own giant: bald, skinny, big round ears, tiny tuft, rosy cheeks, a too-wide toothy grin (comic, not scary)
export const giant = (o = {}) => ({ key: 'gt|' + JSON.stringify(o), dw: 600, dh: 1000, res: 0.8, draw: (p) => { p.ol = 12; const S = '#e8b08a', D = '#c8906a', up = o.arms ?? 0;
  const lean = o.lean ?? 0; p.rot = lean ? [lean, 300, 975] : null;
  for (const s of [-1, 1]) p.line([[300 + s * 40, 600], [300 + s * 52, 790], [300 + s * 60, 965]], S, 34);
  p.poly([[230, 330], [370, 330], [385, 620], [215, 620]], S, 12); p.poly([[212, 560], [388, 560], [395, 680], [312, 680], [300, 640], [288, 680], [205, 680]], '#7a5a3a', 10);
  for (const s of [-1, 1]) { const hx = 300 + s * (150 + 20 * up), hy = 520 - 330 * up; p.line([[300 + s * 70, 350], [300 + s * (120 + 10 * up), 440 - 150 * up], [hx, hy]], S, 30); p.ell(hx, hy, 34, 30, S, 10); }
  for (const s of [-1, 1]) p.ell(300 + s * 128, 205, 34, 46, D, 10);
  p.ell(300, 200, 125, 140, S, 12); p.stroke([[292, 66], [300, 46], [310, 64]], 8);
  for (const s of [-1, 1]) { p.ell(300 + s * 44, 175 + (o.look ?? 0) * 0, 12, 14, '#1a1620', 0); p.ell(300 + s * 78, 235, 22, 13, 'rgba(230,90,90,0.45)', 0); p.stroke([[300 + s * 26, 145], [300 + s * 62, 140]], 7); }
  const gw = 92 + 10 * (o.grin ?? 1); p.poly([[300 - gw, 238], [300 + gw, 238], [300 + gw * 0.7, 290], [300 - gw * 0.7, 290]], '#ffffff', 9);
  for (let i = -5; i <= 5; i++) p.stroke([[300 + i * gw / 6, 240], [300 + i * gw / 6 * 0.85, 288]], 4);
  p.rot = null; } });
// sales chart: 18 short bars sliding down, then a big arrow shooting up (t = 0..1)
export const bars = (t = 0, up = 0) => ({ key: 'br|' + Math.round(t * 24) + '|' + Math.round(up * 24), dw: 1000, dh: 800, res: 0.8, draw: (p, g) => { p.ol = 9;
  p.poly([[40, 40], [960, 40], [960, 760], [40, 760]], '#f6f2ea', 10); p.stroke([[110, 90], [110, 690], [920, 690]], 10);
  g.strokeStyle = 'rgba(60,60,80,0.15)'; g.lineWidth = 3; for (let y = 190; y < 690; y += 100) { g.beginPath(); g.moveTo(112, y); g.lineTo(915, y); g.stroke(); }
  // 18 years sliding down (grey bars + red line), then one green jump with a clean arrow head
  const pts = []; for (let i = 0; i < 18; i++) pts.push([150 + i * 34, 300 + i * 17 + (i % 3 === 1 ? 8 : 0)]);
  const n = Math.max(1, Math.round(18 * t));
  for (let i = 0; i < n; i++) p.poly([[pts[i][0] - 11, pts[i][1] + 10], [pts[i][0] + 11, pts[i][1] + 10], [pts[i][0] + 11, 690], [pts[i][0] - 11, 690]], '#b8bec8', 4);
  if (n > 1) p.line(pts.slice(0, n), '#e2453c', 12);
  if (up > 0 && n >= 18) {
    const a = pts[17], b = [880, 150], e = [a[0] + (b[0] - a[0]) * up, a[1] + (b[1] - a[1]) * up];
    p.poly([[b[0] - 30, 690], [b[0] + 30, 690], [b[0] + 30, 690 - (690 - b[1] + 30) * up], [b[0] - 30, 690 - (690 - b[1] + 30) * up]], 'rgba(47,174,90,0.35)', 0);
    p.line([a, e], '#2fae5a', 16);
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = 48;
    p.poly([[e[0] + ux * s, e[1] + uy * s], [e[0] - uy * s * 0.7, e[1] + ux * s * 0.7], [e[0] + uy * s * 0.7, e[1] - ux * s * 0.7]], '#2fae5a', 8);
  } } });
// a tower of manga volumes (n tall), seen from the front: spines in the channel colours
export const volTower = (n = 10) => ({ key: 'vt' + n, dw: 400, dh: 1600, res: 0.7, draw: (p) => { p.ol = 8;
  for (let i = 0; i < n; i++) { const y = 1580 - i * 62, dx = ((i * 37) % 30) - 15; p.poly([[70 + dx, y - 60], [330 + dx, y - 60], [330 + dx, y], [70 + dx, y]], COVERS[i % 6], 8); p.poly([[90 + dx, y - 42], [180 + dx, y - 42], [180 + dx, y - 18], [90 + dx, y - 18]], '#f6f2ea', 0); } } });
export const globe = (t = 0) => ({ key: 'gb|' + Math.round((t % 1) * 16), dw: 700, dh: 700, res: 0.8, draw: (p, g) => { p.ol = 10; p.ell(350, 350, 300, 300, '#3a8ad8', 10);
  p.clip(ellPtsC(350, 350, 300), () => { for (let i = 0; i < 4; i++) { const x = 350 + ((t * 600 + i * 260) % 1040) - 520; p.poly([[x - 90, 220 + i * 40], [x + 60, 180 + i * 30], [x + 110, 300 + i * 20], [x - 20, 420 - i * 10], [x - 110, 340]], '#5ab85a', 6); } });
  p.ell(350, 350, 300, 300, null, 10); } });
const ellPtsC = (cx, cy, r) => { const a = []; for (let i = 0; i < 48; i++) a.push([cx + r * Math.cos(i * Math.PI / 24), cy + r * Math.sin(i * Math.PI / 24)]); return a; };
// a little "spotlight" pool on the stage floor behind the lone folder
export const spotPool = () => ({ key: 'spp', dw: 1200, dh: 600, res: 0.6, draw: (p, g) => { const gr = g.createRadialGradient(600, 300, 20, 600, 300, 560); gr.addColorStop(0, 'rgba(255,240,200,0.55)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1200, 600); } });
// wind lines for the cape shot
export const windLines = (t = 0) => ({ key: 'wl|' + Math.round((t % 1) * 12), dw: 900, dh: 600, res: 0.7, draw: (p) => { p.ol = 0; for (let i = 0; i < 6; i++) { const x = ((t * 900 + i * 170) % 1000) - 50, y = 80 + i * 90; p.stroke([[x, y], [x + 160, y - 8], [x + 220, y + 6]], 8, 'rgba(255,255,255,0.75)'); } } });

// ---------- "Quem desenha seu anime": props ----------
// our own shonen hero (drawn with the cast pen) in three key poses: 0 = run-up, 1 = mid-air leap (the in-between), 2 = landing
const HERO_POSE = [{ mode: 'march', phase: 0.1, lift: 70, expr: 'stern' }, { mode: 'march', phase: 0.3, lift: 150, wave: 1, expr: 'grin' }, { mode: 'march', phase: 0.6, lift: 60, expr: 'smile' }];
const heroPose = (p, g, cx, cy, s, k, outfit = 'heroi', opts = null) => { g.save(); g.translate(cx - 300 * s, cy - 975 * s - (!opts && k % 3 === 1 ? 90 * s : 0)); g.scale(s, s); bodyFront(p, O[outfit], { seed: 7, ...(opts ?? HERO_POSE[k % 3]) }); g.restore(); };
const speedLines = (g, x0, y0, w, h, t = 0, col = 'rgba(255,255,255,0.8)') => { g.save(); g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = y0 + ((i * 53 + t * 400) % h), x = x0 + ((i * 97) % w); g.lineWidth = 3 + (i % 3) * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 60 + (i % 4) * 30, y); g.stroke(); } g.restore(); };
export const sheet = (k = 0) => ({ key: 'sh|' + k, dw: 560, dh: 720, res: 0.8, draw: (p, g) => { p.ol = 9;
  p.poly([[30, 30], [530, 30], [530, 690], [30, 690]], '#fbf8f0', 9); for (const x of [200, 280, 360]) p.ell(x, 62, 12, 12, '#d8d2c6', 4);
  // blue pencil construction: ground line, head guide circle, action line
  g.save(); g.strokeStyle = 'rgba(70,120,200,0.45)'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(60, 560); g.lineTo(500, 560); g.stroke();
  g.setLineDash([]); g.beginPath(); g.moveTo(150 + k * 30, 600); g.quadraticCurveTo(280, 250 - (k === 1 ? 60 : 0), 400 - k * 20, 180); g.stroke(); g.restore();
  if (k === 1) { g.save(); g.strokeStyle = 'rgba(60,60,80,0.45)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(110, 300 + i * 40); g.lineTo(170, 300 + i * 40); g.stroke(); } g.restore(); }
  heroPose(p, g, 280, 560, 0.42, k);
  // timing chart in the corner + sheet number
  g.save(); g.strokeStyle = '#9aa0aa'; g.lineWidth = 3; g.beginPath(); g.moveTo(470, 100); g.lineTo(470, 220); g.stroke(); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(455, 100 + i * 30); g.lineTo(485, 100 + i * 30); g.stroke(); } g.fillStyle = '#e2453c'; g.beginPath(); g.arc(470, 100 + [0, 60, 120][k % 3], 7, 0, 7); g.fill(); g.restore();
  g.font = '34px Anton'; g.fillStyle = '#9aa0aa'; g.fillText('A' + (k + 1), 60, 660); } });
export const pencil = () => ({ key: 'pcl', dw: 220, dh: 220, res: 0.8, draw: (p) => { p.ol = 7; p.poly([[30, 190], [50, 170], [190, 30], [200, 40], [60, 180], [40, 200]], '#ffd43b', 7); p.poly([[30, 190], [40, 200], [18, 208]], '#f2d8b0', 5); p.poly([[190, 30], [200, 40], [210, 22]], '#e2453c', 5); } });
export const pauseIcon = () => ({ key: 'pause', dw: 400, dh: 400, res: 0.8, draw: (p) => { p.ol = 10; p.ell(200, 200, 180, 180, 'rgba(20,16,28,0.75)', 10); p.poly([[130, 110], [180, 110], [180, 290], [130, 290]], '#ffffff', 8); p.poly([[220, 110], [270, 110], [270, 290], [220, 290]], '#ffffff', 8); } });
// the anime on TV: our hero leaping over a sunset city with an energy burst; t animates until the pause
// the anime on TV: a caped hero standing on top of a colossal stone wall at sunset, sun rays turning, wind in the cape
export const tvFrame = (k = 1, t = 0, paused = false) => ({ key: 'tv|' + (paused ? 'p' : Math.round(t * 12)), dw: 700, dh: 980, res: 0.7, draw: (p, g) => { p.ol = 12; p.poly([[20, 20], [680, 20], [680, 900], [20, 900]], '#1a1c22', 12);
  g.save(); g.beginPath(); g.rect(55, 55, 590, 810); g.clip();
  const gr = g.createLinearGradient(0, 55, 0, 865); gr.addColorStop(0, '#5a4a9a'); gr.addColorStop(0.5, '#ff9a6a'); gr.addColorStop(1, '#ffd08a'); g.fillStyle = gr; g.fillRect(55, 55, 590, 810);
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2 + t * 0.35; g.fillStyle = i % 2 ? 'rgba(255,236,170,0.42)' : 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(350, 420); g.lineTo(350 + Math.cos(a) * 900, 420 + Math.sin(a) * 900); g.lineTo(350 + Math.cos(a + 0.13) * 900, 420 + Math.sin(a + 0.13) * 900); g.fill(); }
  g.fillStyle = 'rgba(255,244,200,0.95)'; g.beginPath(); g.arc(350, 420, 85, 0, 7); g.fill();
  // the wall: stone courses, a walkway and merlons behind the hero
  const wy = 690; g.fillStyle = '#8a7a6a'; g.fillRect(55, wy, 590, 230); g.strokeStyle = '#5a4c40'; g.lineWidth = 3;
  for (let y = wy + 26, r = 0; y < 870; y += 26, r++) { g.beginPath(); g.moveTo(55, y); g.lineTo(645, y); g.stroke(); for (let x = 55 + (r % 2) * 30; x < 645; x += 60) { g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x, y); g.stroke(); } }
  g.fillStyle = '#9a8a78'; for (let x = 55; x < 645; x += 90) g.fillRect(x, wy - 46, 56, 50); g.fillStyle = '#b8a890'; g.fillRect(55, wy - 6, 590, 14);
  for (let i = 0; i < 6; i++) { const x = 70 + ((i * 113 + t * 520) % 600), y = 200 + i * 70; g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70, y - 4); g.stroke(); }
  heroPose(p, g, 350, wy + 4, 0.78, 0, 'lenda', { mode: 'stand', expr: 'smile', look: 0, headTilt: 0.04 * Math.sin(t * 6) });
  if (paused) { g.fillStyle = 'rgba(20,16,30,0.22)'; g.fillRect(55, 55, 590, 810); }
  g.restore(); p.poly([[55, 55], [645, 55], [645, 865], [55, 865]], null, 8); p.ell(350, 935, 40, 14, '#1a1c22', 0); } });
// a stock-exchange screen: green candles for the industry climbing, a red flat line for the animator, a scrolling ticker
export const stockScreen = (t = 1, s = 0) => ({ key: 'ss|' + Math.round(t * 30) + '|' + Math.round((s % 1) * 24), dw: 1000, dh: 640, res: 0.7, draw: (p, g) => {
  g.fillStyle = '#0c1424'; g.fillRect(0, 0, 1000, 640); g.strokeStyle = 'rgba(80,120,170,0.25)'; g.lineWidth = 2; for (let y = 60; y < 540; y += 60) { g.beginPath(); g.moveTo(40, y); g.lineTo(960, y); g.stroke(); } for (let x = 40; x < 960; x += 80) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 520); g.stroke(); }
  g.font = '40px Anton'; g.fillStyle = '#8ab4ff'; g.textAlign = 'left'; g.fillText('ANIME  •  MERCADO', 50, 46);
  const N = Math.max(1, Math.round(24 * t)); let prev = 470;
  for (let i = 0; i < N; i++) { const base = 480 - 400 * Math.pow(i / 23, 1.8), up = i % 5 !== 3, o = up ? prev : base - 10, c = up ? base : prev, x = 70 + i * 36;
    g.strokeStyle = up ? '#2fe07a' : '#ff5a5a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 9, Math.min(o, c) - 14); g.lineTo(x + 9, Math.max(o, c) + 14); g.stroke(); g.fillStyle = up ? '#2fe07a' : '#ff5a5a'; g.fillRect(x, Math.min(o, c), 18, Math.max(6, Math.abs(c - o))); prev = c; }
  const ax = []; for (let i = 0; i < N; i++) ax.push([79 + i * 36, 505 - 4 * Math.sin(i)]); g.strokeStyle = '#ff5a5a'; g.lineWidth = 6; g.beginPath(); ax.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  g.fillStyle = '#2fe07a'; g.font = '46px Anton'; g.fillText('INDÚSTRIA ▲ +15,8%', 520, 110); g.fillStyle = '#ff5a5a'; g.font = '34px Anton'; g.fillText('ANIMADOR ▬', 60, 492);
  g.fillStyle = '#16233a'; g.fillRect(0, 548, 1000, 92); g.save(); g.beginPath(); g.rect(0, 548, 1000, 92); g.clip(); g.font = '44px Anton';
  const items = [['ANIME ▲ US$ 28 BI', '#2fe07a'], ['ESTÚDIOS ▲', '#2fe07a'], ['ANIMADOR ▼ ≈ R$ 6/DESENHO', '#ff5a5a'], ['STREAMING ▲', '#2fe07a']]; let x = 1000 - ((s * 900) % 1800);
  for (let r = 0; r < 2; r++) for (const [txt2, col] of items) { g.fillStyle = col; g.fillText(txt2, x, 610); x += g.measureText(txt2).width + 70; }
  g.restore(); } });
// a money sack with a dollar sign
export const moneyBag = (s = 1) => ({ key: 'mb', dw: 420, dh: 460, res: 0.8, draw: (p, g) => { p.ol = 11; p.poly([[150, 120], [270, 120], [300, 70], [250, 90], [210, 50], [170, 90], [120, 70]], '#c8a05a', 9);
  const pts = []; for (let i = 0; i <= 36; i++) { const a = i / 36 * Math.PI * 2; pts.push([210 + Math.cos(a) * 165, 290 + Math.sin(a) * 150 * (Math.sin(a) < 0 ? 0.95 : 1)]); } p.poly(pts, '#d8b06a', 11);
  p.stroke([[150, 130], [270, 130]], 14, '#8a6a3a'); g.font = '190px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#1d1420'; g.strokeText('$', 210, 300); g.fillStyle = '#2fae5a'; g.fillText('$', 210, 300); } });
// industry vs animator: one line shoots up (with money bags), the other stays on the floor
export const growth = (t = 1) => ({ key: 'gr|' + Math.round(t * 30), dw: 1000, dh: 760, res: 0.7, draw: (p, g) => { p.ol = 9; p.poly([[30, 30], [970, 30], [970, 730], [30, 730]], '#f6f2ea', 10); p.stroke([[100, 70], [100, 640], [930, 640]], 10);
  const N = Math.max(2, Math.round(30 * t)), X = (i) => 110 + i * 27, Yi = (i) => 630 - 520 * Math.pow(i / 29, 2.2), Ya = (i) => 622 - 6 * Math.sin(i * 0.9);
  const ind = [], ani = []; for (let i = 0; i < N; i++) { ind.push([X(i), Yi(i)]); ani.push([X(i), Ya(i)]); }
  p.line(ani, '#e2453c', 12); p.line(ind, '#2fae5a', 16);
  const tip = ind[ind.length - 1]; g.save(); g.translate(tip[0] - 50, tip[1] - 110); g.scale(0.24, 0.24); moneyBag().draw(p, g); g.restore();
  g.font = '50px Anton'; g.textAlign = 'left'; g.fillStyle = '#2fae5a'; g.fillText('INDÚSTRIA', 140, 140); g.fillStyle = '#e2453c'; g.fillText('ANIMADOR', 560, 600); } });
// a golden-brown coxinha (drawn by us): teardrop with crumb texture and a shine; bite = a chunk missing
export const coxinha = (bite = 0) => ({ key: 'cx|' + bite, dw: 420, dh: 520, res: 0.8, draw: (p, g) => { p.ol = 11;
  const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2, r = 150 * (1 - 0.55 * Math.max(0, -Math.sin(t)) ** 1.4); pts.push([210 + Math.cos(t) * r, 330 + Math.sin(t) * 165 * (Math.sin(t) < 0 ? 1.25 : 0.95)]); }
  p.poly(pts, '#d98b2b', 11); g.save(); p.clip(pts, () => { g.fillStyle = '#b8681c'; for (let i = 0; i < 160; i++) { const x = 60 + (i * 97) % 300, y = 140 + (i * 53) % 360; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } g.fillStyle = 'rgba(255,230,160,0.55)'; g.beginPath(); g.ellipse(160, 300, 26, 70, -0.4, 0, 7); g.fill(); }); g.restore();
  if (bite) { g.save(); g.globalCompositeOperation = 'destination-out'; for (const [x, y, r] of [[330, 250, 60], [360, 310, 55], [300, 200, 40]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore();
    g.fillStyle = '#f4e3b8'; g.beginPath(); g.ellipse(300, 270, 26, 50, 0.3, 0, 7); g.fill(); } } });
export const priceTag = (s = '≈ R$ 6') => ({ key: 'pt|' + s, dw: 520, dh: 220, res: 0.8, draw: (p, g) => { p.ol = 10; p.poly([[40, 40], [420, 40], [490, 110], [420, 180], [40, 180]], '#ffd43b', 10); p.ell(410, 110, 14, 14, '#1d1420', 0);
  g.font = '96px Anton'; g.fillStyle = '#1d1420'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 225, 116); } });
export const coin = (t = 0) => ({ key: 'cn|' + Math.round((t % 1) * 8), dw: 240, dh: 240, res: 0.7, draw: (p) => { p.ol = 9; const sx = Math.max(0.15, Math.abs(Math.cos(t * Math.PI * 2)));
  p.ell(120, 120, 100 * sx, 100, '#f2b632', 9); p.ell(120, 120, 72 * sx, 72, '#ffd45a', 5); if (sx > 0.5) p.stroke([[120 - 20 * sx, 85], [120, 120], [120 + 20 * sx, 85]], 9, '#b8801c'); } });
export const clockCard = (a = 0, x = false) => ({ key: 'ck|' + Math.round(a * 24) + x, dw: 420, dh: 420, res: 0.8, draw: (p) => { p.ol = 11; p.ell(210, 210, 180, 180, '#f6f2ea', 11); for (let i = 0; i < 12; i++) { const t = i / 12 * Math.PI * 2; p.stroke([[210 + Math.sin(t) * 150, 210 - Math.cos(t) * 150], [210 + Math.sin(t) * 165, 210 - Math.cos(t) * 165]], 8); }
  p.line([[210, 210], [210 + Math.sin(a * Math.PI * 2 / 12) * 90, 210 - Math.cos(a * Math.PI * 2 / 12) * 90]], '#1d1420', 14); p.line([[210, 210], [210 + Math.sin(a * Math.PI * 2) * 140, 210 - Math.cos(a * Math.PI * 2) * 140]], '#1d1420', 8);
  if (x) { p.line([[60, 60], [360, 360]], '#e2202a', 34); p.line([[360, 60], [60, 360]], '#e2202a', 34); } } });
// a phone showing the first month: drawings counter and the total (generic app, no real brand)
export const phone = (n = 0, total = 0) => ({ key: 'ph|' + Math.round(n * 82) + '|' + total, dw: 460, dh: 860, res: 0.8, draw: (p, g) => { p.ol = 11; p.poly([[40, 30], [420, 30], [420, 830], [40, 830]], '#1a1c22', 11); g.fillStyle = '#f4f6fa'; g.fillRect(70, 90, 320, 680);
  g.textAlign = 'center'; g.fillStyle = '#1d1420'; g.font = '30px Anton'; g.fillText('DESENHOS', 230, 260);
  g.font = '120px Anton'; g.fillStyle = '#3a6ac2'; g.fillText(String(Math.round(n * 82)), 230, 390); g.fillStyle = '#1d1420'; g.font = '30px Anton'; g.fillText('TOTAL DO MÊS', 230, 520);
  if (total) { g.font = '88px Anton'; g.fillStyle = '#e2453c'; g.fillText('≈ R$ 600', 230, 630); } p.ell(230, 800, 18, 18, '#3a3f4a', 0); } });
// two bars: then vs now (yen per year), the second grows
export const bars2 = (t = 1) => ({ key: 'b2|' + Math.round(t * 20), dw: 800, dh: 760, res: 0.8, draw: (p, g) => { p.ol = 9; p.poly([[30, 30], [770, 30], [770, 730], [30, 730]], '#f6f2ea', 10); p.stroke([[90, 80], [90, 620], [730, 620]], 10);
  const h1 = 160, h2 = 160 + (380 - 160) * t; p.poly([[160, 620 - h1], [320, 620 - h1], [320, 620], [160, 620]], '#b8bec8', 8); p.poly([[460, 620 - h2], [620, 620 - h2], [620, 620], [460, 620]], '#2fae5a', 8);
  g.textAlign = 'center'; g.fillStyle = '#1d1420'; g.font = '44px Anton'; g.fillText('2015', 240, 680); g.fillText('2023', 540, 680); g.font = '52px Anton'; g.fillText('1,1 mi ¥', 240, 600 - h1); g.fillText((1.1 + 1.5 * t).toFixed(1).replace('.', ',') + ' mi ¥', 540, 600 - h2); } });
export const badge = () => ({ key: 'bdg', dw: 380, dh: 520, res: 0.8, draw: (p, g) => { p.ol = 9; p.stroke([[190, 0], [190, 80]], 10, '#3a6ac2'); p.poly([[40, 80], [340, 80], [340, 500], [40, 500]], '#ffffff', 10); p.poly([[40, 80], [340, 80], [340, 170], [40, 170]], '#3a6ac2', 0);
  p.ell(190, 280, 70, 70, '#e8c09a', 6); g.textAlign = 'center'; g.fillStyle = '#1d1420'; g.font = '46px Anton'; g.fillText('CONTRATADA', 190, 440); g.fillStyle = '#ffffff'; g.font = '40px Anton'; g.fillText('STAFF', 190, 140); } });
export const coinPile = (n = 1) => ({ key: 'cp|' + Math.round(n * 10), dw: 900, dh: 600, res: 0.7, draw: (p) => { p.ol = 7; const rows = Math.max(1, Math.round(7 * n));
  for (let r = 0; r < rows; r++) { const w = 380 - r * 48, y = 560 - r * 52; for (let x = -w; x <= w; x += 64) { p.ell(450 + x + (r % 2) * 20, y, 40, 22, '#f2b632', 6); p.ell(450 + x + (r % 2) * 20, y - 5, 28, 13, '#ffd45a', 0); } } } });
export const pinBoard = (n = 3) => ({ key: 'pb|' + n, dw: 1200, dh: 700, res: 0.6, draw: (p, g) => { p.ol = 10; p.poly([[20, 20], [1180, 20], [1180, 680], [20, 680]], '#b08a5a', 12);
  for (let i = 0; i < 3; i++) if (i < 2 || n >= 3) { const x0 = 70 + [0, 2, 1][i] * 370; g.save(); g.translate(x0, 80); g.scale(0.62, 0.62); sheet([0, 2, 1][i]).draw(p, g); g.restore(); p.ell(x0 + 170, 100, 14, 14, '#e2453c', 5); } } });

// ---------- "O Sasuke nunca deveria ter existido": our own cast and cards ----------
Object.assign(O, {
  mk: { jacket: '#4a5a7a', pants: '#2a2d36', boots: '#e8e4da', hat: 'hair', hair: '#1a1620', skin: SKINS[1], hairSides: true, hairCut: 0.36, glasses: true },  // the mangaka (generic, not a portrait)
  ed: { jacket: '#5a6070', pants: '#2a2f3d', boots: '#1e1a1a', hat: 'hair', hair: '#3a2418', skin: SKINS[0], suit: true, shirt: '#f4f4f0', tie: '#8a1f2a', glasses: true }, // the editor
  prota: { jacket: '#f08a2a', pants: '#3a5a9a', boots: '#2a2a33', hat: 'hair', hair: '#f2c94c', skin: SKINS[1], build: 'kid', hairSides: true },          // loud, warm
  rival: { jacket: '#26242e', pants: '#3a3846', boots: '#15141a', hat: 'hair', hair: '#16141c', skin: SKINS[0], build: 'kid', hairCut: 0.3, spikes: true }, // cold genius: black spiky hair (our own upward spikes), all-black clothes
});
const kidAt = (p, g, k, cx, cy, s, opts = {}) => { g.save(); g.translate(cx - 300 * s, cy - 975 * s); g.scale(s, s); bodyFront(p, O[k], { mode: 'stand', seed: k === 'prota' ? 11 : 23, ...opts }); g.restore(); };
const paper = (p, w, h, col = '#fbf7ec') => { p.ol = 10; p.poly([[14, 14], [w - 14, 14], [w - 14, h - 14], [14, h - 14]], col, 10); };
/** storyboard on the easel: 0 = only the hero, 1 = + a dashed "?" outline, 2 = + the rival drawn in */
export const storyboard = (stage = 0, t = 1) => ({ key: 'sb|' + stage + '|' + Math.round(t * 10), dw: 900, dh: 1150, res: 0.85, draw: (p, g) => {
  paper(p, 900, 1150, '#f6e6c4'); g.fillStyle = '#e8e0cc'; g.fillRect(40, 40, 820, 90); g.font = '64px Anton'; g.fillStyle = '#2a1a14'; g.textAlign = 'center'; g.fillText('PLANO DA HISTÓRIA', 450, 108);
  g.strokeStyle = 'rgba(90,120,180,0.25)'; g.lineWidth = 2; for (let y = 200; y < 1060; y += 40) { g.beginPath(); g.moveTo(70, y); g.lineTo(830, y); g.stroke(); }
  g.strokeStyle = '#241726'; g.lineWidth = 6; g.strokeRect(60, 170, 780, 900); g.font = '36px Anton'; g.fillStyle = '#7a6a5a'; g.textAlign = 'left'; g.fillText('CAP. 1', 80, 215); g.fillText('PÁG. 3', 720, 215); g.textAlign = 'center';
  const solo = stage === 0; kidAt(p, g, 'prota', solo ? 450 : 290, 1030, solo ? 0.85 : 0.72, { expr: 'grin', prop: [0, 0.9] });
  if (stage === 1) { g.save(); g.setLineDash([22, 16]); g.lineWidth = 9; g.strokeStyle = '#7a7f8e'; g.beginPath(); g.ellipse(610, 520, 85, 80, 0, 0, 7); g.moveTo(560, 610); g.quadraticCurveTo(520, 760, 540, 1010); g.moveTo(660, 610); g.quadraticCurveTo(700, 760, 680, 1010); g.stroke(); g.restore();
    g.globalAlpha = Math.min(1, t); g.font = '200px Anton'; g.fillStyle = '#e2453c'; g.fillText('?', 610, 600); g.globalAlpha = 1; }
  if (stage === 2) kidAt(p, g, 'rival', 610, 1030, 0.72, { expr: 'stern' });
} });
/** a pencil sketch of the rival on drawing paper: 0 = far too old (moustache, wrinkles, adult build),
 *  1 = still old (heavy jaw, stubble, tired eyes), 2 = the young final one. Same black spiky hair and black clothes as the
 *  cast so the viewer reads it as the same character. x = red cross progress */
/** the early, far-too-old rival (our own drawing, generic old-master archetype): black swept-back spiky mane, heavy brows,
 *  drooping moustache (k=0) or stubble and heavy jaw (k=1), deep wrinkles, black high coat */
const oldRival = (p, g, k) => {
  const cx = 310, cy = 360, INK = '#241726', HAIR = '#16141c', SK = '#efc59c';
  p.ol = 9;
  p.poly([[110, 800], [140, 610], [230, 560], [390, 560], [480, 610], [510, 800]], '#26242e', 9);       // coat
  p.poly([[235, 560], [310, 640], [385, 560], [372, 520], [248, 520]], '#3a3846', 8);                   // raised collar
  p.poly([[275, 470], [345, 470], [350, 560], [270, 560]], SK, 8);                                       // neck
  // swept-back mane: big spikes pointing up and back (behind the head)
  const mane = [[175, 380], [150, 300], [100, 250], [170, 235], [140, 150], [215, 185], [220, 90], [275, 160], [320, 60], [345, 155], [420, 85], [405, 180], [485, 150], [445, 235], [510, 260], [455, 300], [445, 380]];
  p.poly(k === 1 ? mane.map(([x, y]) => [x, y + (y < 250 ? 35 : 0)]) : mane, HAIR, 9);
  if (k === 1) p.poly([[205, 400], [415, 400], [395, 500], [310, 525], [225, 500]], SK, 9);            // heavy square jaw (drawn under the face)
  p.ell(cx, cy, k === 1 ? 140 : 135, k === 1 ? 150 : 160, SK, 9);                                           // face
  g.fillStyle = HAIR; g.beginPath(); g.ellipse(cx, cy, 137, 162, 0, Math.PI * 1.08, Math.PI * 1.92); g.quadraticCurveTo(cx + 60, cy - 95, cx, cy - 102); g.quadraticCurveTo(cx - 60, cy - 95, cx - 127, cy - 70); g.closePath(); g.fill(); // hair cap down to the hairline
  g.fillStyle = 'rgba(180,110,80,0.25)'; g.beginPath(); g.ellipse(cx - 85, cy + 40, 30, 18, 0, 0, 7); g.ellipse(cx + 85, cy + 40, 30, 18, 0, 0, 7); g.fill();
  for (const sd of [-1, 1]) {                                                                             // heavy brows, stern eyes
    g.fillStyle = HAIR; g.beginPath(); g.moveTo(cx + sd * 18, cy - 38); g.lineTo(cx + sd * 105, cy - 60); g.lineTo(cx + sd * 112, cy - 36); g.lineTo(cx + sd * 22, cy - 20); g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + sd * 30, cy - 5); g.lineTo(cx + sd * 88, cy - 12); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx + sd * 58, cy - 4, 8, 0, 7); g.fill();
    g.lineWidth = 3.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx + sd * 100, cy - 6 + i * 11); g.lineTo(cx + sd * 122, cy - 12 + i * 15); g.stroke(); } // crow's feet
  }
  g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx - 70 + i * 6, cy - 82 - i * 15); g.quadraticCurveTo(cx, cy - 96 - i * 15, cx + 70 - i * 6, cy - 82 - i * 15); g.stroke(); } // forehead
  g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 4, cy - 10); g.quadraticCurveTo(cx + 14, cy + 40, cx - 6, cy + 52); g.stroke();   // nose
  for (const sd of [-1, 1]) { g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx + sd * 30, cy + 50); g.quadraticCurveTo(cx + sd * 62, cy + 85, cx + sd * 58, cy + 125); g.stroke(); } // nasolabial folds
  if (k === 0) { g.fillStyle = HAIR; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy + 62); g.quadraticCurveTo(cx + sd * 60, cy + 55, cx + sd * 92, cy + 118); g.quadraticCurveTo(cx + sd * 98, cy + 150, cx + sd * 80, cy + 165); g.quadraticCurveTo(cx + sd * 70, cy + 110, cx, cy + 92); g.fill(); } } // drooping moustache
  else { g.fillStyle = 'rgba(30,24,34,0.45)'; for (let i = 0; i < 90; i++) g.fillRect(205 + (i * 37) % 210, cy + 70 + (i * 53) % 75, 3, 3); }   // stubble
  g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 34, cy + (k === 0 ? 110 : 98)); g.quadraticCurveTo(cx, cy + (k === 0 ? 102 : 92), cx + 34, cy + (k === 0 ? 110 : 98)); g.stroke(); // stern mouth
};
export const draft = (k = 0, x = 0) => ({ key: 'df3|' + k + '|' + Math.round(x * 8), dw: 620, dh: 820, res: 0.9, draw: (p, g) => {
  paper(p, 620, 820, '#f8f3e4');
  g.save(); g.beginPath(); g.rect(24, 24, 572, 772); g.clip();
  g.strokeStyle = 'rgba(70,110,190,0.28)'; g.lineWidth = 3;                                  // blue construction lines
  g.beginPath(); g.ellipse(310, 370, 150, 165, 0, 0, 7); g.moveTo(310, 180); g.lineTo(310, 560); g.moveTo(150, 390); g.lineTo(470, 390); g.stroke();
  g.strokeStyle = 'rgba(60,50,60,0.18)'; g.lineWidth = 2;
  for (let i = 0; i < 14; i++) { const a = i * 0.45, r = 210 + (i % 3) * 14; g.beginPath(); g.arc(310, 420, r, a, a + 0.35); g.stroke(); }
  if (k < 2) oldRival(p, g, k);
  else { const sc = 1.75, hy = 470; g.save(); g.translate(310 - 300 * sc, 380 - hy * sc); g.scale(sc, sc);   // k = 3: the short-hair version (only in the "short hair to save time" beat)
    bodyFront(p, k === 3 ? { ...O.rival, spikes: 'short' } : O.rival, { mode: 'stand', seed: 23, expr: 'stern' }); g.restore(); }
  g.restore();
  if (k < 2) { g.font = '54px Anton'; g.fillStyle = '#2a1a14'; g.textAlign = 'left'; g.fillText('12 ANOS?', 40, 90); }
  if (x > 0) { g.strokeStyle = '#e2453c'; g.lineWidth = 30; g.lineCap = 'round'; const a = Math.min(1, x * 2), b = Math.max(0, Math.min(1, x * 2 - 1)); g.beginPath(); g.moveTo(80, 160); g.lineTo(80 + 460 * a, 160 + 600 * a); g.stroke(); if (b > 0) { g.beginPath(); g.moveTo(540, 160); g.lineTo(540 - 460 * b, 160 + 600 * b); g.stroke(); } }
} });
/** vintage manga volume (our own cover): the 1961 "Sasuke" by Sanpei Shirato, shown as a generic old book */
export const oldBook = () => ({ key: 'ob', dw: 600, dh: 820, res: 0.85, draw: (p, g) => {
  p.ol = 10; p.poly([[30, 20], [570, 20], [570, 800], [30, 800]], '#e8c87a', 10); p.poly([[30, 20], [80, 20], [80, 800], [30, 800]], '#b8402a', 0);
  g.fillStyle = '#b8402a'; g.fillRect(110, 60, 430, 150); g.font = '128px Anton'; g.fillStyle = '#fff6e0'; g.textAlign = 'center'; g.fillText('SASUKE', 325, 180);
  g.fillStyle = '#3a2418'; g.beginPath(); g.arc(325, 470, 150, 0, 7); g.fill();   // red sun behind a leaping ninja silhouette (ours)
  g.fillStyle = '#e8c87a'; g.beginPath(); g.moveTo(250, 540); g.lineTo(330, 400); g.lineTo(420, 380); g.lineTo(360, 430); g.lineTo(400, 520); g.lineTo(340, 470); g.lineTo(300, 560); g.closePath(); g.fill(); g.beginPath(); g.arc(350, 370, 24, 0, 7); g.fill();
  g.font = '46px Anton'; g.fillStyle = '#3a2418'; g.fillText('SANPEI SHIRATO · 1961', 325, 730);
  g.fillStyle = 'rgba(120,80,30,0.18)'; for (let i = 0; i < 40; i++) g.fillRect(90 + (i * 53) % 460, 230 + (i * 97) % 460, 14, 10);
} });
/** ink scroll of the legendary ninja (our own drawing): rolled wooden ends, red cord, a leaping masked ninja in a
 *  smoke cloud, kunai and shuriken, a red seal stamp */
const shuriken = (g, x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#4a4e5c'; g.strokeStyle = '#241726'; g.lineWidth = 5; g.beginPath();
  for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2; g.lineTo(Math.cos(t) * r, Math.sin(t) * r); g.lineTo(Math.cos(t + Math.PI / 4) * r * 0.3, Math.sin(t + Math.PI / 4) * r * 0.3); } g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f4ead2'; g.beginPath(); g.arc(0, 0, r * 0.14, 0, 7); g.fill(); g.stroke(); g.restore(); };
const kunai = (g, x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = '#241726'; g.lineWidth = 5;
  g.fillStyle = '#8a90a0'; g.beginPath(); g.moveTo(0, -70); g.lineTo(16, -18); g.lineTo(-16, -18); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3a2a2a'; g.fillRect(-6, -18, 12, 48); g.strokeRect(-6, -18, 12, 48); g.beginPath(); g.arc(0, 42, 12, 0, 7); g.stroke();
  g.strokeStyle = '#c8343f'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-6, -10 + i * 12); g.lineTo(6, -4 + i * 12); g.stroke(); } g.restore(); };
export const ninjaScroll = () => ({ key: 'ns2', dw: 1100, dh: 600, res: 0.8, draw: (p, g) => {
  p.ol = 10;
  const pap = g.createLinearGradient(0, 0, 0, 600); pap.addColorStop(0, '#f6ecd0'); pap.addColorStop(1, '#e6d2a6');
  g.fillStyle = pap; g.fillRect(90, 50, 920, 500); g.strokeStyle = '#241726'; g.lineWidth = 10; g.strokeRect(90, 50, 920, 500);
  g.strokeStyle = '#b8402a'; g.lineWidth = 5; g.strokeRect(118, 78, 864, 444);                           // red inner border
  g.fillStyle = 'rgba(140,100,50,0.14)'; for (let i = 0; i < 70; i++) g.fillRect(110 + (i * 131) % 880, 70 + (i * 71) % 460, 18, 7);  // aged paper
  for (const x of [70, 1030]) { p.poly([[x - 22, 30], [x + 22, 30], [x + 22, 570], [x - 22, 570]], '#7a4e2e', 9);   // rolled ends + knobs
    for (const y of [16, 584]) p.ell(x, y, 30, 18, '#3a2418', 8); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x - 12, 40, 7, 520); }
  g.strokeStyle = '#c8343f'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(1030, 300); g.quadraticCurveTo(1075, 360, 1050, 450); g.moveTo(1030, 300); g.quadraticCurveTo(1090, 330, 1085, 420); g.stroke();
  g.fillStyle = '#c8343f'; for (const [x, y] of [[1050, 452], [1085, 422]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  // smoke cloud behind the ninja
  g.fillStyle = 'rgba(120,120,140,0.28)'; for (const [x, y, r] of [[300, 420, 90], [380, 450, 70], [230, 460, 60], [430, 400, 55], [190, 400, 50]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(60,60,80,0.5)'; g.lineWidth = 4; for (const [x, y, r] of [[300, 420, 90], [380, 450, 70], [230, 460, 60]]) { g.beginPath(); g.arc(x, y, r, 3.4, 5.6); g.stroke(); }
  // leaping masked ninja (ink silhouette, our own pose): body, scarf trailing, mask band
  g.fillStyle = '#1e1a26'; g.beginPath(); g.moveTo(230, 400); g.quadraticCurveTo(280, 260, 380, 215); g.lineTo(460, 240); g.lineTo(400, 270); g.lineTo(470, 360); g.lineTo(395, 300); g.lineTo(330, 420); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(330, 245); g.lineTo(250, 210); g.lineTo(285, 240); g.lineTo(220, 250); g.lineTo(300, 262); g.closePath(); g.fill();   // arm reaching back
  g.beginPath(); g.arc(395, 185, 38, 0, 7); g.fill();
  g.fillStyle = '#c8343f'; g.beginPath(); g.moveTo(370, 170); g.quadraticCurveTo(300, 140, 240, 175); g.quadraticCurveTo(300, 160, 360, 190); g.closePath(); g.fill();     // red scarf in the wind
  g.fillStyle = '#f4ead2'; g.fillRect(380, 176, 40, 9);                                                    // eye slit
  g.strokeStyle = 'rgba(30,26,38,0.6)'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(140 + i * 18, 250 + i * 32); g.lineTo(220 + i * 18, 250 + i * 32); g.stroke(); }  // speed lines
  shuriken(g, 520, 170, 36, 0.3); shuriken(g, 575, 240, 24, 1.1); kunai(g, 520, 420, 0.7);
  g.font = '92px Anton'; g.textAlign = 'center'; g.fillStyle = '#b8402a'; g.strokeStyle = '#241726'; g.lineWidth = 6;
  for (const [t, y] of [['SARUTOBI', 245], ['SASUKE', 345]]) { g.strokeText(t, 790, y); g.fillText(t, 790, y); }
  g.font = '40px Anton'; g.fillStyle = '#5a4a3a'; g.fillText('NINJA DAS LENDAS', 790, 410);
  g.fillStyle = '#c8343f'; g.fillRect(890, 435, 80, 80); g.strokeStyle = '#7a1f2a'; g.lineWidth = 5; g.strokeRect(898, 443, 64, 64);   // seal stamp
  g.font = '56px serif'; g.fillStyle = '#f6ecd0'; g.fillText('忍', 930, 495);
} });
export const frost = (t) => ({ key: 'fr|' + Math.round((t % 1) * 24), dw: 600, dh: 900, res: 0.7, draw: (p, g) => {
  g.strokeStyle = '#eaf6ff'; g.lineWidth = 9; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const x = 60 + ((i * 137) % 480), y = (((i * 211) + t * 260) % 900), s = 22 + (i % 3) * 10; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + t; g.beginPath(); g.moveTo(x - Math.cos(a) * s, y - Math.sin(a) * s); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.stroke(); } }
} });
export const heart = (t) => ({ key: 'ht|' + Math.round(t * 12), dw: 400, dh: 400, res: 0.8, draw: (p, g) => { const s = 0.7 + 0.3 * Math.sin(Math.min(1, t) * Math.PI / 2); g.save(); g.translate(200, 210); g.scale(s, s);
  g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(-200, -10, -110, -170, 0, -60); g.bezierCurveTo(110, -170, 200, -10, 0, 120); g.closePath(); g.fillStyle = '#e2453c'; g.fill(); g.lineWidth = 14; g.strokeStyle = '#241726'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-70, -50, 26, 16, -0.6, 0, 7); g.fill(); g.restore(); } });
/** jagged shout balloon (the editor scolding) */
export const shout = (s, t = 1) => ({ key: 'sh2|' + s + '|' + Math.round(t * 8), dw: 900, dh: 520, res: 0.85, draw: (p, g) => {
  const n = 22, pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = i % 2 ? 1 : 1.22; pts.push([450 + Math.cos(a) * 380 * r, 230 + Math.sin(a) * 170 * r]); }
  p.ol = 10; p.poly(pts, '#fff6d8', 10); p.poly([[330, 380], [270, 505], [420, 395]], '#fff6d8', 10);
  let sz = 120; g.font = `${sz}px Anton`; while (g.measureText(s).width > 640) { sz -= 6; g.font = `${sz}px Anton`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(450, 235); g.rotate(-0.05 + 0.03 * Math.sin(t * 9)); g.fillStyle = '#e2453c'; g.strokeStyle = '#241726'; g.lineWidth = 8; g.strokeText(s, 0, 0); g.fillText(s, 0, 0); g.restore(); } });
/** cartoon anger mark (four red arcs) */
export const angerMark = (t = 1) => ({ key: 'am|' + Math.round(t * 6), dw: 300, dh: 300, res: 0.8, draw: (p, g) => { const s = 0.85 + 0.15 * Math.sin(t * 6); g.save(); g.translate(150, 150); g.scale(s, s);
  g.strokeStyle = '#e2453c'; g.lineWidth = 22; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * Math.PI / 2); g.beginPath(); g.arc(-70, -70, 58, 0.15, Math.PI / 2 - 0.15); g.stroke(); g.restore(); } g.restore(); } });
/** an open manga volume held up while reading (our own pages: panels and speed lines) */
export const openBook = () => ({ key: 'opb', dw: 560, dh: 380, res: 0.9, draw: (p, g) => { p.ol = 9;
  p.poly([[20, 60], [280, 30], [280, 350], [20, 330]], '#e2453c', 9); p.poly([[280, 30], [540, 60], [540, 330], [280, 350]], '#e2453c', 9);   // cover edges
  p.poly([[36, 66], [280, 44], [280, 336], [36, 316]], '#fbf7ec', 7); p.poly([[280, 44], [524, 66], [524, 316], [280, 336]], '#fbf7ec', 7);
  g.strokeStyle = '#241726'; g.lineWidth = 5; for (const [x0, x1] of [[56, 262], [298, 504]]) { g.strokeRect(x0, 86, x1 - x0, 100); g.strokeRect(x0, 198, (x1 - x0) * 0.48, 104); g.strokeRect(x0 + (x1 - x0) * 0.54, 198, (x1 - x0) * 0.46, 104); }
  g.lineWidth = 2.5; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(70 + i * 26, 100); g.lineTo(110 + i * 20, 170); g.stroke(); }
  g.fillStyle = '#241726'; g.beginPath(); g.arc(400, 140, 24, 0, 7); g.fill(); g.beginPath(); g.arc(120, 250, 18, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(440, 250, 38, 22, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(280, 44); g.lineTo(280, 336); g.stroke(); } });
HOLD.book = () => [openBook(), 0.42, 0.5, 0.92]; // reading, looking for inspiration
HOLD.bulb = () => [bulb(1), 0.42, 0.5, 0.95]; // the idea, held up by the editor
HOLD.draftOk = () => [draft(2, 0), 0.3, 0.08, 0.42]; // the final young sketch, held up proudly


// ======================= "Treino em casa" cards (all our own designs) =======================
// side-view exercise figure (1000 x 1000 design, floor at y 955, facing right): push / sit / squat / run / punch / lieTired
const lerpN = (a, b, t) => a + (b - a) * t;
const D2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ik = (a, c, l1, l2, dir = 1) => {
  const dd = D2(a, c), d = Math.min(dd, l1 + l2 - 0.01), ux = (c[0] - a[0]) / dd, uy = (c[1] - a[1]) / dd;
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [a[0] + ux * x - uy * h * dir, a[1] + uy * x + ux * h * dir];
};
const FL = 955, HR = 92, NECK = 62 + 0.86 * HR;   // the head sits on top of the torso cap, never inside it
const exHead = (p, c, o, expr, blink, hair, rot = 0) => {
  EXJ.segs.push({ type: 'head', c: [...c], r: HR });
  const g = p.g; g.save(); g.translate(c[0], c[1]); g.rotate(rot); g.translate(-c[0], -c[1]);
  const pt = (a, k = 1) => [c[0] + HR * k * Math.cos(a), c[1] + HR * 1.05 * k * Math.sin(a)];
  const pts = []; for (let i = 0; i <= 48; i++) pts.push(pt(i / 48 * Math.PI * 2));
  p.poly(pts, o.skin, 10);
  if (hair > 0) { // short cap of hair: over the top and the back, a soft fringe line in front (face looks to +x)
    const cap = []; for (let i = 0; i <= 30; i++) cap.push(pt(Math.PI * (0.9 + 0.82 * i / 30), 1.05));
    const f0 = pt(Math.PI * 1.72, 1.05), b0 = pt(Math.PI * 0.9, 1.05);
    cap.push([f0[0] - 0.1 * HR, f0[1] + 0.22 * HR], [c[0] + 0.15 * HR, c[1] - 0.48 * HR], [c[0] - 0.35 * HR, c[1] - 0.3 * HR], [c[0] - 0.62 * HR, c[1] + 0.05 * HR], [b0[0] + 0.12 * HR, b0[1] + 0.05 * HR]);
    p.poly(cap, o.hair ?? '#1c1824', 8);
  } else p.arc(c[0] - 0.25 * HR, c[1] - 0.6 * HR, 0.25 * HR, 0.12 * HR, 200, 320, 7, '#ffffff');
  if (o.band) p.poly([[c[0] - HR * 0.98, c[1] - HR * 0.42], [c[0] + HR * 0.9, c[1] - HR * 0.55], [c[0] + HR * 0.94, c[1] - HR * 0.28], [c[0] - HR, c[1] - HR * 0.14]], o.band, 7);
  faceSide(p, c[0] - 0.12 * HR, c[1] + 0.05 * HR, 2 * HR, expr, blink ? 1 : 0, false, o.skin, null, false);
  g.restore();
};
// joint log for the anatomy check (tools/pose_check.mjs): every limb, torso and head drawn by exFig is recorded
export const EXJ = { segs: [] };
const along = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const headAt = (hip, sh, fwd = 0.18) => { const L = Math.hypot(sh[0] - hip[0], sh[1] - hip[1]), ux = (sh[0] - hip[0]) / L, uy = (sh[1] - hip[1]) / L; return [sh[0] + ux * NECK + fwd * HR, sh[1] + uy * NECK]; };
export const exFig = (kind, t, o = {}) => ({
  key: `ex2|${kind}|${Math.round(t * 60)}|${JSON.stringify(o)}`, dw: 1000, dh: 1000, res: 0.9,
  draw: (p) => {
    p.ol = 9;
    const C = O[o.outfit ?? 'heroHair'], shirt = C.jacket, pants = C.pants, shoe = C.boots, skin = C.skin;
    const sleeveCol = C.tee ?? null, stripe = C.stripe ?? null, dk = (c) => mul(c, [0.75, 0.75, 0.75]);
    const hair = C.hat === 'hair' ? 1 : 0, expr = o.expr ?? 'stern', shake = o.shake ?? 0;
    const d = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0 up .. 1 down
    const jit = (k) => shake * 9 * Math.sin(t * 90 + k * 1.7);
    EXJ.segs = []; EXJ.kind = kind; EXJ.t = t;
    const leg = (pts, far = false) => { EXJ.segs.push({ type: 'leg', far, pts: pts.map((q) => [...q]) }); const col = far ? dk(pants) : pants; p.line(pts, col, 62); if (stripe && !far) p.stroke(pts, 7, stripe); };
    const foot = (a, far = false) => p.ell(a[0] + 22, a[1] + 4, 42, 20, far ? dk(shoe) : shoe, 8);
    const arm = (pts, far = false) => { EXJ.segs.push({ type: 'arm', far, pts: pts.map((q) => [...q]) }); // t-shirt: sleeve over the upper arm, bare forearm; suits: sleeve all the way
      const sc = far ? dk(sleeveCol ?? shirt) : (sleeveCol ?? shirt), sk = far ? dk(skin) : skin;
      if (sleeveCol) { const e = along(pts[0], pts[1], 0.55); p.line([pts[0], pts[1], pts[2]], sk, 34); p.line([pts[0], e], sc, 46); }
      else { p.line(pts, far ? dk(shirt) : shirt, 42); if (C.armStripe && !far) p.stroke(pts, 6, C.stripe); }
      p.ell(pts[2][0] + 4, pts[2][1] - 2, 26, 20, sk, 7);
    };
    const torso = (hip, sh) => { EXJ.segs.push({ type: 'torso', pts: [[...hip], [...sh]], w: 120 }); p.line([hip, sh], shirt, 120); if (C.sash) p.line([along(hip, sh, 0.12), along(hip, sh, 0.12)], C.sash, 0); };
    const scarf = (sh, hc) => { if (!C.scarf) return; const n = along(sh, hc, 0.42); p.ell(n[0], n[1], 70, 28, C.scarf, 8); p.poly([[n[0] - 40, n[1] + 6], [n[0] - 150, n[1] + 40 + 10 * Math.sin(t * 9)], [n[0] - 140, n[1] + 76], [n[0] - 30, n[1] + 30]], C.scarf, 8); };
    if (kind === 'push') {
      // as in the first version of this video (approved): elbows up and back, head just past the shoulders
      const feet = [160, FL - 12], L = 560, h = 300 - 160 * d, th = Math.asin(h / L);
      const dir = [Math.cos(th), -Math.sin(th)], hip = [feet[0] + dir[0] * 290, feet[1] + dir[1] * 290];
      const sh = [feet[0] + dir[0] * L, feet[1] + dir[1] * L + jit(1)], hand = [sh[0] + 10, FL - 6];
      const el = ik(sh, hand, 150, 150, 1), hand2 = [hand[0] - 26, hand[1]], sh2 = [sh[0] - 14, sh[1] - 6];
      arm([sh2, ik(sh2, hand2, 150, 150, 1), hand2], true);
      leg([feet, hip]); p.ell(feet[0] - 8, feet[1] + 2, 34, 18, shoe, 8);
      torso(hip, sh);
      const hc = [sh[0] + dir[0] * 115 + 18, sh[1] + dir[1] * 115 - 30];
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair);
      arm([sh, [el[0] + jit(2), el[1]], hand]);
      if (shake) for (const k of [0, 1]) p.arc(el[0] + 40 + k * 24, el[1] - 10, 26 + k * 14, 34 + k * 16, -60, 60, 6);
    } else if (kind === 'sit') { // sit-up: knees bent, hands behind the head
      const butt = [470, FL - 40], foot0 = [740, FL - 18], knee = ik(butt, foot0, 210, 200, -1);
      const a = (14 + 62 * (1 - d)) * Math.PI / 180, sh = [butt[0] - 250 * Math.cos(a), butt[1] - 250 * Math.sin(a) + jit(1)];
      leg([butt, knee, foot0]); foot(foot0);
      torso(butt, sh);
      const hc = [sh[0] - NECK * Math.cos(a), sh[1] - NECK * Math.sin(a)];
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair, -(Math.PI / 2 - a) * 0.6);
      // arms reach forward toward the knees (classic crunch), well clear of the neck and head
      const kx = knee[0] - sh[0], ky = knee[1] - sh[1], kl = Math.hypot(kx, ky), ux = kx / kl, uy = ky / kl, s0 = [sh[0] + ux * 20 - uy * 10, sh[1] + uy * 20 + ux * 10];
      const el = [s0[0] + ux * 135 - uy * 14, s0[1] + uy * 135 + ux * 14], hd = [el[0] + ux * 120 - uy * 6, el[1] + uy * 120 + ux * 6];
      arm([s0, el, hd]);
    } else if (kind === 'squat') { // arms straight out in front, knees forward
      const ank = [560, FL - 34], hip = [lerpN(500, 400, d), lerpN(FL - 400, FL - 230, d) + jit(1)], kn = ik(hip, ank, 210, 200, -1);
      const lean = (6 + 28 * d) * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
      leg([hip, kn, ank]); foot(ank);
      torso(hip, sh);
      const hc = headAt(hip, sh, 0.12);
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair);
      const hd = [sh[0] + 262, sh[1] + 12 + jit(3)]; arm([sh, [sh[0] + 135, sh[1] + 8], hd]);
      if (o.fire) for (let i = 0; i < 3; i++) { const q = along(kn, i === 0 ? hip : ank, 0.3 + 0.25 * i), s = (1 + 0.25 * Math.sin(t * 40 + i * 2)) * o.fire, fx = q[0], fy = q[1] - 50;
        p.poly([[fx - 30 * s, fy + 34], [fx - 10, fy - 30 * s], [fx, fy - 70 * s], [fx + 14, fy - 24 * s], [fx + 30 * s, fy + 34]], '#ff7a2a', 6); p.poly([[fx - 14 * s, fy + 30], [fx, fy - 30 * s], [fx + 14 * s, fy + 30]], '#ffd43b', 0); }
    } else if (kind === 'run') { // facing +x: thighs swing forward, shins kick back, elbows bent with the forearm forward
      const ph = t * Math.PI * 2, bob = 18 * Math.abs(Math.cos(ph)), hip = [460, FL - 410 - bob];
      const lean = 12 * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
      const legAt = (q, far) => { const th = 0.7 * Math.sin(q), kn = [hip[0] + 210 * Math.sin(th), hip[1] + 210 * Math.cos(th)];
        const bend = 0.2 + 1.3 * Math.max(0, -Math.cos(q)), sa = th - bend, ft = [kn[0] + 200 * Math.sin(sa), kn[1] + 200 * Math.cos(sa)];
        leg([hip, kn, ft], far); foot(ft, far); };
      const armAt = (q, far) => { const a1 = -0.75 * Math.sin(q), el = [sh[0] + 135 * Math.sin(a1), sh[1] + 135 * Math.cos(a1)], a2 = a1 + 1.7, hd = [el[0] + 120 * Math.sin(a2), el[1] + 120 * Math.cos(a2)];
        arm([sh, el, hd], far); };
      armAt(ph + Math.PI, true); legAt(ph + Math.PI, true);
      legAt(ph, false); torso(hip, sh);
      const hc = headAt(hip, sh, 0.15);
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair);
      armAt(ph, false);
    } else if (kind === 'punch') { // standing side view; t 0 = guard, 1 = arm fully out
      const k = Math.min(1, t), hip = [400, FL - 410], sh = [hip[0] + 30 + 40 * k, hip[1] - 250];
      for (const [ft, far] of [[[300, FL - 22], true], [[560, FL - 22], false]]) { const kn = ik(hip, ft, 210, 200, -1); leg([hip, kn, ft], far); foot(ft, far); }
      arm([[sh[0] - 10, sh[1]], [sh[0] - 30, sh[1] + 130], [sh[0] + 70, sh[1] + 50]], true);
      if (C.haori) p.poly([[sh[0] - 40, sh[1] - 20], [sh[0] - 170 - 60 * k, sh[1] + 160], [hip[0] - 150 - 50 * k, FL - 160], [hip[0] - 30, FL - 250]], C.haori.base, 9);
      torso(hip, sh);
      if (C.sash) p.line([[hip[0] - 52, hip[1] - 12], [hip[0] + 56, hip[1] - 16]], C.sash, 26);
      const hc = headAt(hip, sh, 0.1);
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair);
      const hd = [lerpN(sh[0] + 90, sh[0] + 300, k), lerpN(sh[1] + 40, sh[1] - 6, k)], el = [lerpN(sh[0] + 40, sh[0] + 150, k), lerpN(sh[1] + 130, sh[1] + 10, k)];
      arm([sh, el, hd]); p.ell(hd[0] + 10, hd[1], 40, 34, skin, 8);
    } else if (kind === 'lie') { // flat on his back, exhausted: knees up, head resting on the floor, face to the ceiling
      const hip = [420, FL - 62], sh = [670, FL - 62];
      const ft = [190, FL - 22], ft2 = [215, FL - 22], kn = ik(hip, ft, 210, 200, 1), kn2 = ik(hip, ft2, 210, 200, 1);
      leg([hip, kn2, ft2], true); foot(ft2, true);
      leg([hip, kn, ft]); foot(ft);
      torso(hip, sh);
      const hc = [sh[0] + NECK, FL - 98];
      scarf(sh, hc); exHead(p, hc, C, expr, o.blink, hair, -Math.PI / 2);
      arm([sh, [sh[0] - 128, FL - 16], [sh[0] - 245, FL - 20]]);
    }
  },
});
// monster: purple rock brute with three eyes and short horns (our own)
export const monster = (o = {}) => ({
  key: 'mon|' + JSON.stringify(o), dw: 900, dh: 1000, res: 0.8,
  draw: (p) => {
    p.ol = 12; const c = '#7a4ab0', dk = '#5a3488', up = o.arms ?? 0;
    for (const s of [-1, 1]) { p.line([[450 + s * 230, 400], [450 + s * 330, 560 - up * 200], [450 + s * 300, 720 - up * 300]], dk, 110); p.ell(450 + s * 300, 730 - up * 310, 70, 60, c, 10); }
    p.ell(330, 900, 90, 70, dk, 10); p.ell(570, 900, 90, 70, dk, 10);
    p.ell(450, 560, 280, 330, c, 12);
    for (const [x, y, r] of [[350, 470, 40], [560, 660, 50], [420, 740, 30]]) p.ell(x, y, r, r * 0.7, dk, 0);
    for (const s of [-1, 1]) p.poly([[450 + s * 120, 270], [450 + s * 175, 140], [450 + s * 205, 290]], '#f1e6c8', 10);
    for (const x of [370, 450, 530]) {
      if (o.ko) { p.stroke([[x - 22, 340], [x + 22, 380]], 9); p.stroke([[x + 22, 340], [x - 22, 380]], 9); }
      else { p.ell(x, 360, 34, 40, '#ffe066', 8); p.dot(x + (o.look ?? 0) * 8, 365, 13); }
    }
    if (o.ko) p.arc(450, 500, 70, 26, 200, 340, 12); else p.arc(450, 470, 110, 40, 20, 160, 12);
    if (!o.ko) for (let i = 0; i < 5; i++) p.poly([[370 + i * 40, 482], [390 + i * 40, 522], [410 + i * 40, 482]], '#ffffff', 5);
  },
});
export const fxCreakCard = (t) => ({ key: 'crk|' + Math.round(t * 20), dw: 400, dh: 400, res: 0.8, draw: (p) => fxCreak(p, t) });
export const tuft = (k = 0) => ({ key: 'tuft' + k, dw: 300, dh: 200, res: 0.9, draw: (p) => { p.ol = 7; p.ell(150, 100, 110, 52, '#1c1824', 8); for (let i = 0; i < 4; i++) p.arc(80 + i * 46, 136, 20, 14, 0, 180, 6); } });
export const snowflake = () => ({ key: 'snf', dw: 120, dh: 120, res: 0.9, draw: (p) => { p.ol = 0; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; p.line([[60 - 48 * Math.cos(a), 60 - 48 * Math.sin(a)], [60 + 48 * Math.cos(a), 60 + 48 * Math.sin(a)]], '#ffffff', 10); } } });
export const heatWaves = (t) => ({ key: 'hw|' + Math.round((t % 1) * 12), dw: 500, dh: 400, res: 0.7, draw: (p) => { p.ol = 0; for (let i = 0; i < 3; i++) { const x = 110 + i * 140, pts = []; for (let k = 0; k <= 12; k++) pts.push([x + 22 * Math.sin(k * 0.9 + t * 12 + i), 380 - k * 30]); p.stroke(pts, 12, 'rgba(255,140,60,0.85)'); } } });
export const shiver = (t) => ({ key: 'sv|' + Math.round((t % 1) * 8), dw: 700, dh: 500, res: 0.7, draw: (p) => { p.ol = 0; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 350 + s * (230 + i * 40) + 6 * Math.sin(t * 50 + i); p.stroke([[x, 160 + i * 30], [x + s * 18, 200 + i * 30], [x, 240 + i * 30]], 10, '#bfe6ff'); } } });
export const calendar = (n, top = 'DIA') => ({ key: 'cal|' + n + top, dw: 400, dh: 460, res: 0.9,
  draw: (p, g) => { p.ol = 10; p.poly([[30, 40], [370, 40], [370, 430], [30, 430]], '#ffffff', 10); p.poly([[30, 40], [370, 40], [370, 140], [30, 140]], '#e2453c', 10);
    g.font = '72px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(top, 200, 94);
    g.font = '190px Anton'; g.fillStyle = INK; g.fillText(String(n), 200, 290); for (const x of [110, 290]) p.ell(x, 40, 14, 22, '#5a5e66', 6); } });
export const chalk = (s, size = 150, w = 1400) => ({ key: 'ck|' + s + size, dw: w, dh: Math.round(size * 1.5), res: 0.9,
  draw: (p, g) => { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,0.93)'; g.fillText(s, w / 2, size * 0.8); } });
export const rain = (t) => ({ key: 'rn|' + Math.round((t % 1) * 10), dw: 1200, dh: 1600, res: 0.55, draw: (p) => { p.ol = 0; for (let i = 0; i < 60; i++) { const x = (i * 137) % 1200, y = ((i * 263 + t * 1600 * 3) % 1800) - 200; p.stroke([[x, y], [x - 18, y + 90]], 6, 'rgba(200,225,255,0.75)'); } } });
export const pizza = () => ({ key: 'pz', dw: 360, dh: 360, res: 0.9, draw: (p) => { p.ol = 9; p.poly([[60, 60], [300, 60], [180, 320]], '#ffcf6a', 9); p.poly([[50, 40], [310, 40], [300, 80], [60, 80]], '#d8903a', 9); for (const [x, y] of [[150, 110], [210, 120], [180, 190]]) p.ell(x, y, 22, 22, '#e2453c', 6); } });
export const sofaIcon = () => ({ key: 'sfi', dw: 400, dh: 300, res: 0.9, draw: (p) => { p.ol = 9; p.poly([[40, 120], [360, 120], [360, 240], [40, 240]], '#c25a3a', 9); p.poly([[70, 60], [330, 60], [330, 140], [70, 140]], '#d8704a', 9); p.ell(60, 170, 40, 70, '#c25a3a', 9); p.ell(340, 170, 40, 70, '#c25a3a', 9); } });
export const choice = (t = 0) => ({ key: 'chs|' + Math.round(t * 6), dw: 800, dh: 760, res: 0.85, draw: (p, g) => { // thought balloon: a sofa with pizza
  const c = thoughtCard(); c.draw(p, g); g.save(); g.translate(200, 170); g.scale(0.9, 0.9); sofaIcon().draw(p, g); g.restore(); g.save(); g.translate(380, 210); g.scale(0.6, 0.6); pizza().draw(p, g); g.restore(); } });
export const kkk = () => txt('KKKKK', { w: 1000, h: 330, size: 200, col: '#ffffff', stroke: 26 });
export const sayBubble = (s) => ({ key: 'sb|' + s, dw: 1000, dh: 420, res: 0.9, draw: (p, g) => { p.ol = 10; p.ell(500, 180, 460, 150, '#ffffff', 10); p.poly([[330, 300], [260, 400], [420, 316]], '#ffffff', 0); p.stroke([[330, 306], [260, 400], [420, 320]], 10);
  let fs = 92; g.font = `${fs}px Anton`; while (g.measureText(s).width > 800) { fs -= 4; g.font = `${fs}px Anton`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(s, 500, 186); } });
export const zzz = () => txt('Z z z', { w: 700, h: 320, size: 180, col: '#bfe6ff', stroke: 22 });
export const yawn = () => txt('BOCEJO...', { w: 1000, h: 320, size: 150, col: '#ffffff', stroke: 22 });
export const ting = () => txt('TING!', { w: 800, h: 330, size: 200, col: '#ffffff', stroke: 26 });

export const cake = () => ({ key: 'cake', dw: 360, dh: 320, res: 0.9, draw: (p) => { p.ol = 9; p.poly([[60, 150], [300, 110], [300, 250], [60, 290]], '#f6e0b0', 9); p.poly([[60, 150], [300, 110], [300, 150], [60, 190]], '#f2a0c0', 0); p.stroke([[60, 150], [300, 110]], 9); p.ell(190, 108, 26, 26, '#e2453c', 7); p.line([[190, 82], [200, 60]], '#3a8a3a', 8); } });
export const cakeThought = () => ({ key: 'ckt', dw: 800, dh: 760, res: 0.85, draw: (p, g) => { thoughtCard().draw(p, g); g.save(); g.translate(250, 170); g.scale(0.9, 0.9); cake().draw(p, g); g.restore(); } });
