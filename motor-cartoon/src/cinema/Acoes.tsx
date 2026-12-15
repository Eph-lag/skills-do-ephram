// AÇÕES DOS PERSONAGENS (filmes longos) — regra do usuário de 2026-11-30: "mais ação nas cenas".
// O boneco pega, solta, entrega/recebe, ergue, parte (pão), aponta, abraça, ajoelha, levanta, corre e vira.
// Anti-bug: (1) a mão nunca passa do alcance do braço (alcancaMao); (2) o objeto é desenhado SEMPRE na posição
// exata da mão em coordenadas do mundo (mesma conta do transform do Personagem), então não flutua nem pula;
// (3) quando a mão não alcança, o objeto DESLIZA até ela em vez de teletransportar; (4) trocas de pose cruzam
// as duas imagens e o objeto acompanha a média das duas mãos. Conferência do roteiro: tools/conferir_acoes.mjs.
import React from "react";
import { ALCANCE_CHAO, ALCANCE_MAO, FICHAS, GEO_BRACO, alcancaMao } from "../cartoon/Personagem";

export type V = [number, number];
export type Acao = { tipo: string; obj?: string; t0?: number; t1?: number; para?: string; em?: V | "bolsa"; alvo?: V; lado?: "esquerda" | "direita";
  /** funda: false = só ergue e gira (não solta); continua = já começa girando (continuação de um plano anterior) */
  solta?: boolean; continua?: boolean;
  /** erguer: true = fica com o objeto no alto até o fim (não abaixa) */
  mantem?: boolean };
/** Projétil de cena (plano só da pedra voando): de [x,y] até [x,y] ou até a testa de um personagem do elenco. */
export type Projetil = { obj?: string; de: V; para: V | string; t0?: number; t1?: number; arco?: number; impacto?: boolean };
/** Funda (estilingue de pastor) desenhada presa à mão: cordas até a bolsinha da pedra. */
export type Funda = { mao: V; bolsa: V; pedra: boolean; esc: number; atras: boolean; rastro?: V[] };
export type Voo = { p: V; rastro: V[]; esc: number; rot: number; nome: string };
export type Efeito = { p: V; k: number; esc: number };
export type AtorAcao = {
  quem: string; x: number; y: number; alt: number; x1?: number; y1?: number; t0?: number; t1?: number;
  flip?: boolean; pose?: string; rot?: number; acao?: Acao | Acao[]; segura?: string;
};
export type PosBase = { x: number; y: number; alt: number; u: number; apoiado: boolean };
export type Item = { nome: string; p: V; esc: number; rot: number; metade?: "a" | "b" };
export type Copia = { expr?: string; pose: string; alfa: number; flip: boolean; rot: number; y: number; respira: number; maoD?: V; maoE?: V; alcance?: number };
export type EstadoAtor = { pos: PosBase; copias: Copia[]; itens: Item[]; sx: number; funda?: Funda };
/** Objeto quebrado no chão: p = onde bateu, t = fração da cena do impacto (o desenho dos pedaços usa isso). */
export type Quebra = { nome: string; p: V; esc: number; t: number };
export type EstadoCena = { atores: EstadoAtor[]; chao: Item[]; voos: Voo[]; impactos: Efeito[]; poeiras: Efeito[]; quebras: Quebra[] };
type Lado = "D" | "E";
type Ev = Acao & { t0: number; t1: number; de?: number };

export const TIPOS_ACAO = ["pegar", "soltar", "entregar", "erguer", "partir", "apontar", "abracar", "ajoelhar", "levantar", "correr", "virar", "guardar", "funda", "cair", "quebrar", "largar"];
/** Objetos seguros com as DUAS mãos (a outra mão acompanha espelhada e o objeto fica no meio). */
const DUAS_MAOS = ["tabuas"];
const CARREGA2 = { em_pe: { D: [150, 228] as V, E: [90, 228] as V }, ajo: { D: [146, 262] as V, E: [94, 262] as V } };
const ERGUIDA2 = { em_pe: { D: [174, 34] as V, E: [66, 34] as V }, ajo: { D: [170, 80] as V, E: [70, 80] as V } };

const lim = (k: number) => Math.max(0, Math.min(1, k));
const suave = (k: number) => { k = lim(k); return k * k * (3 - 2 * k); };
const rampa = (k: number, a: number, b: number) => suave((k - a) / (b - a));
const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const ehAjo = (pose?: string) => !!pose && (pose.includes("ajoelhado") || pose.includes("sentado"));
const outro = (s: Lado): Lado => (s === "D" ? "E" : "D");

// Mãos (coordenadas locais do Personagem: pés em 120,410; altura 420) por situação
const CARREGA = { em_pe: { D: [186, 236] as V, E: [54, 236] as V }, ajo: { D: [168, 266] as V, E: [72, 266] as V } };
const ERGUIDA = { em_pe: { D: [212, 50] as V, E: [28, 50] as V }, ajo: { D: [204, 98] as V, E: [36, 98] as V } };
const JUNTAS = { em_pe: { D: [136, 232] as V, E: [104, 232] as V }, ajo: { D: [134, 262] as V, E: [106, 262] as V } };

type Geo = { x: number; y: number; alt: number; flip: boolean; rot: number; respira: number; ajo: boolean; alcance?: number };
// Mesma conta do transform do Personagem: translate(x,y) rotate(rot) scale(±esc,esc) translate(-120,-410) + respira
export function paraMundo(g: Geo, [lx, ly]: V): V {
  const e = g.alt / 420, fl = g.flip ? -1 : 1, r = g.rot * Math.PI / 180;
  const vx = (lx - 120) * e * fl, vy = (ly + g.respira - 410) * e;
  return [g.x + vx * Math.cos(r) - vy * Math.sin(r), g.y + vx * Math.sin(r) + vy * Math.cos(r)];
}
export function paraLocal(g: Geo, [wx, wy]: V): V {
  const e = g.alt / 420, fl = g.flip ? -1 : 1, r = -g.rot * Math.PI / 180;
  const dx = wx - g.x, dy = wy - g.y;
  const vx = dx * Math.cos(r) - dy * Math.sin(r), vy = dx * Math.sin(r) + dy * Math.cos(r);
  return [120 + vx / e * fl, 410 + vy / e - g.respira];
}
const kg = (g: Geo) => (g.ajo ? "ajo" : "em_pe") as "ajo" | "em_pe";
const ombro = (g: Geo, s: Lado) => GEO_BRACO.ombro[kg(g)][s] as unknown as V;
const repouso = (g: Geo, s: Lado) => GEO_BRACO.repouso[kg(g)][s] as unknown as V;
const alcanca = (g: Geo, s: Lado, alvoLocal: V) => alcancaMao(ombro(g, s), alvoLocal, g.alcance);
/** Testa (onde a pedra da funda acerta — 1Sm 17:49), em coordenadas locais. */
const TESTA = { em_pe: [120, 40] as V, ajo: [120, 86] as V };
/** Boca da bolsa de pastor: no alforje (lado direito) ou no cinto (esquerdo). */
const BOLSA_LOCAL = (alforje: boolean): V => (alforje ? [183, 258] : [78, 226]);
/** Peito (ponto de encontro de entregar/abraçar) em coordenadas do mundo. */
const peito = (g: Geo): V => [g.x, g.y - g.alt * (g.ajo ? .40 : .55)];

