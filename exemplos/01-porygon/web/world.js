// Sets: ROOM (90s Japanese living room), STREET (residential street + hospital + giant TV), DIGITAL (cyber grid),
// DOLL (row of cutaway rooms), ARCHIVE (tape archive). Each set is a group; only one is visible per shot.
import { THREE, scene, toon, glow, ctex, tbox, add, mesh, ndFlat } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { room: G(), street: G(), digital: G(), doll: G(), archive: G() };
const dyn = {}; // animated handles

// ---------- painters ----------
const tatami = () => ctex('tatami', 512, 512, (g, r) => {
  g.fillStyle = '#c9c07a'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 4) { g.fillStyle = `rgba(${120 + r() * 40},${120 + r() * 30},40,${0.12 + r() * 0.1})`; g.fillRect(0, y, 512, 2); }
  g.fillStyle = '#3d4a2e'; g.fillRect(0, 0, 512, 14); g.fillRect(0, 498, 512, 14);
}, [1, 1]);
const plaster = (key, col) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`; g.beginPath(); g.arc(r() * 256, r() * 256, 2 + r() * 8, 0, 7); g.fill(); }
});
const wood = (key, col = '#8a5a34') => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(40,20,10,${0.1 + r() * 0.15})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 10 - 5, 170, y + r() * 10 - 5, 256, y); g.stroke(); }
});
const asphalt = () => ctex('asphalt', 512, 512, (g, r) => {
  g.fillStyle = '#6d6a72'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},0.05)`; g.fillRect(r() * 512, r() * 512, 3, 3); }
});
const tiles = (key, col) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, y + 26, 256, 6); for (let x = (y / 32) % 2 * 16; x < 256; x += 32) { g.fillRect(x, y, 3, 28); } }
});
const gridTex = () => ctex('grid', 512, 512, (g) => {
  g.fillStyle = '#0b1030'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#2de2ff'; g.lineWidth = 6; g.strokeRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(45,226,255,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.moveTo(0, 256); g.lineTo(512, 256); g.stroke();
}, [1, 1]);
const textTex = (key, w, h, lines, bg = '#f6f1e4', fg = '#241726') => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [t, y, size, col] of lines) { g.font = `bold ${size}px Arial Black, Arial, sans-serif`; g.fillStyle = col ?? fg; g.fillText(t, w / 2, y); }
});

// dynamic canvas (clock faces, calendar, TV screens)
const dynTex = (w, h) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, key: null };
};
const drawClock = (d, hh, mm) => {
  const k = `${hh}:${mm.toFixed(1)}`; if (d.key === k) return; d.key = k;
  const g = d.g, s = d.c.width, c = s / 2; g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, s, s);
  g.strokeStyle = '#241726'; g.lineWidth = s * 0.05; g.beginPath(); g.arc(c, c, c * 0.9, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = s * 0.025; g.beginPath(); g.moveTo(c + Math.sin(a) * c * 0.7, c - Math.cos(a) * c * 0.7); g.lineTo(c + Math.sin(a) * c * 0.8, c - Math.cos(a) * c * 0.8); g.stroke(); }
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  g.lineCap = 'round'; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.sin(ha) * c * 0.45, c - Math.cos(ha) * c * 0.45); g.stroke();
  g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.sin(ma) * c * 0.68, c - Math.cos(ma) * c * 0.68); g.stroke();
  g.fillStyle = '#e2453c'; g.beginPath(); g.arc(c, c, s * 0.04, 0, 7); g.fill();
  d.t.needsUpdate = true;
};
// TV screen: mode 'show' (soft cartoon colours), 'tint' (colour), 'bars', 'off'
const drawScreen = (d, mode, col = '#7ad0ff', t = 0) => {
  const k = mode + col + Math.round(t * 10); if (d.key === k) return; d.key = k;
  const g = d.g, w = d.c.width, h = d.c.height;
  if (mode === 'show') {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fd3ff'); gr.addColorStop(1, '#c8f0a8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffe066'; g.beginPath(); g.arc(w * (0.3 + 0.1 * Math.sin(t)), h * 0.6, h * 0.18, 0, 7); g.fill();
    g.fillStyle = '#f39ab8'; g.beginPath(); g.moveTo(w * 0.62, h * 0.3); g.lineTo(w * 0.85, h * 0.55); g.lineTo(w * 0.6, h * 0.75); g.closePath(); g.fill();
  } else if (mode === 'tint') { g.fillStyle = col; g.fillRect(0, 0, w, h); }
  else if (mode === 'bars') { const cs = ['#d8d8d8', '#e0d040', '#40d0d0', '#40c040', '#c040c0', '#d04040', '#4040c8']; cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 7, 0, w / 7 + 1, h); }); }
  else { g.fillStyle = '#1a2026'; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.5);
  d.t.needsUpdate = true;
};

