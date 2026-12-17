// Cards for "O Pikachu era o plano B": two ORIGINAL plush mascots that only borrow the real colour palettes
// (the pink one: Clefairy pink with brown tips; the yellow one: Pikachu yellow with black tips and a red neckerchief).
// Shapes are our own (a rounded star and a round mochi with a zigzag antenna): no ears, tail, cheeks or silhouette copied.
import { bodyFront, O } from './cast.js';
import { INK, SKINS } from './toonbase.js';

export const PINK = { body: '#f6b6c6', shade: '#e48aa6', tip: '#6e4436', blush: '#ff8aa8' };
export const YEL = { body: '#f8d030', shade: '#e0a818', tip: '#2a2224', bow: '#d8302c', stripe: '#8a5a2a' };

// our trainer kid for the manga panels and the gossip (plain green cap, blue vest; no logo)
O.trainer = { jacket: '#3a6ac2', pants: '#2a2f3d', boots: '#e8e4da', hat: 'cap', cap: '#d8302c', capFront: '#f6f4ee', capBrim: '#c8282a', noBrows: true, skin: SKINS[1], build: 'kid' };
O.kidA = { jacket: '#1e2230', pants: '#1e2230', boots: '#2a2228', hat: 'hair', hair: '#1a1620', skin: SKINS[1], build: 'kid', hairSides: true, hairCut: 0.36, buttons: '#e8c45a' };
O.kidB = { jacket: '#1e2230', pants: '#1e2230', scarf: '#d8302c', boots: '#2a2228', hat: 'hair', hair: '#5a3420', skin: SKINS[0], build: 'kid', hairSides: true, buns: true };
O.kidC = { jacket: '#1e2230', pants: '#1e2230', boots: '#2a2228', hat: 'hair', hair: '#e8b23a', skin: SKINS[2], build: 'kid', buttons: '#e8c45a' };
O.kidE = { jacket: '#1e2230', pants: '#1e2230', boots: '#2a2228', hat: 'hair', hair: '#2a1a14', skin: SKINS[3], build: 'kid', hairSides: true, scarf: '#d8302c' };

const face = (p, cx, cy, s, expr = 'smile', blink = 0, look = 0) => {
  const ex = 34 * s, lx = look * 6 * s;
  const shut = blink > 0.5 || expr === 'happy';
  for (const k of [-1, 1]) {
    const x = cx + k * ex + lx, y = cy;
    if (expr === 'shock') { p.ell(x, y, 13 * s, 17 * s, '#ffffff', 5 * s); p.ell(x, y, 6 * s, 8 * s, INK, 0); }
    else if (shut) p.arc(x, y + 4 * s, 13 * s, 10 * s, 200, 340, 6 * s);
    else if (expr === 'sad') { p.ell(x, y + 3 * s, 9 * s, 12 * s, INK, 0); p.stroke([[x - 13 * s, y - 18 * s - k * 5 * s], [x + 13 * s, y - 18 * s + k * 5 * s]], 5 * s); }
    else { p.ell(x, y, 10 * s, 14 * s, INK, 0); p.ell(x - 3 * s, y - 5 * s, 3.5 * s, 4.5 * s, '#ffffff', 0); }
  }
  const my = cy + 30 * s;
  if (expr === 'shock') p.ell(cx + lx, my + 6 * s, 10 * s, 14 * s, '#7a2a3a', 5 * s);
  else if (expr === 'sad' || expr === 'nervous') p.line([[cx - 14 * s + lx, my + 6 * s], [cx - 5 * s + lx, my], [cx + 5 * s + lx, my + 6 * s], [cx + 14 * s + lx, my]], INK, 5 * s, false);
  else if (expr === 'happy' || expr === 'grin') { p.ell(cx + lx, my - 4 * s, 18 * s, 15 * s, '#7a2a3a', 5 * s, 0, 180); p.stroke([[cx - 18 * s + lx, my - 4 * s], [cx + 18 * s + lx, my - 4 * s]], 5 * s); }
  else p.arc(cx + lx, my - 6 * s, 14 * s, 11 * s, 20, 160, 5 * s);
};

