// Cards for "Como funciona o Rasengan" (remake). Characters are ours with Naruto-flavoured clothes only (colours,
// a plain headband plate); no signature hair, cloak, symbol or face is copied. The chakra effects are our own drawings.
import { O, HOLD } from './cast.js';
import { INK, SKINS } from './toonbase.js';
import { spr, SP } from './hands.js';

O.apr = { sleeve: true, cuff: '#2b5b84', jacket: '#f08a2a', pants: '#2a3a6a', boots: '#2a2a33', hat: 'hair', hair: '#f2c94c', skin: SKINS[1], hairSides: true, band: '#2f3f6a', belt: '#2a3a6a' };
O.min = { sleeve: true, cuff: '#f6f4ee', jacket: '#2f3f6a', pants: '#2a2f3d', boots: '#2a2a33', hat: 'hair', hair: '#f6dc7a', skin: SKINS[0], hairCut: 0.3, band: '#2f3f6a', haori: { base: '#f6f4ee', accent: '#f6f4ee', kind: 'plain', hem: '#d8402a' } };
O.hok = { sleeve: true, cuff: '#3a8a52', jacket: '#b8b8b0', pants: '#2a3a5a', boots: '#3a2a20', hat: 'hair', hair: '#f2d27a', skin: SKINS[0], longHair: true, ponytail: 1, hairTie: '#c8302a', skirt: '#2a3a5a', legCol: SKINS[0], noButtons: true, haori: { base: '#3a8a52', accent: '#3a8a52', kind: 'plain' } };

const T = (g, s, x, y, size, col = INK, stroke = 0) => { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (stroke) { g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = INK; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

// ---------- the chakra sphere: halo, glassy body, swirl bands spinning in several directions, sparks ----------
// o.half: only the left half holds, the right half frays into wisps; o.wob: shape wobble 0..1; o.col: tint
export const drawSphere = (g, cx, cy, R, t, o = {}) => {
  const fail = o.fail ?? 0;
  if (fail > 0) { // the spin breaks: the core shrinks and fades while sparks and wisps fly outwards
    const a = Math.max(0, 1 - fail);
    g.save(); g.globalAlpha = a * a; const r0 = R * (1 - 0.7 * fail);
    const b = g.createRadialGradient(cx, cy, 1, cx, cy, Math.max(2, r0)); b.addColorStop(0, '#ffffff'); b.addColorStop(1, 'rgba(74,200,240,0)'); g.fillStyle = b; g.beginPath(); g.arc(cx, cy, Math.max(2, r0), 0, 7); g.fill(); g.restore();
    g.save(); g.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const ang = i * 0.97 + (i % 3) * 0.2, d = R * (0.4 + 2.2 * fail * (0.6 + 0.4 * ((i * 7) % 5) / 5)); const x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d;
      g.globalAlpha = a; if (i % 3 === 0) { g.strokeStyle = 'rgba(160,230,255,0.9)'; g.lineWidth = R * 0.05; g.beginPath(); g.moveTo(cx + Math.cos(ang) * d * 0.6, cy + Math.sin(ang) * d * 0.6); g.quadraticCurveTo(x + R * 0.2, y - R * 0.2, x, y); g.stroke(); }
      else { g.fillStyle = '#e8fbff'; g.beginPath(); g.arc(x, y, R * 0.05 * (1 - fail * 0.5), 0, 7); g.fill(); } }
    g.restore(); return; }
  const col = o.col ?? '#4ac8f0', wob = o.wob ?? 0;
  const rx = R * (1 + 0.1 * wob * Math.sin(t * 9)), ry = R * (1 - 0.1 * wob * Math.sin(t * 9 + 1));
  g.save();
  let h = g.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.9); h.addColorStop(0, rgba(col, 0.55)); h.addColorStop(1, rgba(col, 0)); g.fillStyle = h; g.beginPath(); g.arc(cx, cy, R * 1.9, 0, 7); g.fill();
  const b = g.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.05, cx, cy, R); b.addColorStop(0, '#ffffff'); b.addColorStop(0.35, '#d8f8ff'); b.addColorStop(0.8, col); b.addColorStop(1, rgba(col, 0.75));
  g.fillStyle = b; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill();
  g.lineCap = 'round';
  for (let k = 0; k < 6; k++) { const ang = k * Math.PI / 6 + t * (k % 2 ? 1.7 : -2.3), ph = t * 10 + k * 1.3;
    g.save(); g.translate(cx, cy); g.rotate(ang); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = R * 0.07;
    g.beginPath(); g.ellipse(0, 0, rx * 0.92, ry * 0.32, 0, ph % 6.283, ph % 6.283 + 2.2); g.stroke();
    g.strokeStyle = rgba('#1a6a9a', 0.45); g.lineWidth = R * 0.035; g.beginPath(); g.ellipse(0, 0, rx * 0.7, ry * 0.22, 0, (ph + 3) % 6.283, (ph + 3) % 6.283 + 1.6); g.stroke(); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(cx - R * 0.3, cy - R * 0.35, R * 0.22, R * 0.13, -0.6, 0, 7); g.fill();
  g.restore();
  g.strokeStyle = rgba('#103a5a', 0.85); g.lineWidth = Math.max(3, R * 0.045);
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.stroke();
  for (let i = 0; i < 14; i++) { const a = i * 0.9 + t * 4, d = R * (1.15 + 0.35 * ((i * 37 + Math.floor(t * 20)) % 10) / 10); const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9;
    g.fillStyle = 'rgba(220,250,255,0.9)'; g.beginPath(); g.arc(x, y, R * 0.04, 0, 7); g.fill(); }
};
export const sphere = (t, o = {}) => ({ key: 'sph|' + Math.round(t * 30) + JSON.stringify(o), dw: 600, dh: 600, res: 0.8, draw: (p, g) => drawSphere(g, 300, 300, 150 * (o.s ?? 1), t, o) });
// the sphere held in the character's raised hand (drawn inside the character card, exact hand position)
HOLD.sph = () => [sphere(window.__sphT ?? 0, window.__sphO ?? {}), 0.42, 0.5, 0.74]; HOLD.sph.palm = true;

