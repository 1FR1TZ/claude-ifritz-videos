// Original cast for "Treino em casa": an everyman hero (grey training clothes, later a teal suit with a purple cape), townsfolk,
// a purple rock monster, side-view exercise figures and text/prop cards. All our own designs.
import { bodyFront, bodySide, faceSide, INK, SKINS, mul, fxBurst, fxPuff, fxStars, fxCreak } from './toonbase.js';
export { bodyFront };

const SK = SKINS[1];
export const O = {
  heroHair: { jacket: '#2a4fa0', pants: '#2a4fa0', boots: '#e2453c', hat: 'hair', hair: '#1c1824', skin: SK, noBrows: true, sash: '#f1ece0', stripe: '#f1ece0' },
  heroBald: { jacket: '#2a4fa0', pants: '#2a4fa0', boots: '#e2453c', hat: null, skin: SK, sash: '#f1ece0', stripe: '#f1ece0' },
  heroSuit: { jacket: '#f2c230', pants: '#f2c230', boots: '#f1ece0', hat: null, skin: SK, sash: '#c8302c', haori: { base: '#c8302c', accent: '#c8302c', kind: 'plain' } },
  manA: { jacket: '#c25a3a', pants: '#3a3f52', boots: '#3a2a20', hat: 'hair', hair: '#2a1a14', skin: SKINS[2] },
  manB: { jacket: '#4a7ac2', pants: '#2a2f3d', boots: '#2a2a22', hat: 'cap', cap: '#e8c45a', skin: SKINS[3], build: 'stout' },
  womC: { jacket: '#8a5ac2', pants: '#3a2f45', boots: '#3a2a20', hat: 'hair', hair: '#6a3a20', skin: SKINS[0] },
};
export const person = (k, o = {}) => ({ key: `${k}|${JSON.stringify(o)}`, draw: (p) => bodyFront(p, O[k], { mode: 'stand', seed: 11, ...o }) });
export const personSide = (k, o = {}) => ({ key: `s${k}|${JSON.stringify(o)}`, draw: (p) => bodySide(p, O[k], { mode: 'march', seed: 11, ...o }) });

