// Sets: "templo" (old temple room with the book), "montanha" (flower-fruit mountain + stone egg), "ceu" (cloud sea + heavenly
// palace), "estrada" (desert road to the west), "estudio" (an artist's desk at night).
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { templo: G(), montanha: G(), ceu: G(), estrada: G(), estudio: G() };
export const dyn = {};

const planks = (key, cols) => ctex(key, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(30,15,8,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); } });
const skyBall = (parent, top, bot, r = 300) => { const t = ctex('sky' + top + bot, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.55, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }); const m = mesh(new THREE.SphereGeometry(r, 20, 12), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }), false); m.userData.noInk = true; parent.add(m); return m; };
const puff = (parent, x, y, z, s = 1, col = '#ffffff') => { const g = new THREE.Group(); add(parent, g, x, y, z); g.scale.setScalar(s); for (const [dx, dy, r] of [[0, 0, 1.2], [1.3, -0.2, 0.9], [-1.2, -0.25, 0.85], [0.5, 0.6, 0.8], [-0.6, 0.45, 0.7]]) add(g, mesh(new THREE.SphereGeometry(r, 14, 10), toon(col)), dx, dy, 0); return g; };
export const oldBook = () => {
  const g = new THREE.Group();
  const cov = ctex('bookcov', 512, 700, (c) => { c.fillStyle = '#6a2a24'; c.fillRect(0, 0, 512, 700); c.strokeStyle = '#d8b25a'; c.lineWidth = 10; c.strokeRect(30, 30, 452, 640); c.fillStyle = '#f2e2b8'; c.fillRect(150, 90, 212, 520); c.fillStyle = '#2a1a14'; c.font = '64px Anton'; c.textAlign = 'center'; ['JORNADA', 'AO', 'OESTE'].forEach((s, i) => c.fillText(s, 256, 260 + i * 100)); });
  add(g, tbox(0.62, 0.1, 0.84, toon('#efe2c0'), 1), 0, 0.06, 0);
  add(g, tbox(0.64, 0.014, 0.86, toon('#6a2a24'), 1), 0, 0.0, 0);
  const cover = new THREE.Group(); add(g, cover, -0.32, 0.118, 0); g.userData.cover = cover;
  add(cover, tbox(0.64, 0.014, 0.86, toon('#6a2a24'), 1), 0.32, 0, 0);
  const cp = mesh(new THREE.PlaneGeometry(0.6, 0.82), toon('#ffffff', { map: cov }), false); cp.rotation.x = -Math.PI / 2; add(cover, cp, 0.32, 0.008, 0);
  const pg = ctex('bookpg', 512, 700, (c) => { c.fillStyle = '#efe2c0'; c.fillRect(0, 0, 512, 700); c.fillStyle = '#3a2a20'; for (let x = 440; x > 60; x -= 46) for (let y = 60; y < 640; y += 38) if ((x * 7 + y) % 5) c.fillRect(x, y, 22, 22); });
  const pp = mesh(new THREE.PlaneGeometry(0.58, 0.8), toon('#ffffff', { map: pg }), false); pp.rotation.x = -Math.PI / 2; add(g, pp, 0, 0.113, 0); g.userData.page = pp;
  return g;
};