// ---------- the wind shuriken around the sphere ----------
export const drawShuriken = (g, cx, cy, R, t, grow = 1) => {
  g.save(); g.translate(cx, cy); g.rotate(t * 14);
  const L = R * 2.7 * grow;
  for (let k = 0; k < 4; k++) { g.save(); g.rotate(k * Math.PI / 2);
    g.beginPath(); g.moveTo(R * 0.6, -R * 0.2); g.quadraticCurveTo(L * 0.7, -R * 0.9, L, R * 0.15); g.quadraticCurveTo(L * 0.6, -R * 0.1, R * 0.6, R * 0.35); g.closePath();
    g.fillStyle = 'rgba(235,252,255,0.85)'; g.fill(); g.strokeStyle = rgba('#3aa8d8', 0.9); g.lineWidth = R * 0.05; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = R * 0.03; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(R * (0.9 + j * 0.3), -R * 0.05); g.quadraticCurveTo(L * (0.55 + j * 0.08), -R * 0.55, L * (0.8 + j * 0.05), R * 0.05); g.stroke(); }
    g.restore(); }
  g.strokeStyle = 'rgba(200,245,255,0.6)'; g.lineWidth = R * 0.04; g.beginPath(); g.arc(0, 0, R * 1.35, 0, 7); g.stroke();
  g.restore();
  drawSphere(g, cx, cy, R, t, { col: '#7ad8f8' });
};
export const shuriken = (t, grow = 1) => ({ key: 'shu|' + Math.round(t * 30) + '|' + Math.round(grow * 20), dw: 1000, dh: 1000, res: 0.75, draw: (p, g) => drawShuriken(g, 500, 500, 160, t, grow) });
HOLD.shu = () => [shuriken(window.__sphT ?? 0, window.__shuG ?? 1), 0.32, 0.5, 0.65]; HOLD.shu.palm = true;

// ---------- the tailed-beast bomb: a huge dark sphere with a violet rim and crackles ----------
export const bijuu = (t, s = 1) => ({ key: 'bj|' + Math.round(t * 24) + '|' + Math.round(s * 20), dw: 1000, dh: 1000, res: 0.7, draw: (p, g) => {
  const cx = 500, cy = 500, R = 300 * s;
  let h = g.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.6); h.addColorStop(0, 'rgba(200,60,255,0.55)'); h.addColorStop(1, 'rgba(120,20,200,0)'); g.fillStyle = h; g.beginPath(); g.arc(cx, cy, R * 1.6, 0, 7); g.fill();
  const b = g.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R); b.addColorStop(0, '#3a1050'); b.addColorStop(0.7, '#14061e'); b.addColorStop(1, '#5a1a8a'); g.fillStyle = b; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.strokeStyle = '#e080ff'; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  g.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + t * 3; g.strokeStyle = `rgba(240,140,255,${0.5 + 0.4 * Math.sin(t * 20 + k)})`; g.lineWidth = 6; g.beginPath(); let x = cx + Math.cos(a) * R * 0.2, y = cy + Math.sin(a) * R * 0.2; g.moveTo(x, y);
    for (let j = 1; j <= 5; j++) { x = cx + Math.cos(a + (j % 2 ? 0.2 : -0.2)) * R * (0.2 + j * 0.16); y = cy + Math.sin(a + (j % 2 ? 0.2 : -0.2)) * R * (0.2 + j * 0.16); g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 22; i++) { const a = i * 0.7 - t * 5, d = R * (1.1 + 0.4 * ((i * 13 + Math.floor(t * 24)) % 10) / 10); g.fillStyle = 'rgba(230,150,255,0.85)'; g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 7, 0, 7); g.fill(); }
} });

