// Original cast and prop cards for "O caderno proibido".
import { bodyFront, INK, SKINS, fxBurst, fxPuff, fxStars } from './toonbase.js';
export { bodyFront };

export const O = {
  stuA: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#15131c', skin: SKINS[1], hairCut: 0.36, glasses: true, build: 'kid' },
  stuB: { jacket: '#23252e', pants: '#23252e', boots: '#c2453c', hat: 'hair', hair: '#5a3420', skin: SKINS[0], hairCut: 0.3, hairSides: true, buns: true, build: 'kid' },
  stuC: { jacket: '#23252e', pants: '#23252e', boots: '#f1ece0', hat: 'hair', hair: '#2a1a14', skin: SKINS[2], hairCut: 0.44, sash: '#c2453c', build: 'kid' },
  teacher: { jacket: '#8a6a4a', pants: '#3a3f52', boots: '#3a2a20', hat: 'hair', hair: '#3a3a3a', skin: SKINS[1], moustache: '#3a3a3a' },
  principal: { jacket: '#5a6070', pants: '#3a3f52', boots: '#2a2a22', hat: null, skin: SKINS[2], build: 'stout', moustache: '#c8ccd2', sash: '#c2453c' },
  reporter: { jacket: '#c2453c', pants: '#2a2f3d', boots: '#2a2a22', hat: 'hair', hair: '#5a3a20', skin: SKINS[0] },
  officer: { jacket: '#4a6a4a', pants: '#3a4a3a', boots: '#2a2a22', hat: 'cap', cap: '#4a6a4a', skin: SKINS[1], belt: '#2a2a22' },
  usA: { jacket: '#e2853c', pants: '#3a4a6a', boots: '#f1ece0', hat: 'cap', cap: '#3a6ac2', skin: SKINS[3], build: 'kid' },
  usB: { jacket: '#6ac2a0', pants: '#3a3f52', boots: '#f1ece0', hat: 'hair', hair: '#c89a3a', skin: SKINS[0], build: 'kid' },
  usC: { jacket: '#a05ac2', pants: '#2a2f3d', boots: '#e2453c', hat: 'hair', hair: '#2a1a14', skin: SKINS[2], build: 'kid' },
  mom: { jacket: '#c25a8a', pants: '#3a2f45', boots: '#3a2a20', hat: 'hair', hair: '#8a4a2a', skin: SKINS[0], dress: '#c25a8a' },
  cm1: { jacket: '#2a3a5a', pants: '#2a2f3d', boots: '#2a2a22', hat: 'hair', hair: '#d8d8d8', skin: SKINS[1], build: 'stout' },
  cm2: { jacket: '#5a3a2a', pants: '#2a2f3d', boots: '#2a2a22', hat: 'hair', hair: '#2a1a14', skin: SKINS[3] },
  cm3: { jacket: '#3a5a4a', pants: '#2a2f3d', boots: '#2a2a22', hat: null, skin: SKINS[2], moustache: '#5a4a3a' },
  cm4: { jacket: '#6a4a7a', pants: '#2a2f3d', boots: '#2a2a22', hat: 'hair', hair: '#c8a060', skin: SKINS[0] },
  cm5: { jacket: '#7a6a3a', pants: '#2a2f3d', boots: '#2a2a22', hat: 'cap', cap: '#2a3a5a', skin: SKINS[1] },
};
export const person = (k, o = {}) => ({ key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...o }) });

