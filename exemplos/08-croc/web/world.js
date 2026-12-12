// Sets for "O autor sem rosto": a sales-chart stage ("grafico"), the author's studio with an empty chair ("estudio", x 0) and
// a publisher's office (x 40), and a Japanese street at night with wisteria and a cinema marquee ("rua").
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { grafico: G(), estudio: G(), rua: G(), quarto: G() };
export const dyn = {};
const planks = (key, cols) => ctex(key, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(30,15,8,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); } });
const skyBall = (parent, top, bot, r = 300) => { const t = ctex('sky' + top + bot, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.6, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }); const m = mesh(new THREE.SphereGeometry(r, 20, 12), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }), false); m.userData.noInk = true; parent.add(m); return m; };
const chair = (p, x, z, ry = 0, col = '#2a2f3d') => { const g = new THREE.Group(); add(p, g, x, 0, z, ry); add(g, tbox(0.6, 0.1, 0.6, toon(col), 1), 0, 0.5, 0); add(g, tbox(0.6, 0.8, 0.1, toon(col), 1), 0, 0.95, -0.28); add(g, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), toon('#5a5e66')), 0, 0.25, 0); add(g, tbox(0.55, 0.04, 0.08, toon('#5a5e66'), 1), 0, 0.03, 0); add(g, tbox(0.08, 0.04, 0.55, toon('#5a5e66'), 1), 0, 0.03, 0); return g; };
const desk = (p, x, z, w = 1.8, col = '#c8b08a') => { const g = new THREE.Group(); add(p, g, x, 0, z); add(g, tbox(w, 0.07, 0.9, toon(col), 1), 0, 0.82, 0); for (const [dx, dz] of [[-w / 2 + 0.08, -0.38], [w / 2 - 0.08, -0.38], [-w / 2 + 0.08, 0.38], [w / 2 - 0.08, 0.38]]) add(g, tbox(0.06, 0.8, 0.06, toon('#4a4e58'), 1), dx, 0.4, dz); return g; };
export const mangaVol = (k = 0, s = 1) => { const g = new THREE.Group(); g.scale.setScalar(s); const cov = ctex('vol' + k, 256, 384, (c) => { c.fillStyle = ['#1f3a2a', '#3a1f2a', '#1f2a3a'][k % 3]; c.fillRect(0, 0, 256, 384); c.fillStyle = '#f2efe6'; c.fillRect(18, 18, 220, 56); c.fillStyle = '#c2453c'; c.fillRect(18, 300, 220, 14); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 6; c.beginPath(); c.arc(128, 190, 70, 0, 6.3); c.stroke(); });
  add(g, tbox(0.32, 0.46, 0.05, [toon('#f4f0e6'), toon('#f4f0e6'), toon('#f4f0e6'), toon('#f4f0e6'), toon('#ffffff', { map: cov }), toon('#2a2a33')], 1), 0, 0.23, 0); return g; };