export const shock = (t, col = '#e8f8ff') => ({ key: 'shk|' + Math.round(t * 20) + col, dw: 1000, dh: 500, res: 0.6, draw: (p, g) => {
  const r = 60 + 420 * t; g.strokeStyle = rgba(col, 0.9 * (1 - t)); g.lineWidth = 40 * (1 - t) + 4; g.beginPath(); g.ellipse(500, 400, r, r * 0.25, 0, 0, 7); g.stroke();
  g.fillStyle = rgba(col, 0.35 * (1 - t)); g.beginPath(); g.ellipse(500, 400, r * 0.8, r * 0.18, 0, 0, 7); g.fill(); } });

// ---------- explanation cards ----------
export const rewind = (t) => ({ key: 'rw|' + Math.round(t * 24), dw: 700, dh: 700, res: 0.8, draw: (p, g) => {
  p.ol = 12; p.ell(350, 350, 280, 280, '#fffaf0', 12); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p.stroke([[350 + Math.cos(a) * 230, 350 + Math.sin(a) * 230], [350 + Math.cos(a) * 255, 350 + Math.sin(a) * 255]], 8); }
  const a1 = -t * 12, a2 = -t * 1.2; p.stroke([[350, 350], [350 + Math.cos(a1) * 200, 350 + Math.sin(a1) * 200]], 14); p.stroke([[350, 350], [350 + Math.cos(a2) * 140, 350 + Math.sin(a2) * 140]], 18); p.ell(350, 350, 20, 20, INK, 0);
  g.strokeStyle = '#2a8ad8'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.arc(350, 350, 320, -0.4 - t * 3, -0.4 - t * 3 - 4.2, true); g.stroke();
  const ea = -0.4 - t * 3 - 4.2; const ex = 350 + Math.cos(ea) * 320, ey = 350 + Math.sin(ea) * 320; g.save(); g.translate(ex, ey); g.rotate(ea - Math.PI / 2); g.fillStyle = '#2a8ad8'; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(0, -50); g.fill(); g.restore(); } });

export const yearPage = (n) => ({ key: 'yp|' + n, dw: 520, dh: 620, res: 0.9, draw: (p, g) => {
  p.ol = 10; p.poly([[30, 50], [490, 50], [490, 590], [30, 590]], '#fffaf0', 10); p.poly([[30, 50], [490, 50], [490, 180], [30, 180]], '#e2453c', 10);
  T(g, 'ANO', 260, 115, 80, '#ffffff'); T(g, String(n), 260, 390, 300); for (const x of [130, 390]) p.ell(x, 50, 16, 26, '#5a5e66', 6); } });