// ---------- side-view exercise figure (1000 x 700 design, floor at y 655, facing right) ----------
const lerp = (a, b, t) => a + (b - a) * t;
const D2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ik = (a, c, l1, l2, dir = 1) => { // joint between a and c, bending to `dir` side
  const dd = D2(a, c), d = Math.min(dd, l1 + l2 - 0.01), ux = (c[0] - a[0]) / dd, uy = (c[1] - a[1]) / dd;
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [a[0] + ux * x - uy * h * dir, a[1] + uy * x + ux * h * dir];
};
const FL = 955, R = 92;
const head = (p, c, o, expr, blink, hair) => {
  const pts = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2; pts.push([c[0] + R * Math.cos(a), c[1] + R * 1.05 * Math.sin(a)]); }
  p.poly(pts, o.skin, 10);
  if (hair > 0) {
    p.clip(pts, () => { p.poly([[c[0] - R * 1.2, c[1] - R * 1.3], [c[0] + R * 0.75, c[1] - R * 1.3], [c[0] + R * 0.45, c[1] - R * 0.72], [c[0] - R * 0.2, c[1] - R * 0.55], [c[0] - R * 1.2, c[1] + R * 0.15]], o.hair ?? '#3a2a20', 0); });
    p.poly(pts, null, 10);
  } else p.arc(c[0] - 0.25 * R, c[1] - 0.6 * R, 0.25 * R, 0.12 * R, 200, 320, 7, '#ffffff'); // bald shine
  faceSide(p, c[0] - 0.12 * R, c[1] + 0.05 * R, 2 * R, expr, blink ? 1 : 0, false, o.skin, null, false);
};
let STRIPE = null;
const limb = (p, pts, col, w, cloth = false) => { p.line(pts, col, w); if (cloth && STRIPE) p.stroke(pts, Math.max(5, w * 0.14), STRIPE); };
const mitt = (p, c, col) => p.ell(c[0] + 6, c[1] - 4, 26, 19, col, 7);
export const exFig = (kind, t, o = {}) => ({
  key: `ex|${kind}|${Math.round(t * 60)}|${JSON.stringify(o)}`, dw: 1000, dh: 1000, res: 0.9,
  draw: (p) => {
    p.ol = 9;
    const C = O[o.outfit ?? 'heroHair'], shirt = C.jacket, shorts = C.pants, shoe = C.boots, skin = C.skin; STRIPE = C.stripe ?? null;
    const sleeve = (pts, w = 36) => { const k = 0.62, e = [pts[1][0] + (pts[2][0] - pts[1][0]) * k, pts[1][1] + (pts[2][1] - pts[1][1]) * k]; limb(p, [pts[0], pts[1], e], shirt, w + 6, true); p.ell(pts[2][0], pts[2][1], 0.1, 0.1, skin, 0); limb(p, [e, pts[2]], skin, w - 4); };
    const hair = o.hair ?? (C.hat === 'hair' ? 1 : 0), expr = o.expr ?? 'stern', shake = o.shake ?? 0;
    const d = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0 up .. 1 down
    const jit = (k) => shake * 7 * Math.sin(t * 90 + k);
    if (kind === 'push') {
      const feet = [160, FL - 12], L = 560, h = 300 - 160 * d, th = Math.asin(h / L);
      const dir = [Math.cos(th), -Math.sin(th)], hip = [feet[0] + dir[0] * 290, feet[1] + dir[1] * 290];
      const sh = [feet[0] + dir[0] * L, feet[1] + dir[1] * L + jit(1)], hand = [sh[0] + 10, FL - 6];
      const el = ik(sh, hand, 150, 150, 1), sh2 = [sh[0] - 14, sh[1] - 6], hand2 = [hand[0] - 26, hand[1]];
      limb(p, [sh2, ik(sh2, hand2, 150, 150, 1), hand2], mul(shirt, [0.75, 0.75, 0.75]), 36); mitt(p, hand2, mul(skin, [0.82, 0.82, 0.82])); // far arm
      limb(p, [feet, hip], shorts, 64, true);
      p.ell(feet[0] - 8, feet[1] + 2, 34, 18, shoe, 8);
      limb(p, [hip, sh], shirt, 120);
      head(p, [sh[0] + dir[0] * 115 + 18, sh[1] + dir[1] * 115 - 30], C, expr, o.blink, hair);
      if (o.band) p.poly([[sh[0] - 40, sh[1] - 20], [sh[0] + 10, sh[1] - 30], [sh[0] + 14, sh[1] + 2], [sh[0] - 36, sh[1] + 12]], '#f6efe0', 6);
      sleeve([sh, [el[0] + jit(2), el[1]], hand]); mitt(p, hand, skin);
    } else if (kind === 'sit') {
      const butt = [470, FL - 40], foot = [760, FL - 16], knee = [650, FL - 230];
      const a = (14 + 62 * (1 - d)) * Math.PI / 180, sh = [butt[0] - 260 * Math.cos(a), butt[1] - 260 * Math.sin(a) + jit(1)];
      limb(p, [butt, knee, foot], shorts, 62, true); p.ell(foot[0] + 20, foot[1] + 4, 36, 18, shoe, 8);
      limb(p, [butt, sh], shirt, 118);
      const hc = [sh[0] - 95 * Math.cos(a), sh[1] - 95 * Math.sin(a)];
      head(p, hc, C, expr, o.blink, hair);
      const ux = (butt[0] - sh[0]) / 260, uy = (butt[1] - sh[1]) / 260, nx = uy, ny = -ux; // along torso / out of the chest
      const el = [sh[0] + ux * 120 + nx * 70, sh[1] + uy * 120 + ny * 70], hd = [sh[0] + ux * 40 + nx * 62, sh[1] + uy * 40 + ny * 62];
      limb(p, [sh, el, hd], shirt, 40, true); mitt(p, hd, skin);
    } else if (kind === 'squat') {
      const ank = [560, FL - 30], hip = [lerp(520, 420, d), lerp(FL - 380, FL - 215, d) + jit(1)], kn = ik(hip, ank, 205, 195, -1);
      const lean = (8 + 30 * d) * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
      limb(p, [hip, kn, ank], shorts, 66, true); p.ell(ank[0] + 22, ank[1] + 16, 44, 20, shoe, 8);
      limb(p, [hip, sh], shirt, 120);
      head(p, [sh[0] + 30, sh[1] - 110], C, expr, o.blink, hair);
      limb(p, [sh, [sh[0] + 140, sh[1] + 8], [sh[0] + 250, sh[1] + 10 + jit(3)]], shirt, 40, true); mitt(p, [sh[0] + 268, sh[1] + 10 + jit(3)], skin);
      if (o.fire) for (let i = 0; i < 3; i++) { const k = 0.3 + i * 0.25, fx = lerp(kn[0], i < 1 ? hip[0] : ank[0], i < 1 ? 0.4 : k - 0.3), fy = lerp(kn[1], i < 1 ? hip[1] : ank[1], i < 1 ? 0.4 : k - 0.3) - 50, s = 1 + 0.25 * Math.sin(t * 40 + i * 2);
        p.poly([[fx - 30 * s, fy + 34], [fx - 10, fy - 30 * s], [fx, fy - 70 * s], [fx + 14, fy - 24 * s], [fx + 30 * s, fy + 34]], '#ff7a2a', 6); p.poly([[fx - 14 * s, fy + 30], [fx, fy - 30 * s], [fx + 14 * s, fy + 30]], '#ffd43b', 0); }
    } else if (kind === 'run') {
      const ph = t * Math.PI * 2, bob = 18 * Math.abs(Math.cos(ph)), hip = [470, FL - 400 - bob];
      const lean = 14 * Math.PI / 180, sh = [hip[0] + 250 * Math.sin(lean), hip[1] - 250 * Math.cos(lean)];
      const leg = (q, col) => { const th = 0.75 * Math.sin(q), kn = [hip[0] + 205 * Math.sin(th), hip[1] + 205 * Math.cos(th)];
        const bend = 0.25 + 1.25 * Math.max(0, Math.sin(q - 1.6)), sa = th - bend, ft = [kn[0] + 195 * Math.sin(sa), kn[1] + 195 * Math.cos(sa)];
        limb(p, [hip, kn, ft], col, 64, true); p.ell(ft[0] + 20, ft[1] + 8, 40, 20, shoe, 8); };
      const arm = (q, col, front) => { const a1 = -0.8 * Math.sin(q), el = [sh[0] + 140 * Math.sin(a1), sh[1] + 140 * Math.cos(a1)], a2 = a1 - 1.5, hd = [el[0] + 125 * Math.sin(a2), el[1] + 125 * Math.cos(a2)];
        limb(p, [sh, el, hd], col, 40, front); mitt(p, hd, front ? skin : mul(skin, [0.82, 0.82, 0.82])); };
      arm(ph + Math.PI, mul(shirt, [0.75, 0.75, 0.75]), false); leg(ph + Math.PI, mul(shorts, [0.75, 0.75, 0.75]));
      leg(ph, shorts); limb(p, [hip, sh], shirt, 120);
      head(p, [sh[0] + 34, sh[1] - 108], C, expr, o.blink, hair);
      arm(ph, shirt, true);
    }
  },
});