export const CURVA_MAX = 18;
/** Objeto baixo (abaixo do quadril) para quem está ajoelhado/sentado: braço pode usar ALCANCE_CHAO. */
export const alvoNoChao = (g: Geo, alvo: V) => g.ajo && paraLocal({ ...g, rot: 0 }, alvo)[1] > 300;
/** Menor inclinação (graus, com sinal) para a mão alcançar o ponto; 0 se já alcança. Máx. CURVA_MAX (18°):
 *  mais que isso o boneco parece cair. Se nem assim alcança, retorna o máximo e o conferente acusa. */
export function curvaturaNecessaria(g: Geo, alvo: V): number {
  const sinal = Math.sign(alvo[0] - g.x) || 1;
  const max = alvoNoChao(g, alvo) ? ALCANCE_CHAO : ALCANCE_MAO;
  for (let a = 0; a <= CURVA_MAX; a += 1) {
    const gg = { ...g, rot: g.rot + sinal * a };
    const L = paraLocal(gg, alvo);
    const s: Lado = L[0] >= 120 ? "D" : "E";
    const o = ombro(gg, s);
    if (Math.hypot(L[0] - o[0], L[1] - o[1]) <= max - 4) return sinal * a;
  }
  return sinal * CURVA_MAX;
}

export function listaAcoes(a: AtorAcao): Ev[] {
  const l = !a.acao ? [] : Array.isArray(a.acao) ? a.acao : [a.acao];
  return l.filter((x) => x && TIPOS_ACAO.includes(x.tipo))
    .map((x) => { const t0 = lim(x.t0 ?? .2); return { ...x, t0, t1: Math.max(t0 + .02, lim(x.t1 ?? .7)) }; })
    .sort((p, q) => p.t0 - q.t0);
}

/** Eventos de um ator: os dele + "receber" (quando outro entrega a ele) + abraço que outro pediu. */
function eventos(elenco: AtorAcao[], i: number): Ev[] {
  const quem = elenco[i].quem;
  const l = listaAcoes(elenco[i]);
  elenco.forEach((o, k) => {
    if (k === i) return;
    listaAcoes(o).forEach((e) => {
      if (e.para !== quem) return;
      if (e.tipo === "entregar") l.push({ ...e, tipo: "receber", de: k });
      if (e.tipo === "abracar" && !l.some((p) => p.tipo === "abracar" && p.para === o.quem)) l.push({ ...e, para: o.quem });
    });
  });
  return l.sort((p, q) => p.t0 - q.t0);
}
const indice = (elenco: AtorAcao[], quem?: string) => (quem ? elenco.findIndex((a) => a.quem === quem) : -1);