// an open right hand, palm to the viewer, fingers up and slightly spread, thumb out to the right (our own drawing)
const SKN = '#f4c8a2', SKD = '#e0a47c';
const capsule = (g, x, y, w, len, ang, fill, lw) => { g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.roundRect(-w / 2, -len, w, len + w * 0.4, w / 2); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); g.restore(); };
export const drawHand = (g, cx, cy, s = 1, sleeve = '#f08a2a') => {
  const lw = 9 * s;
  g.fillStyle = sleeve; g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.moveTo(cx - 78 * s, cy + 150 * s); g.lineTo(cx + 70 * s, cy + 150 * s); g.lineTo(cx + 84 * s, cy + 420 * s); g.lineTo(cx - 92 * s, cy + 420 * s); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = SKN; g.beginPath(); g.moveTo(cx - 70 * s, cy + 40 * s); g.lineTo(cx + 64 * s, cy + 40 * s); g.lineTo(cx + 62 * s, cy + 160 * s); g.lineTo(cx - 68 * s, cy + 160 * s); g.closePath(); g.fill(); g.stroke();
  const F = [[-70, -0.2, 42, 120], [-26, -0.07, 46, 168], [18, 0.02, 47, 182], [60, 0.12, 45, 158]];
  for (const [dx, ang, w, len] of F) capsule(g, cx + dx * s, cy - 70 * s, w * s, len * s, ang, SKN, lw);
  capsule(g, cx + 82 * s, cy + 40 * s, 44 * s, 150 * s, 0.95, SKN, lw);
  g.beginPath(); g.moveTo(cx - 96 * s, cy - 80 * s); g.quadraticCurveTo(cx - 104 * s, cy + 40 * s, cx - 70 * s, cy + 110 * s); g.lineTo(cx + 60 * s, cy + 112 * s); g.quadraticCurveTo(cx + 104 * s, cy + 40 * s, cx + 86 * s, cy - 84 * s); g.quadraticCurveTo(cx, cy - 104 * s, cx - 96 * s, cy - 80 * s); g.closePath();
  g.fillStyle = SKN; g.fill(); g.stroke();
  g.strokeStyle = SKD; g.lineWidth = 5 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 80 * s, cy - 30 * s); g.quadraticCurveTo(cx - 10 * s, cy - 55 * s, cx + 70 * s, cy - 50 * s); g.stroke();
  g.beginPath(); g.moveTo(cx - 78 * s, cy + 0 * s); g.quadraticCurveTo(cx, cy - 10 * s, cx + 50 * s, cy - 30 * s); g.stroke();
  g.beginPath(); g.moveTo(cx + 58 * s, cy - 40 * s); g.quadraticCurveTo(cx + 10 * s, cy + 30 * s, cx + 30 * s, cy + 100 * s); g.stroke();
  for (const [dx, ang, , len] of F) { g.save(); g.translate(cx + dx * s, cy - 70 * s); g.rotate(ang); g.beginPath(); g.moveTo(-10 * s, -len * 0.45 * s); g.lineTo(10 * s, -len * 0.45 * s); g.stroke(); g.restore(); }
};
// a sleeve in the style of the user's arm sheet: orange, thick ink outline, blue cuff at the wrist end (x, y = wrist)
const sleeve = (g, x, y, w, len, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.lineWidth = w * 0.09; g.strokeStyle = INK; g.lineJoin = 'round';
  g.fillStyle = '#f08a2a'; g.beginPath(); g.roundRect(-w / 2, 0, w, len, w * 0.3); g.fill(); g.stroke();
  g.fillStyle = '#2f5aa8'; g.beginPath(); g.roundRect(-w * 0.55, -w * 0.05, w * 1.1, w * 0.32, w * 0.12); g.fill(); g.stroke(); g.restore(); };
// the palm with the chakra spun in several directions (all blue); c = compression 0..1. Hand + sleeve from the user's sheet.
export const spinPalm = (t, c = 0) => ({ key: 'spp3|' + Math.round(t * 30) + '|' + Math.round(c * 20), dw: 900, dh: 1700, res: 0.75, draw: (p, g) => {
  sleeve(g, 422, 896, 172, 900);
  spr(g, 'hands_01', 450, 640, 600);
  const cx = 452, cy = 690, R = 230 * (1 - 0.62 * c);
  const cols = ['#1a6ad8', '#3ab0f4', '#7ad8ff'];
  g.lineCap = 'round';
  for (let k = 0; k < 3; k++) { g.save(); g.translate(cx, cy); g.rotate(k * Math.PI / 3); const ph = t * (k % 2 ? 6 : -7) + k;
    g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.ellipse(0, 0, R, R * 0.38, 0, ph, ph + 4.4); g.stroke();
    g.strokeStyle = cols[k]; g.lineWidth = 16; g.beginPath(); g.ellipse(0, 0, R, R * 0.38, 0, ph, ph + 4.4); g.stroke();
    const ea = ph + 4.4, ax = R * Math.cos(ea), ay = R * 0.38 * Math.sin(ea); g.translate(ax, ay); g.rotate(Math.atan2(R * 0.38 * Math.cos(ea), -R * Math.sin(ea)));
    g.fillStyle = cols[k]; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -26); g.lineTo(44, 0); g.lineTo(0, 26); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  if (c > 0.3) drawSphere(g, cx, cy, 120 * Math.min(1, (c - 0.3) / 0.7) + 10, t, {});
} });

