// Shot plan for "O episódio proibido" — all pure functions of the frame (30 fps, 2179 frames).
import { person, critter, fxBolt, fxQ, fxStarsCard, fxRingCard, fxBurstCard, fxPuffCard } from './cast.js';

export const N = 2179;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));
const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const toHex = (v) => '#' + v.map((x) => Math.round(cl(x, 0, 255)).toString(16).padStart(2, '0')).join('');
const mixc = (a, b, t) => toHex(lv(hex(a), hex(b), t));

// light presets
export const LIGHTS = {
  roomNight: { sky: '#6a78b0', ground: '#3a2c30', hemi: 1.0, sun: '#a8b8ff', sunI: 0.35, az: -60, el: 50, fog: '#141a2c', fogNear: 40, fogFar: 90, shadowSize: 5 },
  dusk: { sky: '#ffd0a8', ground: '#7a6070', hemi: 1.15, sun: '#ffb070', sunI: 2.4, az: 230, el: 14, fog: '#f3b48e', fogNear: 60, fogFar: 420, shadowSize: 30 },
  evening: { sky: '#b89ad0', ground: '#4a3a5a', hemi: 0.95, sun: '#ff9a7a', sunI: 1.2, az: 230, el: 8, fog: '#8a78b0', fogNear: 60, fogFar: 400, shadowSize: 30 },
  night: { sky: '#5a6aa8', ground: '#1a1a2a', hemi: 0.75, sun: '#9ab0ff', sunI: 0.7, az: 40, el: 45, fog: '#151d3c', fogNear: 30, fogFar: 230, shadowSize: 30 },
  digital: { sky: '#7a8aff', ground: '#141440', hemi: 1.0, sun: '#d0e0ff', sunI: 1.3, az: 30, el: 50, fog: '#0b1030', fogNear: 14, fogFar: 80, bg: '#070b24', shadowSize: 8 },
  digiDark: { sky: '#3a3a80', ground: '#08081a', hemi: 0.45, sun: '#b0c8ff', sunI: 0.5, az: 10, el: 70, fog: '#05071a', fogNear: 5, fogFar: 32, bg: '#04061a', shadowSize: 6 },
  archive: { sky: '#e8eef4', ground: '#8a7a6a', hemi: 1.15, sun: '#fff3d8', sunI: 1.3, az: 60, el: 60, fog: '#b8c2c6', fogNear: 20, fogFar: 60, shadowSize: 5 },
  doll: { sky: '#6a78b0', ground: '#2a2030', hemi: 0.9, sun: '#b8c0ff', sunI: 0.6, az: -30, el: 60, fog: '#141024', fogNear: 30, fogFar: 90, bg: '#141024', shadowSize: 18 },
};

// camera keys: [frame, pos, look, fov, roll]
const camKeys = (keys, f) => {
  if (f <= keys[0][0]) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (f < b[0]) { const t = (b[5] ?? ss)((f - a[0]) / (b[0] - a[0])); return [f, lv(a[1], b[1], t), lv(a[2], b[2], t), lerp(a[3], b[3], t), lerp(a[4] ?? 0, b[4] ?? 0, t)]; }
  }
  return keys[keys.length - 1];
};

const blinkAt = (f, seed) => ((f + seed * 37) % 97) < 3;
const idle = (f, seed, a = 1) => ({ dy: 0.006 * a * Math.sin(f * 0.11 + seed), roll: 0.012 * a * Math.sin(f * 0.07 + seed * 2) });

// a sitting/standing person card
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const i = idle(f, seed, extra.idleA ?? 1);
  const spec = person(k, { blink: blinkAt(f, seed) ? 1 : 0, ...o });
  const kid = ['kenta','yumi','kidA','kidB','kidC','kidD'].includes(k);
  return { id, x, y: y + i.dy, z, scale: kid ? 0.85 : 1, roll: (extra.roll ?? 0) + i.roll, blob: extra.blob ?? true, blobY: y, ...spec, ...extra, key: spec.key };
};