// rounded five-point star plush, point up; brown tips on the two upper side points; stubby feet
const starPts = (cx, cy, R, r, n = 120) => { const a = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; const k = ((Math.cos(5 * t) + 1) / 2) ** 1.7; const rr = r + (R - r) * k; a.push([cx + rr * Math.sin(t), cy - rr * Math.cos(t)]); } return a; };
export const pinkStar = (o = {}) => ({ key: 'pk|' + JSON.stringify(o), dw: 500, dh: 520, res: o.res ?? 0.9, draw: (p, g) => drawPink(p, g, o) });
export const drawPink = (p, g, o = {}) => {
  const cx = 250, cy = 318, wob = o.wob ?? 0;
  g.save(); g.translate(cx, 505); g.rotate(wob); g.translate(-cx, -505);
  p.ol = 9;
  const pts = starPts(cx, cy, 225, 128);
  p.poly(pts, PINK.body, 0);
  p.clip(pts, () => {
    p.ell(cx + 90, cy + 110, 170, 120, PINK.shade, 0);                            // soft shade
    for (const a of [-72, 72]) { const t = a * Math.PI / 180; p.ell(cx + 225 * Math.sin(t), cy - 225 * Math.cos(t), 62, 62, PINK.tip, 0); }
    for (const a of [-144, 144]) { const t = a * Math.PI / 180; p.ell(cx + 225 * Math.sin(t), cy - 225 * Math.cos(t), 46, 40, PINK.shade, 0); }
  });
  p.poly(pts, null, 9);
  if (o.wave !== undefined) { const t = o.wave; p.ell(cx + 200, cy - 20 - 40 * t, 34, 26, PINK.body, 8); }
  for (const k of [-1, 1]) p.ell(cx + k * 62, cy + 38, 20, 12, PINK.blush, 0);
  face(p, cx, cy, 1.15, o.expr, o.blink, o.look);
  g.restore();
};

// round mochi plush with a zigzag antenna (black tip), black feet, red neckerchief and two brown back stripes
export const yelBall = (o = {}) => ({ key: 'yb|' + JSON.stringify(o), dw: 500, dh: 560, res: o.res ?? 0.9, draw: (p, g) => drawYel(p, g, o) });
export const drawYel = (p, g, o = {}) => {
  const cx = 250, cy = 350, wob = o.wob ?? 0;
  g.save(); g.translate(cx, 545); g.rotate(wob); g.translate(-cx, -545);
  p.ol = 9;
  // zigzag antenna
  const zz = [[cx - 8, 175], [cx - 34, 120], [cx + 6, 110], [cx - 22, 40], [cx + 40, 118], [cx + 2, 126], [cx + 22, 175]];
  p.poly(zz, YEL.body, 9);
  p.clip(zz, () => p.poly([[cx - 60, 0], [cx + 80, 0], [cx + 80, 92], [cx - 60, 92]], YEL.tip, 0));
  p.poly(zz, null, 9);
  for (const k of [-1, 1]) p.ell(cx + k * 78, 528, 50, 22, YEL.tip, 9);           // feet
  const body = []; for (let i = 0; i < 90; i++) { const t = i / 90 * Math.PI * 2; body.push([cx + 190 * Math.cos(t) * (1 + 0.04 * Math.sin(t)), cy + 175 * Math.sin(t)]); }
  p.poly(body, YEL.body, 0);
  p.clip(body, () => { p.ell(cx + 110, cy + 120, 170, 110, YEL.shade, 0); for (const k of [-1, 1]) p.ell(cx + k * 150, cy - 150, 60, 30, YEL.stripe, 0, 0, 360, k * 0.5); });
  p.poly(body, null, 9);
  // neckerchief
  p.poly([[cx - 62, cy + 112], [cx + 62, cy + 112], [cx + 8, cy + 158], [cx - 8, cy + 158]], YEL.bow, 8);
  if (o.wave !== undefined) { const t = o.wave; p.ell(cx + 200, cy + 10 - 50 * t, 36, 28, YEL.body, 8); }
  face(p, cx, cy - 10, 1.25, o.expr, o.blink, o.look);
  g.restore();
};