/** Estado da cena inteira (posições, poses, mãos e objetos) no progresso p (0–1) e tempo t (s). */
export function resolverCena(elenco: AtorAcao[], base: PosBase[], p: number, t: number, semente: number, projetil?: Projetil | null,
  respiraDe?: (i: number) => number): EstadoCena {
  const evs = elenco.map((_, i) => eventos(elenco, i));
  const voos: Voo[] = [], impactos: Efeito[] = [], poeiras: Efeito[] = [], quebras: Quebra[] = [];
  // ---------- passo 1: geometria (sem mãos) ----------
  const G = elenco.map((a, i) => {
    const b = base[i];
    let x = b.x, rot = a.rot ?? 0, flip = !!a.flip, sx = 1, dip = 0, corre = 0, chaoLongo = false;
    let exprCaido: string | undefined;
    let pose = a.pose ?? "em_pe", pose2: string | null = null, mixPose = 0;
    for (const e of evs[i]) {
      const k = lim((p - e.t0) / (e.t1 - e.t0));
      if (e.tipo === "abracar") {
        const j = indice(elenco, e.para); if (j < 0) continue;
        const dir = Math.sign(base[j].x - b.x) || 1;
        const env = rampa(k, 0, .35) * (1 - rampa(k, .85, 1));
        const folga = Math.max(0, Math.abs(base[j].x - b.x) - .46 * (b.alt + base[j].alt) / 2);
        x += dir * folga / 2 * env; rot += 4 * dir * env;
      }
      if (e.tipo === "correr" && p >= e.t0 && p <= e.t1) {
        corre = Math.max(corre, rampa(k, 0, .15) * (1 - rampa(k, .85, 1)));
        const dir = Math.sign((a.x1 ?? a.x) - a.x) || (a.flip ? -1 : 1);
        rot += 7 * dir * corre;
      }
      if (e.tipo === "virar" && p >= e.t0) {
        if (k >= .5) flip = !flip;
        if (k < 1) sx = Math.max(.06, Math.abs(Math.cos(Math.PI * k)));
      }
      if (e.tipo === "cair" && p >= e.t0) {
        // queda com gravidade a partir dos pés (1Sm 17:49 "caiu com o rosto em terra"), quique curto e poeira no impacto
        const sinal = e.lado === "esquerda" ? -1 : e.lado === "direita" ? 1 : (a.flip ? -1 : 1);
        const ang = k < .62 ? 86 * (k / .62) ** 2 : k < .8 ? 86 - 6 * Math.sin(Math.PI * (k - .62) / .18) : 86;
        rot += sinal * ang;
        const kp = (k - .62) / .38;
        if (k >= .62) exprCaido = "serena"; // olhos fechados depois do impacto (sem nada gráfico)
        if (kp >= 0 && kp <= 1) poeiras.push({ p: [x + sinal * b.alt * .62, b.y], k: kp, esc: b.alt / 420 });
      }
      if ((e.tipo === "ajoelhar" || e.tipo === "levantar") && p >= e.t0) {
        const costas = pose.includes("costas");
        const alvo = e.tipo === "ajoelhar" ? (costas ? "costas_ajoelhado" : "ajoelhado") : (costas ? "costas" : "em_pe");
        if (k >= 1) { pose = alvo; pose2 = null; mixPose = 0; }
        else { pose2 = alvo; mixPose = rampa(k, .3, .7); dip = Math.sin(Math.PI * k) * b.alt * .025; }
      }
    }
    // Objeto baixo demais (chão): o boneco se curva para a frente a partir dos pés, só o necessário (máx. 35°)
    for (const e of evs[i]) {
      if ((e.tipo !== "pegar" && e.tipo !== "soltar") || !e.em || e.em === "bolsa" || p < e.t0 || p > e.t1) continue;
      const k = lim((p - e.t0) / (e.t1 - e.t0));
      const env = rampa(k, 0, .4) * (1 - rampa(k, .6, 1));
      if (env <= 0) continue;
      const g0 = { x, y: b.y, alt: b.alt, flip, rot, respira: 0, ajo: ehAjo(pose2 && mixPose >= .5 ? pose2 : pose) };
      rot += curvaturaNecessaria(g0, e.em as V) * env;
      if (alvoNoChao(g0, e.em as V)) chaoLongo = true;
    }
    const percurso = Math.hypot((a.x1 ?? a.x) - a.x, (a.y1 ?? a.y) - a.y);
    const passo = Math.sin(b.u * percurso / Math.max(10, b.alt * .044)) ** 2 * Math.sin(Math.PI * b.u) * 2.8 * (1 + 1.4 * corre);
    const respira = respiraDe ? respiraDe(i) : 1.55 * Math.sin(t * 1.52 + semente + i * 31);
    return { pos: { ...b, x } as PosBase, rot, flip, sx, dip, pose, pose2, mixPose, passo, respira, corre, chaoLongo, exprCaido };
  });
  const geoDe = (i: number, pose: string): Geo =>
    ({ x: G[i].pos.x, y: G[i].pos.y - G[i].passo + G[i].dip, alt: G[i].pos.alt, flip: G[i].flip, rot: G[i].rot, respira: G[i].respira, ajo: ehAjo(pose),
       alcance: G[i].chaoLongo && ehAjo(pose) ? ALCANCE_CHAO : ALCANCE_MAO });
  const geoAtual = (i: number) => geoDe(i, G[i].pose2 && G[i].mixPose >= .5 ? G[i].pose2! : G[i].pose);
  const escDe = (i: number) => base[i].alt / 420;
  const chaoPadrao = (i: number, s: Lado = "D") => paraMundo(geoAtual(i), [s === "D" ? 212 : 28, 400]);

  // objetos parados no chão/mesa: antes de serem pegos e depois de soltos
  const chao: Item[] = [];
  const temAlforje = (i: number) => !!(FICHAS as any)[elenco[i].quem]?.alforje;
  const emMundo = (i: number, g: Geo, em: V | "bolsa" | undefined, s: Lado = "D"): V =>
    em === "bolsa" ? paraMundo(g, BOLSA_LOCAL(temAlforje(i))) : em ?? paraMundo(g, [s === "D" ? 212 : 28, 400]);
  const testaDe = (j: number): V => { const gj = geoAtual(j); return paraMundo(gj, TESTA[kg(gj)]); };
  elenco.forEach((_, i) => evs[i].forEach((e) => {
    const meio = e.t0 + (e.t1 - e.t0) * .5;
    if (e.em === "bolsa") return; // dentro da bolsa: não aparece antes de sair
    if (e.tipo === "pegar" && p < meio) chao.push({ nome: e.obj ?? "trouxa", p: (e.em as V) ?? chaoPadrao(i), esc: escDe(i), rot: 0 });
    if (e.tipo === "largar" && p > e.t1) chao.push({ nome: e.obj ?? "pedra", p: [base[i].x + (elenco[i].flip ? -1 : 1) * base[i].alt * .16, base[i].y - 6], esc: escDe(i), rot: 0 });
    if (e.tipo === "soltar" && p > e.t1) chao.push({ nome: e.obj ?? "trouxa", p: (e.em as V) ?? chaoPadrao(i), esc: escDe(i), rot: 0 });
  }));

  function maosDe(i: number, g: Geo): { maoD?: V; maoE?: V; itens: Item[]; funda?: Funda } {
    const a = elenco[i], lista = evs[i];
    if ((!lista.length && !a.segura) || (a.pose ?? "").includes("costas") || a.pose === "sentado_lendo" || a.pose === "pergaminho") return { itens: [] };
    const held: Partial<Record<Lado, string>> = {};
    const metade: Partial<Record<Lado, "a" | "b">> = {};
    if (a.segura) held.D = a.segura;
    const mao: Partial<Record<Lado, V>> = {};
    const soltos: Item[] = [];                       // objetos desenhados fora da mão (deslizando)
    const pular: Partial<Record<Lado, boolean>> = {};
    let funda: Funda | undefined;
    const carrega = (s: Lado) => (held[s] && DUAS_MAOS.includes(held[s]!) ? CARREGA2 : CARREGA)[kg(g)][s];
    const ladoDe = (L: V): Lado => (L[0] >= 120 ? "D" : "E");
    const atual = (s: Lado) => (held[s] ? carrega(s) : repouso(g, s));
    const quemSegura = (o?: string): Lado | null =>
      o && held.D === o ? "D" : o && held.E === o ? "E" : held.D ? "D" : held.E ? "E" : null;
    for (const e of lista) {
      if (p < e.t0) break;
      const k = lim((p - e.t0) / (e.t1 - e.t0)), ativo = p <= e.t1;
      const nome = e.obj ?? "trouxa";
      switch (e.tipo) {
        case "pegar": {
          const em: V = emMundo(i, g, e.em);
          const L = paraLocal(g, em);
          let s = ladoDe(L); if (held[s]) s = outro(s);
          const pega = alcanca(g, s, L);
          if (ativo) {
            mao[s] = k < .45 ? mix(repouso(g, s), pega, suave(k / .45)) : k < .55 ? pega : mix(pega, carrega(s), suave((k - .55) / .45));
            if (k >= .5) {
              soltos.push({ nome, p: mix(em, paraMundo(g, alcanca(g, s, mao[s]!)), rampa(k, .5, .7)), esc: escDe(i), rot: g.rot });
              pular[s] = true; held[s] = nome;
            }
          } else held[s] = nome;
          break;
        }
        case "soltar": {
          const s = quemSegura(e.obj); if (!s) break;
          const em: V = emMundo(i, g, e.em, s);
          const solta = alcanca(g, s, paraLocal(g, em));
          if (ativo) {
            mao[s] = k < .45 ? mix(carrega(s), solta, suave(k / .45)) : k < .55 ? solta : mix(solta, repouso(g, s), suave((k - .55) / .45));
            if (k >= .5) { soltos.push({ nome: held[s]!, p: mix(paraMundo(g, solta), em, rampa(k, .5, .62)), esc: escDe(i), rot: 0 }); held[s] = undefined; }
          } else held[s] = undefined;
          break;
        }
        case "entregar": case "receber": {
          const j = e.tipo === "entregar" ? indice(elenco, e.para) : e.de!; if (j < 0) break;
          const gj = geoAtual(j);
          const M = mix(peito(g), peito(gj), .5), ML = paraLocal(g, M);
          const doador = e.tipo === "entregar";
          const s: Lado = doador ? (quemSegura(e.obj) ?? "D") : (held[ladoDe(ML)] ? outro(ladoDe(ML)) : ladoDe(ML));
          if (doador && !held[s]) held[s] = nome; // entregar sem segurar antes: começa com o objeto na mão
          const ponto = alcanca(g, s, ML);
          if (ativo) {
            const ini = doador ? carrega(s) : repouso(g, s), fim = doador ? repouso(g, s) : carrega(s);
            mao[s] = k < .45 ? mix(ini, ponto, suave(k / .45)) : k < .55 ? ponto : mix(ponto, fim, suave((k - .55) / .45));
            if (doador && k >= .5) held[s] = undefined;
            if (!doador && k >= .5) {
              // o objeto sai do ponto onde a mão do outro parou e desliza até esta mão
              const Lj = paraLocal(gj, M), sj: Lado = Lj[0] >= 120 ? "D" : "E";
              const pontoJ = paraMundo(gj, alcancaMao(ombro(gj, sj), Lj));
              soltos.push({ nome, p: mix(pontoJ, paraMundo(g, alcanca(g, s, mao[s]!)), rampa(k, .5, .62)), esc: escDe(i), rot: g.rot });
              pular[s] = true; held[s] = nome;
            }
          } else held[s] = doador ? undefined : nome;
          break;
        }
        case "erguer": {
          const kE = k;
          const s = quemSegura(e.obj) ?? "D";
          const duas = !!held[s] && DUAS_MAOS.includes(held[s]!);
          const ladoS: Lado[] = duas ? ["D", "E"] : [s];
          for (const q of ladoS) {
            const up = (duas ? ERGUIDA2 : ERGUIDA)[kg(g)][q], base = duas ? CARREGA2[kg(g)][q] : atual(q);
            const k = e.continua ? 1 : kE; // continua = já começa erguido (plano seguinte)
            if (ativo || e.mantem) mao[q] = k < .3 ? mix(base, up, suave(k / .3)) : (k < .75 || e.mantem) ? up : mix(up, base, suave((k - .75) / .25));
          }
          break;
        }
        case "partir": {
          const s = quemSegura(e.obj); const obj = (s && held[s]) || e.obj || "pao";
          const J = JUNTAS[kg(g)];
          if (ativo && k < .45) {
            const ini = { D: atual("D"), E: atual("E") };
            mao.D = mix(ini.D, J.D, suave(k / .3)); mao.E = mix(ini.E, J.E, suave(k / .3));
            if (s) { held.D = held.E = undefined; soltos.push({ nome: obj, p: paraMundo(g, mix(mao.D, mao.E, .5)), esc: escDe(i), rot: g.rot }); }
            else if (k >= .3) soltos.push({ nome: obj, p: paraMundo(g, mix(mao.D, mao.E, .5)), esc: escDe(i), rot: g.rot });
          } else {
            held.D = obj; held.E = obj; metade.D = "b"; metade.E = "a";
            if (ativo) { mao.D = mix(J.D, carrega("D"), suave((k - .45) / .4)); mao.E = mix(J.E, carrega("E"), suave((k - .45) / .4)); }
          }
          break;
        }
        case "apontar": {
          const j = indice(elenco, e.para);
          const gj = j >= 0 ? geoAtual(j) : null;
          const alvoW: V = e.alvo ?? (gj ? [gj.x, gj.y - gj.alt * .8] : paraMundo(g, [420, 150]));
          const L = paraLocal(g, alvoW), s = ladoDe(L), o = ombro(g, s);
          const d = Math.hypot(L[0] - o[0], L[1] - o[1]) || 1;
          const aponta: V = [o[0] + (L[0] - o[0]) / d * 128, o[1] + (L[1] - o[1]) / d * 128];
          if (ativo) mao[s] = k < .25 ? mix(atual(s), aponta, suave(k / .25)) : k < .8 ? aponta : mix(aponta, atual(s), suave((k - .8) / .2));
          break;
        }
        case "abracar": {
          const j = indice(elenco, e.para); if (j < 0) break;
          const gj = geoAtual(j), dir = Math.sign(gj.x - g.x) || 1;
          // quem é desenhado depois (fica na frente) passa o braço POR CIMA do ombro do outro;
          // quem fica atrás leva a mão para as costas do outro (o corpo dele cobre o braço)
          const frente = i > j;
          const costasDele: V = frente
            ? [gj.x + dir * gj.alt * .07, gj.y - gj.alt * (gj.ajo ? .50 : .70)]
            : [gj.x + dir * gj.alt * .10, gj.y - gj.alt * (gj.ajo ? .36 : .50)];
          const L = paraLocal(g, costasDele), s = ladoDe(L);
          const env = rampa(k, 0, .35) * (1 - rampa(k, .85, 1));
          if (ativo) mao[s] = mix(atual(s), alcanca(g, s, L), env);
          break;
        }
        case "guardar": { // põe o objeto na bolsa de pastor (some dentro dela)
          const s = quemSegura(e.obj); if (!s) break;
          const boca = alcanca(g, s, BOLSA_LOCAL(temAlforje(i)));
          if (ativo) {
            mao[s] = k < .5 ? mix(carrega(s), boca, suave(k / .5)) : mix(boca, repouso(g, s), suave((k - .55) / .45));
            if (k >= .55) held[s] = undefined;
          } else held[s] = undefined;
          break;
        }
        case "funda": {
          // Davi: ergue a funda, gira por cima da cabeça cada vez mais rápido, chicoteia o braço e solta a pedra
          const s: Lado = held.D === "pedra" ? "D" : held.E === "pedra" ? "E" : "D";
          const j = indice(elenco, e.para);
          const alvoW: V | null = e.alvo ?? (j >= 0 ? testaDe(j) : null);
          const o = ombro(g, s);
          const Lalvo: V = alvoW ? paraLocal(g, alvoW) : [o[0] + (s === "D" ? 400 : -400), o[1] - 40];
          const dl = Math.hypot(Lalvo[0] - o[0], Lalvo[1] - o[1]) || 1;
          const ux = (Lalvo[0] - o[0]) / dl, uy = (Lalvo[1] - o[1]) / dl;
          const mira: V = [o[0] + ux * 132, o[1] + uy * 132];
          const cima: V = s === "D" ? [226, 30] : [14, 30]; // braço aberto para o lado: não some atrás da cabeça
          const inicio: V = held[s] ? carrega(s) : repouso(g, s);
          const R = 118, giros = 4.5;
          const theta = (kk: number) => 2 * Math.PI * giros * lim((kk - .12) / .6) ** 1.55;
          const maoEm = (kk: number): V => {
            if (kk < .12) return mix(inicio, cima, suave(kk / .12));
            if (kk < .72) { const th = theta(kk); return [cima[0] + 7 * Math.cos(th), cima[1] + 4 * Math.sin(th)]; }
            if (kk < .8) return mix(cima, mira, suave((kk - .72) / .08));
            return mix(mira, repouso(g, s), suave((kk - .86) / .14));
          };
          const bolsaEm = (kk: number): { b: V; atras: boolean } => {
            const h = maoEm(kk);
            if (kk < .12) return { b: [h[0], h[1] + 62], atras: false };                       // pendurada na mão
            if (kk < .72) { const th = theta(kk); return { b: [h[0] + R * Math.cos(th), h[1] + R * .3 * Math.sin(th) - 6], atras: Math.sin(th) < 0 }; }
            const fr: V = [h[0] + ux * R * .9, h[1] + uy * R * .9];                              // segue o arremesso
            if (kk < .86) return { b: mix(bolsaEm(.7199).b, fr, suave((kk - .72) / .05)), atras: false };
            return { b: mix(fr, [h[0], h[1] + 62], suave((kk - .86) / .14)), atras: false };
          };
          const kSolta = .77, kAcerta = .94;
          // trecho da "coreografia" usado nesta cena: inteiro, só o giro (solta:false) ou a partir do giro (continua)
          const kIni = e.continua ? .35 : 0, kFim = e.solta === false ? .719 : 1;
          const kc = kIni + k * (kFim - kIni);
          if (ativo) {
            const k = kc;
            mao[s] = maoEm(k);
            const B = bolsaEm(k);
            const rastro = k > .2 && k < .72 ? [1, 2, 3, 4, 5, 6].map((n) => paraMundo(g, bolsaEm(Math.max(.12, k - n * .006 * (kFim - kIni))).b)) : undefined;
            funda = { mao: paraMundo(g, alcanca(g, s, mao[s]!)), bolsa: paraMundo(g, B.b), pedra: k < kSolta, esc: escDe(i), atras: B.atras, rastro };
            held[s] = undefined; pular[s] = true;
            if (k >= kSolta) {
              const de = paraMundo(g, bolsaEm(kSolta).b);
              const ate: V = alvoW ?? paraMundo(g, Lalvo);
              const f = lim((k - kSolta) / (kAcerta - kSolta));
              if (f < 1) voos.push(vooEntre("pedra", de, ate, f, .07, escDe(i)));
              if (alvoW && k >= kAcerta) impactos.push({ p: alvoW, k: (k - kAcerta) / (1 - kAcerta) * .7, esc: escDe(i) });
            }
          } else {
            held[s] = undefined;
            if (e.solta === false) break;
            const extra = (p - e.t1) / Math.max(.001, e.t1 - e.t0);   // o clarão do impacto termina de sumir logo depois
            if (alvoW && extra < .08) impactos.push({ p: alvoW, k: .7 + extra / .08 * .3, esc: escDe(i) });
          }
          break;
        }
        case "largar": { // abre a mão e deixa cair (Jo 8:9: largaram as pedras) — sem precisar alcançar o chão
          const s = quemSegura(e.obj); if (!s) break;
          const nome = held[s]!;
          if (ativo) {
            const w = paraMundo(g, alcanca(g, s, carrega(s)));
            const chaoW: V = [g.x + (g.flip ? -1 : 1) * g.alt * .16, base[i].y - 6];
            const f = rampa(k, .3, .55);
            if (k < .3) { /* ainda na mão */ }
            else { soltos.push({ nome, p: [w[0] + (chaoW[0] - w[0]) * f, w[1] + (chaoW[1] - w[1]) * f * f], esc: escDe(i), rot: f * 120 }); held[s] = undefined; pular[s] = true; }
            mao[s] = k < .3 ? carrega(s) : mix(carrega(s), repouso(g, s), suave((k - .3) / .4));
          } else held[s] = undefined;
          break;
        }
        case "quebrar": {
          // ergue o objeto (tábuas) acima da cabeça, segura, joga no chão à frente e ele se parte (Êx 32:19)
          const s = quemSegura(e.obj) ?? "D"; const nome = (s && held[s]) || e.obj || "tabuas";
          const duas = DUAS_MAOS.includes(nome);
          const lados: Lado[] = duas ? ["D", "E"] : [s];
          const fl = g.flip ? -1 : 1;
          const chaoW: V = (e.em as V) ?? paraMundo({ ...g, rot: 0 }, [262, 404]);
          const tSolta = .58, tBate = .72;
          const up = (q: Lado) => (duas ? ERGUIDA2 : ERGUIDA)[kg(g)][q];
          const baixo = (q: Lado): V => [up(q)[0] + 70, up(q)[1] + 190];
          const base = (q: Lado) => (duas ? CARREGA2[kg(g)][q] : atual(q));
          if (ativo) {
            for (const q of lados) mao[q] = k < .3 ? mix(base(q), up(q), suave(k / .3)) : k < .5 ? up(q) : k < tSolta ? mix(up(q), baixo(q), suave((k - .5) / (tSolta - .5))) : mix(baixo(q), repouso(g, q), suave((k - tSolta) / (1 - tSolta)));
            const meio = (): V => duas ? meioDuas(g, alcanca(g, "D", mao.D!), alcanca(g, "E", mao.E!)) : paraMundo(g, alcanca(g, lados[0], mao[lados[0]]!));
            if (k < tSolta) { soltos.push({ nome, p: meio(), esc: escDe(i), rot: g.rot + (k > .5 ? 25 * fl * (k - .5) / (tSolta - .5) : 0) }); }
            else if (k < tBate) {
              const de = (() => { for (const q of lados) mao[q] = baixo(q); const m = meio(); return m; })();
              for (const q of lados) mao[q] = mix(baixo(q), repouso(g, q), suave((k - tSolta) / (1 - tSolta)));
              const f = (k - tSolta) / (tBate - tSolta);
              soltos.push({ nome, p: [de[0] + (chaoW[0] - de[0]) * f, de[1] + (chaoW[1] - de[1]) * f * f], esc: escDe(i), rot: g.rot + fl * (25 + 70 * f) });
            }
            for (const q of lados) { held[q] = undefined; pular[q] = true; }
          } else { for (const q of lados) held[q] = undefined; }
          const tImp = e.t0 + (e.t1 - e.t0) * tBate;
          if (p >= tImp) {
            quebras.push({ nome, p: chaoW, esc: escDe(i), t: tImp });
            const kp = (p - tImp) / Math.max(.01, (e.t1 - e.t0) * .5);
            if (kp <= 1) poeiras.push({ p: chaoW, k: kp, esc: escDe(i) });
          }
          break;
        }
        case "correr": {
          if (!ativo) break;
          const ang = Math.sin(t * 9) * .65 * G[i].corre;
          (["D", "E"] as Lado[]).forEach((s, n) => {
            if (mao[s] || held[s]) return;
            const o = ombro(g, s), a2 = n ? -ang : ang;
            mao[s] = [o[0] + (s === "D" ? 18 : -18) + Math.sin(a2) * 70, o[1] + Math.cos(a2) * 90];
          });
          break;
        }
      }
    }
    const porEvento = { D: !!mao.D, E: !!mao.E };
    (["D", "E"] as Lado[]).forEach((s) => { if (!mao[s]) mao[s] = atual(s); });
    // objeto de duas mãos: a mão livre acompanha, espelhada, e o objeto fica no meio das duas
    (["D", "E"] as Lado[]).forEach((s) => {
      const o = outro(s);
      if (held[s] && DUAS_MAOS.includes(held[s]!) && !held[o] && !porEvento[o]) mao[o] = [240 - mao[s]![0], mao[s]![1]];
    });
    const itens: Item[] = [...soltos];
    (["D", "E"] as Lado[]).forEach((s) => {
      if (!held[s] || pular[s]) return;
      if (DUAS_MAOS.includes(held[s]!) && s === "E" && held.D === held.E) return; // já desenhado pela direita
      const pm = paraMundo(g, alcanca(g, s, mao[s]!));
      const p2 = DUAS_MAOS.includes(held[s]!) ? meioDuas(g, alcanca(g, s, mao[s]!), alcanca(g, outro(s), mao[outro(s)]!)) : pm;
      itens.push({ nome: held[s]!, p: p2, esc: escDe(i), rot: g.rot, metade: metade[s] });
    });
    return { maoD: mao.D, maoE: mao.E, itens, funda };
  }

  const atores: EstadoAtor[] = elenco.map((_, i) => {
    const g = G[i], gA = geoDe(i, g.pose), A = maosDe(i, gA);
    const copias: Copia[] = [{ expr: g.exprCaido, pose: g.pose, alfa: 1 - g.mixPose, flip: g.flip, rot: g.rot, y: gA.y, respira: g.respira, maoD: A.maoD, maoE: A.maoE, alcance: gA.alcance }];
    let itens = A.itens;
    if (g.pose2) {
      const gB = geoDe(i, g.pose2), B = maosDe(i, gB);
      // as duas cabeças se encontram: a pose antiga desce/sobe até a altura da nova e a nova vem da altura da antiga
      const cab = (ps: string) => (ehAjo(ps) ? 124 : 80) * g.pos.alt / 420;
      const dif = cab(g.pose2) - cab(g.pose);
      copias[0].y += dif * g.mixPose;
      copias.push({ expr: g.exprCaido, pose: g.pose2, alfa: g.mixPose, flip: g.flip, rot: g.rot, y: gB.y - dif * (1 - g.mixPose), respira: g.respira, maoD: B.maoD, maoE: B.maoE, alcance: gB.alcance });
      // o objeto acompanha a média das duas mãos (nunca aparece duplicado)
      itens = A.itens.map((it, n) => (B.itens[n] && B.itens[n].nome === it.nome ? { ...it, p: mix(it.p, B.itens[n].p, g.mixPose) } : it));
    }
    return { pos: g.pos, copias, itens, sx: g.sx, funda: A.funda };
  });
  // projétil de cena (plano dedicado da pedra voando)
  if (projetil) {
    const t0 = projetil.t0 ?? .1, t1 = projetil.t1 ?? .8, f = (p - t0) / Math.max(.01, t1 - t0);
    const j = typeof projetil.para === "string" ? indice(elenco, projetil.para) : -1;
    const ate: V = typeof projetil.para === "string" ? (j >= 0 ? testaDe(j) : [W_MUNDO, 400]) : projetil.para;
    const esc = j >= 0 ? escDe(j) : 1.1;
    if (f >= 0 && f < 1) voos.push(vooEntre(projetil.obj ?? "pedra", projetil.de, ate, f, projetil.arco ?? .07, esc));
    if (projetil.impacto !== false && f >= 1 && f < 1.35) impactos.push({ p: ate, k: (f - 1) / .35, esc });
  }
  return { atores, chao, voos, impactos, poeiras, quebras };
}