// ---------------- shots ----------------
const SHOTS = [
  { a: 0, b: 124, set: 'room', light: 'roomNight' },
  { a: 125, b: 164, set: 'street', light: 'night' },
  { a: 165, b: 266, set: 'street', light: 'dusk' },
  { a: 267, b: 325, set: 'street', light: 'dusk' },
  { a: 326, b: 463, set: 'street', light: 'evening' },
  { a: 464, b: 610, set: 'digital', light: 'digital' },
  { a: 611, b: 650, set: 'room', light: 'roomNight' },
  { a: 651, b: 713, set: 'room', light: 'roomNight' },
  { a: 714, b: 817, set: 'digital', light: 'digital' },
  { a: 818, b: 862, set: 'room', light: 'roomNight' },
  { a: 863, b: 987, set: 'room', light: 'roomNight' },
  { a: 988, b: 1256, set: 'doll', light: 'doll' },
  { a: 1257, b: 1336, set: 'street', light: 'night' },
  { a: 1337, b: 1398, set: 'street', light: 'night' },
  { a: 1399, b: 1671, set: 'street', light: 'night' },
  { a: 1672, b: 1905, set: 'archive', light: 'archive' },
  { a: 1906, b: 2015, set: 'digital', light: 'digiDark' },
  { a: 2016, b: N - 1, set: 'digital', light: 'digiDark' },
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [464, 714, 1672];
// impacts: [frame, strength]
const KICKS = [[100, 0.025], [790, 0.05], [1176, 0.03], [1856, 0.03], [1872, 0.04], [2068, 0.05]];

// soft red/blue wash for the "piscar" beat: slow, low amplitude, luminance balanced (no strobing in our own video)
const washHue = (f) => 0.5 + 0.5 * Math.cos(Math.PI * (f - 864) / 12); // 1 = red, 0 = blue
const washAmt = (f) => cl((f - 840) / 24) * (1 - cl((f - 935) / 40)) * 0.32;
const RED = '#ff6a78', BLUE = '#6a8cff';

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys;
  switch (si) {
    case 0: { // hook: Kenta close, TV light washing slowly
      const h = 0.5 + 0.5 * Math.sin(f * 0.07);
      const tc = mixc('#ff8a8a', '#8aa8ff', h);
      w.screen = { mode: 'tint', col: tc, light: tc, lightI: 3.2 }; w.clock = [18, 51]; w.lamp = 0.4;
      A.push(P('kenta', 'kenta', 0, 0.1, 0.3, { mode: 'sit', expr: f < 92 ? 'nervous' : 'shock', look: 0 }, f, { color: mixc('#ffffff', tc, 0.25) }));
      keys = [[0, [0.08, 0.85, -1.05], [0, 0.84, 0.3], 38, 0], [124, [0.0, 0.84, -0.6], [0, 0.86, 0.3], 34, 0.02]];
      st.center = [0, 0, 0];
      break;
    }
    case 1: { // ambulance passes at night
      w.windows = 1; w.winCol = '#ffd890';
      const t = prog(f, 125, 164);
      w.amb = [[-2.2, lerp(-34, 14, t), 0]];
      keys = [[125, [1.6, 0.8, 8], [-2.2, 1.3, -34], 48, -0.02], [164, [1.5, 0.85, 7.6], [-2.2, 1.3, 14], 48, 0.03, (x) => x]];
      st.center = [0, 0, 0];
      break;
    }
    case 2: { // Japan, dusk: crane down, kids walk home
      w.windows = 0; w.streetClock = [18, 25];
      const t = prog(f, 165, 266);
      const wz = lerp(-4, 4, t);
      A.push(P('kenta', 'kenta', 4.6, 0.1, wz, { mode: 'stroll', phase: f / 18, expr: 'grin' }, f));
      A.push(P('yumi', 'yumi', 5.3, 0.1, wz - 0.8, { mode: 'stroll', phase: f / 18 + 0.3, expr: 'smile' }, f));
      keys = [[165, [0.5, 26, 34], [0, 10, -60], 42, 0], [240, [1.2, 2.4, 14], [3.5, 1.8, -4], 42, 0.01], [266, [1.0, 2.2, 13], [3.8, 1.6, -2], 42, 0.0]];
      st.center = [0, 0, -10];
      break;
    }
    case 3: { // street clock insert 6:30
      const mm = f < 284 ? 29 : 30 - 0.6 * Math.exp(-(f - 284) / 2) * Math.cos((f - 284) * 1.4);
      w.streetClock = [18, mm];
      keys = [[267, [-4.35, 3.62, 10.0], [-4.8, 3.7, 8.1], 30, 0.03], [325, [-4.45, 3.66, 9.3], [-4.8, 3.7, 8.1], 30, -0.01]];
      st.center = [-4, 0, 6];
      break;
    }
    case 4: { // TVs switching on, house by house
      w.windows = prog(f, 360, 444); w.winCol = '#8fc8ff';
      keys = [[326, [0.6, 4.2, 22], [-1, 3.2, -40], 46, 0], [430, [0.2, 3.6, 2], [-2.5, 3.0, -40], 46, 0.01], [463, [-2.0, 3.2, -6], [-7.6, 3.0, -20], 42, 0]];
      st.center = [0, 0, -10];
      break;
    }
    case 5: { // digital world, Prisma intro
      const spin = back(prog(f, 528, 550)) * Math.PI * 2;
      w.prisma = { x: 0, y: 1.5, z: 0, ry: 0.4 + spin + Math.sin(f * 0.03) * 0.2 };
      keys = [[464, [3.4, 2.0, 5.8], [0, 1.4, 0], 40, 0], [540, [-1.4, 1.7, 4.0], [0, 1.45, 0], 38, 0.02], [610, [0.5, 5.5, 13], [0, 2.4, -4], 46, 0]];
      st.center = [0, 0, 0];
      break;
    }
    case 6: { // living room, all normal
      w.screen = { mode: 'show' }; w.clock = [18, 50]; w.lamp = 1.0;
      A.push(P('kenta', 'kenta', -0.55, 0.1, 0.35, { mode: 'sit', expr: 'grin' }, f));
      A.push(P('yumi', 'yumi', 0.55, 0.1, 0.35, { mode: 'sit', expr: 'smile' }, f));
      A.push(P('mom', 'mom', 1.5, 0.1, 1.5, { mode: 'sit', expr: 'smile_closed' }, f));
      keys = [[611, [0.9, 1.55, -2.05], [-0.05, 0.7, 1.0], 58, 0], [650, [0.75, 1.45, -1.85], [-0.05, 0.7, 1.0], 56, 0]];
      break;
    }
    case 7: { // the clock: 6:51
      w.screen = { mode: 'show' }; w.lamp = 1.0;
      const mm = f < 672 ? 50 : 51 - 0.6 * Math.exp(-(f - 672) / 2) * Math.cos((f - 672) * 1.4);
      w.clock = [18, mm];
      keys = [[651, [-1.3, 1.78, -1.4], [-1.5, 1.85, -2.53], 40, 0], [713, [-1.44, 1.84, -2.0], [-1.5, 1.85, -2.53], 36, 0.04]];
      break;
    }
    case 8: { // the critter's shock
      const ch = prog(f, 714, 772), fire = prog(f, 772, 788);
      w.prisma = { show: false };
      A.push({ id: 'crit', x: -0.8, y: 0, z: 0.5, scale: 0.7, blob: true, ...critter({ expr: f < 740 ? 'happy' : 'charge', spark: f >= 740 ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.6)) : 0, squash: f > 768 && f < 778 ? 1 : 0, blink: blinkAt(f, 3) ? 1 : 0 }) });
      if (f >= 772 && f < 800) A.push({ id: 'bolt', x: 0.75, y: 0.7, z: 0.3, scale: 1, roll: 0.3, blob: false, ...fxBolt(fire, Math.floor(f / 3)) });
      if (f >= 786 && f < 812) A.push({ id: 'burst', x: 2.2, y: 1.2, z: -1.6, scale: 1.8, blob: false, ...fxBurstCard(prog(f, 786, 812)) });
      keys = [[714, [0.3, 0.9, 4.2], [-0.8, 0.6, 0.5], 38, 0], [762, [0.1, 0.85, 3.4], [-0.8, 0.6, 0.5], 36, 0.03], [784, [0.3, 1.4, 5.6], [0.4, 1.1, -0.6], 54, -0.04, eo], [817, [0.4, 1.5, 6.0], [0.4, 1.1, -0.6], 54, -0.02]];
      st.center = [0, 0, 0];
      break;
    }
    case 9: { // TV insert: the screen begins to shift colour
      const h = washHue(f), tc = mixc(BLUE, RED, h * cl((f - 830) / 20) + (1 - cl((f - 830) / 20)) * 0.5);
      w.screen = f < 830 ? { mode: 'show' } : { mode: 'tint', col: tc, light: tc, lightI: 3.4 }; w.lamp = 0.6; w.clock = [18, 51];
      keys = [[818, [0.7, 1.0, -0.2], [0, 0.78, -2.2], 36, 0], [862, [0.45, 0.92, -0.85], [0, 0.78, -2.2], 34, 0.02]];
      break;
    }
    case 10: { // Kenta close, slow colour wash, then dizzy
      const h = washHue(f), tc = mixc(BLUE, RED, f < 905 ? h : 0.5);
      const amt = washAmt(f);
      w.screen = { mode: 'tint', col: tc, light: tc, lightI: 3.4 }; w.lamp = 0.6; w.clock = [18, 51];
      g.tint = tc; g.tintAmt = amt;
      const expr = f < 940 ? 'shock' : 'dazed';
      const wob = f > 945 ? 0.06 * Math.sin(f * 0.25) : 0;
      A.push(P('kenta', 'kenta', 0, 0.1, 0.3, { mode: 'sit', expr, headTilt: wob * 2 }, f, { roll: wob, color: mixc('#ffffff', tc, 0.3) }));
      if (f > 950) A.push({ id: 'stars', x: 0, y: 0.98, z: 0.32, scale: 0.75, blob: false, ...fxStarsCard((f - 950) / 30) });
      keys = [[863, [0.1, 0.84, -0.75], [0, 0.8, 0.3], 34, 0], [987, [0.0, 0.84, -0.45], [0, 0.82, 0.3], 32, 0.03]];
      break;
    }
    case 11: { // across the country: cutaway rooms
      w.dollScreen = '#7aa8ff';
      const rx = (i) => i * 5.6;
      // room 0: two kids feel sick
      A.push(P('kA', 'kidA', rx(0) - 0.5, 0.1, 0.35, { mode: 'sit', expr: f < 1035 ? 'neutral' : 'nervous' }, f));
      A.push(P('kB', 'kidB', rx(0) + 0.55, 0.1, 0.35, { mode: 'sit', expr: f < 1040 ? 'smile' : 'pained' }, f));
      // room 1: dizziness + nausea
      A.push(P('kC', 'kidC', rx(1) - 0.6, 0.1, 0.35, { mode: 'sit', expr: f < 1091 ? 'neutral' : 'dazed', headTilt: f > 1091 ? 0.1 * Math.sin(f * 0.25) : 0 }, f, { roll: f > 1091 ? 0.05 * Math.sin(f * 0.25) : 0 }));
      if (f > 1091) A.push({ id: 'st1', x: rx(1) - 0.6, y: 1.0, z: 0.4, scale: 0.7, blob: false, ...fxStarsCard((f - 1091) / 30) });
      A.push(P('kD', 'kidD', rx(1) + 0.6, 0.1, 0.35, { mode: 'sit', expr: f < 1111 ? 'neutral' : 'pained' }, f, { color: f > 1111 ? '#dff5d0' : '#ffffff' }));
      // room 2: blurry vision, then fainting
      A.push(P('yumi2', 'yumi', rx(2) - 0.5, 0.1, 0.35, { mode: 'sit', expr: f < 1122 ? 'neutral' : 'nervous', look: f > 1122 ? Math.sin(f * 0.2) : 0 }, f));
      const fall = back(prog(f, 1168, 1180));
      A.push(P('kE', 'kidA', rx(2) + 0.55 + fall * 0.35, 0.1 + fall * 0.1, 0.35 + fall * 0.6, { mode: 'sit', expr: f < 1160 ? 'nervous' : 'dazed', blink: f > 1180 ? 1 : 0 }, f, { roll: -fall * Math.PI / 2, idleA: 1 - fall }));
      if (f >= 1176 && f < 1200) A.push({ id: 'pf', x: rx(2) + 0.9, y: 0.05, z: 1.1, scale: 1.4, blob: false, ...fxPuffCard(prog(f, 1176, 1200)) });
      // room 3: a parent rushes to a kid lying down
      A.push(P('kF', 'kidB', rx(3) + 0.1, 0.2, 1.05, { mode: 'sit', expr: 'dazed', blink: 1 }, f, { roll: Math.PI / 2, idleA: 0.2, blob: false }));
      const run = eo(prog(f, 1200, 1222));
      A.push(P('dad', 'dad', rx(3) + lerp(2.2, 1.15, run), 0, lerp(1.8, 1.3, run), { mode: f < 1222 ? 'stroll' : 'stand', phase: f / 10, expr: 'shock', wave: f > 1222 ? 0.5 + 0.5 * Math.sin(f * 0.3) : undefined }, f));
      A.push(P('mom3', 'mom', rx(3) - 1.2, 0, 1.0, { mode: 'stand', expr: f < 1206 ? 'neutral' : 'shock' }, f));
      keys = [[988, [8.4, 7.5, 24], [8.4, 1.2, 0], 50, 0], [1030, [rx(0) + 0.6, 1.5, 6.2], [rx(0), 0.9, 0], 46, 0],
        [1080, [rx(0) + 1.4, 1.5, 6.0], [rx(0) + 0.6, 0.9, 0], 46, 0], [1112, [rx(1) + 0.2, 1.4, 5.6], [rx(1), 0.9, 0], 44, 0.02],
        [1150, [rx(2) - 0.2, 1.4, 5.6], [rx(2), 0.85, 0], 44, -0.02], [1192, [rx(2) + 0.4, 1.3, 5.0], [rx(2) + 0.4, 0.8, 0], 42, 0],
        [1225, [rx(3) + 0.3, 1.5, 6.0], [rx(3) + 0.2, 0.9, 0], 44, 0.02], [1256, [rx(3) + 0.3, 1.45, 5.6], [rx(3) + 0.2, 0.9, 0], 44, 0.01]];
      st.center = [8.4, 0, 0];
      break;
    }
    case 12: { // ambulances racing
      w.windows = 1; w.winCol = '#8fc8ff'; w.hosp = 0.3;
      const t = prog(f, 1257, 1336);
      w.amb = [[-2.2, lerp(6, -46, t), Math.PI], [2.2, lerp(18, -34, t), Math.PI], [-2.2, lerp(30, -22, t), Math.PI]];
      keys = [[1257, [3.6, 0.9, 14], [-1, 1.4, -6], 46, 0.02], [1336, [3.2, 1.6, -4], [-1, 1.6, -40], 46, -0.02]];
      st.center = [0, 0, -15];
      break;
    }
    case 13: { // hospitals fill up
      w.windows = 1; w.winCol = '#8fc8ff'; w.hosp = prog(f, 1337, 1385);
      const t = prog(f, 1337, 1398);
      w.amb = [[-2.2, lerp(-100, -118, eo(t)), Math.PI], [2.2, lerp(-84, -114, eo(t)), Math.PI], [-1, lerp(-70, -104, t), Math.PI]];
      keys = [[1337, [2.5, 2.0, -70], [0, 4, -130], 46, 0], [1398, [0.5, 12, -82], [0, 9, -135], 44, 0]];
      st.center = [0, 0, -110];
      break;
    }
    case 14: { // the reason: one giant TV, millions of windows
      w.windows = 1; w.winCol = '#8fc8ff'; w.giant = true; w.hosp = 1;
      if (f >= 1431 && f < 1560) w.giantCol = mixc('#7ad0ff', '#ff9ab0', (0.5 - 0.5 * Math.cos((f - 1431) / 45 * Math.PI * 2)) * 0.6);
      w.beams = f >= 1562; w.beamA = 0.12 * cl((f - 1562) / 20);
      const qT = back(prog(f, 1399, 1414));
      if (f < 1440) A.push({ id: 'q', x: 0, y: 21 - (1 - qT) * 2, z: -31, scale: 5 * qT + 0.01, blob: false, fog: false, ...fxQ() });

      keys = [[1399, [0, 9, 6], [0, 23, -34], 46, 0], [1430, [2, 14, -4], [0, 24, -34], 44, 0.02], [1548, [-6, 12, -10], [0, 22, -34], 48, -0.02],
        [1648, [26, 46, 48], [0, 6, -40], 50, 0], [1671, [27, 48, 50], [0, 6, -40], 50, 0]];
      st.center = [0, 0, -40];
      break;
    }
    case 15: { // archive: off the air, rules, locked away
      w.month = Math.min(4, Math.floor(cl((f - 1680) / 40) * 5));
      w.archScreen = 'bars';
      const tapeT = prog(f, 1834, 1846);
      w.tapeY = f < 1834 ? 1.4 + 0.01 * Math.sin(f * 0.1) : f < 1848 ? lerp(1.4, 0.95, tapeT * tapeT) : undefined;
      w.lidOpen = f < 1848 ? 1.3 : 1.3 * (1 - back(prog(f, 1848, 1856)));
      w.lock = f >= 1862; w.lockDrop = f >= 1862 ? 0.08 * (1 - eo(prog(f, 1862, 1868))) : 0;
      w.stamp = f >= 1868 ? lerp(1.8, 1, eo(prog(f, 1868, 1873))) : 0;
      const stamp = f >= 1760 && f < 1800;
      A.push(P('off', 'official', -1.45, 0, -1.2, { mode: 'stand', expr: f < 1730 ? 'stern' : f < 1830 ? 'neutral' : 'stern', wave: stamp ? 0.5 + 0.5 * Math.sin(f * 0.5) : undefined }, f));
      keys = [[1672, [-0.3, 1.7, 2.6], [-0.85, 1.15, -1.4], 52, 0], [1724, [-0.35, 1.65, 2.2], [-0.75, 1.2, -1.5], 50, 0.01],
        [1745, [0.1, 1.45, 0.42], [0.05, 0.83, -0.36], 40, 0], [1812, [0.05, 1.35, 0.22], [0.05, 0.83, -0.36], 38, 0.02],
        [1830, [1.45, 1.85, 0.45], [0.6, 1.05, -0.9], 42, 0], [1905, [1.3, 1.75, 0.25], [0.6, 1.05, -0.9], 38, 0.02]];
      st.center = [0, 0, -0.5];
      break;
    }
    case 16: { // the sting: it was the critter's shock
      w.prisma = { show: false }; w.cone = true; w.digiI = 2.5;
      A.push({ id: 'crit', x: 0, y: 0, z: 0, scale: 0.8, blob: true, color: '#e8eeff', ...critter({ expr: f < 1964 ? 'happy' : 'whistle', blink: blinkAt(f, 5) ? 1 : 0, spark: f > 1964 ? 0.3 + 0.2 * Math.sin(f * 0.5) : 0 }) });
      keys = [[1906, [0, 1.5, 6.5], [0, 0.8, 0], 40, 0], [1960, [0, 1.1, 3.8], [0, 0.75, 0], 36, 0.03], [2015, [0.3, 0.95, 3.0], [0, 0.72, 0], 34, -0.02]];
      break;
    }
    case 17: { // the real victim: Prisma, alone, banned
      w.cone = true; w.digiI = lerp(2.5, 1.2, prog(f, 2016, 2178));
      const sad = eo(prog(f, 2070, 2100));
      w.prisma = { x: 0, y: lerp(1.6, 1.0, sad), z: 0, ry: 1.2 + Math.sin(f * 0.02) * 0.1, roll: -0.25 * sad };
      w.cage = back(prog(f, 2056, 2068));
      if (f >= 2119) A.push({ id: 'q2', x: 0, y: 3.6 + 0.05 * Math.sin(f * 0.12), z: 0, scale: 1.2 * back(prog(f, 2119, 2132)) + 0.01, blob: false, fog: false, ...fxQ() });
      keys = [[2016, [2.4, 1.9, 5.6], [0, 1.4, 0], 38, 0], [2068, [0.8, 2.3, 7.0], [0, 1.5, 0], 38, 0.02], [2178, [0, 3.0, 10.5], [0, 2.0, 0], 40, 0]];
      break;
    }
  }
  // camera + creep + kicks
  const k = camKeys(keys, f);
  const pos = k[1].slice(), look = k[2].slice();
  pos[0] += 0.015 * Math.sin(f * 0.013); pos[1] += 0.01 * Math.sin(f * 0.017 + 1);
  let roll = k[4] ?? 0;
  for (const [kf, s] of KICKS) if (f >= kf && f < kf + 10) { const e = s * Math.exp(-(f - kf) / 3) * Math.sin((f - kf) * 2.4); pos[1] += e; roll += e * 0.6; }
  st.cam = { pos, look, fov: k[3], roll };
  for (const fl of FLASHES) if (f >= fl && f < fl + 6) g.flash = Math.max(g.flash, 0.85 * (1 - (f - fl) / 6));
  if (S.set === 'digital') { g.sat = 1.2; }
  if (si === 17) g.vig = 0.45;
  return st;
};
