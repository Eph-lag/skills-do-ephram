// Gera post-1.png ... post-6.png (1080x1350) a partir de posts.html. Uso: node render.mjs (nesta pasta)
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url) // precisa de: npm i playwright-core;
const { chromium } = require('playwright-core');
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 1500 } });
await p.goto(pathToFileURL(path.resolve('posts.html')).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
for (let i = 1; i <= 6; i++) await p.locator('#p' + i).screenshot({ path: `post-${i}.png` });
await b.close();
console.log('ok');
