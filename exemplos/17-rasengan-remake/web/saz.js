// Cards for "O anime mais longo do mundo não é One Piece" (Sazae-san). All characters are our own: a cheerful
// housewife (ponytail, blue dress, yellow apron; NOT the three-bun hairdo), her family, a Brazilian fan in 1970.
import { bodyFront, O } from './cast.js';
import { INK, SKINS } from './toonbase.js';

O.dona = { jacket: '#9cc4ec', pants: '#e8c4a0', legCol: '#e8c4a0', skirt: '#2f4a8a', noButtons: true, boots: '#f2efe6', hat: 'hair', hair: '#5a3020', skin: SKINS[0], hairCut: 0.34, longHair: true, ponytail: 1, hairTie: '#e84a7a' };
O.marido = { jacket: '#5a5f6a', pants: '#3a3f52', boots: '#1e1a1a', hat: 'hair', hair: '#15131c', skin: SKINS[1], suit: true, shirt: '#f4f4f0', tie: '#c8302c', glasses: true };
O.vovo = { jacket: '#6a5a4a', pants: '#4a3f36', boots: '#2a2228', hat: 'hair', hair: '#d8d4cc', skin: SKINS[1], build: 'stout', moustache: '#d8d4cc', sash: '#2a2a33' };
O.menino = { jacket: '#e2853c', pants: '#3a4a6a', boots: '#e8e4da', hat: 'hair', hair: '#1a1620', skin: SKINS[1], build: 'kid', hairCut: 0.36 };
O.menina = { jacket: '#f6d0dc', pants: '#f0c8a8', legCol: '#f0c8a8', skirt: '#e85a7a', noButtons: true, boots: '#e8e4da', hat: 'hair', hair: '#1a1620', skin: SKINS[0], build: 'kid', hairSides: true };
O.torcedor = { jacket: '#f8d030', pants: '#2f8a5a', boots: '#f2efe6', hat: 'hair', hair: '#2a1a14', skin: SKINS[3], hairSides: true };

const T = (g, s, x, y, size, col = INK, stroke = 0, font = 'Anton') => { g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (stroke) { g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = INK; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
const donaAt = (p, g, x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-300, -975); bodyFront(p, O.dona, { mode: 'stand', seed: 4, expr: 'grin', ...o }); g.restore(); };

// screen content for the TVs: our housewife waving in her house (bw = black and white; on = 0..1 power-on)
export const screen = (o = {}) => ({ key: 'scr|' + JSON.stringify(o), dw: 800, dh: 600, res: 0.8, draw: (p, g) => {
  const on = o.on ?? 1;
  g.fillStyle = '#101418'; g.fillRect(0, 0, 800, 600);
  if (on <= 0) return;
  g.save(); g.beginPath(); g.rect(0, 300 - 300 * Math.min(1, on * 1.4), 800, 600 * Math.min(1, on * 1.4)); g.clip();
  if (o.yellow) { g.fillStyle = '#8ad0ff'; g.fillRect(0, 0, 800, 600); for (let i = 0; i < 4; i++) { g.fillStyle = '#f8d030'; g.beginPath(); g.ellipse(200 + i * 140, 360, 50, 70, 0, 0, 7); g.fill(); g.beginPath(); g.arc(200 + i * 140, 250, 50, 0, 7); g.fill(); } }
  else {
    if (o.bw) g.filter = 'grayscale(1) contrast(1.1)';
    g.fillStyle = '#f6e0b0'; g.fillRect(0, 0, 800, 600); g.fillStyle = '#c89a6a'; g.fillRect(0, 430, 800, 170);
    g.fillStyle = '#e8d4a8'; for (let i = 0; i < 4; i++) g.fillRect(40 + i * 190, 60, 150, 260); g.fillStyle = '#b08a5a'; for (let i = 0; i < 4; i++) g.fillRect(40 + i * 190, 60, 150, 12);
    donaAt(p, g, 400, 590, 0.55, { wave: 0.5 + 0.5 * Math.sin((o.t ?? 0) * 6) });
    g.filter = 'none';
  }
  g.fillStyle = 'rgba(255,255,255,0.06)'; for (let y = ((o.t ?? 0) * 60) % 8; y < 600; y += 8) g.fillRect(0, y, 800, 3);
  if (o.label) { g.fillStyle = 'rgba(20,16,28,0.75)'; g.fillRect(0, 500, 800, 100); T(g, o.label, 400, 552, 64, '#ffffff'); }
  g.restore();
  const v = g.createRadialGradient(400, 300, 200, 400, 300, 520); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = v; g.fillRect(0, 0, 800, 600);
} });

// a TV set that changes with the decades: 0 = wooden 60s tube TV, 1 = flat TV, 2 = smartphone; the screen is drawn inside
export const device = (stage, o = {}) => ({ key: 'dev|' + stage + JSON.stringify(o), dw: 900, dh: 900, res: 0.75, draw: (p, g) => {
  p.ol = 12;
  const put = (x, y, w, h) => { g.save(); g.translate(x, y); g.scale(w / 800, h / 600); screen({ ...o }).draw(p, g); g.restore(); p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], null, 10); };
  if (stage === 0) { p.poly([[120, 560], [160, 860], [190, 860], [190, 560]], '#5a3a22', 9); p.poly([[710, 560], [710, 860], [740, 860], [780, 560]], '#5a3a22', 9); p.poly([[70, 160], [830, 160], [830, 600], [70, 600]], '#8a5a32', 12); put(110, 200, 560, 360); for (const y of [260, 380]) p.ell(745, y, 36, 36, '#d8c8a8', 8); p.line([[300, 160], [200, 30]], '#5a5e66', 8); p.line([[500, 160], [620, 40]], '#5a5e66', 8); }
  if (stage === 1) { p.poly([[30, 160], [870, 160], [870, 650], [30, 650]], '#1e2028', 12); put(55, 185, 790, 440); p.poly([[400, 650], [500, 650], [520, 760], [380, 760]], '#2a2c34', 9); p.poly([[280, 760], [620, 760], [620, 790], [280, 790]], '#2a2c34', 9); }
  if (stage === 2) { p.poly([[300, 60], [600, 60], [600, 860], [300, 860]], '#1e2028', 12); p.poly([[318, 90], [582, 90], [582, 800], [318, 800]], '#0e1018', 0); put(318, 346, 264, 198); p.ell(450, 830, 14, 14, '#3a3c44', 4); }
} });