// a hand seal: both flat hands pressed together, fingers up (the user's side-view hand, mirrored), sleeves below
export const sealHands = () => ({ key: 'seal3', dw: 700, dh: 800, res: 0.85, draw: (p, g) => {
  const cx = 350; p.ol = 10; p.ell(cx, 400, 330, 330, '#fffaf0', 10);
  g.save(); g.beginPath(); g.arc(cx, 400, 326, 0, 7); g.clip();
  sleeve(g, cx - 70, 560, 130, 400, 0.35); sleeve(g, cx + 70, 560, 130, 400, -0.35);
  spr(g, 'hands_02', cx - 60, 370, 500, 0.04); spr(g, 'hands_02', cx + 60, 370, 500, -0.04, true);
  g.restore(); p.ell(cx, 400, 330, 330, null, 10); } });

// close-up of the teamwork: one open palm under the sphere spins it, the clone's two flat hands cup it from the sides
export const duoHands = (t, steady = 0, sides = 0) => ({ key: 'duo2|' + Math.round(t * 30) + '|' + Math.round(steady * 12) + '|' + Math.round(sides * 16), dw: 1100, dh: 1800, res: 0.7, draw: (p, g) => {
  const cx = 550, cy = 560;
  sleeve(g, cx - 26, 1130, 160, 900); spr(g, 'hands_01', cx, 900, 560);
  drawSphere(g, cx, cy, 190, t, { wob: 1 - steady });
  if (sides > 0) for (const s of [-1, 1]) { const x = cx + s * (600 - 330 * sides);
    sleeve(g, x + s * 40, cy + 200, 140, 700, s * -1.2);
    spr(g, 'hands_15', x, cy + 20, 470, 0, s > 0); }
  T(g, 'GIRA', cx, 1240, 90, '#ffd43b', 14);
  if (sides > 0.6) { T(g, 'SEGURA', cx - 250, 250, 70, '#ffd43b', 12); T(g, 'SEGURA', cx + 250, 250, 70, '#ffd43b', 12); }
} });

// the leader's chalkboard: the shuriken drawn in chalk; the stamp lands on top in the story
export const board = () => ({ key: 'board', dw: 1300, dh: 900, res: 0.8, draw: (p, g) => {
  p.ol = 12; p.poly([[20, 20], [1280, 20], [1280, 880], [20, 880]], '#8a5a34', 12); p.poly([[60, 60], [1240, 60], [1240, 840], [60, 840]], '#24463a', 0);
  g.strokeStyle = 'rgba(240,245,235,0.9)'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.arc(380, 470, 90, 0, 7); g.stroke();
  for (let k = 0; k < 4; k++) { g.save(); g.translate(380, 470); g.rotate(k * Math.PI / 2 + 0.3); g.beginPath(); g.moveTo(90, -20); g.quadraticCurveTo(200, -110, 270, 10); g.quadraticCurveTo(190, -20, 90, 30); g.stroke(); g.restore(); }
  g.beginPath(); g.moveTo(700, 640); g.lineTo(1180, 380); g.lineTo(1200, 430); g.lineTo(730, 690); g.closePath(); g.stroke();
  for (let i = 0; i < 4; i++) { const x = 820 + i * 90, y = 590 - i * 50; g.strokeStyle = 'rgba(255,120,120,0.9)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20, y + 25); g.lineTo(x + 5, y + 40); g.stroke(); }
  T(g, 'RASENSHURIKEN', 650, 150, 110, 'rgba(240,245,235,0.95)');
} });
// the pointer stick (grip at the lower left, tip to the upper right)
export const stick = () => ({ key: 'stk', dw: 700, dh: 500, res: 0.9, draw: (p) => { p.ol = 6; p.line([[40, 470], [660, 40]], '#6a4224', 16); p.ell(660, 40, 10, 10, '#f4efe0', 5); } });
HOLD.stick = () => [stick(), 0.55, 0.06, 0.94];

export const badgeN = (n) => ({ key: 'bn|' + n, dw: 300, dh: 300, res: 0.9, draw: (p, g) => { p.ol = 12; p.ell(150, 150, 120, 120, '#ffd43b', 12); T(g, String(n), 150, 160, 170); } });

// training props (held in the hand): water balloon, rubber ball, air balloon with the spin trapped inside
export const waterBalloon = (t, burst = 0) => ({ key: 'wb|' + Math.round(t * 30) + '|' + Math.round(burst * 16), dw: 700, dh: 700, res: 0.8, draw: (p, g) => {
  const cx = 350, cy = 380;
  if (burst <= 0) { p.ol = 10; const pts = []; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const r = 150 * (1 + 0.12 * Math.sin(3 * a + t * 18) + 0.08 * Math.sin(5 * a - t * 23)); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.05]); }
    p.poly(pts, '#4aa8f0', 10); p.ell(cx - 50, cy - 60, 34, 22, '#c8ecff', 0, 0, 360, -0.6); p.poly([[cx - 18, cy - 160], [cx + 18, cy - 160], [cx, cy - 135]], '#3a8ad0', 6); return; }
  for (let i = 0; i < 26; i++) { const a = i * 0.24 + 0.3, d = 60 + 280 * burst * (0.6 + 0.4 * ((i * 7) % 5) / 5); const x = cx + Math.cos(a * 2.4) * d, y = cy + Math.sin(a * 2.4) * d * 0.8 + 120 * burst * burst;
    p.ol = 5; p.ell(x, y, 22 * (1 - burst * 0.5), 28 * (1 - burst * 0.5), '#6abcf4', 5); }
  for (let k = 0; k < 4; k++) { const a = k * 1.6 + 0.4; p.ol = 7; p.poly([[cx, cy], [cx + Math.cos(a) * 90, cy + Math.sin(a) * 90], [cx + Math.cos(a + 0.4) * 70, cy + Math.sin(a + 0.4) * 70]], '#3a8ad0', 6); } } });