const W_MUNDO = 2100;
/** Objeto de duas mãos: fica no meio das mãos; acima dos ombros sobe por cima delas (seguro pela borda de baixo, sem tapar o rosto). */
function meioDuas(g: Geo, a: V, b: V): V {
  const m = mix(a, b, .5);
  const sobe = -58 * lim((150 - m[1]) / 70);
  return paraMundo(g, [m[0], m[1] + sobe]);
}
/** Pedra em voo: arco leve, girando, com rastro (posições anteriores). */
function vooEntre(nome: string, de: V, ate: V, f: number, arco: number, esc: number): Voo {
  const em = (ff: number): V => {
    const q = mix(de, ate, ff), d = Math.hypot(ate[0] - de[0], ate[1] - de[1]);
    return [q[0], q[1] - Math.sin(Math.PI * ff) * d * arco];
  };
  const rastro = [1, 2, 3, 4, 5].map((n) => em(Math.max(0, f - n * .035)));
  return { p: em(f), rastro, esc, rot: f * 900, nome };
}

/** Quem vai levantar na cena é enquadrado como em pé (a cabeça não corta quando ele sobe). */
export const vaiLevantar = (a: AtorAcao) => listaAcoes(a).some((e) => e.tipo === "levantar");

// ---------------- objetos (ponto de pega em 0,0; unidades do Personagem) ----------------
const C = "#2A1E1C";
const OBJ: Record<string, (m?: "a" | "b") => React.ReactNode> = {
  frasco: () => <g><path d="M-6 -22h12v12q13 8 12 24q-1 11 -18 11t-18 -11q-1 -16 12 -24z" fill="#cd9b6c" stroke={C} strokeWidth="3.5" /><path d="M-8 -26h16v6H-8z" fill="#79563c" stroke={C} strokeWidth="3" /></g>,
  pao: (m) => m ? <g transform={m === "a" ? "translate(-4 0)" : "translate(4 0)"}><path d={m === "a" ? "M4 -14Q-26 -16 -26 2Q-24 16 4 14L0 6L6 0L0 -7Z" : "M-4 -14Q26 -16 26 2Q24 16 -4 14L0 6L-6 0L0 -7Z"} fill="#c98f4e" stroke={C} strokeWidth="3.5" /><path d={m === "a" ? "M1 -8L-3 0L3 8" : "M-1 -8L3 0L-3 8"} stroke="#f0d6a2" strokeWidth="5" fill="none" /></g>
    : <g><ellipse rx="30" ry="15" fill="#c98f4e" stroke={C} strokeWidth="3.5" /><path d="M-14 -7q4 6 0 12M0 -9q4 7 0 14M14 -7q4 6 0 12" stroke="#8d5a2b" strokeWidth="3" fill="none" /></g>,
  jarro: () => <g><path d="M-10 -26h20l-3 8q16 8 16 26q0 20 -23 20t-23 -20q0 -18 16 -26z" fill="#b5653d" stroke={C} strokeWidth="3.5" /><path d="M13 -12q14 2 10 16" fill="none" stroke={C} strokeWidth="4" /></g>,
  pedra: () => <g><path d="M-18 4q-4 -16 10 -20q14 -6 22 6q8 12 -4 20q-18 8 -28 -6z" fill="#a9a59b" stroke={C} strokeWidth="3.5" /><circle cx="-2" cy="-6" r="4" fill="#cfcbc0" /></g>,
  bolsa: () => <g><path d="M-6 -16h12l-2 6q16 10 14 24q-2 10 -16 10t-16 -10q-2 -14 14 -24z" fill="#8a5a33" stroke={C} strokeWidth="3.5" /><path d="M-9 -12h18" stroke="#d8b25a" strokeWidth="3" /><circle cx="0" cy="8" r="4" fill="#e3c25e" /></g>,
  moedas: () => <g fill="#e3c25e" stroke={C} strokeWidth="3"><ellipse cx="-8" cy="4" rx="9" ry="5" /><ellipse cx="6" cy="0" rx="9" ry="5" /><ellipse cx="0" cy="-5" rx="9" ry="5" /></g>,
  pergaminho: () => <g><rect x="-10" y="-26" width="20" height="52" rx="4" fill="#f1e3bd" stroke={C} strokeWidth="3.5" /><rect x="-16" y="-30" width="32" height="9" rx="4.5" fill="#d9b97a" stroke={C} strokeWidth="3" /><rect x="-16" y="21" width="32" height="9" rx="4.5" fill="#d9b97a" stroke={C} strokeWidth="3" /></g>,
  lampada: () => <g><path d="M-24 2q2 -12 24 -12q22 0 24 6l10 -2q-4 10 -12 12q-12 8 -22 8q-20 0 -24 -12z" fill="#b5653d" stroke={C} strokeWidth="3.5" /><path d="M30 -8q-4 -12 2 -22q8 10 -2 22z" fill="#ffcf5c" /></g>,
  tocha: () => <g><path d="M-4 -10l-2 48h12l-2 -48z" fill="#6b3f2a" stroke={C} strokeWidth="3.5" /><path d="M0 -14q-16 -12 -4 -34q2 12 8 8q10 10 -4 26z" fill="#ffae3d" /><path d="M0 -16q-6 -8 0 -18q6 10 0 18z" fill="#fff1a8" /></g>,
  calice: () => <g><path d="M-16 -22h32q0 22 -16 26q-16 -4 -16 -26z" fill="#c9a24a" stroke={C} strokeWidth="3.5" /><path d="M-2 4v14h-10v6h24v-6h-10v-14" fill="#c9a24a" stroke={C} strokeWidth="3" /></g>,
  peixe: () => <g><path d="M-30 0q20 -18 44 0q-24 18 -44 0zM14 0l16 -12v24z" fill="#8fa7b3" stroke={C} strokeWidth="3.5" /><circle cx="-18" cy="-3" r="2.5" fill={C} /></g>,
  cesto: () => <g><path d="M-30 -8h60l-8 30h-44z" fill="#b08a52" stroke={C} strokeWidth="3.5" /><path d="M-24 4h48M-20 14h40" stroke="#7d5a2e" strokeWidth="3" /><path d="M-22 -8q22 -30 44 0" fill="none" stroke={C} strokeWidth="4" /></g>,
  // espada de ferro grande (a do gigante — 1Sm 17:51): lâmina larga com sulco
  espada: () => <g><path d="M-6 -12v-118l6 -14l6 14v118z" fill="#c8ccd1" stroke={C} strokeWidth="3.5" /><path d="M0 -14v-120" stroke="#9ea3aa" strokeWidth="2" /><path d="M-20 -12h40v8h-40z" fill="#8a6a3a" stroke={C} strokeWidth="3" /><path d="M-4 -4h8v24h-8z" fill="#5a3b22" stroke={C} strokeWidth="2.5" /><circle cy="23" r="5" fill="#8a6a3a" stroke={C} strokeWidth="2" /></g>,
  funda: () => <g fill="none" stroke="#6b4226" strokeWidth="4"><path d="M0 0q-6 30 -2 52M0 0q8 30 4 52" /><ellipse cx="1" cy="54" rx="9" ry="6" fill="#8a5a33" stroke={C} strokeWidth="3" /></g>,
  // as duas tábuas da Lei (Êx 31:18): pedra cinza-clara, topo arredondado, linhas gravadas
  tabuas: () => <g><path d="M-46 62V-40q0 -24 22 -24q22 0 22 24v102z" fill="#c4c1b6" stroke={C} strokeWidth="4" /><path d="M2 62V-40q0 -24 22 -24q22 0 22 24v102z" fill="#b8b5aa" stroke={C} strokeWidth="4" /><path d="M-38 -32h28M-38 -18h28M-38 -4h28M-38 10h28M-38 24h22M-38 38h28M-38 52h18M10 -32h28M10 -18h28M10 -4h28M10 10h22M10 24h28M10 38h28M10 52h18" stroke="#7d796e" strokeWidth="3.5" strokeLinecap="round" /></g>,
  rede: () => <g><path d="M-34 -10q34 -14 68 0l-8 30q-26 10 -52 0z" fill="#c8b48a" opacity=".85" stroke={C} strokeWidth="3" /><path d="M-26 0h52M-22 10h44M-16 -12v34M0 -14v38M16 -12v34" stroke="#7d6a45" strokeWidth="2.5" /></g>,
  // cajado de pastor de madeira clara com a ponta curva, seguro no meio (vertical)
  cajado: () => <g strokeLinecap="round"><path d="M0 150V-170q0 -34 -26 -34q-22 0 -22 22" fill="none" stroke={C} strokeWidth="15" /><path d="M0 150V-170q0 -34 -26 -34q-22 0 -22 22" fill="none" stroke="#C9A26B" strokeWidth="8" /></g>,
  // cetro de ouro do rei (Et 4:11; 5:2): haste dourada com bola na ponta
  cetro: () => <g><path d="M0 130V-120" stroke={C} strokeWidth="14" strokeLinecap="round" /><path d="M0 130V-120" stroke="#F2B632" strokeWidth="7" strokeLinecap="round" /><circle cx="0" cy="-136" r="20" fill="#F2B632" stroke={C} strokeWidth="5" /><circle cx="-6" cy="-142" r="6" fill="#FFF3C4" /></g>,
  // tijolo de barro queimado (Gn 11:3)
  tijolo: () => <g><path d="M-28 -10l8 -8h36l-8 8z" fill="#c8754a" stroke={C} strokeWidth="3" strokeLinejoin="round" /><path d="M8 -10l8 -8v18l-8 8z" fill="#8e4428" stroke={C} strokeWidth="3" strokeLinejoin="round" /><rect x="-28" y="-10" width="36" height="18" fill="#b0583a" stroke={C} strokeWidth="3.5" /></g>,
  trouxa: () => <g><path d="M-18 -6q0 -14 18 -14t18 14q4 18 -18 20t-18 -20z" fill="#cdb48e" stroke={C} strokeWidth="3.5" /><path d="M-6 -20l6 -8l6 8" fill="#cdb48e" stroke={C} strokeWidth="3" /></g>,
};
export const OBJETOS_DISPONIVEIS = Object.keys(OBJ);