// a dashed yellow outline of the same mochi: "the role Pikachu would play later"
export const yelGhost = (t = 1) => ({ key: 'yg|' + Math.round(t * 10), dw: 500, dh: 560, res: 0.8, draw: (p, g) => {
  g.save(); g.globalAlpha = t; g.setLineDash([26, 18]); g.lineWidth = 16; g.strokeStyle = YEL.body;
  g.beginPath(); g.ellipse(250, 350, 190, 175, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(242, 175); g.lineTo(216, 120); g.lineTo(256, 110); g.lineTo(228, 40); g.stroke();
  g.setLineDash([]); g.font = '150px Anton'; g.fillStyle = YEL.body; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = INK; g.strokeText('?', 250, 360); g.fillText('?', 250, 360); g.restore(); } });

// ---------- props ----------
const T = (g, s, x, y, size, col = INK, font = 'Anton', stroke = 0, sc = INK) => { g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (stroke) { g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = sc; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
export const yearCard = (s = '1996') => ({ key: 'yr|' + s, dw: 520, dh: 560, res: 0.9, draw: (p, g) => {
  p.ol = 10; p.poly([[30, 50], [490, 50], [490, 530], [30, 530]], '#ffffff', 10); p.poly([[30, 50], [490, 50], [490, 170], [30, 170]], '#2f6ac2', 10);
  T(g, 'JANEIRO', 260, 112, 70, '#ffffff'); T(g, s, 260, 300, 170); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) p.ell(80 + j * 72, 420 + i * 28, 8, 8, '#c8ccd8', 0);
  for (const x of [130, 390]) p.ell(x, 50, 16, 26, '#5a5e66', 6); } });

// the bets board on the office wall: two photo slots, the pink one circled ("A APOSTA")
export const betBoard = (t = 0) => ({ key: 'bb2|' + Math.round(t * 10), dw: 1100, dh: 720, res: 0.8, draw: (p, g) => {
  p.ol = 12; p.poly([[20, 20], [1080, 20], [1080, 700], [20, 700]], '#c9955e', 12);
  g.fillStyle = 'rgba(90,50,20,0.18)'; for (let i = 0; i < 260; i++) g.fillRect((i * 97) % 1040 + 30, (i * 53) % 660 + 30, 5, 5);
  T(g, 'A APOSTA', 550, 100, 96, '#ffffff', 'Anton', 16);
  p.ol = 9;
  p.poly([[110, 180], [510, 190], [500, 640], [100, 630]], '#fffaf0', 9); p.poly([[600, 190], [1000, 180], [1010, 630], [610, 640]], '#fffaf0', 9);
  g.save(); g.translate(305, 410); g.scale(0.68, 0.68); g.translate(-250, -280); drawPink(p, g, { expr: 'happy' }); g.restore();
  g.save(); g.translate(805, 400); g.scale(0.62, 0.62); g.translate(-250, -300); drawYel(p, g, { expr: 'smile' }); g.restore();
  for (const x of [305, 805]) p.ell(x, 190, 16, 16, '#d8302c', 6);
  if (t > 0) { g.save(); g.lineWidth = 16; g.strokeStyle = '#d8302c'; g.lineCap = 'round'; g.beginPath(); g.ellipse(305, 410, 240 * Math.min(1, t * 1.2), 260, -0.05, -1.4, -1.4 + 6.4 * Math.min(1, t)); g.stroke(); g.restore(); }
} });

// manga page with four panels: our kid + the pink star (walking together / a joke / a mess / stealing the scene)
const tone = (g, x, y, w, h, col = 'rgba(36,23,38,0.16)', step = 14) => { g.fillStyle = col; for (let yy = y; yy < y + h; yy += step) for (let xx = x + ((yy / step) % 2) * step / 2; xx < x + w; xx += step) { g.beginPath(); g.arc(xx, yy, 3.2, 0, 7); g.fill(); } };
const speed = (g, cx, cy, n = 40, r0 = 120, r1 = 700) => { g.strokeStyle = 'rgba(36,23,38,0.5)'; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.lineWidth = 2 + (i % 3); g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.stroke(); } };
const kid = (p, g, x, y, s, o) => { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-300, -975); bodyFront(p, O.trainer, { mode: 'stand', seed: 9, ...o }); g.restore(); };
const pinkAt = (p, g, x, y, s, o) => { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-250, -505); drawPink(p, g, o); g.restore(); };
export const PANELS = [[60, 60, 940, 600], [60, 690, 450, 560], [550, 690, 450, 560], [60, 1280, 940, 660]];
export const mangaPage = (hl = -1) => ({ key: 'mp|' + hl, dw: 1060, dh: 2000, res: 0.75, draw: (p, g) => {
  p.ol = 0; p.poly([[0, 0], [1060, 0], [1060, 2000], [0, 2000]], '#fbf8ef', 0);
  PANELS.forEach(([x, y, w, h], i) => {
    const box = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    p.clip(box, () => {
      g.fillStyle = '#ffffff'; g.fillRect(x, y, w, h);
      if (i === 0) { tone(g, x, y, w, h * 0.55); g.fillStyle = '#e8e2d4'; g.fillRect(x, y + h * 0.78, w, h); kid(p, g, x + 380, y + h - 30, 0.52, { mode: 'stroll', phase: 0.2, expr: 'grin', look: 1 }); pinkAt(p, g, x + 640, y + h - 40, 0.62, { expr: 'happy' }); }
      if (i === 1) { tone(g, x, y, w, h, 'rgba(36,23,38,0.10)', 18); kid(p, g, x + 150, y + h - 10, 0.46, { expr: 'laugh' }); pinkAt(p, g, x + 330, y + h - 50, 0.5, { expr: 'grin', wave: 1 }); T(g, 'HA HA!', x + 250, y + 90, 80, '#ffffff', 'Anton', 14); }
      if (i === 2) { speed(g, x + w / 2, y + h / 2, 44, 80, 600); pinkAt(p, g, x + 225, y + h - 70, 0.56, { expr: 'shock', wob: 0.4 }); for (let k = 0; k < 6; k++) p.ell(x + 90 + k * 55, y + h - 70 + (k % 2) * 20, 40, 30, '#d8d2c4', 6); T(g, 'CRASH!', x + 230, y + 100, 96, '#ffd43b', 'Anton', 16); }
      if (i === 3) { speed(g, x + w / 2, y + h * 0.45, 60, 160, 900); pinkAt(p, g, x + w / 2, y + h - 40, 1.0, { expr: 'happy', wave: 1 }); kid(p, g, x + 150, y + h + 140, 0.55, { expr: 'shock', look: 1 }); for (let k = 0; k < 7; k++) { const a = k * 0.9; p.poly(starPts(x + w / 2 + Math.cos(a) * 360, y + 140 + Math.sin(a) * 90, 30, 12, 30), '#ffd43b', 5); } }
    });
    p.poly(box, null, 10);
    if (i === hl) { g.save(); g.lineWidth = 14; g.strokeStyle = '#d8302c'; g.strokeRect(x - 12, y - 12, w + 24, h + 24); g.restore(); }
  });
} });

