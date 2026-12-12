// Sets for "Os selos de mão de Naruto": dark stage with a burst backdrop ("palco"), a training dojo, a night street,
// a mountain lake for the water dragon ("lago") and a desk with a keyboard ("estudio").
import { loadKit, place } from './kit.js';
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
const KIT = await loadKit(['tree_pineRoundA', 'tree_pineRoundC', 'tree_pineRoundE', 'tree_pineTallA', 'tree_pineTallC', 'tree_default', 'tree_oak', 'stone_largeA', 'stone_largeC', 'stone_largeE', 'stone_tallA', 'stone_tallC', 'lily_large', 'lily_small', 'plant_bushLarge', 'plant_bush', 'grass_large', 'flower_redA', 'flower_yellowA', 'pot_large', 'stump_round', 'log', 'mushroom_redGroup']);
export const SETS = { palco: G(), dojo: G(), rua: G(), lago: G(), estudio: G() };
export const dyn = {};
const planks = (key, cols) => ctex(key, 512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(30,15,8,0.45)'; g.fillRect(0, i * 64 + 61, 512, 3); } });
const skyBall = (parent, top, bot, r = 300) => { const t = ctex('sky' + top + bot, 16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.6, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }); const m = mesh(new THREE.SphereGeometry(r, 20, 12), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }), false); m.userData.noInk = true; parent.add(m); return m; };
const chair = (p, x, z, ry = 0, col = '#2a2f3d') => { const g = new THREE.Group(); add(p, g, x, 0, z, ry); add(g, tbox(0.6, 0.1, 0.6, toon(col), 1), 0, 0.5, 0); add(g, tbox(0.6, 0.8, 0.1, toon(col), 1), 0, 0.95, -0.28); add(g, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), toon('#5a5e66')), 0, 0.25, 0); add(g, tbox(0.55, 0.04, 0.08, toon('#5a5e66'), 1), 0, 0.03, 0); add(g, tbox(0.08, 0.04, 0.55, toon('#5a5e66'), 1), 0, 0.03, 0); return g; };
const desk = (p, x, z, w = 1.8, col = '#c8b08a') => { const g = new THREE.Group(); add(p, g, x, 0, z); add(g, tbox(w, 0.07, 0.9, toon(col), 1), 0, 0.82, 0); for (const [dx, dz] of [[-w / 2 + 0.08, -0.38], [w / 2 - 0.08, -0.38], [-w / 2 + 0.08, 0.38], [w / 2 - 0.08, 0.38]]) add(g, tbox(0.06, 0.8, 0.06, toon('#4a4e58'), 1), dx, 0.4, dz); return g; };
// ---------- PALCO (dark stage, gold accents) ----------
{
  const R = SETS.palco;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#120e1c'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; R.add(bg);
  const fl = ctex('pfl', 512, 512, (g) => { g.fillStyle = '#1a1526'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(255,200,80,0.16)'; g.lineWidth = 3; for (let i = 0; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); } });
  add(R, tbox(16, 0.1, 12, toon('#ffffff', { map: fl }), 2), 0, -0.05, -1);
  const back = mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ color: new THREE.Color('#1c1430'), fog: false }), false); back.userData.noInk = true; add(R, back, 0, 4, -6);
  dyn.palcoBack = back.material;
}