// ---------- monster (original: purple rock brute, three eyes, short horns) ----------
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
    p.arc(450, 470, 110, 40, 20, 160, 12);
    for (let i = 0; i < 5; i++) p.poly([[370 + i * 40, 482], [390 + i * 40, 522], [410 + i * 40, 482]], '#ffffff', 5);
  },
});
// text card (counters, labels)
export const txt = (s, o = {}) => ({
  key: 'tx|' + s + JSON.stringify(o), dw: o.w ?? 900, dh: o.h ?? 300, res: 0.9,
  draw: (p, g) => {
    const W = o.w ?? 900, H = o.h ?? 300; g.font = `${o.size ?? 200}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = o.stroke ?? 26; g.strokeStyle = INK; g.strokeText(s, W / 2, H / 2); g.fillStyle = o.col ?? '#ffffff'; g.fillText(s, W / 2, H / 2);
  },
});
export const fxX = () => ({ key: 'x', dw: 400, dh: 400, res: 0.8, draw: (p) => { p.line([[70, 70], [330, 330]], '#e2453c', 56); p.line([[330, 70], [70, 330]], '#e2453c', 56); } });
export const fxQ = () => txt('?', { w: 500, h: 700, size: 620, col: '#ffd43b', stroke: 34 });
export const fxBurstCard = (t, col = '#fff3b0') => ({ key: 'burst|' + Math.round(t * 30) + col, dw: 500, dh: 500, res: 0.7, draw: (p) => fxBurst(p, t, col, 14, 40, 240) });
export const fxPuffCard = (t) => ({ key: 'puff|' + Math.round(t * 30), dw: 300, dh: 300, res: 0.8, draw: (p) => fxPuff(p, t) });
export const fxStarsCard = (t) => ({ key: 'stars|' + Math.round((t % 1) * 24), dw: 420, dh: 210, res: 0.8, draw: (p) => fxStars(p, t % 1) });
export const fxCreakCard = (t) => ({ key: 'crk|' + Math.round(t * 20), dw: 400, dh: 400, res: 0.8, draw: (p) => fxCreak(p, t) });
export const fxSweat = () => ({ key: 'sw', dw: 200, dh: 200, res: 1, draw: (p) => { p.poly([[100, 30], [145, 120], [100, 165], [55, 120]], '#bfe6ff', 7); } });
export const fxTuft = () => ({ key: 'tuft', dw: 300, dh: 200, res: 1, draw: (p) => { p.ell(150, 100, 120, 60, '#1c1824', 9); for (let i = 0; i < 4; i++) p.arc(80 + i * 46, 140, 20, 16, 0, 180, 7); } });
export const fxShine = (t) => ({ key: 'shn|' + Math.round(t * 20), dw: 300, dh: 300, res: 0.8, draw: (p) => { const s = Math.sin(Math.min(1, t) * Math.PI); p.poly([[150, 150 - 120 * s], [162, 138], [150 + 120 * s, 150], [162, 162], [150, 150 + 120 * s], [138, 162], [150 - 120 * s, 150], [138, 138]], '#ffffff', 6); } });
export const fxSnow = () => ({ key: 'snow', dw: 60, dh: 60, res: 1, draw: (p) => p.ell(30, 30, 18, 18, '#ffffff', 4) });
export const fxZzz = () => txt('Z z z', { w: 600, h: 260, size: 160, col: '#bfe6ff', stroke: 20 });
export const fxCalendar = (day) => ({
  key: 'cal|' + day, dw: 400, dh: 460, res: 0.9,
  draw: (p, g) => { p.ol = 10; p.poly([[30, 40], [370, 40], [370, 430], [30, 430]], '#ffffff', 10); p.poly([[30, 40], [370, 40], [370, 140], [30, 140]], '#e2453c', 10);
    g.font = '200px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(String(day), 200, 300); },
});
export const fxText2 = (s, col = '#ffd43b') => txt(s, { col, w: 900, h: 300, size: 190 });
