// Shot plan for "O caderno proibido" — pure functions of the frame (30 fps, 2073 frames incl. 2 s tail).
import { person, O, bodyFront, txt, book, mic, paper, slip, stamp, boxCard, noCard, pirateHat, fxQ, fxBurstCard, fxPuffCard, fxStarsCard, fxSweat, fxZzz, scribble, openBook } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2073;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));
const pop = (f, a, d = 10) => back(prog(f, a, a + d));

export const LIGHTS = {
  school: { sky: '#fff4e0', ground: '#8a7a60', hemi: 1.15, sun: '#fff0d8', sunI: 1.6, az: 250, el: 45, fog: '#e8e2cf', fogNear: 30, fogFar: 90, shadowSize: 8 },
  hall: { sky: '#f0f4ff', ground: '#8a8a90', hemi: 1.2, sun: '#ffffff', sunI: 1.2, az: 0, el: 70, fog: '#e4e8ee', fogNear: 20, fogFar: 60, shadowSize: 8 },
  street: { sky: '#ffd8b0', ground: '#7a6a70', hemi: 1.1, sun: '#ffc890', sunI: 2.0, az: 220, el: 25, fog: '#ffd8b0', fogNear: 40, fogFar: 200, shadowSize: 14 },
  day: { sky: '#cfe6ff', ground: '#8a8a6a', hemi: 1.15, sun: '#fff6e0', sunI: 2.2, az: 40, el: 50, fog: '#d8ecff', fogNear: 40, fogFar: 200, shadowSize: 14 },
  dark: { sky: '#5a5a90', ground: '#0a0a18', hemi: 0.55, sun: '#fff0d0', sunI: 1.4, az: 20, el: 70, fog: '#0d0c18', fogNear: 20, fogFar: 60, shadowSize: 4 },
};
const camKeys = (keys, f) => {
  if (f <= keys[0][0]) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (f < b[0]) { const t = (b[5] ?? ss)((f - a[0]) / (b[0] - a[0])); return [f, lv(a[1], b[1], t), lv(a[2], b[2], t), lerp(a[3], b[3], t), lerp(a[4] ?? 0, b[4] ?? 0, t)]; }
  }
  return keys[keys.length - 1];
};
const blinkAt = (f, seed) => ((f + seed * 37) % 97) < 3;
const KIDS = new Set(['stuA', 'stuB', 'stuC', 'usA', 'usB', 'usC']);
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.006 * Math.sin(f * 0.11 + seed), roll = 0.012 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed) ? 1 : 0, ...o });
  return { id, k, o, x, y: y + dy, z, scale: KIDS.has(k) ? 0.85 : 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const HC = new Map(), scratch = new Pen(document.createElement('canvas').getContext('2d'));
const handOf = (k, o) => {
  const key = k + JSON.stringify(o); if (HC.has(key)) return HC.get(key);
  const out = {}; bodyFront(scratch, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(1), ...o, out }); HC.set(key, out); return out;
};
const cardPt = (a, cam, dx, dy, dz = 0.1) => {
  const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
  const X = (dx - 300) * 0.00225 * s, Y = (975 - dy) * 0.00225 * s;
  return [a.x + rx * X + fx * dz, a.y + Y, a.z + rz * X + fz * dz];
};
const hand = (a, cam, which = 'hand') => { const o = { ...a.o }; delete o.blink; const h = handOf(a.k, o)[which]; return cardPt(a, cam, h[0], h[1]); };
const T = (id, s, x, y, z, sc, o = {}) => ({ id, x, y, z, scale: sc, blob: false, fog: false, order: 5, ...txt(s, o) });
const C = (id, card, x, y, z, sc, extra = {}) => ({ id, x, y, z, scale: sc, blob: false, order: 4, ...card, ...extra });