// ---------- DOJO (wooden floor, shoji walls, hanging scrolls, lanterns) ----------
{
  const D = SETS.dojo;
  add(D, tbox(10, 0.1, 10, toon('#ffffff', { map: planks('dj', ['#b8864e', '#a8783f', '#c0905a']) }), 3), 0, -0.05, 0);
  const shoji = ctex('shj', 256, 256, (g) => { g.fillStyle = '#efe6d0'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#6a4a2a'; g.lineWidth = 8; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } });
  add(D, tbox(10, 3.6, 0.2, toon('#ffffff', { map: shoji }), 2.5), 0, 1.8, -3); add(D, tbox(0.2, 3.6, 10, toon('#ffffff', { map: shoji }), 2.5), -4, 1.8, 0); add(D, tbox(0.2, 3.6, 10, toon('#ffffff', { map: shoji }), 2.5), 4, 1.8, 0);
  for (const x of [-3, -1, 1, 3]) add(D, tbox(0.22, 3.6, 0.22, toon('#5a3a1e'), 1), x, 1.8, -2.85);
  add(D, tbox(10, 0.25, 0.3, toon('#5a3a1e'), 1), 0, 3.5, -2.85);
  // hanging scrolls with our own brush marks (no real symbols)
  for (const [x, k] of [[-2, 0], [2, 1]]) { const sc = ctex('scr' + k, 128, 384, (g) => { g.fillStyle = '#f6eedc'; g.fillRect(0, 0, 128, 384); g.fillStyle = '#7a2a1a'; g.fillRect(0, 0, 128, 24); g.fillRect(0, 360, 128, 24); g.strokeStyle = '#1a1414'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(40 + k * 10, 70 + i * 95); g.quadraticCurveTo(64, 50 + i * 95, 90 - k * 10, 100 + i * 95); } g.stroke(); });
    add(D, mesh(new THREE.PlaneGeometry(0.5, 1.5), toon('#ffffff', { map: sc }), false), x, 2.1, -2.84); }
  for (const x of [-3.2, 3.2]) { const l = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf8a') }), false); add(D, l, x, 2.6, -2.4); add(D, new THREE.PointLight(0xffc880, 1.6, 6, 1.5), x, 2.5, -2.0); }
  // training post + mats
  add(D, tbox(2.4, 0.06, 1.6, toon('#3a6a5a'), 1), 0, 0.03, -0.6);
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
  shop(-4.5, -6, 0.25, '#8a4a3a', 'LÁMEN'); shop(4.5, -6, -0.25, '#3a5a4a', 'CHÁ'); shop(-5, -12, 0.2, '#5a3a5a', 'DOCES'); shop(5, -12, -0.2, '#4a4a6a', 'LOJA');
  const mq = new THREE.Group(); add(U, mq, 0, 0, -9); dyn.marquee = mq;
  add(mq, tbox(5, 3.6, 1, toon('#6a2a3a'), 2), 0, 1.8, -0.8);
  const mt = ctex('mq', 1024, 256, (c) => { c.fillStyle = '#1a1a22'; c.fillRect(0, 0, 1024, 256); c.fillStyle = '#ffd43b'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(20 + i * 39, 18, 8, 0, 7); c.fill(); c.beginPath(); c.arc(20 + i * 39, 238, 8, 0, 7); c.fill(); } c.fillStyle = '#ffd43b'; c.strokeStyle = '#1a1a22'; c.lineWidth = 0; c.font = '200px Anton'; c.textAlign = 'center'; c.fillText('RECORDE', 512, 205); });
  add(mq, mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({ map: mt }), false), 0, 4.2, -0.28);
  add(mq, tbox(4.8, 0.15, 0.6, toon('#2a2a33'), 1), 0, 3.55, -0.1);
  for (let i = 0; i < 6; i++) { const l = new THREE.Group(); add(U, l, (i % 2 ? 1 : -1) * 2.6, 2.6, -2 - Math.floor(i / 2) * 3.5); const b = mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a4a') }), false); b.scale.y = 1.3; l.add(b); add(U, new THREE.PointLight(0xff9a5a, 0.8, 4, 1.6), (i % 2 ? 1 : -1) * 2.6, 2.6, -2 - Math.floor(i / 2) * 3.5); }
  const wis = ctex('wis2', 64, 128, (g) => { for (let i = 0; i < 40; i++) { g.fillStyle = ['#b89ae8', '#a07ad8', '#d0b8f2'][i % 3]; g.beginPath(); g.arc(10 + (i * 37) % 44, 8 + i * 3, 6, 0, 7); g.fill(); } });
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1; const w = mesh(new THREE.PlaneGeometry(0.5, 1.2), new THREE.MeshBasicMaterial({ map: wis, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }), false); add(U, w, side * (2.4 + (Math.floor(i / 2) % 3) * 0.5), 3.6, -1.5 - Math.floor(i / 6) * 4); }
  dyn.fireL = new THREE.PointLight(0xff8a3a, 0, 9, 1.4); add(U, dyn.fireL, 0, 2.6, 0.4);
  add(U, tbox(8, 0.12, 0.12, toon('#5a3a2a'), 1), 0, 4.2, -1.5); add(U, tbox(8, 0.12, 0.12, toon('#5a3a2a'), 1), 0, 4.2, -5.5);
}