export const rubberBall = (t, burst = 0) => ({ key: 'rb|' + Math.round(t * 30) + '|' + Math.round(burst * 16), dw: 700, dh: 700, res: 0.8, draw: (p, g) => {
  const cx = 350, cy = 380, sh = burst > 0 ? 0 : t;
  if (burst <= 0) { p.ol = 11; const pts = []; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const r = 140 * (1 + 0.05 * Math.sin(4 * a + sh * 30)); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    p.poly(pts, '#c8503a', 11); p.arc(cx, cy, 140, 140, 200, 340, 8, '#ffffff'); p.ell(cx - 50, cy - 55, 26, 16, '#f09a8a', 0, 0, 360, -0.6);
    for (let i = 0; i < 5; i++) { const a = i * 1.25 + sh * 40; p.stroke([[cx + Math.cos(a) * 60, cy + Math.sin(a) * 60], [cx + Math.cos(a + 0.3) * 110, cy + Math.sin(a + 0.3) * 110]], 5, '#7a2a1a'); } return; }
  for (let k = 0; k < 7; k++) { const a = k * 0.9, d = 40 + 260 * burst; g.save(); g.translate(cx + Math.cos(a) * d, cy + Math.sin(a) * d + 100 * burst * burst); g.rotate(a + burst * 4); p.ol = 7; p.poly([[-50, -20], [50, -30], [40, 20], [-40, 26]], '#c8503a', 7); g.restore(); }
  p.ol = 0; for (let i = 0; i < 10; i++) { const a = i * 0.63; g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(cx + Math.cos(a) * 200 * burst, cy + Math.sin(a) * 200 * burst, 10, 0, 7); g.fill(); } } });

export const airBalloon = (t, leak = 0) => ({ key: 'ab|' + Math.round(t * 30) + '|' + Math.round(leak * 10), dw: 700, dh: 760, res: 0.8, draw: (p, g) => {
  const cx = 350, cy = 400; g.save(); g.fillStyle = 'rgba(230,245,255,0.35)'; g.beginPath(); g.ellipse(cx, cy, 200, 215, 0, 0, 7); g.fill(); g.restore();
  drawSphere(g, cx, cy, 120, t, { wob: leak });
  p.ol = 9; p.ell(cx, cy, 200, 215, null, 9); p.ell(cx - 90, cy - 120, 40, 22, 'rgba(255,255,255,0.8)', 0, 0, 360, -0.6); p.poly([[cx - 20, cy + 212], [cx + 20, cy + 212], [cx, cy + 240]], '#dfe9f4', 6); } });

export const puff = (t) => ({ key: 'pf|' + Math.round(t * 20), dw: 900, dh: 900, res: 0.7, draw: (p, g) => {
  const s = 0.5 + 0.7 * Math.sin(Math.min(1, t) * Math.PI * 0.9), a = Math.max(0, 1 - t * 1.1); g.globalAlpha = a; p.ol = 9;
  for (let i = 0; i < 9; i++) { const ang = i * 0.7, d = 160 * s; p.ell(450 + Math.cos(ang) * d, 520 + Math.sin(ang) * d * 0.7, 150 * s, 130 * s, i % 2 ? '#f4f4f6' : '#e4e6ec', 8); }
  p.ell(450, 500, 200 * s, 170 * s, '#ffffff', 0); g.globalAlpha = 1; } });