// CRT TV: returns {group, screen(d), light}
const crt = (parent, x, y, z, s = 1, ry = 0) => {
  const g = new THREE.Group(); add(parent, g, x, y, z, ry); g.scale.setScalar(s);
  add(g, tbox(0.78, 0.62, 0.55, toon('#3a3d46'), 1), 0, 0.31, 0);
  add(g, tbox(0.5, 0.42, 0.25, toon('#30323a'), 1), 0, 0.3, -0.38);
  const d = dynTex(256, 192); drawScreen(d, 'show');
  const scr = mesh(new THREE.PlaneGeometry(0.6, 0.45), new THREE.MeshBasicMaterial({ map: d.t, fog: false }), false);
  scr.userData.nd = ndFlat; add(g, scr, -0.04, 0.33, 0.276);
  add(g, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12), toon('#d0d0d8')), 0.33, 0.5, 0.28).rotation.x = Math.PI / 2;
  add(g, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12), toon('#d0d0d8')), 0.33, 0.4, 0.28).rotation.x = Math.PI / 2;
  for (const s2 of [-1, 1]) { const a = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.55, 6), toon('#c8c8d0')); add(g, a, s2 * 0.12, 0.85, -0.05); a.rotation.z = s2 * -0.5; }
  return { g, d };
};

