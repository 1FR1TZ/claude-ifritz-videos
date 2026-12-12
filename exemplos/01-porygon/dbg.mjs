import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.');
const srv = http.createServer((q, r) => { let p = path.join(root, q.url.split('?')[0]); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(r); }).listen(0);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage(); await pg.goto(`http://localhost:${srv.address().port}/web/index.html`);
await pg.waitForFunction(() => window.ready === true);
console.log(await pg.evaluate(async () => { window.renderFrame(140); const w = await import('./world.js'); const e = await import('./engine.js'); return JSON.stringify({ amb: w.dyn.amb.map(a => [a.visible, a.position.toArray()]), cam: e.camera.position.toArray(), street: w.SETS.street.position.toArray() }); }));
await b.close(); srv.close();
