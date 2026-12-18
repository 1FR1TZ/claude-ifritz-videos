// Camera grammar measured on the reference channel (motion.md of Animated-23D-Xavier, MIT; joins from style-short, MIT):
// - the camera is almost never still (~65 % of frames move); holds keep a slow push-in (0.15-0.35 %/frame)
// - moves are symmetric ease-in-out glides of 18-40 frames (smootherstep), never 3-frame snaps
// - big reframes are hard cuts, but place changes are mostly ONE continuous move (fly / crane / follow): 5-21 cuts a minute
// - drama: roll 3.6-8 deg (0.06-0.14 rad) with dur >= 18; impacts: 7-frame kicks that flip sign every frame
// Usage in story.js:
//   import { shotCam, kickAt, glide } from './camera.js';
//   const CAM = [ { f: 0, pos, look, fov: 40, push: 0.0025 },
//                 { f: 120, dur: 24, pos, look, fov: 38, roll: 0.08 },        // glide into a new framing
//                 { f: 300, cut: true, pos, look, fov: 42 },                    // hard cut (big jump)
//                 { f: 420, dur: 40, via: [x, y, z], pos, look } ];             // fly to another place through a via point
//   st.cam = shotCam(CAM, f, KICKS); st.cut = isCut(CAM, f);
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const glide = (u) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lv = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const bez = (a, c, b, t) => a.map((v, i) => (1 - t) * (1 - t) * v + 2 * (1 - t) * t * c[i] + t * t * b[i]);
/** slow dolly toward the look point: subject grows ~rate per frame (0.0015-0.0035 holds, 0.006 for ~35 f on punch words) */
export const push = (pos, look, frames, rate = 0.0025) => { const k = (1 - rate) ** frames; return pos.map((v, i) => look[i] + (v - look[i]) * k); }; // frames < 0: further back, still pushing in
/** key: { f, pos, look, fov, roll, dur (glide frames, default 24), cut, via (control point for a flight), push (rate while holding) } */
export const shotCam = (keys, f, kicks = []) => {
  let cur = null, curF = 0, push0 = keys[0].push ?? 0.0025, cutF = 0;
  for (const k of keys) {
    if (f < k.f) break;
    const tgt = { pos: k.pos, look: k.look, fov: k.fov ?? cur?.fov ?? 40, roll: k.roll ?? 0 };
    if (!cur || k.cut) { cur = tgt; cutF = k.f; }
    else {
      const t = glide((f - k.f) / (k.dur ?? 24));
      cur = { pos: k.via ? bez(cur.pos, k.via, tgt.pos, t) : lv(cur.pos, tgt.pos, t), look: lv(cur.look, tgt.look, t), fov: lerp(cur.fov, tgt.fov, t), roll: lerp(cur.roll, tgt.roll, t) };
    }
    curF = k.f + (k.cut ? 0 : (k.dur ?? 24)); push0 = k.push ?? 0.0025;
  }
  // hold: push in after the move ends. On the opening key of a shot there is no move to wait for: the camera starts a
  // little further back and is already pushing in from frame one (no dead-still start), reaching the key at curF.
  const onlyFirst = keys.length === 1 || f < keys[1].f;
  const held = onlyFirst ? f - curF : Math.max(0, f - curF);
  const pos = push(cur.pos, cur.look, held, push0);
  // impact kicks: offset flips sign every frame, gone in 7 frames
  let kx = 0, kr = 0;
  for (const [k0, g] of kicks) { const n = f - k0; if (n >= 0 && n < 7) { const a = g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5; kx += a * 0.02; kr += a * 0.004; } }
  return { pos: [pos[0] + kx, pos[1] + kx * 0.5, pos[2]], look: cur.look, fov: cur.fov, roll: cur.roll + kr, cutAt: cutF };
};
export const isCut = (keys, f) => keys.some((k) => k.cut && k.f === f);
/** blink: lid 0..1 with the measured 4-frame shape (half, shut, shut, half), every 0.5-2.3 s per character */
const blinkCache = new Map();
export const blinkAt = (f, seed = 1) => {
  let list = blinkCache.get(seed);
  if (!list) { list = []; let s = (seed * 9301 + 49297) % 233280, t = 10 + (seed % 20); while (t < 20000) { list.push(t); s = (s * 9301 + 49297) % 233280; t += 15 + Math.floor((s / 233280) * 54); } blinkCache.set(seed, list); }
  for (const t of list) { if (t > f) break; const n = f - t; if (n < 4) return [0.5, 1, 1, 0.5][n]; }
  return 0;
};
/** gesture with anticipation and overshoot (no robot arms): 0 -> 1 over d frames starting at t0 (lands 0-3 f before the word) */
export const gest = (f, t0, d = 10) => { const u = (f - t0) / d; if (u <= 0) return u > -0.4 ? -0.08 * Math.sin(Math.PI * (u + 0.4) / 0.4) : 0; if (u >= 1.6) return 1; if (u >= 1) return 1 + 0.08 * Math.sin(Math.PI * (u - 1) / 0.6) * (1 - (u - 1) / 0.6); return glide(u) * 1.0; };
/** walk: measured bob 3-7 % of height, lean 1-7 deg, step 9-12 frames, stance foot planted */
export const walkCycle = (f, f0, stepF = 11) => { const ph = ((f - f0) / (2 * stepF)) % 1; return { phase: ph, bob: 0.05 * Math.abs(Math.sin(Math.PI * 2 * ph)), lean: 1 + 6 * Math.abs(Math.sin(Math.PI * 2 * ph)) }; };