// ---------- ROOM ----------
const buildRoom = (R, o = {}) => {
  const wall = o.wall ?? '#efe2c6';
  add(R, tbox(5.2, 0.1, 5.2, toon('#ffffff', { map: tatami() }), 1.8), 0, -0.05, 0);
  add(R, tbox(5.2, 2.7, 0.12, toon('#ffffff', { map: plaster('pl' + wall, wall) }), 1.5), 0, 1.35, -2.6);
  if (!o.noSides) {
    add(R, tbox(0.12, 2.7, 5.2, toon('#ffffff', { map: plaster('pl' + wall, wall) }), 1.5), -2.6, 1.35, 0);
    add(R, tbox(0.12, 2.7, 5.2, toon('#ffffff', { map: plaster('pl' + wall, wall) }), 1.5), 2.6, 1.35, 0);
    if (!o.noFront) {
      add(R, tbox(5.2, 2.7, 0.12, toon('#ffffff', { map: plaster('pl' + wall, wall) }), 1.5), 0, 1.35, 2.6);
      add(R, tbox(3.2, 2.0, 0.04, toon('#7a5434'), 1), 0, 1.0, 2.52);
    }
  }
  add(R, tbox(5.2, 0.12, 0.14, toon('#6b4a30'), 1), 0, 2.2, -2.52); // nageshi beam
  // cabinet + TV
  add(R, tbox(1.4, 0.45, 0.5, toon('#ffffff', { map: wood('wd') }), 1), 0, 0.225, -2.25);
  const tv = crt(R, 0, 0.45, -2.2);
  // low table
  const tb = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 28), toon('#8a5a34')); add(R, tb, 0, 0.34, -0.4);
  add(R, mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.32, 10), toon('#6b4a30')), 0, 0.16, -0.4);
  add(R, mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.12, 12), toon('#e8e0d0')), 0.18, 0.43, -0.35); // tea cup
  // cushions
  for (const [x, z, c] of [[-0.55, 0.35, '#c25a7a'], [0.55, 0.35, '#3f6fb5'], [0, -1.25, '#d9a441']]) add(R, tbox(0.62, 0.1, 0.62, toon(c), 1), x, 0.05, z);
  let clock = null, cal = null;
  if (!o.noProps) {
    // wall clock (back wall)
    clock = dynTex(128, 128); drawClock(clock, 6, 30);
    const cm = mesh(new THREE.CircleGeometry(0.26, 32), new THREE.MeshBasicMaterial({ map: clock.t })); add(R, cm, -1.5, 1.85, -2.53);
    add(R, mesh(new THREE.TorusGeometry(0.27, 0.03, 8, 32), toon('#6b4a30')), -1.5, 1.85, -2.53);
    // calendar
    const ct = textTex('cal1997', 256, 340, [['1997', 60, 54, '#e2453c'], ['12', 200, 150]]);
    add(R, mesh(new THREE.PlaneGeometry(0.42, 0.56), toon('#ffffff', { map: ct }), false), 1.45, 1.6, -2.53);
    // window on left wall: night outside
    const win = mesh(new THREE.PlaneGeometry(1.4, 1.0), glow('#1c2a5a', 1), false); win.userData.nd = ndFlat; add(R, win, -2.53, 1.45, -0.6, Math.PI / 2);
    for (const dz of [-0.7, 0, 0.7]) add(R, tbox(0.06, 1.1, 0.06, toon('#6b4a30'), 1), -2.52, 1.45, -0.6 + dz);
    for (const dy of [-0.52, 0.52]) add(R, tbox(0.06, 0.06, 1.5, toon('#6b4a30'), 1), -2.52, 1.45 + dy, -0.6);
    // shoji door on right wall
    const sh = ctex('shoji', 256, 512, (g) => { g.fillStyle = '#f7f1e1'; g.fillRect(0, 0, 256, 512); g.strokeStyle = '#7a5434'; g.lineWidth = 8; for (let x = 0; x <= 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let y = 0; y <= 512; y += 85) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); } });
    add(R, mesh(new THREE.PlaneGeometry(1.6, 2.0), toon('#ffffff', { map: sh }), false), 2.53, 1.0, 0.2, -Math.PI / 2);
    // ceiling lamp
    add(R, mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.18, 24), toon('#f4ecd6')), 0, 2.55, 0);
  }
  // lights: TV glow + warm lamp
  const tvL = new THREE.PointLight(0x9fd8ff, 3, 6, 1.4); add(R, tvL, 0, 0.9, -1.6);
  const lamp = new THREE.PointLight(0xffd9a0, 1.2, 9, 1.2); add(R, lamp, 0, 2.3, 0.5);
  return { tv, tvL, lamp, clock };
};
dyn.room = buildRoom(SETS.room);