// ---------- GRÁFICO (dark stage, red & white) ----------
{
  const R = SETS.grafico;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#14101c'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; R.add(bg);
  const grid = ctex('grid', 512, 512, (g) => { g.fillStyle = '#1c1624'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,90,90,0.22)'; g.lineWidth = 3; for (let i = 0; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); } });
  add(R, tbox(14, 0.1, 10, toon('#ffffff', { map: grid }), 2), 0, -0.05, -1);
  add(R, mesh(new THREE.PlaneGeometry(14, 8), toon('#ffffff', { map: grid }), false), 0, 4, -5);
  dyn.bars = [];
  const cols = ['#f4f1ec', '#f2c8c4', '#eca09a', '#e47068', '#e2453c', '#c8202a'];
  for (let i = 0; i < 6; i++) { const b = tbox(0.7, 1, 0.7, toon(cols[i]), 1); b.geometry.translate(0, 0.5, 0); add(R, b, -2.5 + i * 1.0, 0, -1.5); dyn.bars.push(b); }
  const arrowM = toon('#e2353c');
  const arr = new THREE.Group(); R.add(arr); dyn.arrow = arr;
  const shaft = mesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 12), arrowM); shaft.geometry.translate(0, 0.5, 0); arr.add(shaft); dyn.shaft = shaft;
  dyn.head = mesh(new THREE.ConeGeometry(0.32, 0.6, 16), arrowM); arr.add(dyn.head);
  dyn.glow = mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd0c8'), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }), false); dyn.glow.userData.noInk = true; arr.add(dyn.glow);
  dyn.confetti = [];
  for (let i = 0; i < 46; i++) { const c = mesh(new THREE.PlaneGeometry(0.08, 0.14), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#e2353c', '#ffffff', '#ff8a80', '#ffffff'][i % 4]), side: THREE.DoubleSide, fog: false }), false); c.userData.noInk = true; R.add(c); dyn.confetti.push(c); }
}

// ---------- ESTÚDIO (x 0) + EDITORA (x 40) ----------
{
  const S = SETS.estudio;
  add(S, tbox(8, 0.1, 8, toon('#ffffff', { map: planks('sf', ['#a8784a', '#9e6e40', '#b08252']) }), 3), 0, -0.05, 0);
  add(S, tbox(8, 3.4, 0.2, toon('#3a4058'), 3), 0, 1.7, -2.6); add(S, tbox(0.2, 3.4, 8, toon('#3a4058'), 3), -3.4, 1.7, 0); add(S, tbox(0.2, 3.4, 8, toon('#3a4058'), 3), 3.4, 1.7, 0);
  for (let i = 0; i < 8; i++) { const sk = ctex('sk' + i, 128, 170, (g) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, 128, 170); g.strokeStyle = '#4a4a55'; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.strokeRect(10 + (k % 2) * 56, 10 + Math.floor(k / 2) * 76, 52, 70); } });
    const m = mesh(new THREE.PlaneGeometry(0.42, 0.56), toon('#ffffff', { map: sk }), false); add(S, m, -2.4 + (i % 4) * 0.55, 2.45 - Math.floor(i / 4) * 0.7, -2.48); m.rotation.z = ((i * 7) % 5 - 2) * 0.03; }
  const wis = ctex('wis', 64, 128, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = ['#b89ae8', '#a07ad8', '#d0b8f2'][i % 3]; g.beginPath(); g.arc(10 + (i * 37) % 44, 8 + i * 3, 6, 0, 7); g.fill(); } });
  for (let i = 0; i < 4; i++) { const w = mesh(new THREE.PlaneGeometry(0.3, 0.7), new THREE.MeshBasicMaterial({ map: wis, transparent: true, alphaTest: 0.3 }), false); add(S, w, 1.2 + i * 0.4, 2.9, -2.45); }
  desk(S, 0, -0.9); dyn.chair = chair(S, 0, -0.1, 0);
  const lamp = new THREE.Group(); add(S, lamp, -0.7, 0.86, -1.1); add(lamp, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), toon('#2a2f3d')), 0, 0.35, 0); const hd = mesh(new THREE.ConeGeometry(0.18, 0.25, 14, 1, true), toon('#e2453c')); hd.rotation.z = 2.3; add(lamp, hd, 0.15, 0.7, 0);
  const page = ctex('pg', 256, 360, (c) => { c.fillStyle = '#f6f2ea'; c.fillRect(0, 0, 256, 360); c.strokeStyle = '#3a3a44'; c.lineWidth = 4; c.strokeRect(14, 14, 228, 150); c.strokeRect(14, 176, 108, 170); c.strokeRect(134, 176, 108, 170); });
  const pg = mesh(new THREE.PlaneGeometry(0.42, 0.58), toon('#ffffff', { map: page }), false); pg.rotation.x = -Math.PI / 2 + 0.25; add(S, pg, 0.15, 0.87, -0.85);
  dyn.spot = new THREE.SpotLight(0xfff2d0, 18, 9, 0.45, 0.5, 1.2); add(S, dyn.spot, 0, 3.6, 0.8); dyn.spot.target.position.set(0, 0.5, -0.1); S.add(dyn.spot.target);
  add(S, new THREE.PointLight(0xfff0c8, 0.8, 6, 1.4), 0, 2.6, 1.0);
  // publisher office at x 40: rows of desks with monitors, manga shelves, a banner
  const ox = 40;
  add(S, tbox(9, 0.1, 9, toon('#ffffff', { map: planks('of', ['#c8c4bc', '#bcb8b0', '#d0ccc4']) }), 3), ox, -0.05, 0);
  add(S, tbox(9, 3.4, 0.2, toon('#e8e2d4'), 3), ox, 1.7, -3.6); add(S, tbox(0.2, 3.4, 9, toon('#e8e2d4'), 3), ox - 4.4, 1.7, 0); add(S, tbox(0.2, 3.4, 9, toon('#e8e2d4'), 3), ox + 4.4, 1.7, 0);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { desk(S, ox - 2.4 + c * 2.4, -2.0 + r * 1.6, 1.4, '#e8e4da'); add(S, tbox(0.5, 0.35, 0.05, toon('#2a2f3d'), 1), ox - 2.4 + c * 2.4, 1.05, -2.25 + r * 1.6); }
  for (let i = 0; i < 4; i++) { const sh = new THREE.Group(); add(S, sh, ox - 3.0 + i * 2.0, 0, -3.35); add(sh, tbox(1.6, 2.2, 0.35, toon('#8a5a34'), 1), 0, 1.1, 0); for (let k = 0; k < 3; k++) for (let j = 0; j < 8; j++) add(sh, tbox(0.15, 0.42, 0.22, toon(['#e2453c', '#3a6ac2', '#ffd43b', '#2a2a33', '#6ac2a0'][(i + j + k) % 5]), 1), -0.62 + j * 0.18, 0.5 + k * 0.7, 0.16); }
  const ban = ctex('ban', 1024, 200, (g) => { g.fillStyle = '#e2453c'; g.fillRect(0, 0, 1024, 200); g.fillStyle = '#fff'; g.font = '110px Anton'; g.textAlign = 'center'; g.fillText('REDAÇÃO DA REVISTA', 512, 140); });
  add(S, mesh(new THREE.PlaneGeometry(3.6, 0.7), toon('#ffffff', { map: ban }), false), ox, 2.95, -3.48);
  add(S, new THREE.PointLight(0xffffff, 0.8, 12, 1.4), ox, 3.0, 0);
}