export const yearCard = (y, m = 'OUTUBRO', col = '#c8302c') => ({ key: 'yc|' + y + m, dw: 520, dh: 560, res: 0.9, draw: (p, g) => {
  p.ol = 10; p.poly([[30, 50], [490, 50], [490, 530], [30, 530]], '#fffaf0', 10); p.poly([[30, 50], [490, 50], [490, 170], [30, 170]], col, 10);
  T(g, m, 260, 112, 66, '#ffffff'); T(g, String(y), 260, 300, 170);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) p.ell(80 + j * 72, 420 + i * 28, 8, 8, '#c8ccd8', 0);
  if (m === 'OUTUBRO' && y === 1969) p.ell(80 + 4 * 72, 420, 22, 18, null, 6);
  for (const x of [130, 390]) p.ell(x, 50, 16, 26, '#5a5e66', 6); } });

export const toyShip = () => ({ key: 'tship', dw: 600, dh: 520, res: 0.85, draw: (p, g) => {
  p.ol = 10; p.poly([[60, 330], [540, 330], [470, 470], [130, 470]], '#8a5a32', 10); p.line([[300, 330], [300, 60]], '#5a3a22', 14);
  p.poly([[310, 80], [500, 120], [490, 300], [310, 300]], '#f2efe6', 9); p.poly([[290, 90], [110, 130], [130, 290], [290, 290]], '#f2efe6', 9);
  p.poly([[300, 40], [380, 52], [300, 66]], '#2a2a33', 6); p.ell(560, 360, 26, 18, '#f2c230', 6); } });