// ---------- STREET ----------
const S = SETS.street;
add(S, tbox(9, 0.1, 220, toon('#ffffff', { map: asphalt() }), 4), 0, -0.05, -60);
for (const s of [-1, 1]) add(S, tbox(2, 0.2, 220, toon('#b9b2a6'), 2), s * 5.5, 0.0, -60);
for (let z = 40; z > -160; z -= 6) add(S, tbox(0.25, 0.01, 2.5, toon('#f4f1ea'), 1), 0, 0.005, z); // centre dashes
add(S, tbox(400, 0.1, 400, toon('#6f8a4a'), 8), 0, -0.12, -60);
const wallCols = ['#f2e4c8', '#e8d2b0', '#dfe6ea', '#f0d6c8', '#e6e0c8', '#d8e2cf'];
const roofCols = ['#4a5a7a', '#7a3b34', '#3f5a4a', '#5a4a6a', '#6a6a72'];
dyn.windows = [];
let hi = 0;
for (let z = 20; z > -110; z -= 11) {
  for (const s of [-1, 1]) {
    const w = 7 + (hi % 3), h = 4.6 + (hi % 2) * 1.2, d = 7, x = s * (7 + w / 2), wc = wallCols[hi % 6];
    const house = new THREE.Group(); add(S, house, x, 0, z);
    add(house, tbox(w, h, d, toon('#ffffff', { map: plaster('pl' + wc, wc) }), 2), 0, h / 2, 0);
    const roof = mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.2, 4, 1), toon('#ffffff', { map: tiles('t' + hi % 5, roofCols[hi % 5]) }));
    roof.rotation.y = Math.PI / 4; roof.scale.set(w / Math.max(w, d) * 1.02, 1, d / Math.max(w, d) * 1.02); add(house, roof, 0, h + 1.1, 0);
    // windows on road-facing side
    const fx = -s * (w / 2 + 0.02);
    for (const [wy, wz] of [[1.4, -1.6], [1.4, 1.6], [h - 1.3, -1.6], [h - 1.3, 1.6]]) {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color('#2a3350'), fog: true });
      const pane = mesh(new THREE.PlaneGeometry(1.3, 1.0), m, false); pane.userData.nd = ndFlat;
      add(house, pane, fx - s * 0.03, wy, wz, -s * Math.PI / 2);
      add(house, mesh(new THREE.PlaneGeometry(1.5, 1.2), toon('#5a4030'), false), fx - s * 0.015, wy, wz, -s * Math.PI / 2);
      dyn.windows.push({ m, x: x + fx, z: z + wz, y: wy, order: (hi * 7 + wy * 3 + wz) % 23 });
    }
    // fence
    add(S, tbox(0.15, 1.1, d + 3, toon('#c8c0b0'), 1), s * 6.6, 0.55, z);
    // utility pole
    const pole = mesh(new THREE.CylinderGeometry(0.12, 0.15, 9, 8), toon('#a8a39a')); add(S, pole, s * 6.2, 4.5, z + 5);
    add(S, tbox(1.6, 0.12, 0.12, toon('#8a857c'), 1), s * 6.2, 8.4, z + 5);
    hi++;
  }
}
// wires
for (const s of [-1, 1]) for (const dy of [8.2, 7.8]) {
  const pts = []; for (let z = 25; z > -112; z -= 0.5) { const t = ((z - 25 + 1000) % 11) / 11; pts.push(new THREE.Vector3(s * 6.2 + s * 0.6 * (dy > 8 ? 1 : -1), dy - 0.5 * Math.sin(t * Math.PI), z)); }
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.02, 4), toon('#2a2630')); wire.userData.noInk = true; S.add(wire);
}
// street clock (near corner)
{
  const p = mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.4, 10), toon('#2f5f6a')); add(S, p, -4.8, 1.7, 8);
  add(S, tbox(1.0, 1.0, 0.25, toon('#2f5f6a'), 1), -4.8, 3.7, 8);
  const ck = dynTex(256, 256); drawClock(ck, 6, 20);
  const face = mesh(new THREE.CircleGeometry(0.42, 40), new THREE.MeshBasicMaterial({ map: ck.t })); add(S, face, -4.8, 3.7, 8.13);
  dyn.streetClock = ck;
}
// hospital at the far end
{
  const Hs = new THREE.Group(); add(S, Hs, 0, 0, -135);
  add(Hs, tbox(36, 18, 12, toon('#ffffff', { map: plaster('hosp', '#eef2f4') }), 3), 0, 9, 0);
  add(Hs, tbox(14, 4, 4, toon('#d8e0e6'), 2), 0, 2, 7.5);
  dyn.hospWin = [];
  for (let fl = 0; fl < 5; fl++) for (let i = -7; i <= 7; i++) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color('#3a4560') });
    const w = mesh(new THREE.PlaneGeometry(1.4, 1.6), m, false); w.userData.nd = ndFlat; add(Hs, w, i * 2.2, 5 + fl * 3, 6.02);
    dyn.hospWin.push({ m, k: (fl * 13 + (i + 7) * 7) % 17 });
  }
  const sign = ctex('hsign', 256, 256, (g) => { g.fillStyle = '#2f6fd0'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 190px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 128, 138); });
  const sm = mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshBasicMaterial({ map: sign, fog: false }), false); sm.userData.nd = ndFlat; add(Hs, sm, 0, 15.2, 6.05);
}
// mountains + hills background
for (let i = 0; i < 9; i++) {
  const m = mesh(new THREE.ConeGeometry(30 + (i % 3) * 12, 40 + (i % 4) * 10, 7), toon(['#7d93b0', '#6f86a6', '#8aa0bb'][i % 3]), false);
  add(S, m, -160 + i * 40, 12, -175 - (i % 2) * 20);
}
// giant TV (explanation)
{
  const gt = crt(S, 0, 18, -40, 22, 0); gt.g.visible = false; dyn.giantTV = gt;
  const beams = new THREE.Group(); beams.visible = false; S.add(beams);
  const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ad0ff'), transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  for (const w of dyn.windows.filter((_, i) => i % 3 === 0)) {
    const from = new THREE.Vector3(0, 24, -33), to = new THREE.Vector3(w.x, w.y, w.z), len = from.distanceTo(to);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.6, len, 8, 1, true), bm); c.position.copy(from).lerp(to, 0.5);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize()); beams.add(c);
  }
  dyn.beams = beams;
}
// ambulances
const ambulance = () => {
  const g = new THREE.Group();
  add(g, tbox(2.0, 1.9, 3.4, toon('#f6f6f2'), 2), 0, 1.35, -0.6);
  add(g, tbox(2.0, 1.4, 1.6, toon('#f6f6f2'), 2), 0, 1.1, 1.8);
  add(g, tbox(2.02, 0.25, 5.02, toon('#e2453c'), 2), 0, 1.0, 0.2);
  const ws = mesh(new THREE.PlaneGeometry(1.7, 0.6), toon('#2a3a5a'), false); add(g, ws, 0, 1.5, 2.61);
  for (const [x, z] of [[-1, 1.6], [1, 1.6], [-1, -1.4], [1, -1.4]]) { const w = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14), toon('#222228')); w.rotation.z = Math.PI / 2; add(g, w, x, 0.4, z); }
  const la = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3b30') }), lb = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff') });
  add(g, mesh(new THREE.BoxGeometry(0.5, 0.2, 0.3), la, false), -0.4, 2.4, 0.9); add(g, mesh(new THREE.BoxGeometry(0.5, 0.2, 0.3), lb, false), 0.4, 2.4, 0.9);
  const pl = new THREE.PointLight(0xff4040, 0, 14, 1.5); add(g, pl, 0, 2.8, 0.9);
  g.userData = { la, lb, pl };
  S.add(g); return g;
};
dyn.amb = [ambulance(), ambulance(), ambulance()];