// ---------- LAGO (mountain lake at dusk) ----------
{
  const L = SETS.lago;
  skyBall(L, '#2a3a7a', '#e8a07a');
  const wt = ctex('wtr', 256, 256, (g) => { g.fillStyle = '#2a6aa8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(200,235,255,0.5)'; g.lineWidth = 4; for (let i = 0; i < 18; i++) { const x = (i * 71) % 256, y = (i * 37) % 256; g.beginPath(); g.arc(x, y, 20, 3.6, 5.8); g.stroke(); } }, [10, 10]);
  const water = mesh(new THREE.PlaneGeometry(60, 60), toon('#ffffff', { map: wt }), false); water.rotation.x = -Math.PI / 2; add(L, water, 0, 0, -20); dyn.water = water;
  // Kenney Nature Kit: shoreline rocks, pine forest on the far banks, lilies on the water
  [['stone_largeA', -2.4, -1.2, 2.2, 0.4], ['stone_largeC', 2.5, -1.6, 2.4, 1.2], ['stone_largeE', -1.9, 1.6, 1.4, 2], ['stone_tallA', 3.2, -3.4, 2.6, 0.3], ['stone_tallC', -3.3, -3.8, 2.4, 2.4]].forEach(([n, x, z, s, r]) => place(L, KIT, n, x, -0.1, z, s, r));
  for (const side of [-1, 1]) add(L, tbox(8, 0.3, 16, toon('#5e9a48'), 2), side * 7, 0.0, -11); // grassy banks under the forest
  for (let i = 0; i < 30; i++) { const side = i % 2 ? 1 : -1, x = side * (3.2 + (i * 1.7) % 6), z = -5 - (i * 2.3) % 12; place(L, KIT, ['tree_pineRoundA', 'tree_pineRoundC', 'tree_pineRoundE', 'tree_pineTallA', 'tree_pineTallC'][i % 5], x, -0.2, z, 3 + (i % 3) * 0.6, i); }
  [[-1.6, 1.8], [1.9, 2.2], [0.6, 3.0], [-0.8, -1.8], [2.8, 0.6]].forEach(([x, z], i) => place(L, KIT, i % 2 ? 'lily_small' : 'lily_large', x, 0.01, z, 3, i));
  add(L, mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.3, 16), toon('#7a7a86')), 0, 0.12, 0.6);
  for (const [x, z, h, c] of [[-14, -40, 14, '#4a5a8a'], [0, -48, 18, '#3a4a7a'], [15, -42, 15, '#4a5a8a'], [-26, -35, 10, '#5a6a9a'], [27, -36, 11, '#5a6a9a']]) add(L, mesh(new THREE.ConeGeometry(h * 0.8, h, 6), toon(c)), x, h / 2 - 0.5, z);
}

// ---------- ESTÚDIO (desk with a keyboard) ----------
{
  const S = SETS.estudio;
  add(S, tbox(8, 0.1, 8, toon('#ffffff', { map: planks('sf', ['#a8784a', '#9e6e40', '#b08252']) }), 3), 0, -0.05, 0);
  add(S, tbox(8, 3.4, 0.2, toon('#3a4058'), 3), 0, 1.7, -2.6);
  desk(S, 0, -0.6, 1.8); add(S, tbox(1.8, 0.62, 0.04, toon('#a8875e'), 1), 0, 0.5, -0.17);
  const kb = new THREE.Group(); add(S, kb, 0, 0.86, -0.42); kb.rotation.x = 0.1; dyn.kb = kb;
  add(kb, tbox(1.3, 0.06, 0.46, toon('#2a2d36'), 1), 0, 0, 0);
  dyn.keys = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { const k = tbox(0.085, 0.04, 0.085, toon(r === 3 && c > 3 && c < 8 ? '#c8ccd4' : '#f4f4f0'), 1); add(kb, k, -0.55 + c * 0.1, 0.05, -0.16 + r * 0.1); dyn.keys.push(k); }
  dyn.keyGlow = []; for (let i = 0; i < 6; i++) { const gm = mesh(new THREE.PlaneGeometry(0.09, 0.09), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd43b'), transparent: true, opacity: 0.95 }), false); gm.rotation.x = -Math.PI / 2; gm.userData.noInk = true; kb.add(gm); gm.visible = false; dyn.keyGlow.push(gm); }
  const mon = new THREE.Group(); mon.visible = false; add(S, mon, 0, 0.86, -0.85); add(mon, tbox(0.9, 0.55, 0.05, toon('#1a1c22'), 1), 0, 0.42, 0); add(mon, mesh(new THREE.PlaneGeometry(0.82, 0.47), new THREE.MeshBasicMaterial({ color: new THREE.Color('#3a8ce8') }), false), 0, 0.42, 0.03); add(mon, tbox(0.08, 0.15, 0.08, toon('#1a1c22'), 1), 0, 0.08, 0);
  dyn.spot = new THREE.SpotLight(0xfff0d0, 18, 12, 0.6, 0.5, 1.2); add(S, dyn.spot, 0, 4, 2); dyn.spot.target.position.set(0, 0.8, -0.6); S.add(dyn.spot.target);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  if (dyn.water && dyn.water.material.map) dyn.water.material.map.offset.set(0, (f * 0.002) % 1);
  dyn.palcoBack.color.set(w.backCol ?? '#1c1430');
  if (dyn.marquee) dyn.marquee.visible = false;
  if (dyn.fireL) dyn.fireL.intensity = 7 * (w.fire ?? 0);
  if (dyn.keys) { const pr = w.press ?? []; dyn.keys.forEach((k, i) => { k.position.y = pr.includes(i) ? 0.03 : 0.05; }); dyn.keyGlow.forEach((gm, j) => { const i = pr[j]; gm.visible = i !== undefined; if (i !== undefined) gm.position.set(-0.55 + (i % 12) * 0.1, 0.075, -0.16 + Math.floor(i / 12) * 0.1); }); }
};