// toy-shop items (fronts facing the aisle)
export const toyBox = (kind = 'pink') => ({ key: 'tb|' + kind, dw: 420, dh: 520, res: 0.8, draw: (p, g) => {
  const c = kind === 'pink' ? ['#f4a0b8', '#d86a8a'] : ['#f8d030', '#d8a818'];
  p.ol = 9; p.poly([[30, 40], [390, 40], [390, 500], [30, 500]], c[0], 9); p.poly([[30, 40], [390, 40], [390, 110], [30, 110]], c[1], 9);
  p.poly([[80, 150], [340, 150], [340, 440], [80, 440]], '#dff0ff', 7);
  g.save(); g.translate(210, 300); g.scale(0.42, 0.42); g.translate(-250, -300); (kind === 'pink' ? drawPink : drawYel)(p, g, { expr: 'happy' }); g.restore();
  T(g, 'NOVO!', 210, 76, 48, '#ffffff', 'Anton', 8); } });
export const bag = (kind = 'pink') => ({ key: 'bg|' + kind, dw: 420, dh: 520, res: 0.8, draw: (p, g) => {
  const c = kind === 'pink' ? ['#f4a0b8', '#d86a8a'] : ['#f8d030', '#d8a818'];
  p.ol = 9; p.arc(210, 120, 90, 80, 180, 360, 22, '#4a4e58');
  p.poly([[60, 110], [360, 110], [380, 490], [40, 490]], c[0], 9); p.poly([[90, 300], [330, 300], [340, 470], [80, 470]], c[1], 8);
  g.save(); g.translate(210, 210); g.scale(0.28, 0.28); g.translate(-250, -300); (kind === 'pink' ? drawPink : drawYel)(p, g, { expr: 'smile' }); g.restore(); } });