export const ball = (t = 0) => ({ key: 'ball|' + Math.round((t % 1) * 12), dw: 220, dh: 220, res: 0.9, draw: (p, g) => {
  p.ol = 8; p.ell(110, 110, 96, 96, '#fbfbf6', 0);
  const pent = (cx, cy, r, a0) => { const pts = []; for (let i = 0; i < 5; i++) { const a = a0 + i * Math.PI * 2 / 5; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return pts; };
  p.clip(Array.from({ length: 48 }, (_, i) => [110 + 96 * Math.cos(i * Math.PI / 24), 110 + 96 * Math.sin(i * Math.PI / 24)]), () => {
    g.save(); g.translate(110, 110); g.rotate(t * Math.PI * 2); g.translate(-110, -110);
    p.poly(pent(110, 110, 30, -Math.PI / 2), '#1e1e24', 0);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5, cx = 110 + 78 * Math.cos(a), cy = 110 + 78 * Math.sin(a);
      p.poly(pent(cx, cy, 26, a + Math.PI), '#1e1e24', 0);
      const v = pent(110, 110, 30, -Math.PI / 2)[i]; p.stroke([[v[0], v[1]], [110 + 58 * Math.cos(a), 110 + 58 * Math.sin(a)]], 3, '#3a3a42');
      const a2 = a + Math.PI / 5; p.stroke([[110 + 52 * Math.cos(a2), 110 + 52 * Math.sin(a2)], [110 + 96 * Math.cos(a2), 110 + 96 * Math.sin(a2)]], 3, '#3a3a42'); }
    g.restore();
    const sh = g.createRadialGradient(80, 70, 10, 110, 110, 100); sh.addColorStop(0, 'rgba(255,255,255,0.35)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.28)'); g.fillStyle = sh; g.fillRect(0, 0, 220, 220);
  });
  p.ell(110, 110, 96, 96, null, 8); } });

export const radio = () => ({ key: 'rad', dw: 460, dh: 320, res: 0.9, draw: (p, g) => {
  p.ol = 10; p.line([[130, 80], [80, 10]], '#5a5e66', 8); p.poly([[30, 80], [430, 80], [430, 300], [30, 300]], '#c8302c', 10);
  p.ell(150, 190, 80, 80, '#3a3c44', 8); for (let i = 0; i < 5; i++) p.stroke([[100, 150 + i * 20], [200, 150 + i * 20]], 4, '#6a6c74');
  p.poly([[270, 120], [400, 120], [400, 180], [270, 180]], '#f2e6c0', 6); p.ell(300, 245, 22, 22, '#e8e2d4', 6); p.ell(370, 245, 22, 22, '#e8e2d4', 6); } });
export const flag70 = (t = 0) => ({ key: 'f70|' + Math.round((t % 1) * 10), dw: 700, dh: 520, res: 0.8, draw: (p, g) => {
  p.ol = 10; p.line([[60, 500], [60, 40]], '#5a3a22', 14);
  const w = (x) => 14 * Math.sin(t * Math.PI * 2 + x * 0.012);
  const pts = []; for (let x = 70; x <= 660; x += 20) pts.push([x, 50 + w(x)]); for (let x = 660; x >= 70; x -= 20) pts.push([x, 330 + w(x)]);
  p.poly(pts, '#2f9a4a', 10); p.poly([[365, 90 + w(365)], [620, 190 + w(620)], [365, 290 + w(365)], [110, 190 + w(110)]], '#f8d030', 0); p.ell(365, 190 + w(365), 70, 70, '#2a4a9a', 0); p.poly(pts, null, 10);
  T(g, 'TRI 1970', 365, 430, 90, '#f8d030', 14); } });
export const confetti = (t = 0) => ({ key: 'cft|' + Math.round((t % 1) * 20), dw: 900, dh: 1200, res: 0.6, draw: (p, g) => {
  const cols = ['#f8d030', '#2f9a4a', '#2a4a9a', '#ffffff']; for (let i = 0; i < 70; i++) { const x = (i * 137) % 900, y = ((i * 89 + t * 900) % 1200); g.save(); g.translate(x, y); g.rotate(i + t * 6); g.fillStyle = cols[i % 4]; g.fillRect(-10, -5, 20, 10); g.restore(); } } });

export const vhs = (n, label, col = '#4a7ac2') => ({ key: 'vhs|' + n + label, dw: 560, dh: 1800, res: 0.6, draw: (p, g) => {
  p.ol = 7; const h = 46; const top = 1780 - n * h;
  for (let i = 0; i < n; i++) { const y = 1780 - (i + 1) * h, dx = ((i * 37) % 11) - 5; p.poly([[60 + dx, y], [500 + dx, y], [500 + dx, y + h - 4], [60 + dx, y + h - 4]], i % 2 ? '#2a2c34' : '#34363e', 6); p.poly([[90 + dx, y + 8], [300 + dx, y + 8], [300 + dx, y + h - 12], [90 + dx, y + h - 12]], i % 3 ? '#f2efe6' : col, 0); }
  if (label) { p.poly([[40, top - 140], [520, top - 140], [520, top - 30], [40, top - 30]], col, 9); T(g, label, 280, top - 84, 70, '#ffffff'); } } });