// ---------- DIGITAL ----------
const D = SETS.digital;
{
  const floor = mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ map: (() => { const t = gridTex(); t.repeat.set(100, 100); return t; })(), fog: true }), false);
  floor.rotation.x = -Math.PI / 2; floor.userData.nd = ndFlat; D.add(floor);
  const shapes = [];
  const cols = ['#ff5fa2', '#2de2ff', '#ffe066', '#9b7bff'];
  for (let i = 0; i < 26; i++) {
    const geo = [new THREE.BoxGeometry(1, 1, 1), new THREE.OctahedronGeometry(0.7), new THREE.TetrahedronGeometry(0.8)][i % 3];
    const m = mesh(geo, toon(cols[i % 4], { emissive: new THREE.Color(cols[i % 4]).multiplyScalar(0.35) }));
    const a = i * 2.4, r = 8 + (i * 37 % 30);
    add(D, m, Math.cos(a) * r, 2 + (i * 13 % 9), -Math.abs(Math.sin(a)) * r - 6);
    m.scale.setScalar(0.8 + (i % 4) * 0.5); shapes.push(m);
  }
  dyn.shapes = shapes;
  // floating screens
  for (let i = 0; i < 6; i++) {
    const p = mesh(new THREE.PlaneGeometry(4, 2.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#1f4fa0', '#7a2fa0', '#1f8a9a'][i % 3]), transparent: true, opacity: 0.55, fog: true }), false);
    add(D, p, (i - 2.5) * 7, 6 + (i % 2) * 3, -26 - (i % 3) * 6);
  }
  // polygon creature ("Prisma"): faceted kite-fish, original design
  const pc = new THREE.Group(); add(D, pc, 0, 1.4, 0);
  const pink = toon('#ff7fb0', { flatShading: true }), teal = toon('#38d6d0', { flatShading: true }), white = toon('#ffffff');
  const body = mesh(new THREE.OctahedronGeometry(0.7, 0), pink); body.scale.set(1.25, 0.75, 0.8); pc.add(body);
  const nose = mesh(new THREE.ConeGeometry(0.2, 0.35, 4), teal); nose.rotation.z = -Math.PI / 2; nose.position.set(0.98, 0, 0); pc.add(nose);
  const tail = mesh(new THREE.ConeGeometry(0.45, 0.6, 3), teal); tail.rotation.z = Math.PI / 2; tail.scale.set(1, 1, 0.35); tail.position.set(-1.12, 0, 0); pc.add(tail);
  for (const s of [-1, 1]) { const fin = mesh(new THREE.ConeGeometry(0.32, 0.55, 3), teal); fin.rotation.x = s * Math.PI / 2; fin.scale.set(1, 1, 0.25); fin.position.set(-0.05, -0.05, s * 0.72); pc.add(fin); }
  for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.1, 12, 8), white); e.position.set(0.62, 0.16, s * 0.3); pc.add(e); const pu = mesh(new THREE.SphereGeometry(0.055, 10, 8), toon('#241726')); pu.position.set(0.69, 0.16, s * 0.32); pc.add(pu); }
  dyn.prisma = pc;
  // spotlight cone (for the ending)
  const cone = mesh(new THREE.CylinderGeometry(0.3, 2.4, 8, 24, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe6ff'), transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), false);
  add(D, cone, 0, 4, 0); cone.visible = false; dyn.cone = cone;
  // cage (banned)
  const cage = new THREE.Group(); add(D, cage, 0, 0, 0); cage.visible = false;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const b = mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 6), toon('#ff4f6a', { emissive: new THREE.Color('#ff4f6a').multiplyScalar(0.5) })); add(cage, b, Math.cos(a) * 1.8, 1.7, Math.sin(a) * 1.8); }
  add(cage, mesh(new THREE.TorusGeometry(1.8, 0.07, 8, 40), toon('#ff4f6a')), 0, 3.4, 0).rotation.x = Math.PI / 2;
  add(cage, mesh(new THREE.TorusGeometry(1.8, 0.07, 8, 40), toon('#ff4f6a')), 0, 0.05, 0).rotation.x = Math.PI / 2;
  dyn.cage = cage;
  const dl = new THREE.PointLight(0x9fd8ff, 6, 14, 1.2); add(D, dl, 1, 4, 3); dyn.digiLight = dl;
}

