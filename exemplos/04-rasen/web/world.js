// Sets for "Como funciona o Rasengan": palm (close-up hand), village hill, training ground, night cliff, open sky.
import { THREE, scene, toon, glow, ctex, tbox, add, mesh, ndFlat } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { palm: G(), village: G(), train: G(), cliff: G() };
export const dyn = {};

const plaster = (key, col) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`; g.beginPath(); g.arc(r() * 256, r() * 256, 2 + r() * 8, 0, 7); g.fill(); }
});
const wood = (key, col = '#8a5a34') => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(40,20,10,${0.1 + r() * 0.15})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 10 - 5, 170, y + r() * 10 - 5, 256, y); g.stroke(); }
});
const grass = () => ctex('grass', 512, 512, (g, r) => {
  g.fillStyle = '#7aa04f'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${40 + r() * 40},${90 + r() * 60},30,0.35)`; g.lineWidth = 2; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 6 - r() * 6); g.stroke(); }
});
const dirt = () => ctex('dirt', 512, 512, (g, r) => {
  g.fillStyle = '#b89a6a'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(90,60,30,${0.08 + r() * 0.1})`; g.beginPath(); g.arc(r() * 512, r() * 512, 2 + r() * 6, 0, 7); g.fill(); }
});
const tiles = (key, col) => ctex(key, 256, 256, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, y + 26, 256, 6); for (let x = (y / 32) % 2 * 16; x < 256; x += 32) g.fillRect(x, y, 3, 28); }
});
const skyDome = (parent, key) => {
  const d = { c: document.createElement('canvas') }; d.c.width = 16; d.c.height = 256; d.g = d.c.getContext('2d');
  d.t = new THREE.CanvasTexture(d.c); d.t.colorSpace = THREE.SRGBColorSpace; d.key = null;
  const m = mesh(new THREE.SphereGeometry(420, 24, 16), new THREE.MeshBasicMaterial({ map: d.t, side: THREE.BackSide, fog: false, depthWrite: false }), false);
  m.userData.noInk = true; parent.add(m); return d;
};
const paintSky = (d, top, bot) => {
  const k = top + bot; if (d.key === k) return; d.key = k;
  const gr = d.g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.6, bot); gr.addColorStop(1, bot);
  d.g.fillStyle = gr; d.g.fillRect(0, 0, 16, 256); d.t.needsUpdate = true;
};
const tree = (parent, x, z, s = 1, kind = 0) => {
  const g = new THREE.Group(); add(parent, g, x, 0, z); g.scale.setScalar(s);
  add(g, mesh(new THREE.CylinderGeometry(0.2, 0.32, 3, 8), toon('#5a3a2a')), 0, 1.5, 0);
  if (kind) { const c = mesh(new THREE.ConeGeometry(1.6, 4, 8), toon('#3f6a3a')); c.position.y = 4.4; g.add(c); }
  else { const c = mesh(new THREE.SphereGeometry(1.8, 14, 10), toon('#4f8a3a')); c.position.y = 4; g.add(c); const c2 = mesh(new THREE.SphereGeometry(1.2, 12, 8), toon('#5f9a42')); c2.position.set(0.9, 4.8, 0.4); g.add(c2); }
  return g;
};
const house = (parent, x, z, w = 5, h = 3.4, d = 4, ry = 0, col = '#e8dcc0', roof = '#4a5a7a') => {
  const g = new THREE.Group(); add(parent, g, x, 0, z, ry);
  add(g, tbox(w, h, d, toon('#ffffff', { map: plaster('pl' + col, col) }), 2), 0, h / 2, 0);
  add(g, tbox(w + 0.3, 0.25, d + 0.3, toon('#6a4a34'), 1), 0, h * 0.55, 0);
  const r = mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.8, 2, 4), toon('#ffffff', { map: tiles('t' + roof, roof) })); r.rotation.y = Math.PI / 4; r.scale.set(w / Math.max(w, d) * 1.1, 1, d / Math.max(w, d) * 1.1); add(g, r, 0, h + 1, 0);
  for (const s of [-0.25, 0.25]) { const wdw = mesh(new THREE.PlaneGeometry(0.9, 0.8), toon('#ffe9a0'), false); add(g, wdw, s * w, h * 0.32, d / 2 + 0.02); }
  return g;
};

// ---------- chakra sphere (reused everywhere) ----------
export const sphereFx = (parent, r = 0.5, col = '#5ec8ff') => {
  const g = new THREE.Group(); parent.add(g);
  const core = mesh(new THREE.SphereGeometry(r * 0.42, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#eaffff') }), false); g.add(core);
  const shellM = new THREE.MeshBasicMaterial({ color: new THREE.Color(col), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  const shell = mesh(new THREE.SphereGeometry(r, 28, 18), shellM, false); g.add(shell);
  const swirlT = ctex('swirl' + col, 256, 128, (c) => { c.clearRect(0, 0, 256, 128); c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 43, 0); c.bezierCurveTo(i * 43 + 30, 40, i * 43 - 10, 90, i * 43 + 25, 128); c.stroke(); } });
  const swirl = mesh(new THREE.SphereGeometry(r * 1.02, 24, 16), new THREE.MeshBasicMaterial({ map: swirlT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }), false); g.add(swirl);
  const rings = [];
  for (let i = 0; i < 3; i++) { const rg = mesh(new THREE.TorusGeometry(r * (1.15 + i * 0.12), r * 0.035, 6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(i ? col : '#ffffff'), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }), false); g.add(rg); rings.push(rg); }
  const light = new THREE.PointLight(new THREE.Color(col), 4, 6 * r + 3, 1.5); g.add(light);
  g.userData = { core, shell, swirl, rings, light, shellM, base: r };
  return g;
};
export const animSphere = (s, f, o = {}) => {
  const { show = true, scale = 1, power = 1, spin = 1, col } = o;
  s.visible = show && scale > 0.01; if (!s.visible) return;
  s.scale.setScalar(scale * (1 + 0.04 * Math.sin(f * 0.9)));
  const u = s.userData; u.swirl.rotation.y = f * 0.35 * spin; u.swirl.rotation.x = f * 0.13 * spin;
  u.rings.forEach((r, i) => { r.rotation.x = f * (0.11 + i * 0.07) * spin + i; r.rotation.y = f * (0.07 + i * 0.05) * spin * (i % 2 ? -1 : 1); r.material.opacity = 0.8 * power; });
  u.shellM.opacity = 0.55 * power; u.swirl.material.opacity = 0.8 * power; u.core.material.color.set(power > 0.5 ? '#eaffff' : '#8aa8c0');
  u.light.intensity = 4 * power;
  if (col) { u.shellM.color.set(col); u.rings[1].material.color.set(col); u.rings[2].material.color.set(col); u.light.color.set(col); }
};

// ---------- PALM: a big cartoon hand ----------
{
  const P = SETS.palm;
  const bgT = ctex('palmbg', 64, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1a2050'); gr.addColorStop(1, '#3a5a9a'); g.fillStyle = gr; g.fillRect(0, 0, 64, 512); });
  const bg = mesh(new THREE.SphereGeometry(80, 16, 12), new THREE.MeshBasicMaterial({ map: bgT, side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; P.add(bg);
  for (let i = 0; i < 40; i++) { const st = mesh(new THREE.SphereGeometry(0.08 + (i % 3) * 0.04, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe6ff') }), false); st.userData.noInk = true; const a = i * 2.4, r = 10 + (i * 7 % 12); add(P, st, Math.cos(a) * r, -3 + (i * 13 % 16), -12 - Math.abs(Math.sin(a)) * 10); }
  const skin = toon('#f5c9a0'), sleeve = toon('#1f2430');
  const hand = new THREE.Group(); add(P, hand, 0, -1.2, 0); dyn.hand = hand;
  const palm = mesh(new THREE.BoxGeometry(1.5, 0.45, 1.4), skin); palm.position.set(0, 0, 0); hand.add(palm);
  for (let i = 0; i < 4; i++) { const fng = mesh(new THREE.CapsuleGeometry(0.16, 0.7, 4, 10), skin); fng.rotation.x = Math.PI / 2 - 0.5; fng.position.set(-0.54 + i * 0.36, 0.2, -0.95); hand.add(fng); }
  const th = mesh(new THREE.CapsuleGeometry(0.18, 0.55, 4, 10), skin); th.rotation.z = Math.PI / 2.6; th.position.set(0.95, 0.15, 0.1); hand.add(th);
  const wrist = mesh(new THREE.CylinderGeometry(0.62, 0.7, 2.6, 16), sleeve); wrist.rotation.x = Math.PI / 2; wrist.position.set(0, -0.15, 1.9); hand.add(wrist);
  const cuff = mesh(new THREE.TorusGeometry(0.66, 0.1, 8, 20), toon('#2fb3a8')); cuff.position.set(0, -0.15, 0.75); hand.add(cuff);
  const sp = sphereFx(P, 0.55); sp.position.set(0, -0.3, -0.1); dyn.palmSphere = sp;
  // direction arrows (many directions), shown in the diagram beat
  const arrows = new THREE.Group(); P.add(arrows); arrows.position.copy(sp.position); dyn.arrows = arrows;
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Group(); arrows.add(ring); ring.rotation.set(i * 0.9, i * 1.3, i * 0.4);
    const arc = mesh(new THREE.TorusGeometry(0.85, 0.04, 6, 40, Math.PI * 1.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(['#ffe066', '#8fe3ff', '#ff9ab0', '#a6ff7a', '#ffffff'][i]) }), false); ring.add(arc);
    const head = mesh(new THREE.ConeGeometry(0.14, 0.32, 10), arc.material, false); head.position.set(0, 0.85, 0); head.rotation.z = Math.PI / 2; ring.add(head);
  }
  const L = new THREE.PointLight(0xffffff, 2, 12, 1.2); add(P, L, 2, 3, 3);
}

// ---------- VILLAGE HILL at dusk + a giant shadow beast ----------
{
  const V = SETS.village;
  add(V, tbox(400, 0.2, 400, toon('#ffffff', { map: grass() }), 6), 0, -0.1, -60);
  dyn.vSky = skyDome(V, 'v');
  const hill = mesh(new THREE.SphereGeometry(14, 24, 14), toon('#6f9a4a')); hill.scale.y = 0.3; add(V, hill, 0, -3, 0);
  for (let i = 0; i < 9; i++) house(V, -24 + (i % 5) * 11, -30 - Math.floor(i / 5) * 12, 5 + (i % 2), 3.2 + (i % 3) * 0.6, 4, (i % 3 - 1) * 0.2, ['#e8dcc0', '#f0d6c8', '#dfe6ea'][i % 3], ['#4a5a7a', '#7a3b34', '#3f5a4a'][i % 3]);
  // distant mountains
  for (let i = 0; i < 7; i++) { const m = mesh(new THREE.ConeGeometry(18 + (i % 3) * 6, 26 + (i % 2) * 12, 7), toon(['#7a7aa8', '#8a86b0', '#6f6f9a'][i % 3])); add(V, m, -90 + i * 30, 10, -150 - (i % 2) * 25); const cap = mesh(new THREE.ConeGeometry(6, 8, 7), toon('#f4f0ff')); add(m, cap, 0, 10 + (i % 2) * 6 - 4, 0); }
  for (let i = 0; i < 10; i++) tree(V, (i % 2 ? 1 : -1) * (9 + (i * 3) % 8), -6 - i * 3, 1 + (i % 3) * 0.2, i % 2);
  // giant beast silhouette (original: horns + many eyes) charging a dark sphere
  const beast = new THREE.Group(); add(V, beast, 18, 0, -110); beast.scale.setScalar(1.5); dyn.beast = beast;
  const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#2a1a3a') });
  const body = mesh(new THREE.SphereGeometry(16, 20, 14), bm, false); body.scale.set(1.3, 1, 1); body.position.y = 14; beast.add(body);
  const head = mesh(new THREE.SphereGeometry(9, 18, 12), bm, false); head.position.set(-12, 26, 6); beast.add(head);
  for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(1.6, 16, 8), bm, false); h.position.set(-12 + s * 6, 38, 6); h.rotation.z = -s * 0.7; beast.add(h); }
  for (let i = 0; i < 5; i++) { const tl = new THREE.Group(); tl.position.set(14, 12, -6 + i * 3); beast.add(tl); const seg = mesh(new THREE.CapsuleGeometry(2.2 - i * 0.15, 22, 4, 10), bm, false); seg.position.y = 11; tl.add(seg); tl.rotation.set(-0.5 + i * 0.25, 0, -0.6 - i * 0.12); }
  dyn.tails = beast.children.slice(-5);
  for (let i = 0; i < 6; i++) { const e = mesh(new THREE.SphereGeometry(0.9, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf4a') }), false); e.position.set(-18 + (i % 3) * 2.2, 27 + Math.floor(i / 3) * 2.2, 14); beast.add(e); }
  const dark = sphereFx(beast, 5, '#8a3aff'); dark.position.set(-14, 22, 18); dyn.beastSphere = dark;
  const st = sphereFx(V, 0.35); dyn.villageSphere = st;
  const sun = mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd68a'), fog: false }), false); sun.userData.noInk = true; add(V, sun, -60, 40, -200); sun.lookAt(0, 0, 0); dyn.vSun = sun;
}

// ---------- TRAINING GROUND ----------
{
  const T = SETS.train;
  add(T, tbox(300, 0.2, 300, toon('#ffffff', { map: grass() }), 6), 0, -0.1, -60);
  add(T, tbox(18, 0.05, 14, toon('#ffffff', { map: dirt() }), 4), 0, 0.0, -4);
  dyn.tSky = skyDome(T, 't');
  for (const [x, z] of [[-2.5, -3.5], [2.5, -3.8], [-7, 2], [7, 1.5]]) { add(T, mesh(new THREE.CylinderGeometry(0.22, 0.26, 2.2, 10), toon('#8a5a34', { map: wood('post') })), x, 1.1, z); }
  for (let i = 0; i < 14; i++) tree(T, (i % 2 ? 1 : -1) * (11 + (i * 5) % 9), -2 - i * 4.5, 1.1 + (i % 3) * 0.25, i % 3 === 0 ? 1 : 0);
  // fence
  for (let x = -9; x <= 9; x += 1.5) add(T, tbox(0.15, 1.0, 0.15, toon('#7a5a3a'), 1), x, 0.5, -11);
  add(T, tbox(19, 0.12, 0.1, toon('#7a5a3a'), 1), 0, 0.85, -11);
  // stone toad statue spot (card is drawn by the story) — plinth
  add(T, tbox(1.6, 0.5, 1.4, toon('#9a9a94'), 1), 5.2, 0.25, -6.5);
  // props: water balloon, rubber ball
  const wb = mesh(new THREE.SphereGeometry(0.28, 20, 14), new THREE.MeshToonMaterial({ color: new THREE.Color('#6ac8ff'), transparent: true, opacity: 0.85 }), false); T.add(wb); dyn.wball = wb;
  const knot = mesh(new THREE.ConeGeometry(0.06, 0.12, 8), toon('#3a8ad0')); knot.position.y = 0.3; wb.add(knot);
  const rb = mesh(new THREE.SphereGeometry(0.24, 20, 14), toon('#d9483c')); T.add(rb); dyn.rball = rb;
  const band = mesh(new THREE.TorusGeometry(0.245, 0.03, 6, 24), toon('#f6d24a')); rb.add(band);
  dyn.tSpheres = [sphereFx(T, 0.3), sphereFx(T, 0.3, '#8fe3ff')];
  dyn.rowSpheres = ['#5ec8ff', '#ff6a8a', '#ffd43b', '#a06aff', '#6aff9a'].map((c) => sphereFx(T, 0.42, c));
  dyn.windRings = [];
  const wm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#e8fbff'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 4; i++) { const w = mesh(new THREE.TorusGeometry(0.7 + i * 0.22, 0.025, 6, 48, Math.PI * 1.4), wm, false); T.add(w); dyn.windRings.push(w); }
}

// ---------- NIGHT CLIFF: the creator under the moon ----------
{
  const C = SETS.cliff;
  add(C, tbox(300, 0.2, 300, toon('#3a4a3a'), 6), 0, -0.1, -60);
  const rock = mesh(new THREE.CylinderGeometry(5, 7, 8, 9), toon('#5a5a6a')); add(C, rock, 0, -4, 0);
  for (let i = 0; i < 8; i++) house(C, -30 + i * 8.5, -40 - (i % 2) * 6, 5, 3.2 + (i % 3) * 0.6, 4, 0, '#c8c0b0', '#2a3450');
  const moon = mesh(new THREE.CircleGeometry(10, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8'), fog: false }), false); moon.userData.noInk = true; add(C, moon, -14, 30, -90); moon.lookAt(0, 0, 0);
  dyn.cSky = skyDome(C, 'c');
  for (let i = 0; i < 60; i++) { const st = mesh(new THREE.SphereGeometry(0.25, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff'), fog: false }), false); st.userData.noInk = true; const a = i * 2.39; add(C, st, Math.cos(a) * 120, 40 + (i * 17 % 60), -150 - Math.abs(Math.sin(a)) * 60); }
  dyn.cSphere = sphereFx(C, 0.35);
}

// ---------- per-frame update ----------
export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  paintSky(dyn.vSky, w.skyTop ?? '#ff9a6a', w.skyBot ?? '#ffd8a8');
  paintSky(dyn.tSky, w.skyTop ?? '#7ab8ff', w.skyBot ?? '#e8f4ff');
  paintSky(dyn.cSky, '#070a22', '#2a3070');
  // palm
  animSphere(dyn.palmSphere, f, w.palmSphere ?? { show: false });
  dyn.arrows.visible = !!w.arrows; if (w.arrows) { dyn.arrows.scale.setScalar(w.arrows.scale ?? 1); dyn.arrows.children.forEach((r, i) => { r.rotation.y += 0; r.children[0].rotation.z = f * (0.12 + i * 0.03) * (i % 2 ? -1 : 1); r.children[1].position.set(Math.cos(f * (0.12 + i * 0.03) * (i % 2 ? -1 : 1) + Math.PI * 1.5) * 0.85, Math.sin(f * (0.12 + i * 0.03) * (i % 2 ? -1 : 1) + Math.PI * 1.5) * 0.85, 0); }); }
  // village
  dyn.beast.visible = w.beast !== false; dyn.tails.forEach((t, i) => { t.rotation.x = -0.5 + i * 0.25 + 0.15 * Math.sin(f * 0.06 + i); });
  animSphere(dyn.beastSphere, f, w.beastSphere ?? { show: true, scale: 1, col: '#8a3aff' });
  animSphere(dyn.villageSphere, f, w.villageSphere ?? { show: false });
  if (w.villageSphere?.at) dyn.villageSphere.position.set(...w.villageSphere.at);
  // training
  dyn.wball.visible = !!w.wball; if (w.wball) { dyn.wball.position.set(...w.wball.at); const q = w.wball.wobble ?? 0; dyn.wball.scale.set(1 + 0.25 * q * Math.sin(f * 1.7), 1 - 0.2 * q * Math.sin(f * 1.7 + 1), 1 + 0.2 * q * Math.cos(f * 1.3)); }
  dyn.rball.visible = !!w.rball; if (w.rball) { dyn.rball.position.set(...w.rball.at); const q = w.rball.wobble ?? 0; dyn.rball.scale.set(1 + 0.12 * q * Math.sin(f * 2.1), 1 - 0.12 * q * Math.sin(f * 2.1), 1); dyn.rball.rotation.y = f * 0.2 * q; }
  dyn.tSpheres.forEach((s, i) => { const o = w.tSpheres?.[i]; animSphere(s, f, o ?? { show: false }); if (o?.at) s.position.set(...o.at); });
  dyn.rowSpheres.forEach((s, i) => { const o = w.row?.[i]; animSphere(s, f, o ?? { show: false, col: undefined }); if (o?.at) s.position.set(...o.at); });
  dyn.windRings.forEach((r, i) => { const o = w.wind; r.visible = !!o; if (o) { r.position.set(...o.at); r.rotation.set(Math.PI / 2 + 0.3 * Math.sin(f * 0.05 + i), f * (0.25 + i * 0.06), 0); r.scale.setScalar(o.scale ?? 1); r.material.opacity = 0.6 * (o.power ?? 1); } });
  // cliff
  animSphere(dyn.cSphere, f, w.cSphere ?? { show: false }); if (w.cSphere?.at) dyn.cSphere.position.set(...w.cSphere.at);
};