export const notebook = (kind = 'pink') => ({ key: 'nb|' + kind, dw: 380, dh: 500, res: 0.8, draw: (p, g) => {
  const c = kind === 'pink' ? '#f4a0b8' : '#f8d030';
  p.ol = 9; p.poly([[40, 30], [350, 30], [350, 480], [40, 480]], c, 9); for (let i = 0; i < 9; i++) p.ell(40, 70 + i * 48, 10, 10, '#c8ccd8', 5);
  g.save(); g.translate(200, 250); g.scale(0.36, 0.36); g.translate(-250, -300); (kind === 'pink' ? drawPink : drawYel)(p, g, { expr: 'happy' }); g.restore();
  p.poly([[90, 400], [310, 400], [310, 450], [90, 450]], '#ffffff', 6); } });

// the TV screen: one slot only ("a TV precisava de um rosto só"); who: 0 empty '?', 1 the yellow mochi
export const tvScreen = (who = 0, t = 0) => ({ key: 'tvs|' + who + '|' + Math.round((t % 1) * 6), dw: 800, dh: 600, res: 0.8, draw: (p, g) => {
  p.ol = 0; const gr = g.createRadialGradient(400, 300, 40, 400, 300, 520); gr.addColorStop(0, '#8ad0ff'); gr.addColorStop(1, '#2a4a9a'); g.fillStyle = gr; g.fillRect(0, 0, 800, 600);
  g.fillStyle = 'rgba(255,255,255,0.07)'; for (let y = (t * 40) % 8; y < 600; y += 8) g.fillRect(0, y, 800, 3);
  g.save(); g.setLineDash([24, 16]); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.strokeRect(230, 90, 340, 420); g.restore();
  if (who === 1) { g.save(); g.translate(400, 330); g.scale(0.62, 0.62); g.translate(-250, -300); drawYel(p, g, { expr: 'happy' }); g.restore(); }
  else T(g, '?', 400, 310, 280, '#ffffff', 'Anton', 18);
  T(g, '1 VAGA', 400, 560, 56, '#ffd43b', 'Anton', 10); } });

export const thumbs = () => ({ key: 'thb', dw: 260, dh: 300, res: 0.9, draw: (p) => { p.ol = 9; p.poly([[60, 140], [120, 140], [120, 280], [60, 280]], '#3a6ac2', 9); p.poly([[120, 130], [150, 40], [190, 50], [180, 130], [230, 140], [225, 280], [120, 280]], '#ffe2c2', 9); } });
export const lupa = () => ({ key: 'lupa', dw: 600, dh: 700, res: 0.85, draw: (p, g) => {
  p.ol = 12; p.line([[400, 420], [560, 640]], '#6a4a2a', 60); p.ell(260, 260, 220, 220, 'rgba(200,235,255,0.25)', 22); p.ell(260, 260, 220, 220, null, 22);
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 18; g.beginPath(); g.arc(260, 260, 160, 3.6, 4.4); g.stroke(); } });
export const crown = () => ({ key: 'crw', dw: 460, dh: 300, res: 0.9, draw: (p) => { p.ol = 10; p.poly([[40, 260], [40, 90], [140, 170], [230, 40], [320, 170], [420, 90], [420, 260]], '#ffd43b', 10); for (const x of [40, 230, 420]) p.ell(x, [90, 40, 90][[40, 230, 420].indexOf(x)], 22, 22, '#d8302c', 7); p.poly([[40, 220], [420, 220], [420, 260], [40, 260]], '#e8a818', 0); } });
export const colorCard = (col) => ({ key: 'cc|' + col, dw: 300, dh: 380, res: 0.9, draw: (p) => { p.ol = 9; p.poly([[30, 30], [270, 30], [270, 350], [30, 350]], col, 9); p.ell(150, 190, 60, 60, 'rgba(255,255,255,0.45)', 0); } });
export const ballot = (s, col = '#ffffff') => ({ key: 'bl|' + s, dw: 760, dh: 380, res: 0.9, draw: (p, g) => { p.ol = 10; p.ell(380, 170, 350, 140, col, 10); p.poly([[180, 280], [250, 290], [150, 360]], col, 10); T(g, s, 380, 178, s.length > 6 ? 120 : 150); } });

