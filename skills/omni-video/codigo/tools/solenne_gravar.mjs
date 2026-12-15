// Grava as telas do site da Solenne (celular 390x844, 2x) para o vídeo omni_solenne.
// Uso: node tools/solenne_gravar.mjs  -> public/omni_solenne/site/<cena>.mp4 (30 fps)
import http from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url) // precisa de: npm i playwright-core;
const { chromium } = require('playwright-core');

const raiz = process.env.SITE_DIR || '../Sites/Solenne Dermatologia'; // pasta do site a gravar
const saida = path.resolve('public/omni_solenne/site'); mkdirSync(saida, { recursive: true });
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f));
}).listen(0);
const url = `http://127.0.0.1:${srv.address().port}/`;

// bolinha de toque que segue o mouse (o screencast não mostra o cursor)
const DEDO = `(() => { const st = document.createElement('style'); st.textContent='.ephram-selo,.ephram-nome-cliente,#ephram-painel{display:none!important}'; document.head.appendChild(st); const d = document.createElement('div'); d.id='dedo';
  d.style.cssText='position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.95);box-shadow:0 2px 12px rgba(0,0,0,.25);pointer-events:none;z-index:99999;opacity:0;transition:opacity .25s,transform .15s';
  document.documentElement.appendChild(d);
  addEventListener('mousemove', e => { d.style.left=e.clientX+'px'; d.style.top=e.clientY+'px'; d.style.opacity=1; }, true);
  addEventListener('mousedown', () => d.style.transform='scale(.75)', true);
  addEventListener('mouseup', () => d.style.transform='scale(1)', true); })()`;

const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await ctx.route('https://wa.me/**', r => r.abort());
const espera = ms => new Promise(r => setTimeout(r, ms));
const rolar = (p, y, ms) => p.evaluate(([y, ms]) => new Promise(ok => {
  const y0 = scrollY, t0 = performance.now(), e = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  (function f(t) { const k = Math.min(1, (t - t0) / ms); scrollTo(0, y0 + (y - y0) * e(k)); k < 1 ? requestAnimationFrame(f) : ok(); })(t0);
}), [y, ms]);
const topoDe = (p, sel, margem = 70) => p.$eval(sel, (e, m) => e.getBoundingClientRect().top + scrollY - m, margem);
const arrastar = async (p, pts, ms) => { for (const [x, y] of pts) { await p.mouse.move(x, y, { steps: Math.max(2, Math.round(ms / pts.length / 16)) }); } };

async function gravar(nome, preparar, acao) {
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(DEDO);
  await preparar(p);
  const cdp = await ctx.newCDPSession(p);
  const quadros = [];
  cdp.on('Page.screencastFrame', async ev => { quadros.push({ t: ev.metadata.timestamp, d: ev.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch {} });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 780, maxHeight: 1688, everyNthFrame: 1 });
  await espera(300);
  await acao(p);
  await espera(400);
  await cdp.send('Page.stopScreencast');
  await p.close();
  // monta o mp4 respeitando o tempo real de cada quadro
  const tmp = path.join(saida, '_q'); rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp);
  let lista = '';
  quadros.forEach((q, i) => {
    const f = path.join(tmp, `${String(i).padStart(5, '0')}.jpg`); writeFileSync(f, Buffer.from(q.d, 'base64'));
    const dur = i < quadros.length - 1 ? quadros[i + 1].t - q.t : 0.1;
    lista += `file '${f.replace(/\\/g, '/')}'\nduration ${dur.toFixed(4)}\n`;
  });
  lista += `file '${path.join(tmp, String(quadros.length - 1).padStart(5, '0') + '.jpg').replace(/\\/g, '/')}'\n`;
  writeFileSync(path.join(tmp, 'lista.txt'), lista);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'lista.txt'), '-vf', 'fps=30,scale=780:1688:force_original_aspect_ratio=decrease,pad=780:1688:(ow-iw)/2:(oh-ih)/2:color=0xf5efe7', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', path.join(saida, nome + '.mp4')]);
  rmSync(tmp, { recursive: true, force: true });
  console.log(nome, quadros.length, 'quadros', (quadros.at(-1).t - quadros[0].t).toFixed(1) + 's');
}

// 1. capa: abre o site e desce devagar
await gravar('capa', async () => {}, async p => { await espera(1800); await rolar(p, 380, 2600); await espera(600); });

// 2. quiz: responde as quatro perguntas
await gravar('quiz', async p => { await p.evaluate(y => scrollTo(0, y), await topoDe(p, '[data-quiz]', 120)); await espera(900); }, async p => {
  for (let n = 1; n <= 4; n++) {
    const op = p.locator(`[data-step="${n}"] label`).first(); const bx = await op.boundingBox();
    await p.mouse.move(bx.x + 60, bx.y + bx.height / 2, { steps: 12 }); await p.mouse.down(); await p.mouse.up(); await espera(250);
    const btn = p.locator(n < 4 ? '[data-quiz-next]' : '[data-quiz-next], [data-quiz-send]').filter({ visible: true }).first();
    const bb = await btn.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 12 }); await p.mouse.down(); await p.mouse.up(); await espera(500);
  }
  await espera(900);
});

// 3. lente: passeia pela foto da pele
await gravar('lente', async p => { await p.evaluate(y => scrollTo(0, y), await topoDe(p, '#pele .zoom', 160)); await espera(900); }, async p => {
  const z = await p.locator('#pele .zoom').boundingBox();
  const pts = [[.18,.30],[.32,.22],[.45,.30],[.40,.42],[.25,.46],[.15,.38],[.28,.28],[.42,.24]].map(([x, y]) => [z.x + z.width * x, z.y + z.height * y]);
  await arrastar(p, pts, 4200); await espera(300);
});

// 4. laser: arrasta o laser pelo rosto
await gravar('laser', async p => { await p.evaluate(y => scrollTo(0, y), await topoDe(p, '[data-jogo]', 260)); await espera(1200); }, async p => {
  const c = await p.locator('[data-jogo-tela]').boundingBox();
  await p.mouse.move(c.x + c.width * .2, c.y + c.height * .45, { steps: 8 }); await p.mouse.down();
  const pts = []; for (let i = 0; i <= 12; i++) { const y = c.y + c.height * (0.12 + i * 0.065); pts.push([c.x + c.width * (i % 2 ? .15 : .85), y]); }
  await arrastar(p, pts, 5200); await p.mouse.up(); await espera(500);
});

// 5. agendar: desce até o rodapé e toca no botão do WhatsApp
await gravar('agendar', async p => { await p.evaluate(y => scrollTo(0, y), await topoDe(p, '#contato', 0) - 260); await espera(600); }, async p => {
  await rolar(p, await topoDe(p, '#contato', 40), 1600); await espera(300);
  const bt = await p.locator('#contato .btn--primary').boundingBox();
  await p.mouse.move(bt.x + bt.width * .6, bt.y + bt.height / 2, { steps: 14 }); await espera(250); await p.mouse.down(); await espera(180); await p.mouse.up(); await espera(900);
});

await b.close(); srv.close();