// ---------- TEMPLO ----------
{
  const T = SETS.templo;
  add(T, tbox(10, 0.1, 10, toon('#ffffff', { map: planks('tf', ['#6a3a22', '#5e321d', '#744228']) }), 3), 0, -0.05, 0);
  add(T, tbox(10, 4, 0.2, toon('#d8c8a8'), 3), 0, 2, -3.6);
  for (const x of [-3.5, -1.2, 1.2, 3.5]) add(T, mesh(new THREE.CylinderGeometry(0.18, 0.2, 4, 14), toon('#b8322a')), x, 2, -3.2);
  add(T, tbox(10, 0.3, 0.4, toon('#8a2a22'), 1), 0, 3.6, -3.2);
  const hang = ctex('hang', 256, 640, (c) => { c.fillStyle = '#efe2c0'; c.fillRect(0, 0, 256, 640); c.strokeStyle = '#2a1a14'; c.lineWidth = 8; c.beginPath(); c.moveTo(60, 520); c.bezierCurveTo(80, 300, 180, 200, 200, 90); c.stroke(); c.fillStyle = '#4a7a5a'; c.beginPath(); c.ellipse(128, 560, 90, 30, 0, 0, 7); c.fill(); c.fillStyle = '#b8322a'; c.fillRect(170, 560, 40, 40); });
  add(T, mesh(new THREE.PlaneGeometry(0.9, 2.2), toon('#ffffff', { map: hang }), false), 0, 2.1, -3.48);
  for (const x of [-2.3, 2.3]) { const l = new THREE.Group(); add(T, l, x, 2.9, -1.0); add(l, mesh(new THREE.SphereGeometry(0.28, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a3a') }), false), 0, 0, 0).scale.y = 1.25; add(l, tbox(0.3, 0.06, 0.3, toon('#2a1a14'), 1), 0, 0.36, 0); add(l, tbox(0.3, 0.06, 0.3, toon('#2a1a14'), 1), 0, -0.36, 0); add(T, new THREE.PointLight(0xff9a5a, 1.2, 5, 1.5), x, 2.9, -0.8); }
  add(T, tbox(1.8, 0.08, 1.1, toon('#4a2a18'), 1), 0, 0.5, 0); for (const [dx, dz] of [[-0.8, -0.45], [0.8, -0.45], [-0.8, 0.45], [0.8, 0.45]]) add(T, tbox(0.08, 0.48, 0.08, toon('#3a2012'), 1), dx, 0.24, dz);
  const b = oldBook(); add(T, b, 0, 0.54, 0); dyn.book = b;
  add(T, mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.12, 10), toon('#c8a060')), 0.6, 0.6, -0.2);
}

// ---------- MONTANHA ----------
{
  const M = SETS.montanha;
  skyBall(M, '#6ab0ff', '#ffe6c8');
  add(M, mesh(new THREE.CylinderGeometry(4, 5, 3, 14), toon('#7a8a6a')), 0, -1.5, 0);
  add(M, mesh(new THREE.CylinderGeometry(4.05, 4.05, 0.1, 14), toon('#7aa04f')), 0, 0.0, 0);
  for (let i = 0; i < 9; i++) { const h = 14 + (i % 3) * 8, c = mesh(new THREE.ConeGeometry(4 + (i % 2) * 2, h, 7), toon(['#6a8a5a', '#5a7a4a', '#7a9a6a'][i % 3])); add(M, c, -40 + i * 10, h / 2 - 8, -35 - (i % 3) * 10); }
  const wf = mesh(new THREE.PlaneGeometry(3, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe6ff'), fog: false }), false); wf.userData.noInk = true; add(M, wf, 12, 2, -30);
  for (let i = 0; i < 6; i++) puff(M, -24 + i * 10, 10 + (i % 3) * 4, -40 - i * 3, 1.6);
  for (const [x, z] of [[-3, -1.5], [3, -2], [-2.6, 2], [2.8, 1.6]]) { add(M, mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.4, 8), toon('#5a3a2a')), x, 0.7, z); const crown = mesh(new THREE.SphereGeometry(0.8, 12, 8), toon('#e88aa0')); add(M, crown, x, 1.7, z); }
  // stone egg (two halves) on the rock
  const egg = new THREE.Group(); add(M, egg, 0, 0, -0.6); dyn.egg = egg;
  const half = (s) => { const m = mesh(new THREE.SphereGeometry(0.55, 20, 14, s > 0 ? 0 : Math.PI, Math.PI), toon('#a8a49a')); m.scale.y = 1.3; m.position.y = 0.7; return m; };
  dyn.eggL = half(-1); dyn.eggR = half(1); egg.add(dyn.eggL, dyn.eggR);
  dyn.eggGlow = mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff3b0') }), false); dyn.eggGlow.position.y = 0.7; egg.add(dyn.eggGlow);
}

// ---------- CÉU ----------
{
  const C = SETS.ceu;
  skyBall(C, '#4a8aff', '#ffeec8');
  for (let i = 0; i < 40; i++) puff(C, -30 + (i % 8) * 8.5 + (i * 13 % 5), -2.2 + (i % 3) * 0.3, 6 - Math.floor(i / 8) * 9, 1.8 + (i % 3) * 0.4);
  const pal = new THREE.Group(); add(C, pal, 0, 2, -45); dyn.palace = pal;
  const gold = toon('#e8b23a'), red = toon('#b8322a');
  add(pal, tbox(18, 3, 6, red, 2), 0, 1.5, 0); add(pal, tbox(20, 0.6, 8, gold, 2), 0, 3.3, 0);
  add(pal, tbox(10, 3, 5, red, 2), 0, 5, 0); add(pal, tbox(12, 0.6, 7, gold, 2), 0, 6.8, 0); add(pal, mesh(new THREE.ConeGeometry(5, 3, 4), gold), 0, 8.5, 0).rotation.y = Math.PI / 4;
  for (let i = 0; i < 8; i++) puff(C, -14 + i * 4, 1.2, -40, 2.4);
  // the growing staff
  const st = new THREE.Group(); add(C, st, 0.6, 0, 0); dyn.staff = st;
  add(st, mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 12), toon('#c2453c')), 0, 0.5, 0);
  dyn.capT = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 12), toon('#ffd43b')); dyn.capB = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 12), toon('#ffd43b')); C.add(dyn.capT, dyn.capB);
}