/** Funda: duas cordas da mão até a bolsinha de couro (com a pedra até ser solta). */
export const DesenhaFunda = ({ f }: { f: Funda }) => {
  const [mx, my] = f.mao, [bx, by] = f.bolsa, e = f.esc;
  const nx = -(by - my), ny = bx - mx, n = Math.hypot(nx, ny) || 1, ab = 5 * e;
  return <g strokeLinecap="round">
    {f.rastro && <path d={`M${bx} ${by} ` + f.rastro.map((q) => `L${q[0]} ${q[1]}`).join(" ")} stroke="#f3e6c8" strokeWidth={10 * e} fill="none" opacity={.4} />}
    <path d={`M${mx} ${my} L${bx + nx / n * ab} ${by + ny / n * ab} M${mx} ${my} L${bx - nx / n * ab} ${by - ny / n * ab}`} stroke="#3a2618" strokeWidth={4 * e} fill="none" />
    <ellipse cx={bx} cy={by} rx={14 * e} ry={9 * e} fill="#7b5032" stroke={C} strokeWidth={3 * e} />
    {f.pedra && <circle cx={bx} cy={by - 2 * e} r={6.5 * e} fill="#a9a59b" stroke={C} strokeWidth={2 * e} />}
  </g>;
};
/** Pedra voando, com rastro de movimento. */
export const DesenhaVoo = ({ v }: { v: Voo }) => <g>
  <path d={`M${v.p[0]} ${v.p[1]} ` + v.rastro.map((q) => `L${q[0]} ${q[1]}`).join(" ")} stroke="#fff6dc" strokeWidth={9 * v.esc} strokeLinecap="round" fill="none" opacity={.45} />
  {v.rastro.slice(0, 3).map((q, n) => <circle key={n} cx={q[0]} cy={q[1]} r={(7 - n * 1.6) * v.esc} fill="#d8d3c6" opacity={.35 - n * .1} />)}
  <g transform={`translate(${v.p[0]} ${v.p[1]}) rotate(${v.rot}) scale(${v.esc * .55})`}>{(OBJ[v.nome] ?? OBJ.pedra)()}</g>
