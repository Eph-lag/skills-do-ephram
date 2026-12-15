// Folha de contato do cartoon: 1 foto por cena (ou as cenas pedidas). Uso: node tools/cartoon_fotos.mjs <nome> <Comp> [cenas ex.: 1,5,9] [escala=0.3]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
const [nome, comp, lista, esc] = process.argv.slice(2);
const tl = JSON.parse(readFileSync(`src/videos/${nome}/timeline.json`, "utf8"));
const alvo = lista ? lista.split(",").map(Number) : tl.cenas.map((c) => c.n);
mkdirSync("out/fotos_cartoon", { recursive: true });
const serve = await bundle({ entryPoint: "src/index.ts" });
const c = await selectComposition({ serveUrl: serve, id: comp });
const arq = [];
for (const n of alvo) {
  const k = tl.cenas.find((x) => x.n === n);
  const frame = Math.min(c.durationInFrames - 1, Math.round((k.inicio + k.dur * 0.62) * (tl.fps || 30)));
  const out = `out/fotos_cartoon/c${String(n).padStart(2, "0")}.jpg`;
  await renderStill({ composition: c, serveUrl: serve, output: out, frame, scale: Number(esc) || 0.3, imageFormat: "jpeg", jpegQuality: 80, chromiumOptions: { gl: "angle" }, logLevel: "error" });
  arq.push(out);
}
const cols = Math.min(7, arq.length), rows = Math.ceil(arq.length / cols);
const linhas = [];
for (let r = 0; r < rows; r++) {
  const fatia = arq.slice(r * cols, (r + 1) * cols); while (fatia.length < cols) fatia.push(fatia[0]);
  execSync(`ffmpeg -v error -y ${fatia.map((a) => `-i ${a}`).join(" ")} -filter_complex "hstack=inputs=${cols}" out/fotos_cartoon/_l${r}.jpg`); linhas.push(`out/fotos_cartoon/_l${r}.jpg`);
}
if (linhas.length === 1) execSync(`ffmpeg -v error -y -i ${linhas[0]} out/${nome}_folha.jpg`);
else execSync(`ffmpeg -v error -y ${linhas.map((a) => `-i ${a}`).join(" ")} -filter_complex "vstack=inputs=${linhas.length}" out/${nome}_folha.jpg`);
console.log("folha: out/" + nome + "_folha.jpg", `${cols}x${rows}`);
