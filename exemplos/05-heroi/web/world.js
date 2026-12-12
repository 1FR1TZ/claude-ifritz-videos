// Sets: "sala" (a small apartment living room) and "rua" (a city street).
import { THREE, scene, toon, ctex, tbox, add, mesh } from './engine.js';

const G = () => { const g = new THREE.Group(); scene.add(g); g.visible = false; return g; };
export const SETS = { sala: G(), rua: G(), dark: G() };
export const dyn = {};

const plaster = (key, col) => ctex(key, 256, 256, (g, r) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`; g.beginPath(); g.arc(r() * 256, r() * 256, 2 + r() * 8, 0, 7); g.fill(); }
});
const planks = () => ctex('planks', 512, 512, (g, r) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = ['#b07a48', '#a8703f', '#b8834f'][i % 3]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(40,20,10,0.5)'; g.fillRect(0, i * 64 + 61, 512, 3); g.fillRect(((i * 197) % 400) + 40, i * 64, 3, 64); }
});
const tatami = () => ctex('wallp', 256, 256, (g) => { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(160,120,80,0.18)'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 10, 256); });
const asphalt = () => ctex('asph', 512, 512, (g, r) => { g.fillStyle = '#5a5e66'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},255,0.04)`; g.fillRect(r() * 512, r() * 512, 3, 3); } g.fillStyle = '#f1ece0'; for (let y = 0; y < 512; y += 128) g.fillRect(246, y, 20, 70); });
const sidewalk = () => ctex('side', 256, 256, (g) => { g.fillStyle = '#c8c2b6'; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 256; i += 64) { g.fillRect(i, 0, 3, 256); g.fillRect(0, i, 256, 3); } });
const facade = (key, col, win) => ctex(key, 256, 512, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 256, 512);
  for (let y = 30; y < 470; y += 70) for (let x = 24; x < 240; x += 70) { g.fillStyle = '#2a2f3d'; g.fillRect(x - 3, y - 3, 46, 46); g.fillStyle = win; g.fillRect(x, y, 40, 40); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 4, y + 4, 12, 30); }
});
const skyMat = () => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, key: '' }; };
const paint = (d, a, b) => { const k = a + b; if (d.key === k) return; d.key = k; const gr = d.g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, a); gr.addColorStop(1, b); d.g.fillStyle = gr; d.g.fillRect(0, 0, 8, 128); d.t.needsUpdate = true; };

