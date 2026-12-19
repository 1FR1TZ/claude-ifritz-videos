// Our own flat 2D cartoon cast (riflemen, officer, townsfolk, kid, parent) + 2D effects, drawn on a canvas.
// Construction v2 (characters.md, our own cast): superellipse heads (pointed crown 1.75 / full jaw 2.3, chin taper,
// seeded side bulge + tilt), bean torsos, single-stroke limbs with ink-dot hands, a thick-thin plum outline weighted
// away from the light, soft painted crescents, deadpan lidded eyes, no blush, no catchlights.
// Design space 600 x 1000 units (soles at y = 975); the canvas transform scales it.
export const INK = "#241726";
export const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
                                   
const SH_SKIN     = [0.96, 0.86, 0.84]; // measured shadow/lit ratio on skin heads
const SH_CLOTH     = [0.64, 0.66, 0.74]; // torsos: lit side -> far side ~0.65
const SH_FELT     = [0.62, 0.62, 0.7];

                                              
                      
                                                                                                                             
                                                                                                                                
                
  
                           

const rad = (d        ) => (d * Math.PI) / 180;
const clamp = (x        , a        , b        ) => Math.max(a, Math.min(b, x));
export const mul = (c        , m    ) => {
  const n = parseInt(c.slice(1), 16);
  const ch = (v        , k        ) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255, m[0])}${ch((n >> 8) & 255, m[1])}${ch(n & 255, m[2])}`;
};
export const shade = (c        , k        ) => mul(c, [k, k, k]);
export const mix = (a        , b        , t        ) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s        ) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
/** deterministic per-character random in [0, 1) */
const rnd = (seed        , k        ) => { const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const rotPts = (pts      , a        , cx        , cy        )       =>
  pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const rotAbout = (q    , a        , c    )     => rotPts([q], a, c[0], c[1])[0];
const lerp2 = (a    , b    , t        )     => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** smooth curve from a through (near) k to b, as a polyline */
const curve = (a    , k    , b    , n = 10)       => {
  const c     = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out       = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = 1 - t;
    out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
  }
  return out;
};

export const RIFLEMAN         = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
export const OFFICER         = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
export const KID         = { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", build: "kid" };
export const PARENT         = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a" };
export const SKINS = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067"];

export const soldier = (v = 0, extra                  = {})         => {
  const o         = { ...RIFLEMAN, skin: SKINS[v % 4] };
  if (v % 4 === 1) o.moustache = "#4a3426";
  if (v % 4 === 3) o.moustache = "#2a201a";
  return { ...o, ...extra };
};

export const townsfolk = (v = 0)         => {
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9"];
  const o         = { jacket: coats[v % 6], pants: "#3b3f52", boots: "#4a3426", skin: SKINS[v % 4] };
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : { ...o, hat: "tophat" };
};

export class Pen {
  g                          ;
  ol = 12;
  /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
  rot                  = null;
  constructor(g                          ) { this.g = g; }
  P(x        , y        )     {
    if (!this.rot) return [x, y];
    const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
    return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
  }
  path(pts      , close         ) {
    const g = this.g;
    g.beginPath();
    pts.forEach((p, i) => { const [x, y] = this.P(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    if (close) g.closePath();
  }
  /** filled shape with an ink outline; fill=null draws the outline only */
  poly(pts      , fill               , ol         ) {
    const g = this.g, w = ol ?? this.ol;
    this.path(pts, true);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  }
  ell(cx        , cy        , rx        , ry        , fill               , ol         , a0 = 0, a1 = 360, rot = 0) {
    this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
  }
  /** thick round-capped limb with an ink rim (effects, rope) */
  line(pts      , fill        , w        , ink = true) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    if (ink) { this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * this.ol * 0.9; g.stroke(); }
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  stroke(pts      , w        , fill = INK) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  arc(cx        , cy        , rx        , ry        , a0        , a1        , w        , fill = INK) {
    const pts       = [];
    for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + ((a1 - a0) * i) / 24)), cy + ry * Math.sin(rad(a0 + ((a1 - a0) * i) / 24))]);
    this.stroke(pts, w, fill);
  }
  dot(cx        , cy        , r        , fill = INK) {
    const [x, y] = this.P(cx, cy);
    this.g.beginPath(); this.g.arc(x, y, r, 0, Math.PI * 2); this.g.fillStyle = fill; this.g.fill();
  }
  /** draw with a closed shape as clip */
  clip(pts      , fn            ) { const g = this.g; g.save(); this.path(pts, true); g.clip(); fn(); g.restore(); }
  /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
   *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
  shadedFill(pts      , base        , shadow        , light        , R        , shift = 0.45, r0 = 1.05, r1 = 1.25) {
    const g = this.g, n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
    const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
    gr.addColorStop(0, base); gr.addColorStop(r0 / r1, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
  gradFill(pts      , base        , shadow        , light        , flat = 0.22) {
    const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
    let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; const d = x * dx + y * dy; lo = Math.min(lo, d); hi = Math.max(hi, d); }
    const dc = cx * dx + cy * dy;
    const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
    const gr = g.createLinearGradient(ax, ay, bx, by);
    gr.addColorStop(0, base); gr.addColorStop(flat, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
  inkRing(pts      , w0        , thick        , k = 0.45, col = INK) {
    const n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const out       = [], inn       = [];
    pts.forEach((q, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      let nx = b[1] - a[1], ny = a[0] - b[0]; // outward normal for clockwise-on-screen contours
      const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
      out.push([q[0] + nx * h, q[1] + ny * h]); inn.push([q[0] - nx * h, q[1] - ny * h]);
    });
    const g = this.g;
    const trace = (r      ) => { r.forEach(([x0, y0], i) => { const [x, y] = this.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); };
    g.beginPath(); trace(out); trace(inn.reverse());
    g.fillStyle = col; g.fill("evenodd");
  }
  /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
  band(pts      , fill        , w        , rim        , cap                = "butt") {
    const g = this.g; g.lineCap = cap; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * rim; g.stroke();
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
    g.lineCap = "round";
  }
}

const ellPts = (cx        , cy        , rx        , ry        , a0 = 0, a1 = 360, rot = 0, n = 48)       => {
  const r = rad(rot), pts       = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return pts;
};

const rrect = (x0        , y0        , x1        , y1        , r        , n = 8)       => {
  const pts       = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};

/** tapered stroke, thick end at a: brows, moustache halves */
const taper = (p     , a    , b    , wa        , wb        , col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
    [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};

// ---------------- contours ----------------
                                                                                                                                             

/** superellipse "bean": separate crown / jaw exponents, egg taper (neg = narrower chin), one-side bulge, soft noise.
 *  Points run right -> down -> left -> up (clockwise on screen). */
export const blobPts = (cx        , cy        , B      , n = 72)       => {
  const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
  const pts       = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
    let X = Math.sign(c) * Math.abs(c) ** e;
    const Y = Math.sign(s) * Math.abs(s) ** e;
    X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
    const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
    const x = B.a * X * r, y = B.b * Y * r;
    pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
  }
  return pts;
};

/** measured head: H/W 0.94, slightly pointed crown (1.75), fuller jaw (2.3), chin taper -0.12, 8 % bulge to the facing side */
export const headBlob = (seed        , a = 118, facing = 0)       => ({
  a, b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
  nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5), nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
  egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
  asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
  rot: rad(8 * (rnd(seed, 7) - 0.5)), noise: 0.008, seed,
});

/** thickest outline direction: away from the light, pulled toward the ground (64 deg measured for upper-left light) */
export const thickAngle = (light        ) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);

// ---------------- faces ----------------
                                                                                                                                
                                                 
                                                                                                               
                                                                                                                            
/** eyes [back, front], brows [inner, outer] offsets in u (+ = down), mouth kind */
const FACE                                                                             = {
  neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
  stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
  grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
  laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
  whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
  nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
  shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
  relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
  relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
  dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
  pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
  smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
  smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
  lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" },
  // 18/12/2026: expressions that videos kept asking for
  proud: { eye: ["lid", "lid"], brow: [-1, -6], mouth: "smirk" },          // orgulho / convencido
  angry: { eye: ["dot", "dot"], brow: [8, -4], mouth: "teeth" },           // raiva
  sad: { eye: ["small", "small"], brow: [-8, 3], mouth: "frown" },         // tristeza
  determined: { eye: ["dot", "dot"], brow: [5, -2], mouth: "dash" },       // determinação / foco
  cry: { eye: ["squeeze", "squeeze"], brow: [-7, 3], mouth: "wave" },      // choro (use react: 'lagrimas')
  scared: { eye: ["small", "small"], brow: [-6, 1], mouth: "O" },          // medo
};
export const EXPRESSIONS = Object.keys(FACE);
// an expression that does not exist would crash the render with "Cannot read properties of undefined (reading 'eye')";
// fail with a message that says which ones exist instead
const face = (expr) => FACE[expr] ?? (() => { throw new Error(`expressão desconhecida: "${expr}" (existem: ${EXPRESSIONS.join(', ')})`); })();
const halfLid = (k      )       => (k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k);
const eyeKind = (k      , lid        )       =>
  lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b                              ) => (b === true ? 1 : Number(b) || 0);

const eye = (p     , kind      , x        , ey        , u        , side        , look        , skin        ) => {
  const lx = x + look * 3 * u, lw = 3.8 * u;
  switch (kind) {
    case "dot": p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0); break;
    case "small": p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0); break;
    case "lid": p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw); break;
    case "slit": p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw); break;
    case "happy": p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw); break;
    case "dash": p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw); break;
    case "squeeze": p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw); break;
    case "shock": case "shockHalf":
      p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u); p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
      if (kind === "shockHalf") { p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360); p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u); }
      break;
    default: {
      const s       = [];
      for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
      p.stroke(s, 2.4 * u);
    }
  }
};

/** open "D" mouth with a white teeth band (+ tongue) */
const dmouth = (p     , mx        , y        , rx        , ry        , u        , tongue = false) => {
  p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
  p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
  if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
  p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};

const mouth = (p     , kind        , mx        , my        , u        , k = 1) => {
  const mw = 4 * u;
  switch (kind) {
    case "dash": p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw); break;
    case "frown": p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw); break;
    case "smirk": p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw); break;
    case "smile": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); break;
    case "smileWide": p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw); break;
    case "grin": dmouth(p, mx, my - u, 12 * u * k, 8 * u, u); break;
    case "laugh": dmouth(p, mx, my, 16 * u * k, 11 * u, u, true); break;
    case "o": p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u); break;
    case "O": p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u); break;
    case "wave": { const s       = []; for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]); p.stroke(s, 3 * u); break; }
    case "teeth":
      p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
      for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
      break;
    case "lick": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u); break;
  }
};

/** face v2 (front / 3-4). u = 1 % of the head path width W. Eyes 26u apart on the centre line, brows 20u up, mouth 20u
 *  down, everything slid toward the facing side. No blush, no catchlights. */
export const faceFront = (p     , cx        , cy        , W        , expr      , facing        , look        , lid        , brim         ,
  skin        , moustache         , stout = false, noBrow = false, browCol = INK) => {
  const u = W / 100, F = face(expr), fx = cx + 7 * u * facing;
  const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
  for (const side of [-1, 1]) {
    const x = fx + side * ex;
    const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
    eye(p, kind, x, ey, u, side, look, skin);
    const [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
    if (noBrow) { }
    else if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u, 2.5 * u, browCol ?? INK);
  }
  const mx = cx + 8 * u * facing, my = cy + 20 * u;
  mouth(p, F.mouth, mx, my, u);
  if (moustache) for (const s of [-1, 1])
    taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

/** profile face (facing screen-right): one eye, brow, nose tick, mouth near the front edge; no skin bump nose, no ear */
export const faceSide = (p     , hx        , hy        , W        , expr      , lid        , brim         , skin        , moustache         , stout = false) => {
  const u = W / 100, F = face(expr), ex = hx + 27 * u, ey = hy;
  const kind = eyeKind(F.eye[1], lid);
  eye(p, kind, ex, ey, u, 1, 0.6, skin);
  const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
  if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
  else taper(p, [ex + 8 * u, by + dI * u], [ex - 7 * u, by - u + dO * u], 5 * u, 2.5 * u);
  p.stroke([[hx + 44 * u, hy + 4 * u], [hx + 47.5 * u, hy + 9 * u], [hx + 43 * u, hy + 10 * u]], 3 * u);
  mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
  if (moustache) taper(p, [hx + 41 * u, hy + 13.5 * u], [hx + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

// ---------------- hats ----------------
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
/** parts of a hat that sit behind the head (bonnet) */
const hatBehind = (p     , o        , H      , cx        , hc        , light        , thick        , ow        , side         ) => {
  if (o.hat !== "bonnet") return;
  const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
  p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
  p.inkRing(bb, ow * 0.85, thick);
};

const hatOn = (p     , o        , hp      , H      , cx        , hc        , light        , seed        , facing        , side         ) => {
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
  const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5)); // tilt with the head, +-2 deg extra
  const R = (pts      ) => rotPts(pts, a, cx, hc);
  const sag = (yb        , wb        )       => {
    const base       = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]); }
    return base;
  };
  if (o.hat === "shako" || o.hat === "shako_tall") {
    const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
    if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
    p.poly(body, null, ow);
    const deg = (a * 180) / Math.PI;
    if (side) {
      p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
      const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    } else {
      const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
      p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg); // peak
      const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
      p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg); // badge plate
      p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
      const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u); // green tuft
    }
  } else if (o.hat === "cap" || o.hat === "hair") {
    const cut = crown + (o.hat === "cap" ? 0.3 : (o.hairCut ?? 0.42)) * HH;
    const keep = (x        , y        ) => y < cut || (side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b);
    // start the arc at the first kept point after a dropped one, so the kept run is contiguous and the cut closes it
    const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
    const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y))
      .map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]      );
    if (arc.length < 3) return;
    if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
      for (let i = 1; i < 6; i++) arc.push([x0 + ((x1 - x0) * i) / 6, y0 + ((y1 - y0) * i) / 6 + (i % 2 ? 4 * u : 0)]);
    }
    const col = o.hat === "cap" ? o.cap  : o.hair ;
    if (o.hairSides && !side) for (const s of [-1, 1]) { // side locks framing the face, down to the ears
      const n2 = hp.length, inS = ([x, y]) => s * (x - cx) > (o.longSides ? 0.6 : 0.7) * H.a && y >= cut - 6 * u && y < hc + (o.longSides ?? 0.12) * H.b;
      const i0 = hp.findIndex((q, i) => inS(q) && !inS(hp[(i + n2 - 1) % n2]));
      if (i0 < 0) continue;
      const run = [...hp.slice(i0), ...hp.slice(0, i0)].filter(inS).map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]);
      if (run.length < 3) continue;
      const [ex, ey] = run[run.length - 1], [sx, sy] = run[0];
      run.push([cx + s * 0.78 * H.a, Math.max(ey, sy) - 4 * u], [cx + s * 0.8 * H.a, Math.min(ey, sy)]);
      p.shadedFill(run, col, mul(col, SH_FELT), light, H.a, 0.35); p.poly(run, null, ow * 0.8);
    }
    if (o.longHair && !side) for (const s of [-1, 1]) { // long locks falling past the cheeks to the shoulders
      const lk = [[cx + s * 0.72 * H.a, hc - 0.62 * H.b], [cx + s * 1.1 * H.a, hc - 0.2 * H.b], [cx + s * 1.14 * H.a, hc + 0.55 * H.b], [cx + s * 1.02 * H.a, hc + 1.05 * H.b], [cx + s * 0.86 * H.a, hc + 0.95 * H.b], [cx + s * 0.9 * H.a, hc + 0.2 * H.b], [cx + s * 0.8 * H.a, hc - 0.3 * H.b]];
      p.shadedFill(lk, col, mul(col, SH_FELT), light, H.a, 0.35); p.poly(lk, null, ow * 0.8);
    }
    if (o.ponytail && !side) { // a high ponytail swinging out from the back of the head, with a hair tie
      const s = o.ponytail, bx = cx + s * 0.78 * H.a, by = crown + 0.32 * H.b, vw = VENTO * 14 * u;
      const tail = [[bx, by - 6 * u], [bx + s * 22 * u, by - 14 * u], [bx + s * 40 * u + vw * 0.5, by + 4 * u], [bx + s * 44 * u + vw, by + 34 * u], [bx + s * 34 * u + vw, by + 62 * u], [bx + s * 30 * u + vw * 0.7, by + 40 * u], [bx + s * 18 * u, by + 16 * u], [bx, by + 12 * u]];
      p.shadedFill(tail, col, mul(col, SH_FELT), light, H.a, 0.35); p.poly(tail, null, ow * 0.85);
      p.ell(bx + s * 2 * u, by + 3 * u, 6 * u, 9 * u, o.hairTie ?? "#e84a7a", ow * 0.7);
    }
    p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
    if (o.hat === "cap" && o.capFront && !side) p.clip(arc, () => p.ell(cx + (facing || 0) * 6 * u, cut + 2 * u, 0.5 * H.a, (cut - crown) * 0.72, o.capFront, 0));
    p.poly(arc, null, ow);
    if (o.hat === "hair" && !o.hairSides) {
      const s = side ? -1 : facing || 1;
      p.stroke([[cx + s * 10 * u, cut - 30 * u], [cx + s * 2 * u, cut - 12 * u]], 1.2 * u);
    }
    if (o.hat === "cap") {
      const deg = (a * 180) / Math.PI;
      if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
      else {
        const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
        p.ell(px, py, 32 * u, (o.capBrim ? 0.1 : 0.06) * HH, o.capBrim ?? shade(col, 0.8), o.capBrim ? ow * 0.7 : ow, 0, 180, deg);
      }
    }
  } else if (o.hat === "tophat") {
    const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
    p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
    p.poly(body, null, ow);
    const [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, (a * 180) / Math.PI);
  } else if (o.hat === "bonnet") {
    const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
    p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
    p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
    const cy = hc + H.b * 0.98;
    p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
  }
};

// ---------------- bodies ----------------
                                
/** held prop; for the hammer the number is the strike 0 (raised) .. 1 (struck) */
                                                                    

const BUILD                                                                        = {
  adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
  stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
  kid: { a: 112, torso: 0.85, legs: 1.0, tw: 0.72 },
  // 18/12/2026: bodies by role. fighter: broad shoulders, thick legs; elder: shorter legs, slightly heavier middle
  fighter: { a: 108, torso: 1.24, legs: 1.36, tw: 1.18, lw: 1.8, aw: 1.3, shoulders: true },
  elder: { a: 116, torso: 1.06, legs: 1.22, tw: 0.86, lw: 1.15 },
};

                         
                                                                                                                                            
                                                               
                                                                                      
                                                     
  

const footStroke = (p     , a    , b    , w        , col        ) => {
  if (col !== INK) p.stroke([a, b], w + 3, INK);
  p.stroke([a, b], w, col);
};

let VENTO = 0; // set by bodyFront (opts.vento) and read by hatOn, so the ponytail swings with the clothes
// joints of the last body drawn (arms), read by tools/pose_check.mjs through web/cardcheck.html (anatomy, família C)
export const JOINTS = { segs: [] };
export const bodyFront = (p     , o        , opts           ) => {
  VENTO = opts?.vento ?? 0;
  const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave,
    light = DEF_LIGHT, facing = 0, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
  // body bob 5 % (march) / 3 % (stroll) of the height, lowest at contact (phase 0 and 0.5)
  const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
  const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u;
  const legCol = o.legCol ?? mix(o.pants, INK, 0.55), armCol = o.armCol ?? mix(o.jacket, INK, 0.5), footCol = o.boots;
  const legW = 5.8 * u * (Bd.lw ?? 1), footW = 7.5 * u * Math.min(1.35, Bd.lw ?? 1);
  if (o.tail) { // monkey tail: grows out of the lower back and curls up beside the body
    const tw = Math.sin((opts.tailT ?? 0) * Math.PI * 2) * 18 * u, sx = 300 + 40 * u, sy = hipY - 0.02 * HH;
    const k = 0.6, tv = tw * 0.6; // kept inside the card so the tip is never clipped
    p.line([[sx - 6 * u, sy + 0.04 * HH], [sx + 34 * k * u, sy + 0.2 * HH], [sx + 78 * k * u, sy + 0.16 * HH], [sx + 96 * k * u + tv * 0.5, sy - 0.04 * HH], [sx + 86 * k * u + tv, sy - 0.24 * HH], [sx + 64 * k * u + tv, sy - 0.3 * HH], [sx + 52 * k * u + tv * 0.7, sy - 0.22 * HH]], o.tail, 10 * u);
  }
  // ---- legs + feet (not rotated) ----
  p.rot = null;
  if (mode === "sit") {
    for (const side of [-1, 1]) {
      const h     = [300 + side * 15 * u, hipY], k     = [300 + side * 36 * u, hipY + 0.2 * HH], f     = [300 + side * 44 * u, sole - 8 * u];
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
    }
  } else if (mode === "fall") {
    const legs                 = [
      [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
      [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]],
    ];
    legs.forEach(([h, k, f], i) => {
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
    });
  } else if (o.dress) {
    for (const side of [-1, 1]) {
      const fx = 300 + side * 12 * u, fy = sole - 4 * u;
      p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
    }
  } else {
    const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
    for (const [side, ph] of [[-1, 0], [1, 0.5]]         ) {
      const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
      const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
      const k     = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
      p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
    }
  }
  // ---- upper body: rotates about the hips (tilt + a small weight-shift sway on every step) ----
  const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
  const A = tilt + sway;
  p.rot = A ? [rad(A), 300, hipY] : null;
  const dress = !!o.dress && mode !== "sit" && mode !== "fall";
  const T       = { a: ((Bd.tw / 2) * W) / 1.06, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: Bd.shoulders ? 3.8 : 2.2, nBot: Bd.shoulders ? 2.0 : 2.6,
    egg: Bd.shoulders ? -0.24 : o.build === "stout" ? 0.17 : 0.12,
    asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const sh = (side        )     => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const hang = (side        , fwd        )               => {
    const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
    const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
    return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
  };
  const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
  // rifle at the order: butt by the right hip, held by the hanging right hand, muzzle past the crown
  const R0     = [300 + 47 * u, torsoBot + 0.12 * HH], R1     = [300 + 64 * u, crown - 0.32 * HH];
  const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
                                                   
  const arms        = [];
  if (mode === "sit") for (const side of [-1, 1]) { const S = sh(side), Hs = [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]; // hands on the lap: elbow halfway
    arms.push({ pts: [S, [tcx + side * (1.16 * T.a + 8 * u), (S[1] + Hs[1]) / 2 + 0.04 * HH], Hs], front: false }); }
  else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
  else if (opts.armsUp !== undefined) { // both arms raised (stretch, cheer, lifting overhead): 0 hanging .. 1 straight up
    const k = clamp(opts.armsUp, 0, 1);
    for (const side of [-1, 1]) { const S = sh(side), Hg = hang(side, 0), Up = [S, [tcx + side * (1.15 * T.a + 10 * u), S[1] - 0.55 * HH], [tcx + side * (1.0 * T.a + 8 * u), S[1] - 1.22 * HH]];
      // the bones ROTATE outward from hanging to raised (lengths blend), so the arm never shrinks halfway (família C)
      const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
      const turn = (a0, a1) => { let d = a1 - a0; while (side > 0 ? d > 0 : d < 0) d -= side * 2 * Math.PI; return a0 + d * k; }; // outward way round
      const l1 = len(S, Hg[1]) + (len(S, Up[1]) - len(S, Hg[1])) * k, l2 = len(Hg[1], Hg[2]) + (len(Up[1], Up[2]) - len(Hg[1], Hg[2])) * k;
      const t1 = turn(ang(S, Hg[1]), ang(S, Up[1])), t2 = turn(ang(Hg[1], Hg[2]), ang(Up[1], Up[2]));
      const E = [S[0] + Math.cos(t1) * l1, S[1] + Math.sin(t1) * l1], Hd = [E[0] + Math.cos(t2) * l2, E[1] + Math.sin(t2) * l2];
      arms.push({ pts: [S, E, Hd], front: k > 0.3 }); }
  }
  else if (opts.hug) { // arms wrapped around the chest (cold, shivering)
    for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.12 * T.a + 6 * u), chin + 0.6 * HH], [tcx - side * 0.42 * T.a, chin + 0.34 * HH]], front: true });
  }
  else if (opts.type) { // typing at a desk: hands low in front of the belly (type 1 = one finger pecking, 2 = both hands flying)
    const hy = chin + 0.98 * HH, tap = opts.tap ?? 0;
    if (opts.type === 1) { arms.push({ pts: hang(-1, 0), front: false }); arms.push({ pts: [sh(1), [tcx + 1.15 * T.a + 6 * u, chin + 0.6 * HH], [tcx + 0.45 * T.a, hy - 10 * u * tap]], front: true }); }
    else for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 6 * u), chin + 0.6 * HH], [tcx + side * 0.55 * T.a, hy - 8 * u * (side > 0 ? tap : 1 - tap)]], front: true });
  }
  else if (opts.seal !== undefined || opts.oneHand) { // ninja hand seals: both hands meet at the chest (or one hand raised)
    const cy = chin + 0.36 * HH;
    if (opts.oneHand) { arms.push({ pts: hang(-1, 0), front: false }); arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 6 * u, chin + 0.55 * HH], [tcx + 0.25 * T.a, cy]], front: true }); }
    else for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.12 * T.a + 6 * u), chin + 0.55 * HH], [tcx + side * 3 * u, cy]], front: true });
  }
  else {
    arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
    if (rifle) {
      const G = lerp2(R0, R1, 0.1);
      arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
    } else if (wave !== undefined) {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
    } else if (opts.pointCam) {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.05 * T.a + 6 * u, S[1] + 0.25 * HH], [tcx + 0.55 * T.a, S[1] + 0.12 * HH]], front: true, point: true });
    } else if (prop === "icecream") {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
    } else if (Array.isArray(prop)) {
      const S = sh(1), k = clamp(prop[1], 0, 1);
      const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
      const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
      arms.push({ pts: [S, E, Hd], front: true });
    } else arms.push({ pts: hang(1, sw), front: false });
  }
  JOINTS.segs = arms.map((a) => ({ type: 'armF', tcx, pts: a.pts.map((q) => [...q]) }));
  const drawArm = (a     ) => {
    if (o.sleeve) { // thick sleeved arm (the user's modular arm sheet): jacket-colour tube, cobalt cuff, round skin hand
      const c = curve(a.pts[0], a.pts[1], a.pts[2]), n = c.length, hx = a.pts[2][0], hy = a.pts[2][1];
      const k = c[Math.max(0, n - 3)], dx = hx - k[0], dy = hy - k[1], dl = Math.hypot(dx, dy) || 1, cuff = [hx - dx / dl * 5 * u, hy - dy / dl * 5 * u];
      const aw = Bd.aw ?? 1;
      p.band(c.slice(0, n - 1).concat([cuff]), o.jacket, 12 * u * aw, 1.8 * u, "round");
      p.band([[cuff[0] - dx / dl * 2.6 * u, cuff[1] - dy / dl * 2.6 * u], [cuff[0] + dx / dl * 1.2 * u, cuff[1] + dy / dl * 1.2 * u]], o.cuff ?? "#2b5b84", 13.5 * u * aw, 1.6 * u);
      p.ell(hx + dx / dl * 3 * u, hy + dy / dl * 3 * u, 7 * u * Math.sqrt(aw), 7 * u * Math.sqrt(aw), skin, 1.8 * u); return; }
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol); p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u); };
  // behind the body: rifle, sword, arms
  if (rifle) {
    p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  if (o.sword && mode !== "sit") {
    const s0     = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
    p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // torso / dress: shaded fill -> clothing clipped to it -> thick-thin ink ring
  if (dress) {
    const D       = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, o.dress , mul(o.dress , SH_CLOTH), light);
    p.inkRing(dp, ow, thick);
    const Sw       = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: seed + 8 };
    const sp = blobPts(300, chin + 0.12 * HH, Sw);
    p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.inkRing(sp, ow * 0.9, thick);
  } else {
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, () => {
      if (o.belt) {
        for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt , 5.5 * u, 1.8 * u);
        const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
        p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
      }
      if (o.gi) { // martial-arts kimono: inner V, left lapel crossing over the right down to the belt (no buttons)
        const gi = o.gi, top = chin - 0.08 * HH, cross = torsoBot - 0.36 * HH, gola = gi.gola ?? shade(o.jacket, 0.82);
        p.poly([[tcx - 0.3 * T.a, top], [tcx + 0.3 * T.a, top], [tcx + 0.04 * T.a, chin + 0.46 * HH]], gi.inner ?? skin, 0);
        p.band([[tcx - 0.36 * T.a, top], [tcx + 0.06 * T.a, chin + 0.44 * HH]], gola, 6.5 * u, 1.6 * u);
        p.band([[tcx + 0.36 * T.a, top], [tcx - 0.42 * T.a, cross]], gola, 6.5 * u, 1.6 * u);
        p.stroke([[tcx - 0.42 * T.a, cross], [tcx - 0.2 * T.a, torsoBot]], 1.4 * u, shade(o.jacket, 0.7));
      }
      const sashCol = o.sash ?? (o.gi ? (o.gi.faixa ?? "#2b2b33") : null);
      if (sashCol) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], sashCol, 0.13 * HH, 1.8 * u);
      if (o.suit) { // office blazer: shirt V, tie, lapels
        const top = chin - 0.08 * HH, vb = chin + 0.62 * HH;
        p.poly([[tcx - 0.5 * T.a, top], [tcx + 0.5 * T.a, top], [tcx, vb]], o.shirt || '#f4f4f0', 1.6 * u);
        p.poly([[tcx - 0.09 * T.a, chin + 0.0 * HH], [tcx + 0.09 * T.a, chin + 0.0 * HH], [tcx + 0.13 * T.a, chin + 0.42 * HH], [tcx, chin + 0.52 * HH], [tcx - 0.13 * T.a, chin + 0.42 * HH]], o.tie || '#b8262e', 1.6 * u);
        p.poly([[tcx - 0.09 * T.a, chin - 0.02 * HH], [tcx + 0.09 * T.a, chin - 0.02 * HH], [tcx + 0.07 * T.a, chin + 0.06 * HH], [tcx - 0.07 * T.a, chin + 0.06 * HH]], shade(o.tie || '#b8262e', 0.8), 1.4 * u);
        for (const s of [-1, 1]) p.poly([[tcx + s * 0.5 * T.a, top], [tcx + s * 0.72 * T.a, chin + 0.2 * HH], [tcx + s * 0.42 * T.a, chin + 0.3 * HH], [tcx + s * 0.02 * T.a, vb]], shade(o.jacket, 0.85), 1.6 * u);
        for (let i = 0; i < 2; i++) { const y = vb + 0.12 * HH + i * 0.2 * HH; p.dot(tcx, y, 3 * u, INK); p.dot(tcx, y, 2.2 * u, shade(o.jacket, 0.6)); }
      }
      if (o.tee) { // t-shirt: lighter raglan shoulders + a small logo tick
        for (const s of [-1, 1]) p.poly([[tcx + s * 0.3 * T.a, chin - 0.06 * HH], [tcx + s * 1.1 * T.a, chin - 0.02 * HH], [tcx + s * 1.1 * T.a, chin + 0.34 * HH], [tcx + s * 0.62 * T.a, chin + 0.04 * HH]], o.tee, 0);
        p.stroke([[tcx + 0.3 * T.a, chin + 0.3 * HH], [tcx + 0.36 * T.a, chin + 0.34 * HH], [tcx + 0.5 * T.a, chin + 0.24 * HH]], 1.6 * u, '#e8e8e4');
      }
      if (!o.suit && !o.noButtons && !o.gi) for (let i = 0; i < 4; i++) {
        const y = chin + 0.12 * HH + i * 0.2 * HH;
        if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
        p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK); p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
      }
    });
    { const sc = o.sash ?? (o.gi ? (o.gi.faixa ?? "#2b2b33") : null);
      if (sc) { const s = facing || 1; p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], sc, 1.6 * u);
        if (o.gi) p.poly([[tcx + s * 0.35 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.42 * T.a, torsoBot + 0.08 * HH], [tcx + s * 0.22 * T.a, torsoBot + 0.04 * HH]], sc, 1.6 * u); } }
    p.inkRing(tp, ow, thick);
    if (o.skirt) { // a flared knee-length skirt from the waist; the blouse hem shows above it
      const y0 = torsoBot - 0.1 * HH, y1 = torsoBot + 0.62 * HH, a0 = 0.9 * T.a, a1 = 1.3 * T.a, vs = (opts.vento ?? 0) * 0.25 * T.a, sk = [[tcx - a0, y0], [tcx + a0, y0], [tcx + a1 + vs, y1]];
      for (let k = 6; k >= 0; k--) { const x = tcx - a1 + vs + (2 * a1 * k) / 6; sk.push([x, y1 + (k % 2 ? 4 * u : 0)]); }
      p.gradFill(sk, o.skirt, mul(o.skirt, SH_CLOTH), light); p.inkRing(sk, ow * 0.9, thick);
      for (const f of [-0.5, 0, 0.5]) p.stroke([[tcx + f * a0, y0 + 0.08 * HH], [tcx + f * a1 * 1.05, y1 - 0.05 * HH]], 1.4 * u, mul(o.skirt, [0.7, 0.7, 0.7]));
    }
    if (o.scarf) { // short scarf: a wrap at the neck and one tail falling over the chest
      const sw = 0.85 * T.a, sy = chin + 0.04 * HH, tl = 0.62 * HH * (mode === 'sit' ? 0.7 : 1);
      p.poly([[tcx + 0.18 * T.a, sy], [tcx + 0.42 * T.a, sy + 0.02 * HH], [tcx + 0.55 * T.a, sy + tl], [tcx + 0.43 * T.a, sy + tl - 0.03 * HH], [tcx + 0.3 * T.a, sy + tl + 0.02 * HH]], shade(o.scarf, 0.85), 1.6 * u);
      const wr = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; wr.push([tcx + sw * Math.cos(a), sy + 0.05 * HH * Math.sin(a)]); } for (let i = 24; i >= 0; i--) { const a = Math.PI * i / 24; wr.push([tcx + sw * Math.cos(a), sy - 0.1 * HH + 0.04 * HH * Math.sin(a)]); }
      p.poly(wr, o.scarf, 1.8 * u);
    }
  }
  if (o.haori && mode !== "sit") {
    const hz = o.haori, hem = torsoBot + 0.62 * HH;
    const vt = (opts.vento ?? 0) * 0.35 * T.a; // follow-through: the hem swings after a movement (anim.js balanco)
    for (const s of [-1, 1]) {
      const pts = [[tcx + s * 0.25 * T.a, chin + 0.02 * HH], [tcx + s * 1.02 * T.a, chin + 0.08 * HH], [tcx + s * 1.22 * T.a + vt, hem], [tcx + s * 0.42 * T.a + vt, hem]];
      p.poly(pts, hz.base, 0);
      p.clip(pts, () => {
        const g = p.g;
        if (hz.kind === "zigzag") { for (let y = chin; y < hem + 40; y += 0.22 * HH) { const zz = []; for (let x = tcx - 1.4 * T.a, k = 0; x < tcx + 1.4 * T.a; x += 0.18 * T.a, k++) zz.push([x, y + (k % 2 ? 0.07 : -0.07) * HH]); p.stroke(zz, 2.6 * u, hz.accent); } }
        else if (hz.kind === "waves") { for (let y = chin + 0.1 * HH, r = 0; y < hem + 40; y += 0.16 * HH, r++) for (let x = tcx - 1.5 * T.a + (r % 2) * 0.16 * T.a; x < tcx + 1.5 * T.a; x += 0.32 * T.a) { p.arc(x, y, 0.15 * T.a, 0.15 * T.a, 180, 360, 2.2 * u, hz.accent); p.arc(x, y, 0.08 * T.a, 0.08 * T.a, 180, 360, 1.6 * u, hz.accent); } }
        else if (hz.kind === "suns") { for (let y = chin + 0.15 * HH, r = 0; y < hem + 40; y += 0.3 * HH, r++) for (let x = tcx - 1.4 * T.a + (r % 2) * 0.25 * T.a; x < tcx + 1.4 * T.a; x += 0.5 * T.a) { p.ell(x, y, 0.12 * T.a, 0.12 * T.a, hz.accent, 1.2 * u); } }
        else if (hz.kind === "plain") { }
        else if (hz.kind === "stripes") { for (let x = tcx - 1.5 * T.a; x < tcx + 1.5 * T.a; x += 0.28 * T.a) p.stroke([[x, chin], [x + 0.2 * T.a, hem + 40]], 4 * u, hz.accent); }
        else if (hz.kind === "petals") { for (let y = chin + 0.12 * HH, r = 0; y < hem + 40; y += 0.24 * HH, r++) for (let x = tcx - 1.4 * T.a + (r % 2) * 0.2 * T.a; x < tcx + 1.4 * T.a; x += 0.4 * T.a) for (let q = 0; q < 5; q++) { const an = q * 1.2566; p.ell(x + Math.cos(an) * 0.06 * T.a, y + Math.sin(an) * 0.06 * T.a, 0.05 * T.a, 0.05 * T.a, hz.accent, 0); } }
        if (hz.hem) p.poly([[tcx - 1.6 * T.a, hem - 0.12 * HH], [tcx + 1.6 * T.a, hem - 0.12 * HH], [tcx + 1.6 * T.a, hem + 40], [tcx - 1.6 * T.a, hem + 40]], hz.hem, 0);
      });
      p.poly(pts, null, ow * 0.9);
    }
  }
  // in front of the body: hands holding props
  if (opts.out) { opts.out.hand = arms[arms.length - 1].pts[2]; opts.out.hand2 = arms[0].pts[2]; }
  if (opts.type) {
    for (const a of arms) if (a.front) {
      p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
      const [hx, hy] = a.pts[2];
      if (opts.type === 1) { p.ell(hx, hy, 7 * u, 6 * u, skin, 1.8 * u); p.poly([[hx - 2 * u, hy + 3 * u], [hx + 2 * u, hy + 3 * u], [hx + 2 * u, hy + 13 * u], [hx - 2 * u, hy + 13 * u]], skin, 1.5 * u); }
      else { p.ell(hx, hy, 9 * u, 6 * u, skin, 1.8 * u); for (let k = -1.5; k <= 1.5; k++) p.poly([[hx + k * 4 * u - 1.6 * u, hy + 3 * u], [hx + k * 4 * u + 1.6 * u, hy + 3 * u], [hx + k * 4 * u + 1.6 * u, hy + 9 * u], [hx + k * 4 * u - 1.6 * u, hy + 9 * u]], skin, 1.2 * u); }
    }
  }
  if (opts.seal !== undefined || opts.oneHand) {
    for (const a of arms) if (a.front) { if (o.sleeve && opts.oneHand) drawArm(a); else p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol); }
    const cx = opts.oneHand ? tcx + 0.25 * T.a : tcx, cy = chin + 0.36 * HH, k = (opts.seal ?? 0) % 4;
    if (opts.oneHand && o.sleeve) { }
    else if (opts.oneHand) { p.ell(cx, cy, 7 * u, 8 * u, skin, 1.8 * u); p.poly([[cx - 4 * u, cy - 5 * u], [cx + 2 * u, cy - 5 * u], [cx + 2 * u, cy - 20 * u], [cx - 4 * u, cy - 20 * u]], skin, 1.6 * u); p.poly([[cx + 2 * u, cy - 5 * u], [cx + 7 * u, cy - 5 * u], [cx + 7 * u, cy - 18 * u], [cx + 2 * u, cy - 18 * u]], skin, 1.6 * u); }
    else {
      const fing = [[1, 2], [1], [1, 2, 3], []][k];
      for (const [i, fx] of fing.map((f, i) => [i, f])) p.poly([[cx - 6 * u + i * 4 * u, cy - 6 * u], [cx - 2 * u + i * 4 * u, cy - 6 * u], [cx - 2 * u + i * 4 * u, cy - 20 * u - (i === 0 ? 2 * u : 0)], [cx - 6 * u + i * 4 * u, cy - 20 * u]], skin, 1.6 * u);
      p.ell(cx - 5 * u, cy, 8 * u, 9 * u, skin, 1.8 * u); p.ell(cx + 5 * u, cy, 8 * u, 9 * u, skin, 1.8 * u);
      p.stroke([[cx, cy - 7 * u], [cx, cy + 7 * u]], 1.4 * u);
    }
  }
  for (const a of arms) if (a.front && opts.seal === undefined && !opts.oneHand && !opts.type) {
    drawArm(a);
    const [hx, hy] = a.pts[2];
    if (a.point) { // fist seen from the front, index finger pointing out of the screen
      const v = 1.45 * u;
      p.ell(hx + 8 * v, hy + 14 * v, 16 * v, 13 * v, o.jacket, 2.4 * v);                                    // sleeve cuff coming at the lens
      p.ell(hx, hy, 15 * v, 13 * v, skin, 2.4 * v);                                                          // fist
      for (let i = 0; i < 3; i++) p.ell(hx - 7 * v + i * 7 * v, hy + 8 * v, 4.2 * v, 3.6 * v, skin, 1.6 * v); // curled fingers
      p.ell(hx - 13 * v, hy + 1 * v, 5 * v, 7 * v, skin, 1.8 * v);                                            // thumb
      p.poly([[hx - 6 * v, hy - 4 * v], [hx + 6 * v, hy - 4 * v], [hx + 7 * v, hy - 14 * v], [hx - 5 * v, hy - 15 * v]], skin, 2.2 * v); // index finger, foreshortened toward the lens
      p.ell(hx + 1 * v, hy - 16 * v, 8 * v, 7.5 * v, skin, 2.4 * v); p.ell(hx + 1 * v, hy - 15 * v, 4.6 * v, 3.8 * v, mul(skin, [0.95, 0.85, 0.85]), 1.4 * v); // fingertip + nail facing us
      for (let i = 0; i < 8; i++) { const a2 = i * Math.PI / 4 + 0.2; p.stroke([[hx + 1 * v + Math.cos(a2) * 13 * v, hy - 16 * v + Math.sin(a2) * 13 * v], [hx + 1 * v + Math.cos(a2) * 20 * v, hy - 16 * v + Math.sin(a2) * 20 * v]], 1.6 * v); }
    } else if (prop === "icecream") {
      p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
      p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    } else if (Array.isArray(prop) && prop[0] === 0) {
      p.dot(hx, hy, 6.5 * u); // open hand, nothing held (the sphere is a 3D object)
    } else if (Array.isArray(prop)) {
      const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
      const Rh = (pts      ) => rotPts(pts, ang, hx, hy);
      p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
      p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    }
  }
  if (prop === "shako") { // carried by the left hand
    const [hx, hy] = arms[0].pts[2];
    p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
    p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
    p.dot(hx, hy, 5.5 * u);
  }
  // ---- head: rotates with the body, plus its own tilt about the chin ----
  const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
  p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
  hatBehind(p, o, H, 300, hc, light, thick, ow, false);
  const hp = blobPts(300, hc, H);
  if (o.buns) for (const s of [-1, 1]) p.ell(300 + s * 0.98 * H.a, hc - 0.55 * H.b, 0.32 * H.a, 0.3 * H.a, o.hair, 9 * (W / 100) * 0.35);
  if (o.monkey) for (const s of [-1, 1]) { p.ell(300 + s * 1.02 * H.a, hc - 0.05 * H.b, 0.3 * H.a, 0.34 * H.a, skin, 9 * (W / 100) * 0.35); p.ell(300 + s * 1.04 * H.a, hc - 0.05 * H.b, 0.16 * H.a, 0.19 * H.a, o.monkey, 0); }
  if (o.pigEars) for (const s of [-1, 1]) p.poly([[300 + s * 0.45 * H.a, hc - 0.85 * H.b], [300 + s * 1.05 * H.a, hc - 1.15 * H.b], [300 + s * 0.85 * H.a, hc - 0.45 * H.b]], skin, 9 * (W / 100) * 0.35);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  if (o.spikes) { // messy spiky hair in our own shape: a jagged mass over the top of the head, sweeping to one side,
    // uneven tips, two short side spikes; the hair cap drawn next covers the roots
    const L = o.spikes === 'short' ? [0.1, 0.2, 0.16, 0.24, 0.18, 0.26, 0.2, 0.24, 0.17, 0.22, 0.15, 0.1] : [0.28, 0.5, 0.42, 0.66, 0.52, 0.72, 0.48, 0.6, 0.36, 0.22], n = L.length, lean = o.spikes === 'short' ? 0.12 : 0.22, pts = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * (1.08 + 0.84 * i / n); pts.push([300 + Math.cos(a) * H.a * 0.98, hc + Math.sin(a) * H.b * 0.92]);
      if (i < n) { const am = Math.PI * (1.08 + 0.84 * (i + 0.5) / n) + lean, r = 1 + L[i]; pts.push([300 + Math.cos(am) * H.a * r, hc + Math.sin(am) * H.b * r]); } }
    pts.push([300 + H.a * 0.55, hc - H.b * 0.2], [300 - H.a * 0.55, hc - H.b * 0.2]);
    p.shadedFill(pts, o.hair, mul(o.hair, SH_FELT), light, H.a, 0.35); p.poly(pts, null, 2.2 * (W / 100));
    if (o.spikes !== 'short') for (const sd of [-1, 1]) { const bx = 300 + sd * H.a * 0.98, by = hc - H.b * 0.25;
      const sp = [[bx, by - 0.22 * H.b], [bx + sd * 0.34 * H.a, by + 0.02 * H.b], [bx, by + 0.14 * H.b]]; p.poly(sp, o.hair, 2.2 * (W / 100)); }
  }
  hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  if (o.monkey) { const fx = 300 + facing * 0.06 * W; p.ell(fx, hc + 0.18 * H.b, 0.62 * H.a, 0.55 * H.b, o.monkey, 0); p.ell(fx - 0.25 * H.a, hc - 0.12 * H.b, 0.3 * H.a, 0.3 * H.b, o.monkey, 0); p.ell(fx + 0.25 * H.a, hc - 0.12 * H.b, 0.3 * H.a, 0.3 * H.b, o.monkey, 0); }
  if (o.beard) { // beard that wraps the jaw BELOW the mouth (the mouth and the eyes stay free)
    const bl = o.beardLen ?? 0.7, fx0 = 300 + facing * 0.07 * W, pts = [];
    for (let i = 0; i <= 20; i++) { const t = i / 20, a = Math.PI * (0.02 + 0.96 * t);
      pts.push([fx0 + Math.cos(a) * 0.47 * W, hc + 0.12 * H.b + Math.sin(a) * (0.3 + bl * Math.sin(Math.PI * t) ** 1.5) * H.b * 1.2]); }
    for (let i = 20; i >= 0; i--) { const t = i / 20, a = Math.PI * (0.06 + 0.88 * t);
      pts.push([fx0 + Math.cos(a) * 0.36 * W, hc + 0.2 * H.b + Math.sin(a) * 0.48 * H.b]); }
    p.poly(pts, o.beard, 2 * u);
  }
  faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout", !!o.noBrows, o.browCol);
  { // anime reactions drawn over the face: react: 'gota' | 'veia' | 'brilho' | 'lagrimas' | 'rubor' | 'sombra' (or a list)
    const R = [].concat(opts.react ?? []), fxc = 300 + 7 * u * facing, s1 = facing || 1;
    if (R.includes('rubor')) for (const s of [-1, 1]) { p.ell(fxc + s * 20 * u, hc + 9 * u, 8 * u, 4 * u, 'rgba(240,110,130,0.55)', 0);
      for (let k = -1; k <= 1; k++) p.stroke([[fxc + s * 20 * u + k * 4 * u - 1.5 * u, hc + 11 * u], [fxc + s * 20 * u + k * 4 * u + 1.5 * u, hc + 7 * u]], 1.2 * u, 'rgba(200,60,90,0.8)'); }
    if (R.includes('lagrimas')) for (const s of [-1, 1]) { const x = fxc + s * 13 * u;
      p.poly([[x - 3 * u, hc + 4 * u], [x + 3 * u, hc + 4 * u], [x + 4 * u + s * 2 * u, hc + 30 * u], [x - 1 * u + s * 2 * u, hc + 31 * u]], '#8fd0ff', 1.4 * u); }
    if (R.includes('brilho')) for (const s of [-1, 1]) { // sparkling eyes: big white star + small dot (use with open eyes: smile, shock, determined)
      const x = fxc + s * 13 * u + 2 * u, y = hc - 3 * u, r = 7.5 * u;
      p.poly([[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], '#ffffff', 1.2 * u);
      p.ell(x - 4 * u, y + 5 * u, 1.8 * u, 1.8 * u, '#ffffff', 0); }
    if (R.includes('gota')) { // big anime sweat drop on the temple, outside the head outline
      const x = 300 + s1 * 0.56 * W, y = hc - 0.45 * H.b, k = 2.2 * u;
      p.poly([[x, y - 9 * k], [x + 5 * k, y + 2 * k], [x + 3.2 * k, y + 6.5 * k], [x, y + 7.6 * k], [x - 3.2 * k, y + 6.5 * k], [x - 5 * k, y + 2 * k]], '#9fd4ff', 2.2 * u);
      p.ell(x - 1.8 * k, y + 2.5 * k, 1.2 * k, 2.2 * k, '#ffffff', 0); }
    if (R.includes('veia')) { // anger vein: four red arcs forming a cross, on the forehead corner
      const x = 300 - s1 * 0.3 * W, y = hc - 0.6 * H.b, r = 11 * u;
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.arc(x + dx * r * 0.75, y + dy * r * 0.75, r * 0.72, r * 0.72, dx < 0 ? (dy < 0 ? 270 : 0) : (dy < 0 ? 180 : 90), dx < 0 ? (dy < 0 ? 360 : 90) : (dy < 0 ? 270 : 180), 4 * u, '#e2453c'); }
    if (R.includes('sombra')) { for (let k = -3; k <= 3; k++) p.stroke([[fxc + k * 7 * u, hc - 0.85 * H.b], [fxc + k * 7 * u, hc - 0.85 * H.b + (12 + (k % 2 ? 6 : 0)) * u]], 1.6 * u, 'rgba(60,70,140,0.75)'); }
  }
  if (o.snout) { const sx = 300 + facing * 0.08 * W, sy = hc + 0.2 * H.b; p.ell(sx, sy, 0.22 * W, 0.15 * W, o.snout, 2.4 * (W / 100)); for (const s of [-1, 1]) p.ell(sx + s * 0.07 * W, sy, 0.03 * W, 0.045 * W, "#6a2a3a", 0); }
  if (o.circlet) { const by = hc - 0.62 * H.b; p.clip(hp, () => { p.poly([[300 - 1.2 * H.a, by - 0.07 * H.b], [300 + 1.2 * H.a, by - 0.07 * H.b], [300 + 1.2 * H.a, by + 0.08 * H.b], [300 - 1.2 * H.a, by + 0.08 * H.b]], o.circlet, 0); }); p.stroke([[300 - 0.95 * H.a, by - 0.07 * H.b], [300 + 0.95 * H.a, by - 0.07 * H.b]], 1.6 * (W / 100)); p.stroke([[300 - 0.95 * H.a, by + 0.08 * H.b], [300 + 0.95 * H.a, by + 0.08 * H.b]], 1.6 * (W / 100)); }
  if (o.glasses) { const gu = W / 100, gx = 300 + 7 * gu * facing; for (const s of [-1, 1]) p.ell(gx + s * 13 * gu, hc, 10 * gu, 9 * gu, null, 2.6 * gu); p.stroke([[gx - 3 * gu, hc - 2 * gu], [gx + 3 * gu, hc - 2 * gu]], 2.6 * gu); }
  if (o.band) { // ninja headband with our own three-wave plate
    const by = hc - 0.5 * H.b;
    p.clip(hp, () => { p.poly([[300 - 1.2 * H.a, by - 0.1 * H.b], [300 + 1.2 * H.a, by - 0.1 * H.b], [300 + 1.2 * H.a, by + 0.12 * H.b], [300 - 1.2 * H.a, by + 0.12 * H.b]], o.band, 0); });
    const pw = 0.42 * W, ph = 0.26 * H.b, px = 300 + facing * 0.06 * W;
    p.poly([[px - pw / 2, by - ph / 2], [px + pw / 2, by - ph / 2], [px + pw / 2, by + ph / 2], [px - pw / 2, by + ph / 2]], "#c9ced6", 2.2 * u);
    for (const k of [-1, 0, 1]) p.arc(px + k * pw * 0.26, by + ph * 0.1, pw * 0.1, ph * 0.22, 190, 350, 1.8 * u, "#4a5160");
  }
  if (o.demon) { // original oni: horns, cheek marks, crescent mark on the forehead
    const dm = o.demon;
    for (const s of [-1, 1]) {
      const bx = 300 + s * 0.28 * W, by = hc - 0.86 * H.b;
      p.poly([[bx - 0.07 * W, by + 0.06 * H.b], [bx + s * 0.05 * W, by - 0.55 * H.b], [bx + 0.07 * W, by + 0.06 * H.b]], dm.horn ?? "#e8e0d0", 2.4 * u);
      p.stroke([[300 + s * 0.22 * W, hc + 0.15 * H.b], [300 + s * 0.34 * W, hc + 0.3 * H.b]], 2.4 * u, dm.mark ?? "#c0304a");
      p.stroke([[300 + s * 0.2 * W, hc + 0.27 * H.b], [300 + s * 0.31 * W, hc + 0.42 * H.b]], 2.4 * u, dm.mark ?? "#c0304a");
    }
    if (dm.crescent) { p.arc(300, hc - 0.5 * H.b, 0.09 * W, 0.09 * W, 200, 340, 3 * u, dm.crescent); }
  }
  if (o.mask) { // surgical face mask (original add-on)
    const mx = 300 + facing * 0.08 * W, my = hc + 0.42 * H.b, mw = 0.62 * W, mh = 0.42 * H.b;
    p.stroke([[mx - mw * 0.5, my - mh * 0.2], [mx - 0.5 * W, hc - 0.05 * H.b]], 2.2 * u, "#cfd6dc");
    p.stroke([[mx + mw * 0.5, my - mh * 0.2], [mx + 0.5 * W, hc - 0.05 * H.b]], 2.2 * u, "#cfd6dc");
    p.poly([[mx - mw * 0.5, my - mh * 0.45], [mx + mw * 0.5, my - mh * 0.45], [mx + mw * 0.44, my + mh * 0.5], [mx, my + mh * 0.62], [mx - mw * 0.44, my + mh * 0.5]], o.mask, 2.6 * u);
    
  }
  p.rot = null;
};

                        
                                                                                                                                    
                                                                                                                         
                                                 
                                                                                                     
                          
  

/** two-bone leg, knee bending forward (+x) */
const ik = (hip    , ank    , l1        , l2        )     => {
  const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
  return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
};

/** hip height of the seated kid in `swing` mode (design units); swingKid seats the torso bottom on the plank */
const SWING_HIP = 733;

/** side view facing screen-right; march footfalls land at phase 0 (near foot) and 0.5 (far foot), like the front view.
 *  The stance foot is planted: it slides back at exactly the walking speed while the hip rises and falls over it. */
export const bodySide = (p     , o        , opts          ) => {
  const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H       = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd(seed, 7) - 0.5)) };
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
  const thick = thickAngle(light), ow = 5 * u;
  const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
  const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
                                                        
  const legs         = [];
  let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
  if (mode === "march") {
    const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
    const st = (ph        ) => {
      const c = (((phase + ph) % 1) + 1) % 1;
      if (c < 0.5) { const s = c / 0.5; return { x: S / 2 - S * s, h: 0, stance: true, s }; }
      const s = (c - 0.5) / 0.5; // swing: cycloid in world space, so the foot leaves and lands at zero ground speed
      return { x: -S / 2 + S * s - (S / Math.PI) * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: false, s };
    };
    const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
    const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
    hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
    for (const [L, near] of [[fL, false], [nL, true]]         )
      legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near });
    lean = 4 + 3 * Math.cos(2 * two * phase); // 7 deg at contact, 1 deg at passing
    nearFwd = nL.x / (S / 2);
  } else if (mode === "push") {
    hipY = ankY - 0.87 * legLen;
    legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: false }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: true });
    lean = 14 * pose;
  } else if (mode === "swing") {
    hipY = SWING_HIP;
    const a = rad(60 * pose);
    for (const [dx, near] of [[-6, false], [0, true]]         ) {
      const knee     = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
      legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near });
    }
  } else {
    legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: false }, { ank: [300 + 4 * u, ankY], pitch: 0, near: true });
  }
  const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip     = [300, hipY];
  p.rot = null;
  for (const L of legs) {
    const knee = mode === "swing" ? ([300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u]      ) : ik(hip, L.ank, l1, l2);
    const hp0     = [300 + (L.near ? 0 : -5 * u), hipY];
    p.stroke([hp0, knee, L.ank], 5.8 * u, L.near ? nearCol : farCol);
    const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
    footStroke(p, [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u],
      7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
  }
  // ---- upper body leans about the hip ----
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  const T       = { a: (o.build === "stout" ? 0.36 : 0.31) * W, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.5, egg: 0.1, asym: 0.06,
    rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
  const S     = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH;
  const swingArm = (ang        )               => {
    const e     = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16); // the forearm always folds forward (elbow tip backward), also on the back swing
    return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
  };
  const rifle = !!o.rifle && (mode === "march" || mode === "stand");
  const B0     = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1     = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH];
  let near              , far                     ;
  if (mode === "swing") { const hn = [300 + 6 * u, chin - 0.3 * HH], hf = [300 + 2 * u, chin - 0.36 * HH]; // raised arms: elbow halfway up and in front (equal bones)
    near = [S, [(S[0] + hn[0]) / 2 + 14 * u, (S[1] + hn[1]) / 2], hn]; far = [S, [(S[0] + hf[0]) / 2 + 10 * u, (S[1] + hf[1]) / 2], hf]; }
  else if (mode === "push") {
    const reach = 0.55 * HH + 0.45 * HH * pose;
    let hN     = [S[0] + reach, S[1] + 0.06 * HH];
    if (opts.hand) {
      // target is in final canvas units; the arm is drawn inside the lean rotation, so undo it
      const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
      const tg     = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
      hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
    }
    near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN];
    far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 + 0.03 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]]; // elbow below the line, like the near arm
  } else if (rifle) { near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0]; far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0); }
  else { near = swingArm(rad(-30) * nearFwd); far = mode === "march" ? swingArm(rad(30) * nearFwd) : null; }
  JOINTS.segs = [{ type: 'arm', src: 'lado', far: false, pts: near.map((q) => [...q]) }].concat(far ? [{ type: 'arm', src: 'lado', far: true, pts: far.map((q) => [...q]) }] : []);
  if (far) { p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm); p.dot(far[2][0], far[2][1], 5.5 * u); }
  p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
  p.clip(tp, () => {
    if (o.belt) p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt , 5.5 * u, 1.8 * u);
    if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
    if (!o.dress) for (let i = 0; i < 3; i++) { const y = chin + 0.16 * HH + i * 0.24 * HH; p.dot(tcx + 0.8 * T.a, y, 3 * u, INK); p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)); }
  });
  p.inkRing(tp, ow, thick);
  if (rifle) {
    p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol); p.dot(near[2][0], near[2][1], 5.5 * u);
  // ---- head ----
  const hx = 300 + 4 * u;
  hatBehind(p, o, H, hx, hc, light, thick, ow, true);
  const hp = blobPts(hx, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
  p.rot = null;
};

/** rope + seat + seated kid on a 700 x 2300 canvas; the pivot is design (350, 20); kid drawn at 0.92 scale */
export const swingKid = (p     , o        , kick        , expr      , light = DEF_LIGHT, blink         = 0) => {
  const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
  // two ropes from the pivot to the ends of a wide plank, the kid framed between them: a single rope behind the kid
  // ended at the cap and read as a hanging. Far rope behind the kid, near rope drawn over (clear of the face).
  const seat = rope + 18, x0 = 150, x1 = 550;
  p.line([[350, 20], [x0 + 16, seat + 4]], "#a07a4c", 10);
  p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
  const g = p.g;
  g.save();
  g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
  g.scale(k, k);
  bodySide(new Pen(g), o, { expr, mode: "swing", pose: kick, light, seed: 5, blink });
  g.restore();
  p.line([[350, 20], [x1 - 16, seat + 4]], "#a07a4c", 10);
};

// ---------------- effects ----------------
export const fxNote = (p     , kind        , col = "#1f2a44") => {
  p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
  p.stroke([[110, 190], [110, 40]], 14);
  if (kind === 0) p.poly([[110, 40], [170, 70], [170, 110], [110, 82]], col, 8);
  else {
    p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
    p.stroke([[186, 160], [186, 20]], 14);
    p.poly([[110, 40], [186, 20], [186, 50], [110, 70]], col, 8);
  }
};

/** spark / impact star on a 500 x 500 canvas; t in 0..1 */
export const fxBurst = (p     , t        , col = "#fff3b0", rays = 10, r0 = 40, r1 = 230) => {
  const c = 250, e = 1 - (1 - t) ** 3;
  for (let i = 0; i < rays; i++) {
    const a = rad((i * 360) / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
    p.poly([[c + r0 * 0.5 * Math.cos(a + 0.18), c + r0 * 0.5 * Math.sin(a + 0.18)], [c + ra * Math.cos(a), c + ra * Math.sin(a)],
      [c + r0 * 0.5 * Math.cos(a - 0.18), c + r0 * 0.5 * Math.sin(a - 0.18)]], col, Math.max(3, 8 * (1 - t)));
  }
  if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};

/** water splash crown on an 800 x 800 canvas; t in 0..1 */
export const fxSplash = (p     , t        ) => {
  const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
  const blue = "#bfe8ff", deep = "#6cc0f0";
  if (rise > 0.02) {
    const pts       = [];
    for (let i = 0; i < 19; i++) {
      const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
      pts.push([c - 330 + (660 * i) / 18, size - 120 - h]);
    }
    p.poly([...pts, [c + 330, size - 90], [c - 330, size - 90]], blue, 10);
    p.ell(c, size - 100, 360, 46, deep, 10);
  }
  for (let i = 0; i < 8; i++) {
    const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
    if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
  }
};

/** dust puff on a 300 x 300 canvas; t in 0..1 */
export const fxPuff = (p     , t        ) => {
  for (let i = 0; i < 5; i++) {
    const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
    p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
  }
};

/** circling stars on a 420 x 210 canvas */
export const fxStars = (p     , t        ) => {
  for (let i = 0; i < 4; i++) {
    const a = t * Math.PI * 2 + (i * Math.PI) / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts       = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90); pts.push([x + r * Math.cos(b), y + r * Math.sin(b)]); }
    p.poly(pts, "#ffd84a", 6);
  }
};

/** three jittering strain ticks on a 300 x 300 canvas */
export const fxCreak = (p     , t        ) => {
  const j = 6 * Math.sin(t * 40);
  for (const a of [-30, 0, 30]) {
    const b = rad(a - 90);
    p.stroke([[150 + 70 * Math.cos(b) + j, 230 + 70 * Math.sin(b)], [150 + 100 * Math.cos(b) + 10 + j, 230 + 100 * Math.sin(b)],
      [150 + 130 * Math.cos(b) + j, 230 + 130 * Math.sin(b)]], 10);
  }
};

/** flat water ring (drawn top-down) on a 600 x 600 canvas; t in 0..1 */
export const fxRing = (p     , t        ) => {
  // thin light water rings (white crest, pale blue trailing rings), thinning as they spread
  const g = p.g;
  for (let k = 0; k < 3; k++) {
    const u = t - k * 0.22;
    if (u <= 0 || u >= 1) continue;
    g.beginPath(); g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
    g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa"; g.lineWidth = 9 * (1 - u) + 3; g.stroke();
  }
};

/** text-free sign on a 700 x 520 canvas: "no marching in step on the bridge". A bridge (deck + arch + piers), four
 *  identical pairs of marching legs in the same stride (in step), a bold red X over all of it. */
export const fxSign = (p     ) => {
  const g = p.g, RED = "#d42f2f";
  p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
  p.poly(rrect(14, 14, 686, 506, 40), null, 14);
  // bridge: deck, stone arch underneath, two piers
  p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
  g.beginPath(); g.moveTo(112, 470); g.quadraticCurveTo(350, 300, 588, 470);
  g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = "round"; g.stroke();
  for (const x of [88, 612]) p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
  // four identical soldiers' legs mid-stride: same leg forward on every one = in step
  for (const x of [150, 278, 406, 534]) {
    p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);                  // coat hem
    p.stroke([[x - 8, 210], [x + 34, 262], [x + 46, 338]], 15, INK);           // front leg
    p.stroke([[x + 6, 210], [x - 12, 274], [x - 36, 336]], 15, INK);           // back leg
    p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);                          // boots point forward
    p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
  }
  // big red X
  for (const [a, b] of [[[96, 70], [604, 452]], [[604, 70], [96, 452]]]                                          ) {
    p.stroke([a, b], 58, "#ffffff");
    p.stroke([a, b], 42, RED);
  }
};

/** soft cartoon cloud on a 600 x 300 canvas */
export const fxCloud = (p     , seed        ) => {
  const blobs                             = [[150, 190, 80], [250, 150, 105], [360, 160, 95], [450, 195, 70], [300, 210, 90]];
  for (const [x, y, r] of blobs) p.ell(x + ((seed * 37) % 20) - 10, y, r, r * 0.8, "#ffffff", 0);
  p.ell(300, 235, 230, 40, "#ffffff", 0);
};

/** cast shadow on a 128 x 256 canvas: dark soft contact pool at the feet (y 205) and a softer tail that runs up the
 *  canvas = away from the sun, fading with distance; multiply colour (sRGB-encoded linear ratio), white = no change */
export const fxShadow = (p     , col        ) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 256);
  g.save(); g.filter = "blur(9px)";
  const lg = g.createLinearGradient(0, 205, 0, 22);
  lg.addColorStop(0, mix(col, WHITE, 0.08)); lg.addColorStop(0.55, mix(col, WHITE, 0.3)); lg.addColorStop(1, mix(col, WHITE, 0.85));
  g.fillStyle = lg;
  g.beginPath(); g.moveTo(40, 205); g.bezierCurveTo(36, 120, 46, 50, 64, 30); g.bezierCurveTo(82, 50, 92, 120, 88, 205); g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** tight contact shadow right under the feet on a 128 x 128 canvas: dark core, short fall-off (multiply colour) */
export const fxContact = (p     , col        ) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.32, 0.02], [0.5, 0.22], [0.66, 0.58], [0.82, 0.88], [1, 1]]         ) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

/** floating wooden plank, side-on, on a 320 x 110 canvas */
export const fxPlank = (p     ) => {
  p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
  p.line([[40, 46], [150, 44], [270, 50]], "#7d5234", 4);
  p.line([[60, 62], [200, 64], [284, 60]], "#7d5234", 4);
  p.dot(36, 54, 5, INK); p.dot(284, 54, 5, INK);
};

/** floating marching drum (no text) on a 260 x 240 canvas: white shell, red hoops, ink zig-zag cord */
export const fxDrum = (p     ) => {
  p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
  p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
  p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
  p.line([[52, 88], [82, 172], [112, 88], [142, 172], [172, 88], [202, 172]], INK, 6);
  p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};

/** soft ground contact blob on a 128 x 128 canvas, multiply colour (sRGB-encoded linear ratio) in the centre */
export const fxBlob = (p     , col        ) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  // soft contact shadow: flat core, then a long smooth (roughly gaussian) fall-off to white = no change
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.5, 0.04], [0.64, 0.18], [0.76, 0.42], [0.87, 0.72], [0.95, 0.92], [1, 1]]         ) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
