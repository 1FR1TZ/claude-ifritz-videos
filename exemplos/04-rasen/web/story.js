// Shot plan for "Como funciona o Rasengan" — pure functions of the frame (30 fps, 2067 frames incl. 2 s tail).
import { person, toad, fxQ, fxSplashCard, fxPuffCard, fxBurstCard, fxStarsCard, fxSmoke, fxSweat, bodyFront, O } from './cast.js';
import { Pen } from './toonbase.js';

export const N = 2067;
const ss = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10));
const eo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);
const ei = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * t);
const back = (t) => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
const prog = (f, a, b) => cl((f - a) / (b - a));

export const LIGHTS = {
  palm: { sky: '#8ab0ff', ground: '#2a2a50', hemi: 1.0, sun: '#fff0e0', sunI: 1.6, az: 30, el: 60, fog: '#1a2050', fogNear: 30, fogFar: 120, shadowSize: 4 },
  dusk: { sky: '#ffd0a8', ground: '#7a6070', hemi: 1.15, sun: '#ffb070', sunI: 2.4, az: 250, el: 16, fog: '#ffc8a0', fogNear: 60, fogFar: 380, shadowSize: 20 },
  day: { sky: '#cfe6ff', ground: '#8a8a6a', hemi: 1.15, sun: '#fff6e0', sunI: 2.3, az: 40, el: 50, fog: '#e0eefc', fogNear: 50, fogFar: 300, shadowSize: 16 },
  night: { sky: '#6a78c0', ground: '#1a1a30', hemi: 0.85, sun: '#c8d0ff', sunI: 1.1, az: 120, el: 35, fog: '#141a40', fogNear: 50, fogFar: 260, shadowSize: 16 },
  storm: { sky: '#a8c8ff', ground: '#3a4050', hemi: 1.0, sun: '#ffe8c0', sunI: 2.0, az: 210, el: 30, fog: '#9ab0d0', fogNear: 50, fogFar: 300, shadowSize: 16 },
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
const KIDS = new Set(['appKid']);
const P = (id, k, x, y, z, o = {}, f = 0, extra = {}) => {
  const seed = id.length * 7 + id.charCodeAt(0);
  const dy = 0.006 * Math.sin(f * 0.11 + seed), roll = 0.012 * Math.sin(f * 0.07 + seed * 2);
  const spec = person(k, { blink: blinkAt(f, seed) ? 1 : 0, ...o });
  return { id, x, y: y + dy, z, scale: KIDS.has(k) ? 0.82 : 1, roll: (extra.roll ?? 0) + roll, blob: true, blobY: y, ...spec, ...extra, key: spec.key };
};
// hand position (design units) for an outfit + opts, measured by drawing once on a scratch canvas
const HC = new Map(), scratch = new Pen(document.createElement('canvas').getContext('2d'));
const handOf = (k, o) => {
  const key = k + JSON.stringify(o); if (HC.has(key)) return HC.get(key);
  const out = {}; bodyFront(scratch, O[k], { mode: 'stand', seed: k.length * 5 + k.charCodeAt(2), ...o, out }); HC.set(key, out); return out;
};
// world point of a card's design point, given the camera position (cards face the camera on yaw)
const cardPt = (a, cam, dx, dy, dz = 0.12) => {
  const yaw = Math.atan2(cam[0] - a.x, cam[2] - a.z), s = a.scale ?? 1;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
  const X = (dx - 300) * 0.00225 * s, Y = (975 - dy) * 0.00225 * s;
  return [a.x + rx * X + fx * dz, a.y + Y, a.z + rz * X + fz * dz];
};
const handWorld = (a, k, o, cam, which = 'hand') => { const h = handOf(k, o)[which]; return cardPt(a, cam, h[0], h[1]); };

const SHOTS = [
  { a: 0, b: 156, set: 'palm', light: 'palm' },        // 0 hook
  { a: 157, b: 235, set: 'village', light: 'dusk' },   // 1 the creator
  { a: 236, b: 360, set: 'village', light: 'dusk' },   // 2 tailed-beast bomb
  { a: 361, b: 444, set: 'village', light: 'dusk' },   // 3 three years
  { a: 445, b: 518, set: 'palm', light: 'palm' },      // 4 simple to say
  { a: 519, b: 641, set: 'palm', light: 'palm' },      // 5 spin in many directions
  { a: 642, b: 707, set: 'palm', light: 'palm' },      // 6 compress
  { a: 708, b: 760, set: 'train', light: 'day' },      // 7 no hand seals
  { a: 761, b: 847, set: 'train', light: 'day' },      // 8 very few ninjas
  { a: 848, b: 912, set: 'train', light: 'day' },      // 9 three stages
  { a: 913, b: 1000, set: 'train', light: 'day' },     // 10 water balloon
  { a: 1001, b: 1108, set: 'train', light: 'day' },    // 11 rubber ball
  { a: 1109, b: 1253, set: 'train', light: 'day' },    // 12 hold it in
  { a: 1254, b: 1412, set: 'train', light: 'day' },    // 13 shadow clone
  { a: 1413, b: 1483, set: 'cliff', light: 'night' },  // 14 the part few know
  { a: 1484, b: 1600, set: 'cliff', light: 'night' },  // 15 wanted to mix his nature
  { a: 1601, b: 1703, set: 'cliff', light: 'night' },  // 16 never did it
  { a: 1704, b: 1918, set: 'train', light: 'storm' },  // 17 the son finished it: wind
  { a: 1919, b: N - 1, set: 'train', light: 'day' },   // 18 which one is yours?
];
export const shotAt = (f) => { for (let i = 0; i < SHOTS.length; i++) if (f <= SHOTS[i].b) return [i, SHOTS[i]]; return [SHOTS.length - 1, SHOTS[SHOTS.length - 1]]; };
export const SHOT_LIST = SHOTS;
const FLASHES = [157, 361, 708, 1413, 1704];
const KICKS = [[100, 0.025], [270, 0.03], [980, 0.03], [1085, 0.035], [1254, 0.03], [1704, 0.045], [1800, 0.03]];

export const state = (f) => {
  const [si, S] = shotAt(f);
  const st = { set: S.set, light: S.light, world: {}, actors: [], grade: { sat: 1.12, vig: 0.3, tint: '#000000', tintAmt: 0, flash: 0, fade: 0 }, cam: null, center: [0, 0, 0] };
  const w = st.world, A = st.actors, g = st.grade;
  let keys, after = null; // `after(cam)` adds actors that depend on the camera
  switch (si) {
    case 0: { // hook: a spinning sphere in a palm... that flickers half-done
      const dip = f > 96 && f < 128 ? 0.35 + 0.3 * (Math.sin(f * 1.3) > 0 ? 1 : 0) : 1;
      w.palmSphere = { scale: eo(prog(f, 0, 14)) * (f > 96 && f < 128 ? 0.8 : 1), power: dip };
      keys = [[0, [0, 1.7, 3.6], [0, -0.55, -0.3], 40, 0], [96, [0.3, 1.3, 2.9], [0, -0.5, -0.2], 40, 0.03], [156, [-0.3, 1.2, 2.7], [0, -0.5, -0.2], 40, -0.03]];
      break;
    }
    case 1: { // the creator: wine hair, dark cloak, on the hill over the village
      w.villageSphere = { show: false }; w.beast = false;
      A.push(P('cr', 'creator', 0, 1.16, 2, { expr: f < 200 ? 'neutral' : 'smile', look: -0.4 }, f));
      keys = [[157, [1.6, 1.9, 7.4], [0, 2.6, 0], 42, 0.02], [235, [1.0, 1.8, 6.0], [-0.2, 2.9, 0], 40, 0]];
      break;
    }
    case 2: { // inspired by the beast's giant bomb
      const ch = eo(prog(f, 236, 300));
      w.beastSphere = { show: true, scale: 0.4 + 0.8 * ch, power: 1, col: '#8a3aff' };
      A.push(P('cr', 'creator', -1.2, 1.1, 2.4, { expr: f < 270 ? 'shock' : 'stern', look: 1 }, f));
      keys = [[236, [-3.2, 1.6, 7.5], [-0.6, 3.0, 0], 44, 0], [300, [-3.8, 1.5, 8.2], [4, 24, -110], 54, 0.03, eo], [360, [-3.9, 1.4, 8.4], [4, 25, -110], 52, -0.02]];
      break;
    }
    case 3: { // three years: time-lapse, the sphere grows from a spark
      const t = prog(f, 361, 430), day = (Math.sin(t * Math.PI * 6) + 1) / 2;
      w.skyTop = day > 0.5 ? '#7ab8ff' : '#1a2050'; w.skyBot = day > 0.5 ? '#ffe0b0' : '#4a3a70';
      w.beastSphere = { show: false };
      const hold = { prop: [0, 0.75] };
      const a = P('cr', 'creator', 0, 1.16, 2, { ...hold, expr: f < 420 ? 'stern' : 'grin', look: 0.3 }, f);
      A.push(a);
      after = (cam) => { const h = handWorld(a, 'creator', hold, cam); w.villageSphere = { show: true, scale: 0.15 + 0.85 * ei(t), power: 0.4 + 0.6 * t, at: [h[0], h[1] + 0.32 * (0.15 + 0.85 * ei(t)), h[2]] }; };
      keys = [[361, [2.2, 2.4, 6.2], [0.2, 2.6, 1.6], 36, 0], [444, [1.6, 2.2, 4.6], [0.3, 2.6, 1.6], 34, 0.02]];
      break;
    }
    case 4: { // simple to say, hard to do: the sphere wobbles and refuses to settle
      const wob = 0.2 * Math.sin(f * 0.9) * Math.sin(f * 0.23);
      w.palmSphere = { scale: 0.75 + wob, power: 0.7 + 0.3 * Math.sin(f * 0.6) };
      keys = [[445, [1.9, 1.3, 2.7], [0, -0.5, -0.2], 40, 0.03], [518, [1.5, 1.1, 2.5], [0, -0.5, -0.2], 40, 0]];
      break;
    }
    case 5: { // spin the chakra in many directions at once
      w.palmSphere = { scale: 0.35, power: 0.6, spin: 2 };
      w.arrows = { scale: eo(prog(f, 519, 545)) };
      keys = [[519, [0, 2.3, 3.9], [0, -0.5, -0.2], 44, 0], [641, [-1.6, 1.8, 3.5], [0, -0.5, -0.2], 44, 0.02]];
      break;
    }
    case 6: { // compress it all into a sphere
      const c = ei(prog(f, 642, 672));
      w.arrows = c < 1 ? { scale: 1 - c } : null;
      w.palmSphere = { scale: 0.35 + 0.75 * back(prog(f, 664, 690)), power: 0.6 + 0.4 * prog(f, 664, 680), spin: 1.5 };
      keys = [[642, [-1.6, 1.8, 3.5], [0, -0.5, -0.2], 44, 0.02], [707, [-0.4, 1.2, 2.6], [0, -0.45, -0.2], 40, -0.02, eo]];
      break;
    }
    case 7: { // no hand seals: one hand, the other relaxed
      const hold = { prop: [0, 0.75] };
      const a = P('cr', 'creator', 0, 0, 0, { ...hold, expr: 'grin', look: 0.3 }, f);
      A.push(a);
      after = (cam) => { const h = handWorld(a, 'creator', hold, cam); w.tSpheres = [{ show: true, scale: 1, at: [h[0], h[1] + 0.3, h[2]] }]; };
      keys = [[708, [1.0, 1.7, 4.4], [0.2, 1.5, 0], 38, 0], [760, [0.7, 1.6, 3.8], [0.2, 1.5, 0], 36, 0.02]];
      break;
    }
    case 8: { // very few ninjas can: three try, three fizzle
      const ns = [['n1', 'ninjaA', -1.3, -1.0, 775], ['n2', 'ninjaB', 0.1, -2.2, 800], ['n3', 'ninjaC', 1.4, -1.2, 825]];
      const sp = [];
      ns.forEach(([id, k, x, z, t0]) => {
        const hold = { prop: [0, 0.75] }, fail = f > t0;
        const a = P(id, k, x, 0, z, { ...hold, expr: fail ? 'nervous' : 'stern' }, f);
        A.push(a); sp.push([a, k, hold, t0]);
      });
      after = (cam) => {
        w.row = sp.map(([a, k, hold, t0]) => { const h = handWorld(a, k, hold, cam); const t = prog(f, t0 - 14, t0); return { show: f < t0, scale: 0.5 * (1 - 0.3 * t) * (1 + 0.25 * Math.sin(f * 1.4)), power: 0.6, col: '#8fe3ff', at: [h[0], h[1] + 0.2, h[2]] }; });
        sp.forEach(([a, k, hold, t0], i) => { if (f >= t0 && f < t0 + 20) { const h = handWorld(a, k, hold, cam); A.push({ id: 'pf' + i, x: h[0], y: h[1] - 0.2, z: h[2] + 0.05, scale: 1.2, blob: false, ...fxPuffCard(prog(f, t0, t0 + 20)) }); }
          if (f >= t0 + 6) A.push({ id: 'sw' + i, x: a.x + 0.38, y: 1.95 + 0.03 * Math.sin(f * 0.5 + i), z: a.z + 0.1, scale: 0.25, blob: false, ...fxSweat() }); });
      };
      keys = [[761, [0.2, 1.7, 6.0], [0.1, 1.3, -1.4], 50, 0], [847, [0.1, 1.6, 5.2], [0.1, 1.35, -1.4], 50, 0.01]];
      break;
    }
    case 9: { // three stages: balloon, rubber ball, sphere on the posts
      w.wball = { at: [-2.5, 2.5, -3.5] }; w.rball = { at: [2.5, 2.45, -3.8] };
      w.tSpheres = [{ show: true, scale: 1.0, at: [0, 2.3, -4.2] }];
      A.push(P('ms', 'master', -1.0, 0, 1.4, { expr: 'grin', wave: 0.6 + 0.3 * Math.sin(f * 0.2) }, f));
      A.push(P('ap', 'appKid', 0.9, 0, 1.8, { expr: 'grin', look: -0.6 }, f));
      keys = [[848, [-1.2, 2.2, 7.8], [-0.6, 1.7, -2], 50, 0], [912, [1.0, 2.3, 7.4], [0.6, 1.8, -2], 50, 0]];
      break;
    }
    case 10: { // stage one: pop the water balloon only by spinning chakra
      const hold = { prop: [0, 0.8] }, pop = 978;
      const a = P('ap', 'appKid', 0, 0, 0, { ...hold, expr: f < pop ? 'stern' : f < pop + 30 ? 'shock' : 'laugh' }, f);
      A.push(a);
      after = (cam) => {
        const h = handWorld(a, 'appKid', hold, cam);
        if (f < pop) w.wball = { at: [h[0], h[1] + 0.25, h[2]], wobble: prog(f, 920, pop) };
        else A.push({ id: 'spl', x: h[0], y: h[1] - 0.5, z: h[2] + 0.1, scale: 1.0, blob: false, ...fxSplashCard(prog(f, pop, pop + 22)) });
      };
      keys = [[913, [0.5, 1.3, 3.8], [0.1, 1.05, 0], 40, 0], [978, [0.3, 1.25, 3.2], [0.1, 1.1, 0], 40, 0.02], [1000, [0.35, 1.25, 3.4], [0.1, 1.1, 0], 40, -0.02]];
      break;
    }
    case 11: { // stage two: a rubber ball, much harder
      const hold = { prop: [0, 0.8] }, pop = 1084;
      const a = P('ap', 'appKid', 0, 0, 0, { ...hold, expr: f < 1050 ? 'stern' : f < pop ? 'pained' : f < pop + 15 ? 'shock' : 'grin' }, f);
      A.push(a);
      after = (cam) => {
        const h = handWorld(a, 'appKid', hold, cam);
        if (f < pop) w.rball = { at: [h[0], h[1] + 0.22, h[2]], wobble: 0.3 + 0.7 * prog(f, 1040, pop) };
        else { A.push({ id: 'bst', x: h[0], y: h[1] - 0.25, z: h[2] + 0.1, scale: 1.0, blob: false, ...fxBurstCard(prog(f, pop, pop + 16), '#ffe066') }); if (f < pop + 20) A.push({ id: 'pf', x: h[0], y: h[1] - 0.1, z: h[2] + 0.12, scale: 0.9, blob: false, ...fxPuffCard(prog(f, pop, pop + 20)) }); }
      };
      keys = [[1001, [-0.8, 1.0, 3.8], [0.1, 1.05, 0], 40, -0.02], [1084, [-0.4, 1.1, 3.2], [0.1, 1.1, 0], 40, 0.02], [1108, [-0.5, 1.1, 3.4], [0.1, 1.1, 0], 40, 0]];
      break;
    }
    case 12: { // stage three: hold all that force inside the sphere
      const hold = { prop: [0, 0.8] };
      const esc = Math.sin(f * 0.7) * Math.sin(f * 0.19);
      const a = P('ap', 'appKid', 0, 0, 0, { ...hold, expr: f < 1170 ? 'stern' : 'pained', headTilt: 0.06 * Math.sin(f * 0.5) }, f, { roll: 0.02 * Math.sin(f * 0.9) });
      A.push(a);
      after = (cam) => {
        const h = handWorld(a, 'appKid', hold, cam), sc = 0.8 + 0.3 * esc;
        w.tSpheres = [{ show: true, scale: sc, power: 0.7 + 0.3 * Math.abs(esc), spin: 2.5, at: [h[0] + 0.05 * esc, h[1] + 0.28 * sc, h[2]] }];
        A.push({ id: 'st', x: h[0], y: h[1] + 0.1, z: h[2] + 0.2, scale: 0.6, blob: false, ...fxStarsCard(f / 18) });
        A.push({ id: 'sw', x: a.x + 0.3, y: a.y + 1.75, z: a.z + 0.1, scale: 0.3, blob: false, ...fxSweat() });
      };
      keys = [[1109, [0.9, 1.2, 3.8], [0.05, 1.1, 0], 40, 0.02], [1253, [0.3, 1.1, 3.0], [0.05, 1.15, 0], 38, -0.03]];
      break;
    }
    case 13: { // so he called a shadow clone just to help hold it
      const t0 = 1262, cIn = f >= t0;
      const holdL = { prop: [0, 0.8] };
      const a = P('ap', 'appKid', -0.45, 0, 0, { ...holdL, expr: cIn ? 'grin' : 'pained' }, f);
      A.push(a);
      const b = P('cl', 'appKid', 0.75, 0, 0.15, { wave: 0.2, expr: 'grin', look: -1 }, f);
      if (cIn) A.push(b);
      A.push(P('ms', 'master', -2.4, 0, -2.6, { expr: f > 1330 ? 'laugh' : 'smile', look: 0.8 }, f));
      A.push({ id: 'toad', x: 5.2, y: 0.5, z: -6.5, scale: 1.4, blob: false, ...toad({ look: -1 }) });
      after = (cam) => {
        const h = handWorld(a, 'appKid', holdL, cam), hb = cIn ? handWorld(b, 'appKid', { wave: 0.2 }, cam) : h;
        const m = cIn ? [lerp(h[0], hb[0], 0.5), Math.max(h[1], hb[1] - 0.3) + 0.15, (h[2] + hb[2]) / 2] : h;
        w.tSpheres = [{ show: true, scale: cIn ? 1.1 : 0.9 + 0.2 * Math.sin(f), power: cIn ? 1 : 0.7, spin: cIn ? 1 : 2.4, at: [m[0], m[1] + 0.3, m[2]] }];
        if (f >= 1252 && f < 1252 + 24) A.push({ id: 'smk', x: b.x, y: 0, z: b.z + 0.3, scale: 1.6, blob: false, ...fxSmoke(prog(f, 1252, 1276)) });
      };
      keys = [[1254, [0.2, 1.3, 4.0], [0.15, 1.15, 0], 42, 0], [1412, [0.3, 1.5, 3.4], [0.15, 1.2, 0], 40, 0.01]];
      break;
    }
    case 14: { // but here's the part few people know
      const a = P('cr', 'creator', 0, 0, 0, { expr: 'stern', look: -0.4 }, f);
      A.push(a);
      keys = [[1413, [2.6, 2.2, 6.0], [0, 1.6, 0], 40, 0], [1483, [1.6, 1.9, 4.2], [0, 1.7, 0], 38, 0.02]];
      g.sat = 1.0;
      break;
    }
    case 15: { // he wanted to mix it with his own chakra nature: colours flicker and fail
      const hold = { prop: [0, 0.75] };
      const a = P('cr', 'creator', 0, 0, 0, { ...hold, expr: f < 1560 ? 'stern' : 'nervous', look: 0.3 }, f);
      A.push(a);
      const cols = ['#ffd43b', '#ff6a3a', '#7aff9a', '#5ec8ff'], ci = Math.floor((f - 1484) / 14) % 4;
      after = (cam) => { const h = handWorld(a, 'creator', hold, cam); w.cSphere = { show: true, scale: 1, power: 0.85 + 0.15 * Math.sin(f * 0.8), col: cols[ci], at: [h[0] + 0.18, h[1] + 0.2, h[2]] }; w.cSphere.scale = 0.75; };
      keys = [[1484, [1.0, 1.6, 4.2], [0.2, 1.5, 0], 38, 0], [1600, [0.6, 1.6, 3.6], [0.2, 1.55, 0], 36, -0.02]];
      g.sat = 1.0;
      break;
    }
    case 16: { // never managed. He died with the technique half-done
      const hold = { prop: [0, 0.75] }, t = prog(f, 1636, 1690);
      const a = P('cr', 'creator', 0, 0, 0, { ...hold, expr: 'pained', look: 0 }, f);
      A.push(a);
      after = (cam) => { const h = handWorld(a, 'creator', hold, cam); w.cSphere = { show: true, scale: 1 - 0.5 * t, power: 1 - 0.75 * t, col: '#5ec8ff', at: [h[0] + 0.18, h[1] + 0.2, h[2]] }; w.cSphere.scale *= 0.75; };
      keys = [[1601, [0.4, 1.6, 3.4], [0.1, 1.5, 0], 36, 0], [1640, [0.4, 1.6, 3.6], [0.1, 1.5, 0], 36, 0], [1703, [3.5, 1.2, 9.0], [-6, 12, -80], 44, 0.02]];
      g.sat = lerp(1.0, 0.6, t); g.fade = 0.25 * prog(f, 1680, 1703);
      break;
    }
    case 17: { // the son finished it: the wind element, years later
      const hold = { wave: 0.95 }, t = eo(prog(f, 1755, 1830));
      const a = P('ap', 'appAdult', 0, 0, 0, { ...hold, expr: f < 1755 ? 'stern' : 'grin', look: 0.2 }, f);
      A.push(a);
      if (f < 1740) A.push(P('ms', 'master', -2.6, 0, -2.4, { expr: 'smile', look: 1 }, f));
      after = (cam) => {
        const h = handWorld(a, 'appAdult', hold, cam), sc = 1.1 + 0.6 * t, top = [h[0], h[1] + 0.35 * sc, h[2]];
        w.tSpheres = [{ show: true, scale: sc, power: 1, spin: 1 + t, at: top }];
        w.wind = f > 1755 ? { at: top, scale: 0.5 + 0.5 * t, power: t } : null;
        if (f > 1800) A.push({ id: 'st', x: top[0], y: top[1] - 0.6, z: top[2] + 0.2, scale: 1.2, blob: false, ...fxStarsCard(f / 16) });
      };
      g.flash = Math.max(g.flash, 0.6 * (1 - prog(f, 1800, 1812)) * (f >= 1800 ? 1 : 0));
      keys = [[1704, [-0.2, 0.7, 4.4], [0, 2.0, 0], 46, 0], [1755, [0.3, 0.6, 4.0], [0, 2.3, 0], 46, -0.03], [1830, [1.8, 0.5, 5.6], [0, 2.8, 0], 52, 0.04], [1918, [2.2, 0.6, 6.2], [0, 2.8, 0], 52, -0.02]];
      break;
    }
    case 18: { // which version is your favourite? Comment!
      w.row = ['#5ec8ff', '#ff6a8a', '#ffd43b', '#a06aff', '#6aff9a'].map((c, i) => ({ show: true, scale: 0.55 * eo(prog(f, 1925 + i * 6, 1945 + i * 6)), power: 1, col: c, at: [-1.6 + i * 0.8, 3.05 + 0.08 * Math.sin(f * 0.1 + i) - 0.15 * Math.abs(i - 2), -0.4] }));
      A.push({ id: 'toad', x: 0, y: 0, z: -3.2, scale: 1.4, blob: false, ...toad({ look: Math.sin(f * 0.05) }) });
      A.push(P('ap', 'appAdult', -0.85, 0, 2.2, { expr: 'grin', wave: 0.5 + 0.5 * Math.sin(f * 0.3) }, f));
      A.push(P('ms', 'master', 0.9, 0, 2.0, { expr: 'laugh', look: -0.5 }, f));
      if (f > 1990) A.push({ id: 'q', x: 0, y: 3.7 + 0.05 * Math.sin(f * 0.2), z: -0.6, scale: 0.8 * back(prog(f, 1990, 2004)), blob: false, ...fxQ() });
      keys = [[1919, [0, 2.0, 7.4], [0, 2.1, -1], 48, 0], [2066, [0, 1.9, 6.4], [0, 2.2, -1], 48, 0]];
      g.fade = prog(f, 2030, 2066);
      break;
    }
  }
  const k = camKeys(keys, f);
  let pos = k[1], look = k[2];
  // impact kicks
  let kick = 0; for (const [kf, amp] of KICKS) if (f >= kf && f < kf + 8) kick += amp * Math.sin((f - kf) * 2.2) * (1 - (f - kf) / 8);
  pos = [pos[0] + kick * 2, pos[1] + kick, pos[2]];
  // gentle hand-held drift so nothing is static
  pos = [pos[0] + 0.015 * Math.sin(f * 0.05), pos[1] + 0.012 * Math.sin(f * 0.043 + 1), pos[2]];
  st.cam = { pos, look, fov: k[3], roll: k[4] + kick * 0.5 };
  if (after) after(pos);
  for (const fl of FLASHES) if (f >= fl && f < fl + 6) g.flash = Math.max(g.flash, 1 - (f - fl) / 6);
  st.center = [look[0], 0, look[2]];
  return st;
};