// ---------- RUA (Japanese street at night) ----------
{
  const U = SETS.rua;
  skyBall(U, '#0e1236', '#3a2a5a');
  const stone = ctex('st', 256, 256, (g) => { g.fillStyle = '#5a5866'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 * 32; x < 256; x += 64) g.strokeRect(x, y, 64, 32); });
  add(U, tbox(30, 0.1, 60, toon('#ffffff', { map: stone }), 2), 0, -0.05, -20);
  const shop = (x, z, ry, col, sign) => { const g = new THREE.Group(); add(U, g, x, 0, z, ry); add(g, tbox(4, 3.2, 3, toon(col), 2), 0, 1.6, 0); const r = mesh(new THREE.ConeGeometry(3.4, 1.2, 4), toon('#2a2f3d')); r.rotation.y = Math.PI / 4; r.scale.set(1.2, 1, 0.9); add(g, r, 0, 3.8, 0);
    const st = ctex('sg' + sign, 512, 140, (c) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, 512, 140); c.fillStyle = '#2a1a14'; c.font = '90px Anton'; c.textAlign = 'center'; c.fillText(sign, 256, 105); }); add(g, mesh(new THREE.PlaneGeometry(2.4, 0.6), toon('#ffffff', { map: st }), false), 0, 2.6, 1.52);
    add(g, mesh(new THREE.PlaneGeometry(2.6, 1.4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd88a') }), false), 0, 1.0, 1.52); return g; };
  shop(-4.5, -6, 0.25, '#8a4a3a', 'MANGÁS'); shop(4.5, -6, -0.25, '#3a5a4a', 'LÁMEN'); shop(-5, -12, 0.2, '#5a3a5a', 'CAFÉ'); shop(5, -12, -0.2, '#4a4a6a', 'LOJA');
  const mq = new THREE.Group(); add(U, mq, 0, 0, -9); dyn.marquee = mq;
  add(mq, tbox(5, 3.6, 1, toon('#6a2a3a'), 2), 0, 1.8, -0.8);
  const mt = ctex('mq', 1024, 256, (c) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, 1024, 256); c.fillStyle = '#ffd43b'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(20 + i * 39, 18, 8, 0, 7); c.fill(); c.beginPath(); c.arc(20 + i * 39, 238, 8, 0, 7); c.fill(); } c.fillStyle = '#ffd43b'; c.strokeStyle = '#1a1a22'; c.lineWidth = 0; c.font = '200px Anton'; c.textAlign = 'center'; c.fillText('RECORDE', 512, 205); });
  add(mq, mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({ map: mt }), false), 0, 4.2, -0.28);
  add(mq, tbox(4.8, 0.15, 0.6, toon('#2a2a33'), 1), 0, 3.55, -0.1);
  for (let i = 0; i < 6; i++) { const l = new THREE.Group(); add(U, l, (i % 2 ? 1 : -1) * 2.6, 2.6, -2 - Math.floor(i / 2) * 3.5); const b = mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a4a') }), false); b.scale.y = 1.3; l.add(b); add(U, new THREE.PointLight(0xff9a5a, 0.8, 4, 1.6), (i % 2 ? 1 : -1) * 2.6, 2.6, -2 - Math.floor(i / 2) * 3.5); }
  const wis = ctex('wis2', 64, 128, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = ['#b89ae8', '#a07ad8', '#d0b8f2'][i % 3]; g.beginPath(); g.arc(10 + (i * 37) % 44, 8 + i * 3, 6, 0, 7); g.fill(); } });
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1; const w = mesh(new THREE.PlaneGeometry(0.5, 1.2), new THREE.MeshBasicMaterial({ map: wis, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }), false); add(U, w, side * (2.4 + (Math.floor(i / 2) % 3) * 0.5), 3.6, -1.5 - Math.floor(i / 6) * 4); }
  add(U, tbox(8, 0.12, 0.12, toon('#5a3a2a'), 1), 0, 4.2, -1.5); add(U, tbox(8, 0.12, 0.12, toon('#5a3a2a'), 1), 0, 4.2, -5.5);
}