// the gossip balloon: our kid with a pink star where his partner should be
export const rumorBubble = () => ({ key: 'rmb', dw: 900, dh: 760, res: 0.8, draw: (p, g) => {
  p.ol = 10; const blob = []; for (let i = 0; i < 80; i++) { const t = i / 80 * Math.PI * 2; blob.push([450 + 400 * Math.cos(t) * (1 + 0.05 * Math.sin(9 * t)), 330 + 290 * Math.sin(t) * (1 + 0.05 * Math.sin(9 * t))]); }
  p.poly(blob, '#ffffff', 10); for (const [x, y, r] of [[200, 650, 40], [130, 720, 24]]) p.ell(x, y, r, r, '#ffffff', 8);
  p.clip(blob, () => { tone(g, 0, 0, 900, 760, 'rgba(36,23,38,0.08)', 20); kid(p, g, 350, 592, 0.42, { expr: 'grin' }); pinkAt(p, g, 560, 578, 0.46, { expr: 'happy' }); });
  T(g, '1º POKÉMON?', 450, 178, 70, '#ffd43b', 'Anton', 12); } });
export const bigStamp = (s, t = 1) => ({ key: 'bs|' + s + Math.round(t * 8), dw: 1000, dh: 400, res: 0.9, draw: (p, g) => { g.save(); g.translate(500, 200); const k = 1 + 0.6 * (1 - t); g.scale(k, k); g.rotate(-0.14); g.globalAlpha = Math.min(1, t * 1.5); g.lineWidth = 26; g.strokeStyle = '#e2202a'; g.strokeRect(-430, -150, 860, 300); g.font = '230px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e2202a'; g.fillText(s, 0, 14); g.restore(); } });

// globe with two pins (JAPÃO -> BRASIL) and sound rings travelling between them
export const voiceMap = (t = 0, br = 0) => ({ key: 'vm|' + Math.round((t % 1) * 16) + '|' + Math.round(br * 6), dw: 1000, dh: 1000, res: 0.7, draw: (p, g) => {
  p.ol = 12; p.ell(500, 500, 420, 420, '#2f78c8', 12);
  const land = [[[600, 300], [680, 250], [760, 330], [720, 420], [640, 400]], [[730, 360], [770, 330], [800, 380], [770, 420]], [[300, 470], [400, 450], [430, 560], [380, 720], [320, 680], [290, 560]], [[200, 260], [330, 230], [380, 330], [290, 380], [220, 340]], [[500, 520], [600, 500], [640, 620], [560, 700], [500, 640]]];
  p.clip(Array.from({ length: 64 }, (_, i) => [500 + 420 * Math.cos(i * Math.PI / 32), 500 + 420 * Math.sin(i * Math.PI / 32)]), () => land.forEach((l) => p.poly(l, '#5ab85a', 7)));
  p.ell(500, 500, 420, 420, null, 12);
  const A = [785, 375], B = [365, 600];
  g.save(); g.setLineDash([22, 16]); g.lineDashOffset = -t * 300; g.lineWidth = 12; g.strokeStyle = '#ffd43b'; g.beginPath(); g.moveTo(...A); g.quadraticCurveTo(620, 180, ...B); g.stroke(); g.restore();
  for (let k = 0; k < 3; k++) { const u = ((t * 1.2 + k / 3) % 1); const r = 30 + u * 140; g.strokeStyle = `rgba(255,212,59,${1 - u})`; g.lineWidth = 10; g.beginPath(); g.arc(...A, r, 0, 7); g.stroke(); if (br > 0) { g.strokeStyle = `rgba(255,212,59,${(1 - u) * br})`; g.beginPath(); g.arc(...B, r, 0, 7); g.stroke(); } }
  for (const [x, y, c] of [[...A, '#ffffff'], [...B, br > 0 ? '#ffd43b' : '#ffffff']]) { p.ell(x, y - 40, 26, 26, c, 8); p.poly([[x - 18, y - 30], [x + 18, y - 30], [x, y]], c, 8); }
  T(g, 'JAPÃO', A[0], A[1] - 110, 64, '#ffffff', 'Anton', 12); T(g, 'BRASIL', B[0], B[1] + 70, 64, br > 0 ? '#ffd43b' : '#ffffff', 'Anton', 12); } });