</g>;
/** Clarão do impacto (estrela rápida que some). k 0→1. */
export const DesenhaImpacto = ({ e }: { e: Efeito }) => {
  const a = 1 - e.k, r = (16 + 40 * e.k) * e.esc;
  return <g transform={`translate(${e.p[0]} ${e.p[1]})`} opacity={a}>
    <circle r={r} fill="#fff4cf" opacity={.55} />
    {Array.from({ length: 8 }, (_, n) => <path key={n} transform={`rotate(${n * 45 + 20 * e.k})`} d={`M0 ${-r * .35}L${4 * e.esc} ${-r * 1.25}L${-4 * e.esc} ${-r * 1.25}Z`} fill="#fffbe9" />)}
  </g>;
};
/** Poeira levantando quando alguém cai. k 0→1. */
export const DesenhaPoeira = ({ e }: { e: Efeito }) => <g opacity={(1 - e.k) * .75}>
  {Array.from({ length: 9 }, (_, n) => {
    const ang = Math.PI * (n / 8), d = (30 + 140 * e.k) * e.esc * (.6 + .5 * Math.sin(n * 7.1));
    return <ellipse key={n} cx={e.p[0] + Math.cos(ang) * d * 1.6 - d * .8 + 0} cy={e.p[1] - Math.sin(ang) * d * .35 - 6 * e.esc}
      rx={(22 + 34 * e.k) * e.esc} ry={(12 + 18 * e.k) * e.esc} fill="#c9b08a" />;
  })}
