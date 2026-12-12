// Shot plan for "O trem que derrubou a Chihiro" — pure functions of the frame (30 fps, 2008 frames).
import { person, tortoise, fxQ, fxStarsCard, fxBurstCard, fxPuffCard, fxSteam, fxTrophyCard, crow, fxSlash } from './cast.js';
import { dyn } from './world.js';

export const N = 2068;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));
const lin = (x) => x;

export const LIGHTS = {
  museum: { sky: '#6a5a90', ground: '#2a2030', hemi: 0.7, sun: '#fff0d0', sunI: 1.2, az: 30, el: 60, fog: '#1a1426', fogNear: 20, fogFar: 60, shadowSize: 6 },
  night: { sky: '#6a78c0', ground: '#2a2030', hemi: 0.9, sun: '#a8b8ff', sunI: 0.8, az: 60, el: 45, fog: '#2a2448', fogNear: 30, fogFar: 140, shadowSize: 25 },
  dusk: { sky: '#ffd0a8', ground: '#7a6070', hemi: 1.15, sun: '#ffb070', sunI: 2.4, az: 250, el: 14, fog: '#ffd2a8', fogNear: 60, fogFar: 380, shadowSize: 30 },
  day: { sky: '#cfe6ff', ground: '#8a8a6a', hemi: 1.15, sun: '#fff6e0', sunI: 2.3, az: 40, el: 50, fog: '#e0eefc', fogNear: 60, fogFar: 380, shadowSize: 30 },
  moon: { sky: '#5a6ab0', ground: '#1a1a30', hemi: 0.85, sun: '#c8d0ff', sunI: 1.2, az: 60, el: 40, fog: '#2a2a58', fogNear: 60, fogFar: 320, shadowSize: 30 },
  castle: { sky: '#ff9a6a', ground: '#2a1010', hemi: 0.8, sun: '#ffc080', sunI: 1.0, az: 20, el: 70, fog: '#2a0e14', fogNear: 15, fogFar: 90, bg: '#1a0a0e', shadowSize: 25 },
  dramatic: { sky: '#8a90d0', ground: '#2a2030', hemi: 0.75, sun: '#ffd8a0', sunI: 1.6, az: 200, el: 25, fog: '#3a3260', fogNear: 60, fogFar: 300, shadowSize: 30 },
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
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}, mask = false) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.006 * Math.sin(f * 0.11 + seed), roll = 0.012 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed) ? 1 : 0, ...o }, mask);
  const kid = O_KIDS.has(k);
  return { id, x, y: y + dy, z, scale: kid ? 0.82 : 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
const O_KIDS = new Set(['fanE', 'fanF']);

const SHOTS = [
  { a: 0, b: 143, set: 'museum', light: 'museum' },
  { a: 144, b: 216, set: 'street', light: 'night' },
  { a: 217, b: 370, set: 'street', light: 'night' },
  { a: 371, b: 405, set: 'street', light: 'night' },
  { a: 406, b: 504, set: 'street', light: 'night' },
  { a: 505, b: 594, set: 'street', light: 'night' },
  { a: 595, b: 670, set: 'rail', light: 'moon' },
  { a: 671, b: 800, set: 'reels', light: 'day' },
  { a: 801, b: 889, set: 'reels', light: 'day' },
  { a: 890, b: 950, set: 'reels', light: 'day' },
  { a: 951, b: 1097, set: 'race', light: 'day' },
  { a: 1098, b: 1185, set: 'race', light: 'day' },
  { a: 1186, b: 1276, set: 'reels', light: 'day' },
  { a: 1277, b: 1398, set: 'reels', light: 'day' },
  { a: 1399, b: 1512, set: 'reels', light: 'dusk' },
  { a: 1513, b: 1786, set: 'castle', light: 'castle' },
  { a: 1787, b: 1869, set: 'reels', light: 'dramatic' },
  { a: 1870, b: N - 1, set: 'reels', light: 'dramatic' },
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [371, 595, 1513];
const KICKS = [[100, 0.03], [376, 0.05], [1290, 0.04], [1688, 0.03], [1728, 0.03], [1758, 0.03], [1830, 0.04]];

// articulated train on the reel track: ground (z 64 -> 4) then the ramp (to the top edge). s = distance from the start.
const pathPt = (s) => {
  const r = dyn.ramp, G = 60, L = r.L;
  if (s <= G) return [0, 0, 64 - s];
  const k = Math.min(1, (s - G) / L); return [0, lerp(r.RS[1], r.RE[1], k), lerp(r.RS[2], r.RE[2], k)];
};
const SHEAD_TOP = () => 60 + dyn.ramp.L - 0.2;
const carPose = (sFront, sBack, frontOff) => { // frontOff: distance from front axle to the car origin (towards the back)
  const A = pathPt(sFront), B = pathPt(sBack), d = [A[0] - B[0], A[1] - B[1], A[2] - B[2]], n = Math.hypot(...d);
  const u = d.map((x) => x / n);
  return [A[0] - u[0] * frontOff, A[1] - u[1] * frontOff, A[2] - u[2] * frontOff, -Math.asin(u[1])];
};
const trainPose = (sHead) => ({ s: sHead, loco: carPose(sHead - 1.0, sHead - 4.1, 1.7), cars: [carPose(sHead - 6.1, sHead - 8.5, 1.2)] });
const locoPoint = (pose, h, d) => { const q = pose.loco, a = -q[3]; return [0, q[1] + h * Math.cos(a) + d * Math.sin(a), q[2] + h * Math.sin(a) - d * Math.cos(a)]; };
const zToS = (z) => 64 - (z - 2.7);

// train on the reel-mountain ramp: u = 0 (bottom) .. UTOP (front reaches the top edge); [x, y, z, ry, pitch]
const UTOP = 0.87;
const rampPos = (u) => { const r = dyn.ramp; return [0, lerp(r.RS[1], r.RE[1], u), lerp(r.RS[2], r.RE[2], u), Math.PI, u > 0 ? -r.ang : 0]; };
// a point on the train (local height h, forward d) in world space when parked on the ramp
const onTrain = (p, h, d) => { const a = dyn.ramp.ang; return [0, p[1] + h * Math.cos(a) + d * Math.sin(a), p[2] + h * Math.sin(a) - d * Math.cos(a)]; };

const FW = ['#ffd43b', '#ff6a8a', '#6ad0ff', '#a6ff7a'];
const fireworks = (A, f, f0, p) => {
  for (let i = 0; i < 4; i++) {
    const per = 36, t = ((f - f0) / per + i * 0.27) % 1, n = Math.floor((f - f0) / per + i * 0.27);
    const a = i * 1.7 + n * 0.9;
    A.push({ id: 'fw' + i, x: Math.cos(a) * 6, y: p[1] + 6 + i * 1.2 + (n % 2) * 1.5, z: -20 + Math.sin(a) * 3, scale: 3 + 2 * (i % 2), blob: false, fog: false, ...fxBurstCard(t, FW[(i + n) % 4]) });
  }
};
export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys;
  switch (si) {
    case 0: { // hook: the record in its case cracks
      w.crack = eo(prog(f, 92, 135));
      keys = [[0, [1.8, 2.3, 6.4], [0, 1.95, 0], 36, 0], [100, [0.7, 2.3, 3.2], [0, 2.25, 0], 30, 0.02], [143, [0.4, 2.3, 2.6], [0, 2.3, 0], 28, -0.02]];
      st.center = [0, 0, 0];
      break;
    }
    case 1: { // a pandemic world: masked people walking under the street lights
      const t = prog(f, 144, 216);
      A.push(P('a', 'elThunder', -8.2, 0.1, lerp(-2, 2, t), { mode: 'stroll', phase: f / 16, expr: 'neutral' }, f, {}, true));
      A.push(P('c', 'oni2', -7.4, 0.1, lerp(-6, -2.5, t), { mode: 'stroll', phase: f / 16 + 0.4, expr: 'neutral' }, f, {}, true));
      A.push(P('d', 'elPetal', -9.0, 0.1, lerp(-9, -5.5, t), { mode: 'stroll', phase: f / 15 + 0.2, expr: 'neutral' }, f, {}, true));
      keys = [[144, [-3.6, 1.6, 6.5], [-8.4, 1.6, -2], 40, 0], [216, [-3.8, 1.7, 5.2], [-8.4, 1.6, -3], 40, 0.01]];
      st.center = [-6, 0, -4];
      break;
    }
    case 2: { // Japan, October 2020: the cinema lights up, masked fans gather
      w.board = ['', ''];
      const g2 = eo(prog(f, 240, 330));
      A.push(P('a', 'elThunder', -8.6, 0.1, -3.0, { expr: f < 320 ? 'neutral' : 'grin', look: -1 }, f, {}, true));
      A.push(P('c', 'oni2', -7.6, 0.1, -4.6, { expr: 'smile', look: -1 }, f, {}, true));
      A.push(P('e', 'fanE', -9.2, 0.1, -6.0, { expr: f < 300 ? 'neutral' : 'grin', look: -1 }, f, {}, true));
      A.push(P('d', 'elPetal', -7.8, 0.1, -8.2, { expr: 'smile_closed' }, f, {}, true));
      A.push(P('el', 'elWater', -9.6, 0.1, -10.4, { expr: 'neutral', look: 1 }, f));
      { const ct = prog(f, 230, 330); A.push({ id: 'crow', x: lerp(-6, 6, ct), y: 8.5 + Math.sin(f * 0.1) * 0.4, z: lerp(0, -14, ct), scale: 2.4, blob: false, ...crow(f / 10) }); }
      keys = [[217, [2, 14, 18], [-10, 4, -6], 44, 0], [300, [0.5, 3.2, 8], [-11, 4.5, -6], 44, 0.01], [370, [-1.5, 2.8, 4.5], [-11, 4.6, -6], 42, 0]];
      st.center = [-8, 0, -6];
      break;
    }
    case 3: { // "Trem Infinito": the train bursts out of the cinema doors
      w.board = ['', ''];
      const t = eo(prog(f, 371, 400));
      w.streetTrain = [lerp(-16, -1, t), 0, -6, Math.PI / 2, 0];
      A.push({ id: 'steam', x: lerp(-14, 0, t), y: 2.4, z: -5.6, scale: 2.6, blob: false, ...fxSteam(prog(f, 371, 405), 1) });
      keys = [[371, [6, 1.6, 4], [-6, 2.2, -6], 46, -0.04], [405, [6.5, 1.8, 3.2], [-2, 2.2, -6], 48, 0.03, eo]];
      st.center = [-4, 0, -6];
      break;
    }
    case 4: { // the queue and the ticket counter
      const n = Math.round(3000000 * ei(prog(f, 432, 494)) / 1000) * 1000;
      w.board = [n.toLocaleString('pt-BR'), 'INGRESSOS EM 3 DIAS'];
      const fans = [['q1', 'oni1', -7.6, -2], ['q2', 'elWater', -9.4, -4.0], ['q3', 'fanE', -7.5, -6.0], ['q4', 'elThunder', -9.3, -8.0], ['q5', 'oni3', -7.6, -10.0], ['q6', 'elPetal', -9.4, -12.0], ['q7', 'elSun', -7.7, -14.0]];
      fans.forEach(([id, k, x, z], i) => A.push(P(id, k, x, 0.1, z, { expr: (i + Math.floor(f / 40)) % 3 ? 'smile' : 'grin', look: 1 }, f, {}, true)));
      keys = [[406, [-4.6, 1.8, 4.5], [-8.6, 1.6, -4], 42, 0], [440, [-4.0, 3.2, 4.0], [-8.4, 4.4, -12], 46, 0], [504, [-4.4, 4.2, 3.0], [-8.0, 6.3, -17], 46, 0.01]];
      st.center = [-4, 0, -8];
      break;
    }
    case 5: { // 10 billion yen in 10 days
      const n = Math.round(10 * eo(prog(f, 535, 585)));
      w.board = [`¥ ${n} BI`, 'EM 10 DIAS'];
      const cheer = f > 585;
      A.push(P('q1', 'elSun', -8.4, 0.1, -9.2, { expr: cheer ? 'laugh' : 'grin', wave: cheer ? 0.5 + 0.5 * Math.sin(f * 0.4) : undefined }, f, {}, true));
      A.push(P('q2', 'elStripe', -7.2, 0.1, -10.2, { expr: cheer ? 'laugh' : 'smile', wave: cheer ? 0.5 + 0.5 * Math.sin(f * 0.45 + 1) : undefined }, f));
      A.push(P('q3', 'fanE', -9.0, 0.1, -10.8, { expr: 'grin' }, f, {}, true));
      keys = [[505, [-4.4, 3.8, 6], [-7.8, 5.2, -16], 50, 0], [594, [-5.2, 5.2, 0.5], [-8.0, 6.3, -17], 48, -0.02]];
      st.center = [2, 0, -12];
      break;
    }
    case 6: { // nobody that fast: the train flies through the countryside
      const z = lerp(50, -84, prog(f, 595, 670));
      w.railTrain = [0, 0, z, Math.PI, 0];
      if (z > -70) A.push({ id: 'steam', x: 0, y: 3.2, z: z + 1.5, scale: 2.2, blob: false, ...fxSteam((f % 12) / 12, Math.floor(f / 12)) });
      keys = [[595, [5.5, 1.3, z + 6], [0, 1.8, z - 4], 50, 0.03], [670, [5.0, 1.6, z + 9], [0, 1.8, z - 2], 54, -0.03]];
      st.cam0 = (ff) => { const zz = lerp(50, -84, prog(ff, 595, 670)), cz = Math.max(zz, -50); return [[5.4 + 1.5 * prog(ff, 640, 670), 1.3 + 0.8 * prog(ff, 595, 670), cz + 7], [0, 1.8 + 0.6 * prog(ff, 640, 670), Math.max(zz - 3, -66)]]; };
      st.center = [0, 0, z];
      break;
    }
    case 7: { // the giant: a mountain of film reels, the golden one on top with the crown
      w.reelPose = trainPose(zToS(lerp(40, 12, eo(prog(f, 671, 760)))));
      { const a = f * 0.03; A.push({ id: 'crow', x: Math.cos(a) * 7, y: 10 + Math.sin(f * 0.07), z: -20 + Math.sin(a) * 5, scale: 2.6, blob: false, ...crow(f / 10) }); }
      keys = [[671, [6, 1.2, 16], [0, 2, -12], 46, 0], [760, [9, 4, 8], [0, 5, -20], 44, 0.02], [800, [5, 9, -6], [0, 6.4, -20], 38, 0]];
      st.center = [0, 0, -14];
      break;
    }
    case 8: { // award winner, and it even sank a giant ship
      w.reelPose = trainPose(zToS(12));
      w.sink = ei(prog(f, 845, 885));
      keys = [[801, [-4.6, 3.0, 8.2], [-7.5, 2.4, 3], 38, 0], [822, [-4.8, 2.9, 7.7], [-7.5, 2.4, 3], 36, 0.01], [830, [-4.5, 3.4, -2], [-9, 0.8, -10.5], 40, 0.01, eo], [889, [-5.6, 2.8, -3.6], [-9, 0.6, -10.5], 38, -0.02]];
      st.center = [-6, 0, -12];
      break;
    }
    case 9: { // looked impossible: the hunter looks up at the mountain
      w.reelPose = trainPose(zToS(12));
      A.push(P('h', 'hunter', 2.4, 0, 3.5, { expr: f < 915 ? 'neutral' : 'nervous', look: -0.5 }, f));
      keys = [[890, [3.4, 1.0, 9.4], [1.0, 4.2, -20], 48, 0.04], [950, [3.3, 0.9, 8.8], [1.0, 5.0, -20], 46, 0.06]];
      st.center = [0, 0, -4];
      break;
    }
    case 10: { // the patient champion: 253 days
      const tz = lerp(4, -2, prog(f, 951, 1097));
      A.push({ id: 'tort', x: -2.6, y: 0.02, z: tz, scale: 1.3, blob: true, blobW: 1.6, ...tortoise({ step: f / 24, blink: blinkAt(f, 2) ? 1 : 0, expr: 'proud' }) });
      keys = [[951, [6.5, 2.6, tz + 1.5], [-2.6, 0.9, tz], 40, 0], [1072, [7.0, 3.0, tz], [-2.6, 1.0, tz - 0.5], 40, 0.01], [1097, [10.5, 4.4, -16.2], [-1.5, 3.8, -16.4], 48, 0, eo]];
      st.center = [0, 0, -10];
      break;
    }
    case 11: { // 59: the train blasts past to the finish line
      const tz = lerp(-1.9, -2.4, prog(f, 1098, 1185));
      A.push({ id: 'tort', x: -2.6, y: 0.02, z: tz, scale: 1.3, blob: true, blobW: 1.6, ...tortoise({ step: f / 30, expr: f > 1125 ? 'shock' : 'proud' }) });
      const tt = eo(prog(f, 1108, 1150));
      w.raceTrain = [2.6, 0, lerp(30, -21, tt), Math.PI, 0];
      keys = [[1098, [11.0, 4.2, -16.0], [-1.0, 3.6, -16.4], 50, 0], [1185, [10.6, 4.0, -16.4], [-1.0, 3.6, -16.6], 48, 0.02]];
      st.center = [0, 0, -20];
      break;
    }
    case 12: { // after 73 days: the train climbs the mountain
      const u = ss(prog(f, 1192, 1268));
      const p = rampPos(u);
      w.reelPose = trainPose(lerp(60.2, SHEAD_TOP(), u));
      const ch = f > 1196; for (const [id, k, x, z] of [['h1', 'elThunder', 3.6, 8.6], ['h2', 'elWater', 5.4, 7.2], ['h3', 'elSun', 3.4, 5.6]]) A.push(P(id, k, x, 0, z, { expr: ch ? 'grin' : 'neutral', look: -1, wave: ch ? 0.5 + 0.5 * Math.sin(f * 0.35 + x) : undefined }, f));
      keys = [[1186, [5.4, 1.7, 14.8], [2.2, 1.9, 3], 46, 0], [1214, [5.8, 1.9, 14.4], [2.0, 2.4, 2], 46, 0.02], [1248, [15, 5.5, -2], [0, 3.8, -8], 46, 0.02, eo], [1276, [12, 8, -8], [0, 5.8, -14], 44, 0]];
      st.center = [0, 0, -10];
      break;
    }
    case 13: { // the crown jumps onto the train: Nº 1 in Japan
      const p = rampPos(UTOP);
      w.reelPose = trainPose(SHEAD_TOP()); const CR = locoPoint(w.reelPose, 2.45, 1.4);
      const j = prog(f, 1282, 1302);
      const from = [0, dyn.top + 0.8, -20], to = CR;
      w.crownScale = lerp(2.2, 0.85, j);
      w.crownAt = j <= 0 ? from : [lerp(from[0], to[0], j), lerp(from[1], to[1], j) + Math.sin(j * Math.PI) * 2.2, lerp(from[2], to[2], j)];
      if (f > 1300) fireworks(A, f, 1300, p);
      if (f >= 1280 && f < 1300) A.push({ id: 'slash', x: 0, y: p[1] + 1.2, z: p[2] + 1.0, scale: 2.4, blob: false, fog: false, ...fxSlash(prog(f, 1280, 1300)) });
      keys = [[1277, [6, 8.2, -4], [0, 6.8, -17], 40, 0], [1330, [3.5, 7.6, -9], [0, 7.4, -16], 36, 0.02], [1398, [-4, 9, -6], [0, 7.6, -16.5], 40, -0.02]];
      st.center = [0, 0, -16];
      break;
    }
    case 14: { // months later: the first past 40 billion
      const p = rampPos(UTOP);
      w.reelPose = trainPose(SHEAD_TOP()); const CR = locoPoint(w.reelPose, 2.45, 1.4);
      w.crownAt = CR; w.crownScale = 0.85;
      w.board2 = true; fireworks(A, f, 1399, p);
      keys = [[1399, [-4, 6.5, 9], [5, 8, -15], 48, 0], [1512, [-3.5, 6.2, 7.5], [6, 8.4, -15], 46, 0.02]];
      st.center = [0, 0, -14];
      break;
    }
    case 15: { // the infinite castle: records flying out
      dyn.demonPlats.forEach(([x, y, z], i) => A.push(P('oni' + i, ['oni1', 'oni2', 'oni3', 'oni4'][i], x, y, z, { expr: f > 1700 ? 'grin' : 'stern', look: x > 0 ? -1 : 1 }, f, { color: '#ffd8c8', scale: 1.7 })));
      A.push(P('h', 'hunter', 0, 2.8, -16, { expr: f < 1594 ? 'neutral' : f < 1688 ? 'shock' : 'grin', look: Math.sin(f * 0.05) }, f));
      for (const [k0, kind, x, y] of [[1688, 'star', -1.5, 6.0], [1728, 'speed', 1.5, 6.0], [1758, 'star', 0, 7.2]]) if (f >= k0) {
        const t = prog(f, k0, k0 + 24);
        A.push({ id: 'tr' + k0, x, y: y - 0.6 * (1 - back(t)), z: -15.2, scale: 1.1 * back(t) + 0.01, blob: false, fog: false, ...fxTrophyCard(kind) });
        if (t < 1) A.push({ id: 'b' + k0, x, y: y - 0.3, z: -15.4, scale: 1.6, blob: false, fog: false, ...fxBurstCard(t, '#ffd43b') });
      }
      keys = [[1513, [0, 3.0, 8], [0, 8, -26], 50, 0], [1560, [1.0, 5.5, 0], [0, 9, -26], 50, 0.03], [1594, [0.6, 5.2, -5.5], [0, 7.0, -24], 52, 0], [1680, [-0.6, 5.4, -5], [0, 7.4, -24], 52, -0.02], [1786, [0, 6.0, -3], [0, 7.6, -22], 52, 0]];
      st.center = [0, 0, -20];
      break;
    }
    case 16: { // but in Japan, it couldn't pass the train: the castle's trophy rises, stalls, sinks
      const p = rampPos(UTOP);
      w.reelPose = trainPose(SHEAD_TOP()); const CR = locoPoint(w.reelPose, 2.45, 1.4);
      w.crownAt = CR; w.crownScale = 0.85;
      const up = eo(prog(f, 1792, 1826)), down = ei(prog(f, 1836, 1866));
      A.push({ id: 'ctr', x: 3.2, y: lerp(-2, p[1] + 0.9, up) - down * 3, z: p[2] + 1.0, scale: 1.4, roll: Math.sin(f * 0.3) * 0.1 * (1 - down) + down * 0.6, blob: false, ...fxTrophyCard('star') });
      keys = [[1787, [5.5, p[1] + 2.4, p[2] + 9], [1.6, p[1] + 1.8, p[2]], 40, 0], [1869, [4.8, p[1] + 2.2, p[2] + 7.5], [1.4, p[1] + 2.0, p[2]], 38, 0.02]];
      st.center = [0, 0, -14];
      break;
    }
    case 17: { // outro: the train keeps the crown; will anyone beat it?
      const p = rampPos(UTOP);
      w.reelPose = trainPose(SHEAD_TOP()); const CR = locoPoint(w.reelPose, 2.45, 1.4);
      w.crownAt = CR; w.crownScale = 0.85;
      { const ct = prog(f, 1900, 2007); A.push({ id: 'crow', x: lerp(-6, 8, ct), y: p[1] + 5 + Math.sin(f * 0.1) * 0.3, z: p[2] - 2, scale: 2.2, blob: false, ...crow(f / 10) }); }
      if (f >= 1880) A.push({ id: 'q', x: 3.0, y: p[1] + 2.2 + 0.06 * Math.sin(f * 0.12), z: p[2] + 3.0, scale: 1.4 * back(prog(f, 1880, 1895)) + 0.01, blob: false, fog: false, ...fxQ() });
      keys = [[1870, [5, p[1] + 2.2, p[2] + 8], [1.2, p[1] + 2.0, p[2]], 40, 0], [N - 1, [8, p[1] + 5, p[2] + 16], [1.2, p[1] + 2.2, p[2]], 44, 0]];
      st.center = [0, 0, -14];
      break;
    }
  }
  const k = st.cam0 ? [0, ...st.cam0(f), (keys ? camKeys(keys, f)[3] : 50), 0] : camKeys(keys, f);
  const pos = k[1].slice(), look = k[2].slice();
  pos[0] += 0.015 * Math.sin(f * 0.013); pos[1] += 0.01 * Math.sin(f * 0.017 + 1);
  let roll = k[4] ?? 0;
  for (const [kf, s] of KICKS) if (f >= kf && f < kf + 10) { const e = s * Math.exp(-(f - kf) / 3) * Math.sin((f - kf) * 2.4); pos[1] += e; roll += e * 0.6; }
  st.cam = { pos, look, fov: k[3], roll };
  for (const fl of FLASHES) if (f >= fl && f < fl + 6) g.flash = Math.max(g.flash, 0.7 * (1 - (f - fl) / 6));
  return st;
};
