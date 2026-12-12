// Original cast for "O Goku não nasceu no Japão": our own takes on the public-domain characters of Journey to the West
// (monkey king, monk, pig, sand monk, bull demon king, old sage). No Dragon Ball character designs are drawn.
import { bodyFront, INK, SKINS, fxBurst, fxPuff, fxStars } from './toonbase.js';
export { bodyFront };

export const O = {
  monkey: { jacket: '#c2453c', pants: '#e8b23a', boots: '#2a2a22', hat: 'hair', hair: '#a8642a', skin: '#c87a3a', monkey: '#f2cf9a', circlet: '#ffd43b', sash: '#ffd43b', hairCut: 0.42, tail: '#a8642a' },
  monk: { jacket: '#e8b23a', pants: '#e8b23a', boots: '#6a4a2a', hat: null, skin: SKINS[0], haori: { base: '#c2453c', accent: '#ffd43b', kind: 'plain' }, sash: '#c2453c' },
  pig: { jacket: '#3a3f52', pants: '#3a3f52', boots: '#2a2a22', hat: null, skin: '#f2a8b0', snout: '#f7c2c8', pigEars: true, build: 'stout', sash: '#c2453c' },
  sand: { jacket: '#5a6a7a', pants: '#3a4a5a', boots: '#2a2a22', hat: 'hair', hair: '#c8452a', skin: '#8ab0a8', moustache: '#c8452a', sash: '#2a2a33' },
  bull: { jacket: '#3a2a2a', pants: '#2a2020', boots: '#1a1414', hat: null, skin: '#8a4a3a', build: 'stout', demon: { horn: '#f1e6c8', mark: '#ffd43b' }, haori: { base: '#5a1a1a', accent: '#c2453c', kind: 'plain' } },
  sage: { jacket: '#e8e4da', pants: '#c8c4ba', boots: '#6a4a2a', hat: null, skin: SKINS[1], moustache: '#f1f1f1', haori: { base: '#5a7a9a', accent: '#5a7a9a', kind: 'plain' } },
  toy: { jacket: '#f4f1e8', pants: '#f4f1e8', boots: '#2a2a33', hat: 'hair', hair: '#1c1824', skin: '#f2c49a', sash: '#c2453c', spikes: true, hairCut: 0.3 },
  artist: { jacket: '#4a6a8a', pants: '#2f3b52', boots: '#2a2a22', hat: 'cap', cap: '#e2453c', skin: SKINS[1], glasses: true },
};
export const person = (k, o = {}) => ({ key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...o }) });