// ---------- DOLL (cutaway rooms in a row) ----------
dyn.doll = [];
for (let i = 0; i < 4; i++) {
  const R = new THREE.Group(); add(SETS.doll, R, i * 5.6, 0, 0);
  const wc = ['#efe2c6', '#dfe8ef', '#f2d8d0', '#e2ecd6'][i];
  const r = buildRoom(R, { wall: wc, noProps: true, noFront: true });
  dyn.doll.push(r);
}
add(SETS.doll, tbox(30, 0.3, 0.3, toon('#5a4030'), 1), 8.4, 2.75, 2.6);
add(SETS.doll, tbox(40, 0.1, 40, toon('#2a2438'), 4), 8.4, -0.2, 0);

// ---------- ARCHIVE ----------
const A = SETS.archive;
{
  add(A, tbox(8, 0.1, 8, toon('#ffffff', { map: wood('floorA', '#7a6a5a') }), 2), 0, -0.05, 0);
  add(A, tbox(8, 3, 0.12, toon('#ffffff', { map: plaster('plA', '#cfd6d8') }), 2), 0, 1.5, -2.6);
  add(A, tbox(0.12, 3, 8, toon('#ffffff', { map: plaster('plA', '#cfd6d8') }), 2), -3.0, 1.5, 0);
  // shelves with tapes
  for (const sx of [-2.2, 2.0]) {
    add(A, tbox(1.8, 2.4, 0.5, toon('#8a929a'), 1), sx, 1.2, -2.25);
    for (let sh = 0; sh < 4; sh++) {
      add(A, tbox(1.7, 0.04, 0.46, toon('#6a727a'), 1), sx, 0.35 + sh * 0.55, -2.2);
      for (let t = 0; t < 9; t++) add(A, tbox(0.12, 0.42, 0.36, toon(['#222228', '#2a2a32', '#1e1e26'][t % 3]), 1), sx - 0.7 + t * 0.175, 0.58 + sh * 0.55, -2.2);
    }
  }
  // desk
  add(A, tbox(2.2, 0.08, 1.0, toon('#ffffff', { map: wood('desk', '#9a6a44') }), 1), 0, 0.78, -0.6);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, -0.2], [1, -0.2]]) add(A, tbox(0.08, 0.78, 0.08, toon('#6b4a30'), 1), x, 0.39, z);
  const tv = crt(A, -0.55, 0.82, -0.75, 0.8); dyn.archTV = tv;
  // clipboard "REGRAS"
  const clip = textTex('regras', 256, 340, [['REGRAS', 60, 50, '#2f5fa0'], ['✓ ─────', 140, 36], ['✓ ─────', 200, 36], ['✓ ─────', 260, 36]]);
  const cb = mesh(new THREE.PlaneGeometry(0.36, 0.48), toon('#ffffff', { map: clip }), false); cb.rotation.x = -Math.PI / 2; add(A, cb, 0.05, 0.83, -0.32); dyn.clip = cb;
  // metal box with hinged lid + padlock
  const box = new THREE.Group(); add(A, box, 0.6, 0.82, -0.9);
  add(box, tbox(0.7, 0.32, 0.45, toon('#7a8a96'), 1), 0, 0.16, 0);
  const lidPivot = new THREE.Group(); add(box, lidPivot, 0, 0.32, -0.225);
  add(lidPivot, tbox(0.72, 0.05, 0.47, toon('#8a9aa6'), 1), 0, 0.025, 0.235);
  dyn.lid = lidPivot;
  const lock = new THREE.Group(); add(box, lock, 0, 0.2, 0.24); lock.visible = false;
  add(lock, tbox(0.14, 0.12, 0.05, toon('#e8c45a'), 1), 0, 0, 0);
  add(lock, mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 16, Math.PI), toon('#c0c4c8')), 0, 0.06, 0);
  dyn.lock = lock;
  const tape = tbox(0.36, 0.04, 0.2, toon('#1e1e26'), 1); add(A, tape, 0.6, 1.4, -0.9); dyn.tape = tape;
  // wall calendar with flipping month
  const cal = dynTex(256, 340); dyn.cal = cal;
  const cm = mesh(new THREE.PlaneGeometry(0.6, 0.8), toon('#ffffff', { map: cal.t }), false); add(A, cm, 0.6, 1.95, -2.53);
  // stamp "NUNCA MAIS"
  const st = ctex('stamp', 512, 160, (g) => { g.strokeStyle = '#d6303a'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 140); g.fillStyle = '#d6303a'; g.font = 'bold 84px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NUNCA MAIS', 256, 84); });
  const stm = mesh(new THREE.PlaneGeometry(0.6, 0.19), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false }), false);
  stm.rotation.x = -Math.PI / 2; stm.rotation.z = 0.12; dyn.stamp = stm; add(A, stm, 0.6, 1.2, -0.87); stm.visible = false;
  const lampA = new THREE.PointLight(0xfff0d0, 3, 8, 1.3); add(A, lampA, 0.2, 2.6, 0.4);
}
const drawCal = (d, month) => {
  const k = 'm' + month; if (d.key === k) return; d.key = k;
  const g = d.g, names = ['DEZ 1997', 'JAN 1998', 'FEV 1998', 'MAR 1998', 'ABR 1998'];
  g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, 256, 340); g.fillStyle = '#e2453c'; g.fillRect(0, 0, 256, 80);
  g.fillStyle = '#fff'; g.font = 'bold 44px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(names[month] ?? '', 128, 42);
  g.fillStyle = '#241726'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(16 + c * 33, 100 + r * 46, 22, 22);
  d.t.needsUpdate = true;
};