export const split3 = (t = 0) => ({ key: 's3|' + Math.round(t * 10), dw: 900, dh: 420, res: 0.8, draw: (p, g) => {
  p.ol = 9; for (let i = 0; i < 3; i++) { const x = 450 + (i - 1) * 280 * t, y = 210; g.save(); g.translate(x, y); g.rotate((i - 1) * 0.12 * t);
    p.poly([[-120, -150], [120, -150], [120, 150], [-120, 150]], '#fffaf0', 9); T(g, String(i + 1), 0, -108, 80, '#c8302c'); g.save(); g.translate(0, 120); g.scale(0.22, 0.22); g.translate(-300, -975); bodyFront(p, O.dona, { mode: 'stand', seed: 4, expr: ['grin', 'laugh', 'smile'][i] }); g.restore(); g.restore(); } } });
export const trophy = () => ({ key: 'trph', dw: 520, dh: 680, res: 0.85, draw: (p, g) => {
  p.ol = 11; p.poly([[160, 560], [360, 560], [400, 660], [120, 660]], '#5a3a22', 10); p.poly([[230, 420], [290, 420], [300, 560], [220, 560]], '#e8b830', 10);
  p.poly([[100, 80], [420, 80], [400, 280], [330, 420], [190, 420], [120, 280]], '#f8d030', 11); p.arc(100, 180, 70, 80, 90, 270, 18, '#e8b830'); p.arc(420, 180, 70, 80, -90, 90, 18, '#e8b830');
  p.poly([[180, 600], [340, 600], [340, 640], [180, 640]], '#f2e6c0', 0); T(g, 'GUINNESS', 260, 621, 30, INK); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(170, 110, 26, 200); } });
export const bookClose = (t = 0) => ({ key: 'bk|' + Math.round(t * 12) + (t >= 1 ? 's' : ''), dw: 900, dh: 600, res: 0.8, draw: (p, g) => {
  p.ol = 10; const a = t * Math.PI; // right cover swings over
  p.poly([[80, 140], [450, 160], [450, 520], [80, 500]], '#fbf8ef', 10); for (let i = 0; i < 6; i++) p.stroke([[120, 210 + i * 45], [400, 220 + i * 45]], 6, '#c8ccd8');
  const w = 370 * Math.cos(a); p.poly([[450, 160], [450 + w, 140 - 30 * Math.sin(a)], [450 + w, 500 - 30 * Math.sin(a)], [450, 520]], t < 0.5 ? '#fbf8ef' : '#c8302c', 10);
  if (t >= 1) { g.save(); g.translate(270, 330); g.rotate(-0.12); g.fillStyle = '#fffaf0'; g.fillRect(-160, -80, 320, 160); g.strokeStyle = '#e2202a'; g.lineWidth = 14; g.strokeRect(-150, -70, 300, 140); T(g, 'FIM 1974', 0, 6, 76, '#e2202a'); g.restore(); } } });
export const counter = (n, unit = 'ANOS') => ({ key: 'cnt|' + n + unit, dw: 700, dh: 380, res: 0.9, draw: (p, g) => {
  p.ol = 11; p.poly([[30, 30], [670, 30], [670, 350], [30, 350]], '#1e2230', 11); p.poly([[60, 60], [640, 60], [640, 240], [60, 240]], '#0e1018', 6);
  T(g, String(n).padStart(2, '0'), 350, 156, 170, '#ff5a3a'); T(g, unit, 350, 296, 70, '#f2efe6'); } });
export const doorPlate = (s) => ({ key: 'dp2|' + s, dw: 900, dh: 260, res: 0.9, draw: (p, g) => { p.ol = 10; p.poly([[20, 20], [880, 20], [880, 240], [20, 240]], '#f2efe6', 10); T(g, 'VOZ:', 160, 132, 80, '#5a5e66'); T(g, s, 540, 132, 100, INK); } });
export const flashCard = (t) => ({ key: 'flc|' + Math.round(t * 8), dw: 600, dh: 600, res: 0.6, draw: (p, g) => { const s = Math.sin(Math.min(1, t) * Math.PI); const gr = g.createRadialGradient(300, 300, 10, 300, 300, 300); gr.addColorStop(0, `rgba(255,255,240,${0.95 * s})`); gr.addColorStop(1, 'rgba(255,255,240,0)'); g.fillStyle = gr; g.fillRect(0, 0, 600, 600); } });