// ---------- SALA: room 7 wide, back wall z -3, left wall x -3.5 ----------
{
  const S = SETS.sala;
  add(S, tbox(7.4, 0.1, 7, toon('#ffffff', { map: planks() }), 3), 0, -0.05, 0.4);
  const wm = toon('#ffffff', { map: tatami() });
  add(S, tbox(7.4, 3.2, 0.2, wm, 2), 0, 1.6, -3.1);
  add(S, tbox(0.2, 3.2, 7, wm, 2), -3.6, 1.6, 0.4);
  add(S, tbox(0.2, 3.2, 7, wm, 2), 3.6, 1.6, 0.4);
  add(S, tbox(7.4, 0.12, 7, toon('#f1ece0'), 2), 0, 3.25, 0.4);
  add(S, tbox(7.4, 0.12, 0.06, toon('#8a5a34'), 1), 0, 0.06, -2.98);
  // window on the back wall (right side) with the outside sky + city
  const wx = 1.6, wy = 1.75;
  dyn.win = skyMat();
  const out = mesh(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshBasicMaterial({ map: dyn.win.t, fog: false }), false); out.userData.noInk = true; add(S, out, wx, wy, -2.96);
  for (let i = 0; i < 5; i++) { const b = mesh(new THREE.PlaneGeometry(0.32, 0.4 + (i * 37 % 5) * 0.12), new THREE.MeshBasicMaterial({ color: new THREE.Color('#5a6278'), fog: false }), false); b.userData.noInk = true; add(S, b, wx - 0.8 + i * 0.4, wy - 0.7 + (0.4 + (i * 37 % 5) * 0.12) / 2, -2.95); }
  dyn.snowOut = [];
  for (let i = 0; i < 18; i++) { const s = mesh(new THREE.CircleGeometry(0.025, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), false); s.userData.noInk = true; add(S, s, wx, wy, -2.94); dyn.snowOut.push(s); }
  const frame = toon('#f1ece0');
  add(S, tbox(2.2, 0.1, 0.12, frame, 1), wx, wy + 0.75, -2.98); add(S, tbox(2.2, 0.1, 0.12, frame, 1), wx, wy - 0.75, -2.98);
  add(S, tbox(0.1, 1.6, 0.12, frame, 1), wx - 1.05, wy, -2.98); add(S, tbox(0.1, 1.6, 0.12, frame, 1), wx + 1.05, wy, -2.98); add(S, tbox(0.06, 1.4, 0.1, frame, 1), wx, wy, -2.98);
  // AC unit above the window, heater on the floor by the left wall
  const ac = new THREE.Group(); add(S, ac, wx, 2.85, -2.85); dyn.ac = ac;
  add(ac, tbox(1.3, 0.34, 0.3, toon('#f4f4f0'), 1), 0, 0, 0); add(ac, tbox(1.1, 0.04, 0.02, toon('#9aa0a8'), 1), 0, -0.1, 0.16);
  const ht = new THREE.Group(); add(S, ht, -3.0, 0, -1.6, Math.PI / 2); dyn.heater = ht;
  add(ht, tbox(0.9, 0.7, 0.25, toon('#d8d2c4'), 1), 0, 0.42, 0);
  for (let i = 0; i < 3; i++) { const c = mesh(new THREE.BoxGeometry(0.7, 0.05, 0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a3a') }), false); add(ht, c, 0, 0.32 + i * 0.12, 0.13); }
  add(ht, tbox(0.08, 0.1, 0.25, toon('#5a5e66'), 1), -0.35, 0.04, 0); add(ht, tbox(0.08, 0.1, 0.25, toon('#5a5e66'), 1), 0.35, 0.04, 0);
  // low table, cushion, TV, poster frame, plant
  add(S, tbox(1.4, 0.08, 0.9, toon('#8a5a34'), 1), -1.8, 0.42, 0.9); for (const [x, z] of [[-2.4, 0.55], [-1.2, 0.55], [-2.4, 1.25], [-1.2, 1.25]]) add(S, tbox(0.08, 0.4, 0.08, toon('#6a4428'), 1), x, 0.2, z);
  const cup = mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.14, 12), toon('#e8e4da')); add(S, cup, -1.6, 0.53, 0.9); dyn.cup = cup;
  add(S, tbox(0.9, 0.12, 0.9, toon('#c25a3a'), 1), -1.8, 0.06, 2.0);
  add(S, tbox(1.3, 0.8, 0.12, toon('#2a2f3d'), 1), -1.3, 1.5, -2.95); add(S, tbox(1.15, 0.65, 0.02, toon('#3a5a8a'), 1), -1.3, 1.5, -2.88);
  add(S, tbox(1.6, 0.5, 0.5, toon('#6a4428'), 1), -1.3, 0.25, -2.75);
  const pot = mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 12), toon('#c2703a')); add(S, pot, 3.05, 0.18, -2.6);
  const leaf = mesh(new THREE.SphereGeometry(0.42, 12, 8), toon('#4f8a3a')); add(S, leaf, 3.05, 0.7, -2.6);
  // gym props that he does NOT need: dumbbell, protein jar, weight bench
  const db = new THREE.Group(); add(S, db, -2.0, 0, 0.9); dyn.dumb = db;
  add(db, mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 10), toon('#8a8f98')), 0, 0.62, 0).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), toon('#2a2f3d')); w.rotation.z = Math.PI / 2; add(db, w, s * 0.2, 0.62, 0); }
  const jarTex = ctex('jar', 256, 128, (g) => { g.fillStyle = '#1f2430'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ffd43b'; g.fillRect(0, 40, 256, 48); g.fillStyle = '#1f2430'; g.font = 'bold 34px Anton'; g.textAlign = 'center'; g.fillText('PROTEÍNA', 128, 77); });
  const jar = new THREE.Group(); add(S, jar, -1.45, 0.46, 0.85); dyn.jar = jar;
  add(jar, mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.32, 18), toon('#ffffff', { map: jarTex })), 0, 0.16, 0); add(jar, mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.06, 18), toon('#e2453c')), 0, 0.35, 0);
  const bench = new THREE.Group(); add(S, bench, 2.2, 0, 0.2, -0.4); dyn.bench = bench;
  add(bench, tbox(0.4, 0.1, 1.4, toon('#2a2f3d'), 1), 0, 0.5, 0); for (const z of [-0.55, 0.55]) add(bench, tbox(0.3, 0.45, 0.08, toon('#8a8f98'), 1), 0, 0.23, z);
  for (const s of [-1, 1]) add(bench, tbox(0.06, 1.3, 0.06, toon('#8a8f98'), 1), s * 0.45, 0.65, -0.6);
  add(bench, mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), toon('#c8ccd2')), 0, 1.2, -0.6).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), toon('#2a2f3d')); w.rotation.z = Math.PI / 2; add(bench, w, s * 0.62, 1.2, -0.6); }
  const L = new THREE.PointLight(0xfff0d0, 1.2, 9, 1.4); add(S, L, 0, 3.0, 0.5);
}

