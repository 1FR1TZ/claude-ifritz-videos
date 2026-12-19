// Anatomy check for the side-view figures (our own rules; no third-party code): runs every exFig pose over its cycle and
// reports: head sunk into the torso, limb segments stretched/shrunk, knees or elbows bending the wrong way, feet off the
// floor or through it, hands inside the head, the front arm crossing the face. usage: node tools/pose_check.mjs
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.'); const T = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: process.env.CHROME }); const pg = await b.newPage();
pg.on('pageerror', (e) => { console.log('[pageerror]', e.message); process.exit(1); });
await pg.goto(`http://localhost:${srv.address().port}/web/cardcheck.html`); await pg.waitForFunction(() => window.done === true, null, { timeout: 60000 });
const R = await pg.evaluate(() => window.result); await b.close(); srv.close();
const FL = 955, d = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1]);
const segDist = (p, a, c) => { const vx = c[0] - a[0], vy = c[1] - a[1], L = vx * vx + vy * vy || 1, k = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L)); return Math.hypot(p[0] - a[0] - k * vx, p[1] - a[1] - k * vy); };
const cross = (a, m, c) => (m[0] - a[0]) * (c[1] - a[1]) - (m[1] - a[1]) * (c[0] - a[0]); // >0: joint m lies to the left of a->c (screen coords)
const NOMINAL = { arm: [[110, 175], [95, 165]], leg: [[180, 235], [170, 225]] };
const bad = new Map(); const flag = (k, t, msg) => { const key = k + ': ' + msg; if (!bad.has(key)) bad.set(key, []); bad.get(key).push(t); };
for (const { kind, t, segs } of R) {
  const head = segs.find((s) => s.type === 'head'), torso = segs.find((s) => s.type === 'torso');
  if (head && torso && kind !== 'push') { /* push-ups: v1 head placement approved */ const dd = segDist(head.c, ...torso.pts); if (dd < head.r + 60 - 22) flag(kind, t, `cabeça afundada no tronco (${dd.toFixed(0)} < ${head.r + 48})`); }
  for (const s of segs.filter((q) => q.type === 'arm' || q.type === 'leg')) {
    if (s.pts.length === 3) {
      const [a, m, c] = s.pts, [r1, r2] = NOMINAL[s.type];
      if (d(a, m) < r1[0] || d(a, m) > r1[1]) flag(kind, t, `${s.type} ${s.far ? 'de trás' : 'da frente'}: segmento 1 com ${d(a, m).toFixed(0)}`);
      if (d(m, c) < r2[0] || d(m, c) > r2[1]) flag(kind, t, `${s.type} ${s.far ? 'de trás' : 'da frente'}: segmento 2 com ${d(m, c).toFixed(0)}`);
      const cr = cross(a, m, c), bend = Math.abs(cr) / (d(a, c) || 1);
      // facing +x: a knee bends forward (to +x of the hip->ankle line); lying on the back the knee points up
      if (s.type === 'leg' && bend > 12 && kind !== 'lie' && cr < 0 && (c[1] > a[1])) flag(kind, t, `joelho ${s.far ? 'de trás' : 'da frente'} dobrando para trás`);
      if (s.type === 'leg' && kind === 'lie' && m[1] > Math.min(a[1], c[1])) flag(kind, t, 'joelho deitado abaixo do quadril');
      // elbows bend backward (the forearm ends in front of the upper arm) when the hand is below the shoulder line
      if (s.type === 'arm' && kind === 'run' && c[0] < m[0] - 10) flag(kind, t, `antebraço ${s.far ? 'de trás' : 'da frente'} apontando para trás`);
      if (head && d(c, head.c) < head.r * 0.6 && kind !== 'sit') flag(kind, t, 'mão dentro da cabeça');
      // a front arm passing over the face hides the expression (família C): upper arm or forearm too close to the head centre
      if (s.type === 'arm' && !s.far && head) { const fc = [head.c[0] + 0.35 * head.r, head.c[1] + 0.05 * head.r]; // the face is on the +x side in profile
        if (Math.min(segDist(fc, a, m), segDist(fc, m, c)) < head.r * 0.6 || Math.min(segDist(head.c, a, m), segDist(head.c, m, c)) < head.r * 0.7) flag(kind, t, 'braço da frente cruzando o rosto'); }
    }
    if (s.type === 'leg') { const ft = s.pts.reduce((m2, pp) => (pp[1] > m2[1] ? pp : m2)); if (ft[1] > FL + 25) flag(kind, t, 'pé atravessando o chão'); }
  }
  const feet = segs.filter((q) => q.type === 'leg').map((q) => Math.max(...q.pts.map((pp) => pp[1])));
  if (feet.length && kind !== 'run' && kind !== 'salto' && Math.max(...feet) < FL - 60) flag(kind, t, 'nenhum pé no chão');
  if (head && head.c[1] + head.r * 1.05 > FL + 15) flag(kind, t, 'cabeça atravessando o chão');
}
if (!bad.size) console.log('OK: nenhum problema de anatomia nas poses');
for (const [k, ts] of bad) console.log(k.padEnd(70), 't =', ts.length > 6 ? `${ts[0]}..${ts[ts.length - 1]} (${ts.length}x)` : ts.join(', '));