// ---------- QUARTO (a reader's bedroom at night) ----------
{
  const Q = SETS.quarto;
  add(Q, tbox(8, 0.1, 8, toon('#ffffff', { map: planks('qf', ['#8a6a4a', '#806040', '#947452']) }), 3), 0, -0.05, 0);
  const wp = ctex('qw', 256, 256, (g) => { g.fillStyle = '#3a4a6a'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.06)'; for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 * 16; x < 256; x += 32) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } });
  add(Q, tbox(8, 3.4, 0.2, toon('#ffffff', { map: wp }), 3), 0, 1.7, -2.6); add(Q, tbox(0.2, 3.4, 8, toon('#ffffff', { map: wp }), 3), -3.4, 1.7, 0); add(Q, tbox(0.2, 3.4, 8, toon('#ffffff', { map: wp }), 3), 3.4, 1.7, 0);
  const win = mesh(new THREE.PlaneGeometry(1.3, 1.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#141a44'), fog: false }), false); win.userData.noInk = true; add(Q, win, 1.9, 2.0, -2.47);
  add(Q, mesh(new THREE.CircleGeometry(0.2, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8'), fog: false }), false), 2.2, 2.3, -2.46);
  for (const [dx, dy, ww, hh] of [[0, 0.62, 1.4, 0.06], [0, -0.62, 1.4, 0.06], [-0.68, 0, 0.06, 1.3], [0.68, 0, 0.06, 1.3], [0, 0, 0.04, 1.2]]) add(Q, tbox(ww, hh, 0.08, toon('#e8e2d4'), 1), 1.9 + dx, 2.0 + dy, -2.45);
  // bed against the back wall
  add(Q, tbox(1.6, 0.35, 2.3, toon('#6a4a34'), 1), -0.4, 0.18, -1.35);
  add(Q, tbox(1.5, 0.18, 2.2, toon('#f2efe6'), 1), -0.4, 0.44, -1.35);
  add(Q, tbox(1.52, 0.14, 1.4, toon('#3a6ac2'), 1), -0.4, 0.58, -0.95);
  add(Q, tbox(0.9, 0.18, 0.45, toon('#ffffff'), 1), -0.4, 0.62, -2.2);
  add(Q, tbox(1.6, 0.9, 0.12, toon('#6a4a34'), 1), -0.4, 0.6, -2.5);
  // nightstand + lamp
  add(Q, tbox(0.55, 0.6, 0.45, toon('#8a5a34'), 1), 0.85, 0.3, -2.1);
  add(Q, mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.3, 10), toon('#2a2f3d')), 0.85, 0.75, -2.1);
  const sh = mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe0a0'), side: THREE.DoubleSide }), false); add(Q, sh, 0.85, 0.98, -2.1);
  add(Q, new THREE.PointLight(0xffd8a0, 2.2, 5, 1.4), 0.85, 1.1, -1.9);
  // wall clock
  const ck = new THREE.Group(); add(Q, ck, -1.9, 2.3, -2.48); dyn.clock = ck;
  add(ck, mesh(new THREE.CircleGeometry(0.42, 32), toon('#f6f2ea'), false), 0, 0, 0.01); add(ck, mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 32), toon('#2a2f3d')), 0, 0, 0.02);
  for (let i = 0; i < 12; i++) { const t = mesh(new THREE.BoxGeometry(0.03, 0.07, 0.01), toon('#2a2f3d'), false); t.position.set(Math.sin(i * Math.PI / 6) * 0.34, Math.cos(i * Math.PI / 6) * 0.34, 0.03); t.rotation.z = -i * Math.PI / 6; ck.add(t); }
  dyn.hH = mesh(new THREE.BoxGeometry(0.04, 0.22, 0.01), toon('#1f1a26'), false); dyn.hH.geometry.translate(0, 0.11, 0); dyn.hH.position.z = 0.04; ck.add(dyn.hH);
  dyn.hM = mesh(new THREE.BoxGeometry(0.03, 0.32, 0.01), toon('#e2453c'), false); dyn.hM.geometry.translate(0, 0.16, 0); dyn.hM.position.z = 0.05; ck.add(dyn.hM);
  add(Q, new THREE.PointLight(0x8aa0ff, 0.6, 8, 1.2), 1.9, 2.2, -1.5);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const g = w.grow ?? 1;
  dyn.bars.forEach((b, i) => { const h = Math.max(0.05, (0.4 + i * i * 0.18) * Math.min(1, Math.max(0, g * 1.4 - i * 0.12))); b.scale.y = h; });
  const L = 0.2 + 5.6 * Math.min(1, g); dyn.arrow.position.set(-3.0, 0.05, -0.9); dyn.arrow.rotation.z = -0.62; dyn.shaft.scale.y = L; dyn.head.position.set(0, L + 0.25, 0); dyn.glow.position.copy(dyn.head.position); dyn.glow.scale.setScalar(0.8 + 0.3 * Math.sin(f * 0.4));
  dyn.confetti.forEach((c, i) => { const on = (w.confetti ?? 0) > 0; c.visible = on; if (on) { const t = (f * 0.012 + i * 0.137) % 1; c.position.set(-3.2 + (i * 0.73) % 6.4 + 0.2 * Math.sin(f * 0.05 + i), 5.0 - t * 5.2, -0.4 + (i % 5) * 0.2); c.rotation.set(f * 0.1 + i, f * 0.07 + i, 0); } });
  dyn.spot.intensity = w.spot ?? 18;
  dyn.marquee.visible = !w.noMarquee;
  const hr = w.hour ?? 22; dyn.hH.rotation.z = -((hr % 12) / 12) * Math.PI * 2; dyn.hM.rotation.z = -((hr % 1)) * Math.PI * 2;
};