// ---------- RUA: a straight street along -z ----------
{
  const U = SETS.rua;
  add(U, tbox(8, 0.1, 260, toon('#ffffff', { map: asphalt() }), 8), 0, -0.05, -100);
  for (const s of [-1, 1]) { add(U, tbox(3, 0.25, 260, toon('#ffffff', { map: sidewalk() }), 2), s * 5.5, 0.07, -100); add(U, tbox(0.2, 0.3, 260, toon('#9a958a'), 1), s * 4.05, 0.1, -100); }
  const cols = [['#e8a87c', '#ffe9a0'], ['#a8c8e8', '#e8f4ff'], ['#e8dcc0', '#ffe9a0'], ['#c8a8d8', '#fff0c8'], ['#b8d8a8', '#e8f4ff']];
  for (let i = 0; i < 20; i++) for (const s of [-1, 1]) {
    const [c, w] = cols[(i * 3 + (s > 0 ? 1 : 0)) % 5], h = 8 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 3, wdt = 7;
    add(U, tbox(wdt, h, 6, toon('#ffffff', { map: facade('fa' + c + h, c, w) }), 1), s * 10.5, h / 2, 20 - i * 12.5);
  }
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) {
    const z = 16 - i * 18 + (s > 0 ? 9 : 0);
    add(U, mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 8), toon('#3a3f4a')), s * 4.4, 2.1, z);
    add(U, tbox(0.9, 0.12, 0.3, toon('#3a3f4a'), 1), s * 4.0, 4.2, z);
    const bulb = mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2c8') }), false); add(U, bulb, s * 3.65, 4.1, z);
  }
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { const z = 7 - i * 21 + (s > 0 ? 10 : 0); add(U, mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.6, 8), toon('#5a3a2a')), s * 6.2, 0.8, z); const c = mesh(new THREE.SphereGeometry(1.1, 12, 8), toon('#4f8a3a')); add(U, c, s * 6.2, 2.4, z); dyn['tree' + i + s] = c; }
  dyn.street = skyMat();
  const sky = mesh(new THREE.SphereGeometry(400, 20, 12), new THREE.MeshBasicMaterial({ map: dyn.street.t, side: THREE.BackSide, fog: false, depthWrite: false }), false); sky.userData.noInk = true; U.add(sky);
  dyn.sun = mesh(new THREE.CircleGeometry(20, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0a0'), fog: false }), false); dyn.sun.userData.noInk = true; add(U, dyn.sun, 0, 80, -300);
  // snow layer for winter
  dyn.snowGround = tbox(8, 0.04, 260, toon('#f4f8ff'), 4); add(U, dyn.snowGround, 0, 0.02, -100);
}
// ---------- DARK: a void for the silhouette beats ----------
{
  const D = SETS.dark;
  const bg = mesh(new THREE.SphereGeometry(60, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#0c0f22'), side: THREE.BackSide, fog: false }), false); bg.userData.noInk = true; D.add(bg);
  const spot = mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#2a3070'), fog: false }), false); spot.rotation.x = -Math.PI / 2; spot.userData.noInk = true; add(D, spot, 0, 0.01, 0);
  const rays = ctex('rays', 256, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgba(120,140,255,0)'); gr.addColorStop(1, 'rgba(120,140,255,0.35)'); g.fillStyle = gr; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.fill(); });
  const beam = mesh(new THREE.PlaneGeometry(4, 8), new THREE.MeshBasicMaterial({ map: rays, transparent: true, depthWrite: false, fog: false }), false); beam.userData.noInk = true; add(D, beam, 0, 4, -0.8);
}

export const updateWorld = (set, w, f) => {
  for (const [k, g] of Object.entries(SETS)) g.visible = k === set;
  const season = w.season ?? 'day';
  const skies = { day: ['#7ab8ff', '#d8ecff'], summer: ['#ff9a3a', '#ffe08a'], winter: ['#8a9ab8', '#e8eef8'], night: ['#0e1430', '#3a3a70'] };
  const sk = w.skyCols ?? skies[season];
  paint(dyn.win, sk[0], sk[1]); paint(dyn.street, sk[0], sk[1]);
  const snow = season === 'winter';
  dyn.snowOut.forEach((s, i) => { s.visible = snow; s.position.x = 1.6 - 0.95 + ((i * 0.37 + Math.sin(f * 0.05 + i) * 0.05) % 1.9 + 1.9) % 1.9; s.position.y = 1.75 + 0.68 - (((f * 0.012 + i * 0.29) % 1.36)); });
  dyn.snowGround.visible = snow;
  dyn.sun.visible = season !== 'night' && season !== 'winter';
  dyn.dumb.visible = w.dumb !== false; dyn.jar.visible = w.jar !== false; dyn.bench.visible = w.bench !== false;
  for (const k in dyn) if (k.startsWith('tree')) dyn[k].material.color.set(snow ? '#e8eef8' : '#4f8a3a');
};