const txtDraw = (g, s, x, y, size, col, stroke = 18) => { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
export const txt = (s, o = {}) => ({ key: 'tx|' + s + JSON.stringify(o), dw: o.w ?? 900, dh: o.h ?? 300, res: 0.9, draw: (p, g) => txtDraw(g, s, (o.w ?? 900) / 2, (o.h ?? 300) / 2, o.size ?? 200, o.col ?? '#ffffff', o.stroke ?? 26) });
export const book = () => ({ key: 'bk', dw: 200, dh: 260, res: 1, draw: (p) => { p.ol = 7; p.poly([[20, 20], [180, 20], [180, 240], [20, 240]], '#16161c', 7); p.poly([[45, 50], [155, 50], [155, 80], [45, 80]], '#e8e4da', 0); for (let i = 0; i < 2; i++) p.stroke([[55, 60 + i * 10], [140, 58 + i * 10]], 3, '#2a2a33'); } });
export const mic = () => ({ key: 'mic', dw: 120, dh: 300, res: 1, draw: (p) => { p.ol = 7; p.line([[60, 290], [60, 110]], '#2a2a33', 22); p.ell(60, 80, 40, 50, '#9aa0a8', 7); p.poly([[30, 130], [90, 130], [90, 160], [30, 160]], '#c2453c', 6); } });
export const paper = (head) => ({
  key: 'np|' + head, dw: 700, dh: 900, res: 0.8,
  draw: (p, g) => { p.ol = 10; p.poly([[30, 30], [670, 30], [670, 870], [30, 870]], '#f4f0e6', 10); g.fillStyle = INK; g.font = '70px Anton'; g.textAlign = 'center'; g.fillText('JORNAL DA NOITE', 350, 110); p.poly([[60, 135], [640, 135], [640, 145], [60, 145]], INK, 0);
    txtDraw(g, head, 350, 260, 150, '#e2453c', 16); for (let i = 0; i < 12; i++) p.poly([[70, 380 + i * 38], [i % 4 === 3 ? 400 : 630, 380 + i * 38], [i % 4 === 3 ? 400 : 630, 392 + i * 38], [70, 392 + i * 38]], '#8a8a90', 0); },
});
export const slip = () => ({ key: 'slip', dw: 500, dh: 360, res: 0.9, draw: (p, g) => { p.ol = 8; p.poly([[20, 20], [480, 20], [480, 340], [20, 340]], '#fff8e0', 8); for (let i = 0; i < 4; i++) p.poly([[50, 210 + i * 28], [440, 210 + i * 28], [440, 218 + i * 28], [50, 218 + i * 28]], '#9a9aa0', 0); g.save(); g.translate(250, 120); g.rotate(-0.12); txtDraw(g, 'SUSPENSO', 0, 0, 110, '#e2453c', 12); g.restore(); } });
export const stamp = (s, col = '#e2453c') => ({ key: 'st|' + s, dw: 900, dh: 360, res: 0.9, draw: (p, g) => { g.save(); g.translate(450, 180); g.rotate(-0.15); g.lineWidth = 22; g.strokeStyle = col; g.strokeRect(-410, -140, 820, 280); g.font = '210px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, 0, 8); g.restore(); } });
export const boxCard = () => ({ key: 'box', dw: 600, dh: 500, res: 0.9, draw: (p, g) => { p.ol = 10; p.poly([[60, 150], [540, 150], [510, 480], [90, 480]], '#c8955a', 10); p.poly([[40, 110], [560, 110], [540, 170], [60, 170]], '#b8854a', 10); for (let i = 0; i < 4; i++) p.poly([[120 + i * 95, 60 - (i % 2) * 20], [190 + i * 95, 60 - (i % 2) * 20], [190 + i * 95, 140], [120 + i * 95, 140]], '#16161c', 6); txtDraw(g, 'PROIBIDO', 300, 330, 120, '#e2453c', 14); } });
export const noCard = () => ({ key: 'no', dw: 300, dh: 260, res: 1, draw: (p, g) => { p.ol = 8; p.poly([[20, 20], [280, 20], [280, 200], [20, 200]], '#f6efe0', 8); txtDraw(g, 'NÃO', 150, 115, 130, '#e2453c', 10); } });
export const pirateHat = () => ({ key: 'ph', dw: 600, dh: 300, res: 0.9, draw: (p) => { p.ol = 10; p.poly([[40, 250], [130, 80], [300, 40], [470, 80], [560, 250], [300, 210]], '#1f1a26', 10); p.ell(300, 140, 46, 40, '#f6efe0', 7); p.dot(285, 135, 9, INK); p.dot(315, 135, 9, INK); p.stroke([[262, 200], [338, 186]], 10, '#f6efe0'); p.stroke([[262, 186], [338, 200]], 10, '#f6efe0'); } });
export const fxQ = () => txt('?', { w: 500, h: 700, size: 620, col: '#ffd43b', stroke: 34 });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 14, 40, 240) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const fxSweat = () => ({ key: 'sw', dw: 200, dh: 200, res: 1, draw: (p) => { p.poly([[100, 30], [145, 120], [100, 165], [55, 120]], '#bfe6ff', 7); } });
export const fxZzz = () => txt('Z z z', { w: 600, h: 260, size: 160, col: '#bfe6ff', stroke: 20 });
export const scribble = (t) => ({ key: 'scr|' + Math.round(t * 20), dw: 400, dh: 160, res: 1, draw: (p) => { const n = Math.round(t * 20); const pts = []; for (let i = 0; i <= n; i++) pts.push([30 + i * 17, 90 + (i % 2 ? -22 : 14)]); if (pts.length > 1) p.stroke(pts, 7, '#1f1a26'); } });
// open notebook held in hand: black covers, two ruled pages; the scribble grows inside the right page only
export const openBook = (t) => ({
  key: 'ob|' + Math.round(t * 24), dw: 420, dh: 300, res: 1,
  draw: (p) => {
    p.ol = 7; p.poly([[10, 30], [410, 30], [410, 290], [10, 290]], '#16161c', 7);
    p.poly([[24, 44], [206, 44], [206, 276], [24, 276]], '#f4f0e6', 4); p.poly([[214, 44], [396, 44], [396, 276], [214, 276]], '#f4f0e6', 4);
    for (let y = 70; y < 270; y += 24) { p.stroke([[34, y], [196, y]], 2, '#b8bccc'); p.stroke([[224, y], [386, y]], 2, '#b8bccc'); }
    for (let i = 0; i < 6; i++) { const pts = []; for (let x = 40; x < 120 + (i * 29) % 60; x += 9) pts.push([x, 66 + i * 24 + ((x / 9) % 2 ? -5 : 2)]); p.stroke(pts, 3, '#1f1a26'); }
    const rows = 4, total = Math.round(t * rows * 16);
    for (let r = 0; r < rows; r++) { const n = Math.min(16, total - r * 16); if (n < 2) break; const pts = []; for (let i = 0; i < n; i++) pts.push([232 + i * 9.5, 66 + r * 24 + (i % 2 ? -5 : 2)]); p.stroke(pts, 3, '#1f1a26'); }
  },
});
