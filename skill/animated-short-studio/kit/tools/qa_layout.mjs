// Layout QA for cartoon shorts: checks every Nth frame of web/story.js for
//   CORTE   text/title partly outside the frame
//   TEXTO   two text cards overlapping each other
//   TEXTxPERS text covering a character card
//   BORDA   character/prop card partly outside the frame (warning)
//   LADO    a character's body (not just its card) cut by the left/right edge of the frame (error: reframe)
//   FLUTUA  character card above the floor (y > 0.05) without being seated / marked supported
// usage (inside a project dir): node ../qa_layout.mjs [step=3]
import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.'), step = Number(process.argv[2] || 3);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'] });
const pg = await b.newPage();
pg.on('pageerror', e => console.log('[pageerror]', e.message));
await pg.goto(`http://localhost:${srv.address().port}/web/index.html`);
await pg.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
const res = await pg.evaluate(async (step) => {
  const THREE = await import('/web/vendor/three.module.js');
  const S = await import('/web/story.js');
  const N = S.N, cam = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.05, 900);
  const isText = (a) => String(a.id).startsWith('hud') || /^(tx|st|np|bb)\|/.test(a.key || '');
  const box = (a, c) => {
    const s = a.scale ?? 1; if (!(s > 0.01)) return null; a = { dw: 600, dh: 1000, ...a };
    let dw = a.dw;
    if (/^tx\|/.test(a.key || '')) { const m = a.key.match(/^tx\|(.*?)(\{.*\})$/); if (m) { const o = JSON.parse(m[2]), sz = o.size ?? 200; dw = Math.min(a.dw, m[1].length * sz * 0.5 + (o.stroke ?? 26) * 2); } }
    const w = dw * 0.00225 * s, h = a.dh * 0.00225 * s, yaw = Math.atan2(c.pos[0] - a.x, c.pos[2] - a.z), r = a.roll ?? 0;
    const rx = Math.cos(yaw), rz = -Math.sin(yaw); let x0 = 9, y0 = 9, x1 = -9, y1 = -9, zmin = 9;
    for (const [u, v] of [[-w / 2, 0], [w / 2, 0], [-w / 2, h], [w / 2, h]]) {
      const U = u * Math.cos(r) - v * Math.sin(r), V = u * Math.sin(r) + v * Math.cos(r);
      const p = new THREE.Vector3(a.x + rx * U, a.y + V, a.z + rz * U).project(cam);
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); zmin = Math.min(zmin, p.z);
    }
    if (zmin > 1) return null; // behind the camera
    return { x0: (x0 + 1) / 2, x1: (x1 + 1) / 2, y0: (1 - y1) / 2, y1: (1 - y0) / 2 };
  };
  const inter = (p, q) => Math.max(0, Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0)) * Math.max(0, Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));
  const area = (p) => (p.x1 - p.x0) * (p.y1 - p.y0);
  const hits = {};
  const add = (k, f) => { (hits[k] ||= []).push(f); };
  for (let f = 0; f < N; f += step) {
    const st = S.state(f), c = st.cam;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.rotateZ(c.roll || 0); cam.updateMatrixWorld();
    const items = st.actors.map((a) => ({ a, b: box(a, c), t: isText(a), p: !!a.k })).filter((o) => o.b);
    const vis = (o) => o.b.x1 > 0 && o.b.x0 < 1 && o.b.y1 > 0 && o.b.y0 < 1;
    for (const o of items) {
      if (!vis(o)) continue;
      const out = o.b.x0 < 0.01 || o.b.x1 > 0.99 || o.b.y0 < 0.01 || o.b.y1 > 0.99;
      if (o.t && out) add(`CORTE|${o.a.id}`, f);
      if (!o.t && out && area(o.b) < 0.5) add(`BORDA|${o.a.id}`, f);
      if (o.p) { const cx = (o.b.x0 + o.b.x1) / 2, hw = (o.b.x1 - o.b.x0) * ((o.a.dw ?? 600) === 900 ? 0.15 : 0.22); if (cx + hw > 0 && cx - hw < 1 && (cx - hw < 0.015 || cx + hw > 0.985)) add(`LADO|${o.a.id}`, f); }
      if (o.p && o.a.y > 0.05 && o.a.o?.mode !== 'sit' && !o.a.supported) add(`FLUTUA|${o.a.id}`, f);
    }
    const T = items.filter((o) => o.t && vis(o)), P = items.filter((o) => o.p && vis(o));
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const I = inter(T[i].b, T[j].b); if (I > 0.08 * Math.min(area(T[i].b), area(T[j].b))) add(`TEXTO|${T[i].a.id} x ${T[j].a.id}`, f); }
    for (const t of T) for (const p of P) { const I = inter(t.b, p.b); if (I > 0.15 * area(t.b)) add(`TEXTxPERS|${t.a.id} x ${p.a.id}`, f); }
  }
  return { hits, N };
}, step);
const runs = (fr) => { const out = []; let a = fr[0], p = fr[0]; for (const f of fr.slice(1)) { if (f - p > step) { out.push([a, p]); a = f; } p = f; } out.push([a, p]); return out; };
const lines = Object.entries(res.hits).map(([k, fr]) => ({ k, r: runs(fr).filter(([a, b]) => b - a >= step * 2) })).filter((o) => o.r.length);
for (const { k, r } of lines) console.log(k.padEnd(48), r.map(([a, b]) => `${a}-${b}`).join(', '));
console.log(lines.length ? `${lines.length} problemas a revisar` : 'OK: nenhum problema de layout encontrado');
await b.close(); srv.close();