// ---------- ESTRADA ----------
{
  const E = SETS.estrada;
  skyBall(E, '#7ab8ff', '#ffe0b0');
  const sand = ctex('sand', 512, 512, (g, r) => { g.fillStyle = '#e8c890'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(160,110,60,${0.05 + r() * 0.08})`; g.fillRect(r() * 512, r() * 512, 4, 2); } });
  add(E, tbox(200, 0.1, 200, toon('#ffffff', { map: sand }), 6), 0, -0.05, -60);
  const road = ctex('road', 128, 512, (g) => { g.fillStyle = '#c8a070'; g.fillRect(0, 0, 128, 512); g.fillStyle = 'rgba(90,60,30,0.2)'; for (let y = 0; y < 512; y += 40) g.fillRect(20 + (y * 7) % 60, y, 30, 8); });
  add(E, tbox(3, 0.02, 200, toon('#ffffff', { map: road }), 3), 0, 0.01, -60);
  for (let i = 0; i < 14; i++) { const d = mesh(new THREE.SphereGeometry(6 + (i % 3) * 3, 16, 8), toon(['#e0b878', '#d8ae6c', '#e8c48a'][i % 3])); d.scale.y = 0.25; add(E, d, (i % 2 ? 1 : -1) * (14 + (i * 7) % 20), 0, -10 - i * 12); }
  for (let i = 0; i < 6; i++) { const m = mesh(new THREE.ConeGeometry(14, 22 + (i % 2) * 10, 6), toon('#b89aa8')); add(E, m, -50 + i * 20, 8, -160); }
  const sg = ctex('sign', 512, 160, (g) => { g.fillStyle = '#c8955a'; g.fillRect(0, 0, 512, 160); g.fillStyle = '#2a1a14'; g.font = '100px Anton'; g.textAlign = 'center'; g.fillText('OESTE →', 256, 120); });
  const sgn = new THREE.Group(); add(E, sgn, 2.4, 0, -2.5, -0.4); add(sgn, tbox(0.12, 1.8, 0.12, toon('#8a5a34'), 1), 0, 0.9, 0); add(sgn, mesh(new THREE.PlaneGeometry(1.4, 0.44), toon('#ffffff', { map: sg }), false), 0, 1.6, 0.07);
  for (let i = 0; i < 5; i++) { const c = new THREE.Group(); add(E, c, (i % 2 ? 1 : -1) * (4 + i), 0, -6 - i * 9); add(c, mesh(new THREE.CylinderGeometry(0.25, 0.3, 2.2, 8), toon('#5a8a4a')), 0, 1.1, 0); add(c, mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.9, 8), toon('#5a8a4a')), 0.45, 1.5, 0).rotation.z = 0.9; }
}

// ---------- ESTÚDIO ----------
{
  const S = SETS.estudio;
  add(S, tbox(8, 0.1, 8, toon('#ffffff', { map: planks('sf', ['#a8784a', '#9e6e40', '#b08252']) }), 3), 0, -0.05, 0);
  add(S, tbox(8, 3.4, 0.2, toon('#3a4a6a'), 3), 0, 1.7, -2.6); add(S, tbox(0.2, 3.4, 8, toon('#3a4a6a'), 3), -3.4, 1.7, 0);
  const win = mesh(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ color: new THREE.Color('#1a2050'), fog: false }), false); win.userData.noInk = true; add(S, win, 2.0, 2.1, -2.48);
  add(S, mesh(new THREE.CircleGeometry(0.18, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8'), fog: false }), false), 2.4, 2.4, -2.47);
  for (let i = 0; i < 6; i++) { const sk = ctex('sk' + i, 128, 170, (g) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, 128, 170); g.strokeStyle = '#4a4a55'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(30 + k * 18, 60 + (k * 23 + i * 11) % 80, 12 + k * 3, 0, 4); g.stroke(); } });
    const m = mesh(new THREE.PlaneGeometry(0.42, 0.56), toon('#ffffff', { map: sk }), false); add(S, m, -2.2 + (i % 3) * 0.55, 2.4 - Math.floor(i / 3) * 0.7, -2.48); m.rotation.z = ((i * 7) % 5 - 2) * 0.03; }
  add(S, tbox(2.4, 0.08, 1.2, toon('#d8c8a8'), 1), 0, 0.85, 0); for (const [dx, dz] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) add(S, tbox(0.07, 0.82, 0.07, toon('#5a5e66'), 1), dx, 0.41, dz);
  const lamp = new THREE.Group(); add(S, lamp, -0.9, 0.89, -0.3); add(lamp, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), toon('#2a2f3d')), 0, 0.35, 0); const hd = mesh(new THREE.ConeGeometry(0.18, 0.25, 14, 1, true), toon('#e2453c')); hd.rotation.z = 2.3; add(lamp, hd, 0.15, 0.7, 0);
  add(S, new THREE.PointLight(0xfff0c8, 2.0, 5, 1.4), -0.6, 1.5, 0);
  const b = oldBook(); add(S, b, 0.65, 0.89, 0.1); b.scale.setScalar(0.75); dyn.book2 = b; b.rotation.y = -0.3;
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  for (const b of [dyn.book, dyn.book2]) { b.userData.cover.rotation.z = (w.open ?? 0) * Math.PI * 0.95; b.userData.page.visible = (w.open ?? 0) > 0.3; }
  const ec = w.egg ?? 0; dyn.egg.visible = w.eggShow !== false;
  dyn.eggL.position.x = -ec * 0.5; dyn.eggR.position.x = ec * 0.5; dyn.eggL.rotation.z = ec * 0.5; dyn.eggR.rotation.z = -ec * 0.5;
  dyn.eggGlow.scale.setScalar(0.2 + ec * 1.1 + 0.05 * Math.sin(f * 0.8)); dyn.eggGlow.visible = (w.glow ?? 0) > 0;
  const L = w.staff ?? 0; dyn.staff.visible = L > 0; dyn.capT.visible = dyn.capB.visible = L > 0;
  if (L > 0) { const base = w.staffBase ?? [0.6, 0, 0]; dyn.staff.position.set(...base); dyn.staff.scale.set(1, L, 1); dyn.capB.position.set(base[0], base[1] + 0.06, base[2]); dyn.capT.position.set(base[0], base[1] + L - 0.06, base[2]); }
};
