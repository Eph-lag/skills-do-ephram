// Renderiza quadros soltos para conferir o vídeo sem fazer o render completo.
// Uso:  node scripts/stills.mjs 25 120 300        (quadros específicos)
//       node scripts/stills.mjs --every 15        (um quadro a cada 15)
// Opcional: --scale 0.5 (mais rápido)   --browser "C:\\caminho\\chrome.exe"
// Saída: out/stills/frame-00025.jpg ...
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';

const args = process.argv.slice(2);
const opt = (name, def) => {
	const i = args.indexOf(name);
	if (i === -1) return def;
	const v = args[i + 1];
	args.splice(i, 2);
	return v;
};
const every = Number(opt('--every', 0));
const scale = Number(opt('--scale', 0.5));
const browserExecutable = opt('--browser', null);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'out', 'stills');
fs.mkdirSync(outDir, {recursive: true});

const serveUrl = await bundle({entryPoint: path.join(root, 'src', 'index.ts')});
const browser = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id: 'MotionVendas', puppeteerInstance: browser});

let frames = args.map(Number).filter((n) => Number.isFinite(n));
if (every > 0) {
	frames = [];
	for (let f = 0; f < composition.durationInFrames; f += every) frames.push(f);
}
if (frames.length === 0) frames = [0];

for (const frame of frames) {
	const output = path.join(outDir, `frame-${String(frame).padStart(5, '0')}.jpg`);
	await renderStill({composition, serveUrl, frame, output, imageFormat: 'jpeg', jpegQuality: 90, scale, puppeteerInstance: browser});
	console.log('ok', frame);
}
await browser.close({silent: true});