export const recSign = (on = 1) => ({ key: 'rec|' + on, dw: 700, dh: 220, res: 0.9, draw: (p, g) => { p.ol = 10; p.poly([[20, 20], [680, 20], [680, 200], [20, 200]], on ? '#d8202a' : '#5a1a1e', 10); T(g, '● GRAVANDO', 350, 116, 110, on ? '#ffffff' : '#c8a0a0'); } });
export const doorPlate = (s) => ({ key: 'dp|' + s, dw: 900, dh: 260, res: 0.9, draw: (p, g) => { p.ol = 10; p.poly([[20, 20], [880, 20], [880, 240], [20, 240]], '#f2efe6', 10); T(g, 'VOZ:', 160, 132, 80, '#5a5e66'); T(g, s, 540, 132, 110, INK); } });
export const scriptStand = () => ({ key: 'ss2', dw: 500, dh: 900, res: 0.85, draw: (p, g) => { p.ol = 9; p.line([[250, 880], [250, 380]], '#4a4e58', 18); p.line([[150, 880], [350, 880]], '#4a4e58', 20); p.poly([[60, 120], [440, 120], [470, 400], [30, 400]], '#3a3e48', 9); p.poly([[90, 90], [410, 90], [420, 370], [80, 370]], '#ffffff', 7); for (let i = 0; i < 6; i++) p.stroke([[120, 150 + i * 36], [380 - (i % 2) * 60, 150 + i * 36]], 8, '#9aa0b0'); T(g, 'PIKA!', 250, 340, 56, '#e2453c'); } });
export const phones = () => ({ key: 'hph', dw: 420, dh: 360, res: 0.9, draw: (p) => { p.ol = 10; p.arc(210, 210, 150, 150, 180, 360, 26, '#2a2a33'); for (const x of [60, 360]) p.ell(x, 230, 52, 80, '#2a2a33', 10); } });
// round "type" badges (our own simple symbols in the familiar type colours): fada, fogo, água, planta, elétrico
export const typeBadge = (kind) => ({ key: 'tbg|' + kind, dw: 360, dh: 360, res: 0.9, draw: (p, g) => {
  const C2 = { fada: '#f2a0c8', fogo: '#f2771e', agua: '#5a8af0', planta: '#3cb43c', eletrico: '#f8d030' }[kind];
  p.ol = 10; p.ell(180, 180, 160, 160, C2, 10); const W = '#ffffff';
  if (kind === 'fada') { const s = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 40 : 105; s.push([180 + r * Math.sin(a), 180 - r * Math.cos(a)]); } p.poly(s, W, 0); p.ell(180, 180, 26, 26, C2, 0); }
  if (kind === 'fogo') { p.poly([[180, 60], [250, 170], [250, 230], [215, 280], [145, 280], [110, 230], [115, 170], [150, 200], [150, 130]], W, 0); p.ell(185, 230, 30, 38, C2, 0); }
  if (kind === 'agua') { p.poly([[180, 62], [255, 190], [250, 240], [215, 280], [145, 280], [110, 240], [105, 190]], W, 0); g.strokeStyle = C2; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(180, 220, 38, 0.3, 1.9); g.stroke(); }
  if (kind === 'planta') { p.poly([[110, 260], [120, 150], [190, 85], [265, 80], [255, 170], [195, 240]], W, 0); g.strokeStyle = C2; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(105, 275); g.lineTo(235, 120); g.moveTo(165, 205); g.lineTo(160, 150); g.moveTo(165, 205); g.lineTo(220, 200); g.moveTo(200, 160); g.lineTo(198, 118); g.moveTo(200, 160); g.lineTo(240, 158); g.stroke(); }
  if (kind === 'eletrico') p.poly([[200, 60], [120, 190], [175, 190], [150, 300], [245, 160], [190, 160], [220, 60]], W, 0);
} });