</g>;

/** Pedaços de reserva (o motor do curto usa o TabuasQuebrando do cenário quando existe). k = 0→1 depois do impacto. */
export const DesenhaQuebraSimples = ({ q, k }: { q: Quebra; k: number }) => {
  const e = q.esc;
  return <g transform={`translate(${q.p[0]} ${q.p[1]})`}>
    {Array.from({ length: 8 }, (_, n) => {
      const ang = -Math.PI * (.15 + .7 * (n / 7)), v = 60 + 40 * Math.sin(n * 3.7), kk = Math.min(1, k * 2.2);
      const x = Math.cos(ang) * v * kk * e * (n % 2 ? 1.4 : 1), y = Math.sin(ang) * v * kk * e * (1 - kk) * 1.6;
      return <path key={n} transform={`translate(${x} ${y}) rotate(${n * 47 + kk * 120 * (n % 2 ? 1 : -1)}) scale(${e})`}
        d={`M-${10 + n % 3 * 4} -8l${14 + n % 4 * 3} -6l${8 + n % 2 * 5} 12l-${12 + n % 3 * 2} 8z`} fill="#b3ab9b" stroke={C} strokeWidth="3" />;
    })}
  </g>;
};

export const DesenhaItem = ({ it }: { it: Item }) => {
  const f = OBJ[it.nome] ?? OBJ.trouxa;
  return <g transform={`translate(${it.p[0]} ${it.p[1]}) rotate(${it.rot}) scale(${it.esc})`}>{f(it.metade)}</g>;
};
