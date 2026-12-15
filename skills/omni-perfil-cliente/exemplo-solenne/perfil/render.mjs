// Gera perfil-celular.png a partir de perfil.html. Uso: node render.mjs (nesta pasta)
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url) // precisa de: npm i playwright-core;
const { chromium } = require('playwright-core');
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
await p.goto(pathToFileURL(path.resolve('perfil.html')).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'perfil-celular.png', fullPage: true });
await b.close(); console.log('ok');