// the five nature types, as our own round icons
const ICON = {
  fogo: (p, g, x, y, r) => { p.ell(x, y, r, r, '#e2453c', 7); p.poly([[x, y - r * 0.7], [x + r * 0.45, y], [x + r * 0.3, y + r * 0.55], [x - r * 0.3, y + r * 0.55], [x - r * 0.45, y]], '#ffd43b', 5); },
  agua: (p, g, x, y, r) => { p.ell(x, y, r, r, '#2a7ad8', 7); p.poly([[x, y - r * 0.7], [x + r * 0.42, y + r * 0.1], [x, y + r * 0.6], [x - r * 0.42, y + r * 0.1]], '#c8ecff', 5); },
  vento: (p, g, x, y, r) => { p.ell(x, y, r, r, '#3aa86a', 7); for (const k of [-0.3, 0.05, 0.35]) p.stroke([[x - r * 0.55, y + k * r], [x + r * 0.35, y + k * r - r * 0.1], [x + r * 0.5, y + k * r - r * 0.3]], r * 0.11, '#ffffff'); },
  raio: (p, g, x, y, r) => { p.ell(x, y, r, r, '#5a4ab8', 7); p.poly([[x + r * 0.1, y - r * 0.7], [x - r * 0.35, y + r * 0.1], [x, y + r * 0.1], [x - r * 0.15, y + r * 0.7], [x + r * 0.4, y - r * 0.15], [x + r * 0.05, y - r * 0.15]], '#ffe14a', 5); },
  terra: (p, g, x, y, r) => { p.ell(x, y, r, r, '#8a5a2a', 7); p.poly([[x - r * 0.6, y + r * 0.45], [x - r * 0.2, y - r * 0.45], [x + r * 0.15, y + r * 0.05], [x + r * 0.35, y - r * 0.25], [x + r * 0.65, y + r * 0.45]], '#e8c890', 5); },
};
export const ELEM = ['fogo', 'agua', 'vento', 'raio', 'terra'];
// icons orbiting the sphere; hit = the icon that lights up (or -1); t phase
export const elements = (t, hit = -1, sphereO = {}, dim = false) => ({ key: 'el|' + Math.round(t * 30) + '|' + hit + JSON.stringify(sphereO) + dim, dw: 1100, dh: 1100, res: 0.7, draw: (p, g) => {
  drawSphere(g, 550, 550, 150, t, sphereO);
  ELEM.forEach((k, i) => { const a = t * 1.4 + i * Math.PI * 2 / 5, x = 550 + Math.cos(a) * 400, y = 550 + Math.sin(a) * 330; const on = hit === i || hit === 9;
    if (on) { const h = g.createRadialGradient(x, y, 40, x, y, 150); h.addColorStop(0, 'rgba(255,240,160,0.7)'); h.addColorStop(1, 'rgba(255,240,160,0)'); g.fillStyle = h; g.beginPath(); g.arc(x, y, 150, 0, 7); g.fill(); }
    if (dim) { g.save(); g.globalAlpha = 0.4; g.filter = 'grayscale(1)'; } p.ol = 7; ICON[k](p, g, x, y, on ? 95 : 78); if (dim) g.restore(); }); } });