const txtDraw = (g, s, x, y, size, col, stroke = 18) => { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
const TH = (o) => o.h ?? Math.max(300, Math.round((o.size ?? 200) * 1.6));
export const txt = (s, o = {}) => ({ key: 'tx|' + s + JSON.stringify(o), dw: o.w ?? 900, dh: TH(o), res: 0.9, draw: (p, g) => txtDraw(g, s, (o.w ?? 900) / 2, TH(o) / 2 + (o.size ?? 200) * 0.08, o.size ?? 200, o.col ?? '#ffffff', o.stroke ?? 26) });
// a two-line label plate: small kicker + big name (used for the "LIVRO / MANGÁ" comparisons)
export const plate = (kick, name, col = '#ffd43b') => ({ key: 'pl|' + kick + name + col, dw: 1100, dh: 420, res: 0.9,
  draw: (p, g) => { p.ol = 10; p.poly([[40, 60], [1060, 60], [1060, 380], [40, 380]], 'rgba(20,16,30,0.85)', 10); txtDraw(g, kick, 550, 135, 90, '#c8c4d8', 12); let sz = 170; g.font = `${sz}px Anton`; while (g.measureText(name).width > 960 && sz > 60) { sz -= 6; g.font = `${sz}px Anton`; } txtDraw(g, name, 550, 275, sz, col, 18); } });
export const tail = (t) => ({ key: 'tail|' + Math.round(t * 24), dw: 500, dh: 600, res: 0.9,
  draw: (p) => { p.ol = 9; const w = Math.sin(t * Math.PI * 2) * 60; p.line([[250, 560], [320, 470], [360 + w * 0.5, 360], [330 + w, 240], [260 + w, 170], [230 + w * 0.6, 200]], '#a8642a', 34); } });
export const cloudCard = (t = 0) => ({ key: 'cld|' + Math.round(t * 12), dw: 900, dh: 400, res: 0.8,
  draw: (p) => { p.ol = 10; const s = Math.sin(t * Math.PI * 2) * 6; for (const [x, y, r] of [[250, 230, 120], [420, 190 + s, 150], [600, 220, 130], [740, 250, 90], [140, 270, 80]]) p.ell(x, y, r, r * 0.7, '#ffd86a', 10); p.ell(450, 285, 360, 70, '#ffc84a', 0); for (let i = 0; i < 3; i++) p.arc(300 + i * 160, 200, 50, 26, 200, 330, 6, '#fff3c8'); } });
export const scrollCard = () => ({ key: 'scr', dw: 400, dh: 260, res: 1, draw: (p) => { p.ol = 7; p.poly([[60, 60], [340, 60], [340, 200], [60, 200]], '#f2e2b8', 7); p.ell(60, 130, 22, 80, '#8a5a34', 7); p.ell(340, 130, 22, 80, '#8a5a34', 7); for (let i = 0; i < 4; i++) p.stroke([[100, 90 + i * 28], [300, 90 + i * 28]], 4, '#8a6a4a'); } });
export const pencil = () => ({ key: 'pen', dw: 120, dh: 500, res: 1, draw: (p) => { p.ol = 7; p.poly([[45, 60], [75, 60], [75, 400], [45, 400]], '#ffd43b', 7); p.poly([[45, 400], [75, 400], [60, 460]], '#f2d2a8', 7); p.poly([[45, 40], [75, 40], [75, 70], [45, 70]], '#e2859a', 7); } });
export const fxQ = () => txt('?', { w: 500, h: 700, size: 620, col: '#ffd43b', stroke: 34 });
export const fxX = () => ({ key: 'x', dw: 400, dh: 400, res: 0.8, draw: (p) => { p.line([[70, 70], [330, 330]], '#e2453c', 56); p.line([[330, 70], [70, 330]], '#e2453c', 56); } });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 14, 40, 240) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const sparkle = (t) => ({ key: 'spk|' + Math.round(t * 20), dw: 300, dh: 300, res: 0.8, draw: (p) => { const s = Math.sin(Math.min(1, t) * Math.PI); p.poly([[150, 150 - 120 * s], [162, 138], [150 + 120 * s, 150], [162, 162], [150, 150 + 120 * s], [138, 162], [150 - 120 * s, 150], [138, 138]], '#fff3b0', 6); } });
export const aura = (t, col = '#ffd43b') => ({ key: 'aur|' + Math.round(t * 16) + col, dw: 600, dh: 900, res: 0.6,
  draw: (p) => { p.ol = 0; for (let i = 0; i < 9; i++) { const x = 80 + i * 55, h = 500 + 220 * Math.sin(t * 12 + i * 1.7); p.poly([[x - 40, 860], [x, 860 - h], [x + 40, 860]], i % 2 ? col : '#fff3b0', 0); } } });
export const mangaPage = (t) => ({ key: 'mp|' + Math.round(t * 20), dw: 600, dh: 860, res: 0.8,
  draw: (p) => { p.ol = 8; p.poly([[20, 20], [580, 20], [580, 840], [20, 840]], '#f6f2ea', 8); const n = Math.round(t * 5);
    const panels = [[40, 40, 560, 300], [40, 320, 290, 560], [310, 320, 560, 560], [40, 580, 560, 820]];
    panels.forEach(([a, b, c, d], i) => { if (i <= n) { p.poly([[a, b], [c, b], [c, d], [a, d]], '#ffffff', 6); for (let k = 0; k < 3 + i; k++) p.stroke([[a + 20 + k * 30, d - 20], [a + 60 + k * 30, b + 30 + (k * 37) % (d - b - 60)]], 4, '#3a3a44'); } }); } });
export const staffCard = () => ({ key: 'stf', dw: 120, dh: 900, res: 0.9, draw: (p) => { p.ol = 8; p.poly([[47, 100], [73, 100], [73, 820], [47, 820]], '#c2453c', 8); p.poly([[40, 40], [80, 40], [80, 110], [40, 110]], '#ffd43b', 8); p.poly([[40, 810], [80, 810], [80, 880], [40, 880]], '#ffd43b', 8); } });
export const orb = (k) => ({ key: 'orb' + k, dw: 300, dh: 300, res: 0.9, draw: (p) => { p.ol = 9; p.ell(150, 150, 120, 120, '#ff9a2a', 9); p.ell(150, 150, 90, 90, '#ffb84a', 0); p.ell(110, 105, 34, 24, '#fff3d0', 0); } });