const SHOTS = [
  { a: 0, b: 108, set: 'dark', light: 'dark' },        // 0 a notebook made schools panic
  { a: 109, b: 166, set: 'escola', light: 'school' },  // 1 and the students were to blame
  { a: 167, b: 339, set: 'dark', light: 'dark' },      // 2 the manga: a notebook that kills whoever is written in it
  { a: 340, b: 404, set: 'escola', light: 'school' },  // 3 creepy, but only fiction, right?
  { a: 405, b: 550, set: 'rua', light: 'street' },     // 4 2005, Shenyang, China
  { a: 551, b: 653, set: 'rua', light: 'street' },     // 5 students buying black notebooks
  { a: 654, b: 775, set: 'escola', light: 'school' },  // 6 what did they write? teachers' names
  { a: 776, b: 880, set: 'escola', light: 'school' },  // 7 a student told the newspaper
  { a: 881, b: 995, set: 'escola', light: 'school' },  // 8 schools banned the manga and the notebooks
  { a: 996, b: 1121, set: 'dark', light: 'dark' },     // 9 a newspaper: "poison"
  { a: 1122, b: 1274, set: 'rua', light: 'day' },      // 10 two years later, Beijing
  { a: 1275, b: 1458, set: 'escola', light: 'hall' },  // 11 the US: students suspended
  { a: 1459, b: 1647, set: 'dark', light: 'dark' },    // 12 the publisher: they were pirated
  { a: 1648, b: 1740, set: 'rua', light: 'day' },      // 13 not even sold officially there
  { a: 1741, b: 1937, set: 'escola', light: 'school' },// 14 the committee voted no, unanimously
  { a: 1938, b: N - 1, set: 'dark', light: 'dark' },   // 15 does banning solve it? comment
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [405, 1122, 1275];
const KICKS = [[960, 0.025], [1608, 0.04], [1700, 0.025], [1898, 0.03]];

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null;
  switch (si) {
    case 0: {
      keys = [[0, [0, 2.6, 2.6], [0, 0.8, 0], 40, 0], [108, [0.3, 1.8, 1.6], [0, 0.82, 0], 36, 0.03]];
      g.tint = '#e2453c'; g.tintAmt = 0.1 + 0.06 * Math.sin(f * 0.12); g.vig = 0.6;
      break;
    }
    case 1: { // the culprits: three students whistling innocently
      const a = P('a', 'stuA', -0.7, 0, 1.1, { expr: 'whistle', look: 1 }, f), b = P('b', 'stuB', 0, 0, 0.8, { expr: 'whistle', look: -1 }, f), c = P('c', 'stuC', 0.7, 0, 1.1, { expr: 'smile_closed' }, f);
      A.push(a, b, c);
      keys = [[109, [0, 1.5, 4.5], [0, 1.15, 0.8], 52, 0], [166, [0, 1.45, 4.3], [0, 1.15, 0.8], 50, 0.01]];
      break;
    }
    case 2: { // the manga: the notebook opens
      w.open = eo(prog(f, 218, 262));
      A.push(T('dn', 'DEATH NOTE', 0, 1.45, -0.45, 0.42 * pop(f, 170), { col: '#f6efe0', w: 1300, size: 220 }));
      if (f > 270) A.push(C('scr', scribble(prog(f, 270, 320)), 0.0, 0.87, 0.40, 0.4, { flat: { rx: -Math.PI / 2 }, fog: false }));
      keys = [[167, [0, 2.4, 2.2], [0, 1.2, 0], 40, 0], [262, [0, 2.3, 1.3], [0, 0.8, 0], 40, 0], [339, [0.15, 2.0, 0.9], [0.1, 0.8, 0], 38, 0.02]];
      g.vig = 0.55;
      break;
    }
    case 3: { // creepy... but just fiction, right?
      const a = P('a', 'stuA', 0, 0, 1.2, { expr: f < 386 ? 'smile' : 'grin', prop: [0, 0.75], look: 0.3 }, f);
      A.push(a);
      after = (cam) => { const h = hand(a, cam); A.push(C('bk', book(), h[0], h[1] - 0.15, h[2] + 0.05, 0.6)); };
      keys = [[340, [0.3, 1.4, 4.0], [0, 1.1, 1.2], 44, 0], [404, [0.25, 1.35, 3.5], [0, 1.1, 1.2], 42, 0.02]];
      break;
    }
    case 4: { // 2005, Shenyang, China: the fiction leaves the page
      w.rsky = '#ffb88a';
      A.push(T('y', '2005', 0, 5.4, -5, 0.9 * pop(f, 408), { col: '#ffd43b', w: 900, size: 260 }));
      if (f >= 444) A.push(T('c', 'SHENYANG, CHINA', 0, 4.4, -5, 0.85 * pop(f, 444), { col: '#ffffff', w: 1500, size: 190 }));
      keys = [[405, [0, 8, 9], [0, 5, -5], 50, 0], [499, [0, 4.5, 7], [0, 3.0, -6], 50, 0], [550, [-1.2, 1.8, 2.8], [-2.4, 1.3, -6], 48, 0.01]];
      break;
    }
    case 5: { // students start buying black notebooks
      w.rsky = '#ffb88a'; w.sold = Math.floor(prog(f, 570, 640) * 8);
      const q = [['a', 'stuA', -3.2], ['b', 'stuB', -2.2], ['c', 'stuC', -1.2]];
      q.forEach(([id, k, x], i) => { const a = P(id, k, x, 0.09, -3.9 + i * 0.25, { expr: 'grin', prop: [0, 0.8], look: -1 }, f); A.push(a); });
      after = (cam) => A.filter((a) => a.k && a.k.startsWith('stu')).forEach((a, i) => { if (f > 580 + i * 18) { const h = hand(a, cam); A.push(C('bk' + i, book(), h[0], h[1] - 0.12, h[2] + 0.05, 0.4)); } });
      keys = [[551, [0.4, 1.6, 2.4], [-2.2, 1.2, -5], 50, 0], [653, [0.0, 1.5, 2.0], [-2.2, 1.1, -5], 48, 0.01]];
      break;
    }
    case 6: { // they wrote the names of teachers they didn't like
      const tch = P('t', 'teacher', 0.8, 0, -3.3, { expr: f < 740 ? 'neutral' : 'shock', look: f < 740 ? 1 : -1 }, f);
      const a = P('b', 'stuB', -0.2, 0, 0.45, { expr: f < 700 ? 'grin' : 'whistle', prop: [0, 0.85] }, f);
      A.push(tch, a);
      after = (cam) => { const h = hand(a, cam); A.push(C('bk', openBook(prog(f, 690, 760)), h[0] - 0.3, h[1] - 0.16, h[2] + 0.12, 0.46)); };
      keys = [[654, [0.6, 1.6, 3.8], [0.2, 1.3, -1.0], 48, 0], [700, [-0.12, 1.3, 1.95], [-0.28, 1.0, 0.4], 40, 0, eo], [740, [-0.12, 1.35, 2.15], [-0.28, 1.05, 0.4], 42, 0], [775, [0.6, 1.7, 2.4], [0.7, 1.6, -3.0], 44, 0.02, eo]];
      break;
    }
    case 7: { // a student told the newspaper he did it when he got tired of studying
      const c = P('c', 'stuC', -0.35, 0, 1.2, { expr: f < 830 ? 'neutral' : 'dazed', look: 1 }, f);
      const r = P('r', 'reporter', 0.55, 0, 1.4, { expr: 'smile', prop: [0, 0.5], look: -1 }, f);
      A.push(c, r);
      after = (cam) => { const h = hand(r, cam); A.push(C('mic', mic(), h[0] - 0.05, h[1] - 0.25, h[2] + 0.05, 0.45)); if (f > 835) A.push(C('z', fxZzz(), -0.1, 1.85, 1.3, 0.32 * pop(f, 835))); };
      keys = [[776, [0.15, 1.5, 4.4], [0.12, 1.3, 1.3], 50, 0], [880, [0.15, 1.45, 4.2], [0.12, 1.3, 1.3], 48, 0.01]];
      break;
    }
    case 8: { // schools banned the manga and even the notebooks
      const pr = P('p', 'principal', 0, 0, 1.0, { expr: 'stern', look: 0 }, f);
      A.push(pr);
      A.push(C('box', boxCard(), 0.05, 0.05, 1.45, 1.0));
      for (let i = 0; i < 4; i++) { const t0 = 900 + i * 12, t = prog(f, t0, t0 + 14); if (f >= t0 && t < 1) A.push(C('fly' + i, book(), lerp(-1.6 + i * 1.0, 0.05, ei(t)), lerp(1.4, 0.6, ei(t)) + Math.sin(t * Math.PI) * 0.6, 1.6, 0.45, { roll: t * 4 })); }
      if (f >= 960) A.push(C('stp', stamp('PROIBIDO'), 0, 2.0, 1.6, 0.42 * pop(f, 960, 6), { fog: false, order: 6 }));
      keys = [[881, [0, 1.4, 4.4], [0, 1.2, 1.0], 46, 0], [995, [0, 1.5, 4.0], [0, 1.35, 1.0], 46, 0.02]];
      break;
    }
    case 9: { // a newspaper called it poison that creates wicked hearts
      w.darkBook = false;
      const t = eo(prog(f, 996, 1030));
      A.push(C('np', paper('VENENO!'), 0, lerp(0.6, 1.0, t), 0, lerp(0.2, 0.5, t), { roll: (1 - t) * 6, fog: false }));
      keys = [[996, [0, 1.4, 3.0], [0, 1.3, 0], 42, 0], [1121, [0, 1.45, 2.6], [0, 1.35, 0], 40, 0.02]];
      g.vig = 0.5;
      break;
    }
    case 10: { // two years later, Beijing took the stories away from schools
      w.removed = Math.floor(prog(f, 1170, 1260) * 18);
      A.push(T('y', '2007', 3.0, 4.2, -5.0, 0.6 * pop(f, 1125), { col: '#ffd43b', w: 900, size: 260 }));
      A.push(T('c', 'PEQUIM', 3.0, 3.45, -5.0, 0.45 * pop(f, 1150), { col: '#ffffff', w: 900, size: 200 }));
      const o = P('o', 'officer', 2.2, 0.09, -4.6, { expr: 'stern', prop: [0, 0.8], look: 1 }, f);
      A.push(o);
      after = (cam) => { const h = hand(o, cam); if (f > 1175) A.push(C('bk', book(), h[0], h[1] - 0.1, h[2] + 0.05, 0.42)); };
      keys = [[1122, [3.8, 2.6, 2.6], [3.0, 2.2, -6], 50, 0], [1274, [3.4, 1.9, 1.4], [2.8, 1.5, -6], 48, 0.01]];
      break;
    }
    case 11: { // the US: students suspended over lists inspired by the notebook
      const kids = [['u1', 'usA', 39.3, -1.0], ['u2', 'usB', 40.6, -2.2], ['u3', 'usC', 39.6, -3.6]];
      kids.forEach(([id, k, x, z], i) => A.push(P(id, k, x, 0, z, { expr: f > 1380 + i * 15 ? 'nervous' : 'neutral', look: i % 2 ? -1 : 1 }, f)));
      kids.forEach(([id, k, x, z], i) => { const t0 = 1380 + i * 15; if (f >= t0) A.push(C('sl' + i, slip(), x + 0.05, 1.75, z + 0.25, 0.35 * pop(f, t0, 8), { roll: 0.1 * (i - 1), fog: false })); });
      A.push(T('us', 'ESTADOS UNIDOS', 40, 2.9, -2.0, 0.42 * pop(f, 1309), { col: '#ffffff', w: 1500, size: 190 }));
      keys = [[1275, [40, 1.6, 4.0], [40, 1.4, -2], 46, 0], [1458, [40.2, 1.55, 2.6], [40, 1.4, -2], 46, 0.01]];
      break;
    }
    case 12: { // the publisher said the banned copies were pirated
      w.darkBook = false; w.stack = true;
      if (f >= 1608) A.push(C('stp', stamp('PIRATA'), 0, 1.4, 0.3, 0.36 * pop(f, 1608, 6), { fog: false, order: 6 }));
      if (f >= 1612) { const t = eo(prog(f, 1612, 1626)); A.push(C('hat', pirateHat(), 0, lerp(2.6, 1.42, t), 0.05, 0.3)); }
      if (f < 1608) A.push(T('q', '?', 0, 1.5, 0, 0.35 * pop(f, 1470), { col: '#ffd43b', w: 300, h: 400, size: 360 }));
      keys = [[1459, [0, 1.7, 2.6], [0, 1.1, 0], 40, 0], [1600, [0, 1.6, 2.0], [0, 1.2, 0], 40, 0.02], [1647, [0.1, 1.6, 2.2], [0, 1.25, 0], 40, -0.02]];
      g.vig = 0.5;
      break;
    }
    case 13: { // they banned a manga that wasn't even sold officially there
      if (f >= 1700) A.push(C('stp', stamp('NÃO OFICIAL'), 3.0, 1.25, -5.0, 0.7 * pop(f, 1700, 6), { fog: false, order: 6 }));
      keys = [[1648, [3.6, 1.7, 0.4], [3.0, 1.4, -6], 48, 0], [1740, [3.4, 1.6, -0.6], [3.0, 1.4, -6], 46, 0.01]];
      break;
    }
    case 14: { // a mother asked for a ban; the committee voted no, unanimously
      const mx = 80, vote = f >= 1866;
      const mom = P('m', 'mom', mx + 1.6, 0, 1.6, { expr: vote ? 'shock' : 'stern', prop: [0, 0.35], look: -1 }, f);
      A.push(mom);
      after = (cam) => { const h = hand(mom, cam); A.push(C('bk', book(), h[0], h[1] - 0.05, h[2] + 0.05, 0.4)); };
      const cms = ['cm1', 'cm2', 'cm3', 'cm4', 'cm5'];
      cms.forEach((k, i) => { const a = P('c' + i, k, mx - 2.0 + i * 1.0, 0, -2.75, vote ? { expr: 'stern', wave: 0.9 } : { expr: 'neutral', look: 1 }, f); A.push(a);
        if (vote) A.push(C('no' + i, noCard(), mx - 2.0 + i * 1.0 + 0.45, 2.1, -2.3, 0.75 * pop(f, 1866 + i * 3, 8), { fog: false })); });
      if (f >= 1898) A.push(T('un', 'UNANIMIDADE', mx, 3.05, -1.0, 0.5 * pop(f, 1898), { col: '#ffd43b', w: 1400, size: 200 }));
      keys = [[1741, [mx + 2.2, 1.6, 4.0], [mx + 1.4, 1.4, 1.0], 48, 0], [1850, [mx + 1.8, 1.7, 4.2], [mx + 0.8, 1.4, 0], 50, 0], [1866, [mx + 0.3, 1.6, 3.6], [mx - 0.1, 1.45, -2.6], 54, 0, eo], [1937, [mx + 0.2, 1.65, 3.4], [mx - 0.1, 1.55, -2.6], 54, 0.01]];
      break;
    }
    case 15: { // does banning solve it? Comment
      w.open = 1 - eo(prog(f, 1940, 1965));
      if (f >= 1951) A.push(C('q', fxQ(), 0, 1.05, -0.2, 0.42 * pop(f, 1951), { fog: false }));
      if (f >= 1999) A.push(T('cm', 'COMENTA AÍ', 0, 1.95, -0.2, 0.45 * pop(f, 1999), { col: '#ffffff', w: 1100, size: 190 }));
      keys = [[1938, [0, 2.2, 2.6], [0, 1.2, 0], 44, 0], [2072, [0, 2.1, 2.3], [0, 1.4, 0], 44, 0]];
      g.vig = 0.55; g.fade = prog(f, 2040, 2072);
      break;
    }
  }
  const k = camKeys(keys, f);
  let pos = k[1], look = k[2];
  let kick = 0; for (const [kf, amp] of KICKS) if (f >= kf && f < kf + 8) kick += amp * Math.sin((f - kf) * 2.2) * (1 - (f - kf) / 8);
  pos = [pos[0] + kick * 2 + 0.012 * Math.sin(f * 0.05), pos[1] + kick + 0.01 * Math.sin(f * 0.043 + 1), pos[2]];
  st.cam = { pos, look, fov: k[3], roll: k[4] + kick * 0.5 };
  if (after) after(pos);
  for (const fl of FLASHES) if (f >= fl && f < fl + 5) g.flash = Math.max(g.flash, 0.6 * (1 - (f - fl) / 5));
  st.center = [look[0], 0, look[2]];
  return st;
};