// x-ray of the arm: bone and the blue chakra lines; c = cracks spreading 0..1 (glowing red lines, nothing graphic)
export const armXray = (c = 0, t = 0) => ({ key: 'ax|' + Math.round(c * 24) + '|' + Math.round(t * 10), dw: 1200, dh: 700, res: 0.75, draw: (p, g) => {
  p.ol = 0; g.fillStyle = 'rgba(20,60,110,0.55)'; g.beginPath(); g.moveTo(60, 260); g.quadraticCurveTo(600, 170, 940, 250); g.lineTo(1100, 210); g.quadraticCurveTo(1180, 330, 1100, 460); g.lineTo(940, 420); g.quadraticCurveTo(600, 510, 60, 440); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(140,220,255,0.95)'; g.lineWidth = 8; g.stroke();
  g.fillStyle = 'rgba(235,245,255,0.95)'; g.strokeStyle = '#8ab8d8'; g.lineWidth = 5;
  for (const [x0, x1, y] of [[90, 520, 330], [540, 930, 335]]) { g.beginPath(); g.roundRect(x0, y - 24, x1 - x0, 48, 24); g.fill(); g.stroke(); g.beginPath(); g.arc(x0 + 10, y, 34, 0, 7); g.arc(x1 - 10, y, 34, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(90,200,255,0.8)'; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 80; x <= 1080; x += 20) { const y = 300 + k * 22 + 10 * Math.sin(x * 0.02 + t * 8 + k); x === 80 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = 'rgba(20,60,110,0.55)'; g.strokeStyle = 'rgba(140,220,255,0.95)'; g.lineWidth = 8; g.beginPath(); g.ellipse(1110, 335, 70, 95, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(1150, 260 + i * 42, 90, 30, 15); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(1060, 200, 30, 80, 15); g.fill(); g.stroke();
  if (c > 0) { g.strokeStyle = '#ff3a3a'; g.shadowColor = '#ff6a4a'; g.shadowBlur = 18; g.lineWidth = 7; g.lineCap = 'round';
    for (let k = 0; k < 9; k++) { const x0 = 1080 - k * 115 * c, y0 = 300 + ((k * 53) % 90); if (x0 < 120) continue; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 40, y0 + 25); g.lineTo(x0 - 20, y0 + 45); g.lineTo(x0 - 70, y0 + 70); g.stroke(); }
    g.shadowBlur = 0; }
} });

export const scrollDoc = () => ({ key: 'scr', dw: 800, dh: 1000, res: 0.85, draw: (p, g) => {
  p.ol = 11; p.poly([[120, 120], [680, 120], [680, 900], [120, 900]], '#f6ecd2', 11);
  for (const y of [100, 920]) { p.poly([[80, y - 30], [720, y - 30], [720, y + 30], [80, y + 30]], '#8a5a34', 10); }
  T(g, 'TÉCNICA', 400, 240, 70, '#5a4a3a'); g.save(); g.translate(400, 330); T(g, 'RASENSHURIKEN', 0, 0, 74, INK); g.restore();
  for (let i = 0; i < 8; i++) p.stroke([[200, 440 + i * 52], [600 - (i % 3) * 40, 440 + i * 52]], 8, '#b8a888');
  g.save(); g.translate(400, 760); g.globalAlpha = 0.9; p.ol = 8; g.restore(); } });

// a far wind dome (the thrown shuriken exploding in the distance)
export const windDome = (t) => ({ key: 'wd|' + Math.round(t * 24), dw: 1200, dh: 900, res: 0.6, draw: (p, g) => {
  const r = 120 + 420 * Math.min(1, t * 1.6), a = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3; g.globalAlpha = Math.max(0, a);
  const gr = g.createRadialGradient(600, 820, r * 0.2, 600, 820, r); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.7, 'rgba(160,230,255,0.75)'); gr.addColorStop(1, 'rgba(120,200,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(600, 820, r, Math.PI, 0); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 10; for (let k = 0; k < 6; k++) { const a0 = Math.PI + k * 0.5 + t * 8; g.beginPath(); g.arc(600, 820, r * 0.8, a0, a0 + 0.4); g.stroke(); }
  g.globalAlpha = 1; } });

// held training props (globals set per frame by the story)
HOLD.wb = () => [waterBalloon(window.__sphT ?? 0, window.__burst ?? 0), 0.5, 0.5, 0.77]; HOLD.wb.palm = true;
HOLD.rb = () => [rubberBall(window.__sphT ?? 0, window.__burst ?? 0), 0.46, 0.5, 0.74]; HOLD.rb.palm = true;
HOLD.ab = () => [airBalloon(window.__sphT ?? 0, window.__leak ?? 0), 0.4, 0.5, 0.82]; HOLD.ab.palm = true;

// full-frame x-ray (the user's reference art): the blue arm, then the red cracks spread from the wrist down the arm
export const xrayFull = (c = 0, t = 0) => ({ key: 'xf|' + Math.round(c * 30) + '|' + Math.round(t * 6) % 2, dw: 1080, dh: 1920, res: 0.8, draw: (p, g) => {
  if (SP.xray_base) g.drawImage(SP.xray_base, 0, 0, 1080, 1920);
  if (c > 0 && SP.xray_crack) { g.save(); const r = 2600 * c; g.beginPath(); g.arc(900, 560, r, 0, 7); g.clip(); g.globalAlpha = 0.85 + 0.15 * Math.sin(t * 40); g.drawImage(SP.xray_crack, 0, 0, 1080, 1920); g.restore(); }
} });