// ---------- per-frame world update ----------
export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const R = dyn.room;
  if (w.clock) drawClock(R.clock, w.clock[0], w.clock[1]);
  if (w.streetClock) drawClock(dyn.streetClock, w.streetClock[0], w.streetClock[1]);
  const scr = w.screen ?? { mode: 'show' };
  drawScreen(R.tv.d, scr.mode, scr.col, f / 30);
  R.tvL.color.set(scr.light ?? '#9fd8ff'); R.tvL.intensity = scr.lightI ?? 3;
  R.lamp.intensity = w.lamp ?? 1.2;
  for (const r of dyn.doll) { drawScreen(r.tv.d, 'tint', w.dollScreen ?? '#7aa8ff', 0); r.tvL.color.set(w.dollScreen ?? '#7aa8ff'); r.tvL.intensity = 2.5; r.lamp.intensity = 0.6; }
  // street windows lighting up (0..1)
  const lit = w.windows ?? 0;
  for (const win of dyn.windows) { const on = lit * 24 > win.order ? 1 : 0; win.m.color.set(on ? (w.winCol ?? '#8fc8ff') : (w.winOff ?? '#2a3350')); }
  for (const h of dyn.hospWin) h.m.color.set((w.hosp ?? 0) * 18 > h.k ? '#ffe9a8' : '#3a4560');
  dyn.giantTV.g.visible = !!w.giant; dyn.beams.visible = !!w.beams;
  if (w.giant) drawScreen(dyn.giantTV.d, 'tint', w.giantCol ?? '#7ad0ff', 0);
  dyn.beams.children.forEach((b) => (b.material.opacity = (w.beamA ?? 0.12)));
  // ambulances
  dyn.amb.forEach((a, i) => {
    const p = w.amb?.[i]; a.visible = !!p; if (!p) return;
    a.position.set(p[0], 0, p[1]); a.rotation.y = p[2] ?? Math.PI;
    const ph = Math.floor(f / 8 + i) % 2; a.userData.la.color.set(ph ? '#ff3b30' : '#5a1a18'); a.userData.lb.color.set(ph ? '#3a3a40' : '#ffffff');
    a.userData.pl.intensity = ph ? 3 : 1;
  });
  // digital
  dyn.shapes.forEach((m, i) => { m.rotation.x = f * 0.01 * (1 + i % 3); m.rotation.y = f * 0.013 * (1 + i % 2); m.position.y += Math.sin(f * 0.05 + i) * 0.004; });
  const pz = w.prisma ?? {}; const pc = dyn.prisma;
  pc.visible = pz.show ?? true; pc.position.set(pz.x ?? 0, (pz.y ?? 1.4) + Math.sin(f * 0.08) * 0.08, pz.z ?? 0);
  pc.rotation.set(Math.sin(f * 0.05) * 0.08, pz.ry ?? 0.5, pz.roll ?? Math.sin(f * 0.07) * 0.1);
  pc.scale.setScalar(pz.s ?? 1);
  dyn.cone.visible = !!w.cone; dyn.cage.visible = w.cage !== undefined; if (w.cage !== undefined) dyn.cage.position.y = (1 - w.cage) * 6;
  dyn.digiLight.intensity = w.digiI ?? 6;
  // archive
  drawScreen(dyn.archTV.d, w.archScreen ?? 'bars', '#000', 0);
  drawCal(dyn.cal, w.month ?? 0);
  dyn.lid.rotation.x = -(w.lidOpen ?? 1.3);
  dyn.tape.visible = w.tapeY !== undefined; if (w.tapeY !== undefined) dyn.tape.position.y = w.tapeY;
  dyn.lock.visible = !!w.lock; dyn.lock.position.y = 0.2 + (w.lockDrop ?? 0);
  dyn.stamp.visible = !!w.stamp; if (w.stamp) { dyn.stamp.scale.setScalar(w.stamp); dyn.stamp.position.y = 1.2; }
};
export { dyn };
