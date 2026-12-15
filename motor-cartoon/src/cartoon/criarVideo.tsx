// Motor 2D cartoon: lê roteiro.json (cenas com cenário, elenco, câmera, texto) + timeline.json (tempos do áudio) e monta o vídeo 9:16.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { FICHAS, Personagem } from "./Personagem";
import { DesenhaFunda, DesenhaImpacto, DesenhaItem, DesenhaPoeira, DesenhaQuebraSimples, DesenhaVoo, resolverCena } from "../cinema/Acoes";
import { Quarto, Rua, Palacio, Mural, Sala, MesaTopo, TapeteTopo, Textura } from "./Cenarios";
import { Info } from "./Info";
import { MargemMar, MarAberto, MapaExodo } from "./Cenarios4";
import { Navio, FundoMar, VentrePeixe, Praia, MapaJonas } from "./Cenarios5";
import { PulsoTopo, MapaPaulo, Fogueira } from "./Cenarios6";
import { CampoEstatua, Fornalha } from "./Cenarios7";
import { Jerico } from "./Cenarios8";
import { Poco, PrisaoEgito, PalacioEgito, Celeiros } from "./Cenarios11";
import { Fazenda, CasaVento, Cinzas, Redemoinho } from "./Cenarios12";
import { Carmelo } from "./Cenarios13";
import { Ceia, CeiaFrente, Getsemani, SalaSacerdotes } from "./Cenarios14";
import { Arca } from "./Cenarios9";
import { Sinai, Sarca, RuaPascoa, Deserto, Bezerro, TopoSinai, TabuasQuebrando } from "./Cenarios15";
import { Nilo, CampoEgito, Praga } from "./Pragas";
import { RuaJerico, Coletoria, CasaZaqueu, MesaCobranca } from "./Cenarios16";
import { PatioTemplo, PatioSacerdote, BarcoTempestade, balancoBarco } from "./Cenarios17";
import { Chiqueiro, CasaDoPai } from "./Cenarios18";
import { MonteMoria, EstradaDeserto, Hospedaria } from "./Cenarios19";
import { Torre } from "./Cenarios20";
import { Templo, Moinho } from "./Cenarios10";
import { Ribeiro, Vale, MapaEla, Encosta, Acampamento, Pasto, TendaSaul } from "./Cenarios3";
import { SalaLamp, Trono, Escada, MapaBabilonia, Organograma, CovaTopo, PedraTopo, EntradaCova, CovaDentro, SalaDia, MapaImperio } from "./Cenarios2";
const INFOS = ["info", "mapa", "organograma", "mapa_imperio", "cova_topo", "pedra_topo", "mapa_ela", "mapa_exodo"];
const { fontFamily: ANTON } = loadAnton();
const { fontFamily: FREDOKA } = loadFredoka();

const FPS = 30;
const OV = 10; // frames de fusão entre cenas

const TINTA: Record<string, [number, number, number]> = { noite: [0.78, 0.78, 1.0], tarde: [1.0, 0.92, 0.88], dia: [1, 1, 1], manha: [1, 0.96, 0.9], meio: [1, 1, 1], interior: [1.0, 0.93, 0.88], por: [1.0, 0.9, 0.9], madrugada: [0.8, 0.82, 1.0] };

// CLIMA da cena (roteiro: "clima"): neutro | suspense | tensao | impacto | alegria | calma
const Camera: React.FC<{ c: any; dur: number; clima?: string; tremor?: boolean; children: React.ReactNode }> = ({ c, dur, clima = "neutro", tremor, children }) => {
  const frame = useCurrentFrame();
  // "ease": "out" na câmera = entra rápido e assenta (abertura com câmera entrando); sem isso, igual aos vídeos antigos
  const t = interpolate(frame, [0, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: c.ease === "out" ? Easing.out(Easing.cubic) : Easing.inOut(Easing.ease) });
  let z = c.z0 + (c.z1 - c.z0) * t;
  let x = (c.x0 ?? 0) + ((c.x1 ?? 0) - (c.x0 ?? 0)) * t;
  let y = (c.y0 ?? 0) + ((c.y1 ?? 0) - (c.y0 ?? 0)) * t;
  let r = 0;
  const f = Math.max(0, frame - OV);
  if (clima === "suspense") { z *= 1 + 0.07 * t; x += Math.sin(frame / 38) * 9; y += Math.sin(frame / 51) * 6; }
  // tremedeira SÓ com "tremor": true na cena (terremoto, explosão, muralha caindo, raio, queda)
  if (clima === "tensao") { z *= 1 + 0.05 * t; if (tremor) { x += Math.sin(frame * 1.7) * 5 + Math.sin(frame * 2.9) * 3; y += Math.sin(frame * 2.3) * 4; r = Math.sin(frame * 1.3) * 0.35; } }
  if (clima === "impacto") { const k = Math.exp(-f / 6); z *= 1 + 0.12 * k; if (tremor) { x += Math.sin(f * 2.1) * 22 * Math.exp(-f / 9); y += Math.sin(f * 2.7) * 16 * Math.exp(-f / 9); } }
  if (tremor && clima !== "tensao" && clima !== "impacto") { x += Math.sin(frame * 1.7) * 6 + Math.sin(frame * 2.9) * 3; y += Math.sin(frame * 2.3) * 5; r = Math.sin(frame * 1.3) * 0.4; }
  if (clima === "alegria") { y += Math.sin(frame / 9) * 5; z *= 1 + 0.012 * Math.sin(frame / 12) + 0.03 * t; }
  if (clima === "calma") { x += Math.sin(frame / 60) * 7; }
  return <div style={{ position: "absolute", inset: 0, transformOrigin: `${c.fx ?? 540}px ${c.fy ?? 960}px`, transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${z})` }}>{children}</div>;
};

// Cor e luz por clima (por cima da cena, por baixo dos textos)
const Clima: React.FC<{ clima: string; durF: number; tremor?: boolean; primeira?: boolean }> = ({ clima, tremor, primeira }) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - OV);
  if (clima === "suspense") {
    const barra = interpolate(frame, [0, 18], [0, 92], { extrapolateRight: "clamp" });
    const flick = 0.9 + 0.1 * Math.sin(frame * 0.9) * Math.sin(frame * 0.37);
    return <>
      <AbsoluteFill style={{ background: "rgba(30,40,110,.22)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 38%, rgba(8,4,20,${0.62 * flick}) 100%)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: barra, background: "#05030A" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: barra, background: "#05030A" }} />
    </>;
  }
  if (clima === "tensao" && !tremor) {
    // tensão comum: só escurece as bordas (sem vermelho, sem pulsar)
    return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(12,8,24,.38) 100%)" }} />;
  }
  if (clima === "tensao") {
    const pulso = Math.pow(Math.max(0, Math.sin((frame / 30) * Math.PI * 2 * 2)), 6);
    return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(160,20,24,${0.28 + 0.22 * pulso}) 100%)` }} />;
  }
  if (clima === "impacto") {
    if (primeira) return null; // 1ª cena: sem clarão, senão o quadro 0 (capa/prévia) sai branco; o estrondo fica no áudio
    return <AbsoluteFill style={{ background: "#FFF6DA", opacity: Math.exp(-f / 3.5) * 0.85 }} />;
  }
  if (clima === "alegria" || clima === "calma") {
    const al = clima === "alegria";
    const giro = frame * (al ? 0.35 : 0.15);
    return <>
      <AbsoluteFill style={{ background: al ? "rgba(255,196,80,.16)" : "rgba(255,214,150,.10)", mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ opacity: al ? 0.32 : 0.18, mixBlendMode: "screen", background: `repeating-conic-gradient(from ${giro}deg at 50% -8%, rgba(255,236,170,0) 0deg, rgba(255,236,170,.55) 5deg, rgba(255,236,170,0) 11deg, rgba(255,236,170,0) 22deg)` }} />
      {al && <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 22 }, (_, i) => { const sp = 2 + (i % 5); const yy = 1900 - ((frame * sp + i * 173) % 1900); const xx = ((i * 97) % 1080) + Math.sin(frame / 14 + i) * 30; const sc = 0.6 + ((i * 7) % 5) * 0.2; return <path key={i} transform={`translate(${xx},${yy}) scale(${sc}) rotate(${frame * 3 + i * 40})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="#FFE9A0" opacity={0.85} />; })}
      </svg>}
    </>;
  }
  return null;
};

// Legenda no terço de cima (abaixo do texto do topo, acima dos rostos): embaixo a descrição/botões do
// Instagram, TikTok e YouTube cobrem ~450 px e no meio ficam os rostos.
const c_LEG_TOP = 430;
const Legenda: React.FC<{ texto: string; ini: number; fim: number }> = ({ texto, ini, fim }) => {
  const frame = useCurrentFrame();
  if (!texto) return null;
  const palavras = texto.split(" ");
  const total = Math.max(1, fim - ini);
  const pos = ((frame - ini) / total) * palavras.length;
  const visivel = frame >= ini - 2 && frame <= fim + 12;
  if (!visivel) return null;
  const op = interpolate(frame, [ini - 2, ini + 4, fim + 4, fim + 12], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: c_LEG_TOP, textAlign: "center", fontFamily: FREDOKA, fontWeight: 700, fontSize: 66, lineHeight: 1.12, opacity: op }}>
      {palavras.map((p, i) => {
        const ativa = pos >= i && pos < i + 1;
        const dita = pos >= i;
        return (
          <span key={i} style={{ display: "inline-block", marginRight: 16, color: ativa ? "#FFD43B" : "#fff", opacity: dita ? 1 : 0, transform: ativa ? "scale(1.08)" : "none", WebkitTextStroke: "10px #1D1626", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,.25)" }}>{p}</span>
        );
      })}
    </div>
  );
};

const TextoTela: React.FC<{ texto: string; t0: number; clima?: string; tremor?: boolean }> = ({ texto, t0, clima, tremor }) => {
  const frame = useCurrentFrame();
  if (!texto) return null;
  let s = interpolate(frame, [t0, t0 + 6, t0 + 11], [0, 1.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let dx = 0, rot = 0, op = s > 0 ? 1 : 0;
  if (s > 0 && clima === "alegria") { s *= 1 + 0.04 * Math.sin((frame - t0) / 5); rot = Math.sin((frame - t0) / 7) * 2; }
  if (s > 0 && tremor && (clima === "tensao" || clima === "impacto")) { dx = Math.sin(frame * 2.2) * (clima === "impacto" ? 6 * Math.exp(-(frame - t0) / 10) : 3); }
  if (clima === "suspense") { s = interpolate(frame, [t0, t0 + 14], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); op = interpolate(frame, [t0, t0 + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); }
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: clima === "suspense" ? 230 : 210, display: "flex", justifyContent: "center", transform: `translateX(${dx}px) rotate(${rot}deg) scale(${s})`, opacity: op }}>
      <div style={{ fontFamily: ANTON, fontSize: texto.length > 44 ? 50 : texto.length > 22 ? 66 : 84, letterSpacing: 3, color: "#1A1405", background: "#FFC233", padding: "10px 34px", borderRadius: 18, border: "7px solid #1D1626", textAlign: "center", boxShadow: "0 10px 0 rgba(0,0,0,.28)", maxWidth: 940 }}>{texto}</div>
    </div>
  );
};

// Texto da história no TOPO (abertura): as mesmas frases da narração, escritas na tela e reveladas no tempo da voz.
const TextoHistoria: React.FC<{ texto: string; ini: number; fim: number }> = ({ texto, ini, fim }) => {
  const frame = useCurrentFrame();
  if (!texto) return null;
  const frases = texto.split(/(?<=[.!?])\s+/).filter(Boolean);
  const pal = frases.map((f) => f.split(" ").length);
  const totalP = pal.reduce((a, b) => a + b, 0);
  const total = Math.max(1, fim - ini);
  let acc = 0;
  const inicios = pal.map((p) => { const i = ini + (acc / totalP) * total; acc += p; return i; });
  const atual = inicios.reduce((a, s, i) => (frame >= s - 1 ? i : a), -1);
  if (atual < 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 170, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ background: "rgba(29,22,38,.88)", border: "6px solid #FFC233", borderRadius: 28, padding: "22px 30px", textAlign: "center", boxShadow: "0 10px 0 rgba(0,0,0,.3)", maxWidth: 960 }}>
        {frases.map((f, i) => {
          if (i > atual) return null;
          const s = inicios[i];
          const op = interpolate(frame, [s - 1, s + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const y = interpolate(frame, [s - 1, s + 6], [14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return <div key={i} style={{ fontFamily: FREDOKA, fontWeight: 700, fontSize: frases.length > 2 || texto.length > 90 ? 54 : 64, lineHeight: 1.15, color: i === atual ? "#FFD43B" : "#fff", opacity: op, transform: `translateY(${y}px)`, marginTop: i ? 8 : 0 }}>{f}</div>;
        })}
      </div>
    </div>
  );
};

const Cena: React.FC<{ c: any; k: any; marcas: any }> = ({ c, k, marcas }) => {
  const frame = useCurrentFrame();
  const durF = Math.round(k.dur * FPS);
  const info = c.cenario === "info";
  const semPersonagemFundo = INFOS.includes(c.cenario);
  // fases do dia dentro de uma cena (ex.: manhã / meio-dia / tarde)
  const fr = frame / Math.max(1, durF + OV);
  const fi = c.fases ? Math.max(0, c.fases.findIndex((f: any) => fr < f.ate)) : -1;
  const fase = c.fases ? c.fases[fi < 0 ? c.fases.length - 1 : fi] : null;
  const hora = fase ? fase.hora : c.hora;
  const tinta = TINTA[hora] || TINTA.dia;
  const faseT0 = c.fases ? Math.round(((fi <= 0 ? 0 : c.fases[fi - 1].ate)) * (durF + OV)) : 0;
  const seloAbs = marcas.selos?.[c.n] ?? marcas.selo ?? 0;
  // abertura (bloco gancho): texto da história no topo, junto da voz. Desligar com texto_historia: false na cena.
  const topoHistoria = c.texto_historia === true || (c.texto_historia !== false && c.bloco === "gancho" && !!c.narracao && !c.narracao.startsWith("Veja como"));
  const vIni = Math.round((k.voz_inicio - k.inicio) * FPS) + OV, vFim = Math.round((k.voz_inicio - k.inicio + k.voz) * FPS) + OV;
  const seloF = Math.round((seloAbs - k.inicio) * FPS) + OV;
  const fundo = (() => {
    switch (c.cenario) {
      case "templo": return <Templo hora={hora} queda_t={c.queda_t} caido={c.caido} multidao={c.multidao_templo} />;
      case "moinho": return <Moinho hora={hora} />;
      case "quarto": return <Quarto hora={hora} silJanela={c.janelaSil} />;
      case "rua": return <Rua hora={hora} feixe={c.feixe} danielJanela={c.danielJanela} />;
      case "palacio": return <Palacio />;
      case "mural": return <Mural />;
      case "sala": return <Sala harpa={c.harpa} semDecreto={c.semDecreto} banco={c.banco} />;
      case "mesa_topo": return <MesaTopo seloT={seloF} />;
      case "tapete_topo": return <TapeteTopo />;
      case "sala_lamp": return <SalaLamp janela={c.janela} />;
      case "trono": return <Trono hora={hora} />;
      case "escada": return <Escada />;
      case "mapa": return <MapaBabilonia />;
      case "organograma": return <Organograma />;
      case "cova_topo": return <CovaTopo dur={durF} />;
      case "pedra_topo": return <PedraTopo seloT={seloF} />;
      case "entrada_cova": return <EntradaCova />;
      case "cova_dentro": return <CovaDentro dur={durF} />;
      case "sala_dia": return <SalaDia />;
      case "mapa_imperio": return <MapaImperio />;
      case "margem_mar": return <MargemMar hora={hora} mar={c.mar !== false} poeira={c.poeira} nuvem={c.nuvem} />;
      case "mar_aberto": return <MarAberto hora={hora} dur={durF} fecha={c.fecha} carros={c.carros} abre_t0={c.abre_t0} abre_t1={c.abre_t1} />;
      // Êxodo (2026-11-30): Cenarios15 (Codex) e Pragas (Codex)
      case "sinai": return <Sinai hora={hora} nuvem={c.nuvem} relampago={c.relampago} fumaca={c.fumaca} fogueira_longe={c.fogueira_longe} tendas={c.tendas} raios_sol={c.raios_sol} />;
      case "sarca": return <Sarca hora={hora} sandalias={c.sandalias} />;
      case "rua_pascoa": return <RuaPascoa pintar_t0={c.pintar_t0} pintar_t1={c.pintar_t1} vento={c.vento} />;
      case "deserto": return <Deserto hora={hora} fogo={c.fogo} povo={c.povo} />;
      case "bezerro": return <Bezerro danca={c.danca} altar={c.altar} />;
      case "topo_sinai": return <TopoSinai tabuas={c.tabuas} escrita_t0={c.escrita_t0} escrita_t1={c.escrita_t1} quebradas={c.quebradas} />;
      case "nilo": return <Nilo hora={hora} dur={durF + OV} sangue_t0={c.sangue_t0} sangue_t1={c.sangue_t1} sangue_x={c.sangue_x} sangue_y={c.sangue_y} />;
      case "campo_egito": return <CampoEgito hora={hora} destruido={c.destruido} />;
      case "monte_moria": return <MonteMoria hora={hora} altar={c.altar !== false} carneiro={c.carneiro} subida={c.subida} />;
      case "estrada_deserto": return <EstradaDeserto hora={hora} pedras={c.pedras !== false} jumento={c.jumento} />;
      case "hospedaria": return <Hospedaria hora={hora} jumento={c.jumento !== false} />;
      case "chiqueiro": return <Chiqueiro hora={hora} />;
      case "casa_pai": return <CasaDoPai hora={hora} festa={c.festa} />;
      case "rua_jerico": return <RuaJerico hora={hora} arvore={c.arvore !== false} />;
      case "coletoria": return <Coletoria hora={hora} moedas={c.moedas !== false} />;
      case "casa_zaqueu": return <CasaZaqueu banquete={c.banquete !== false} />;
      case "patio_templo": return <PatioTemplo hora={hora} pedras={c.pedras !== false} />;
      case "patio_sacerdote": return <PatioSacerdote galo_t={c.galo_t} fogueira={c.fogueira !== false} />;
      case "barco_tempestade": return <BarcoTempestade tempestade={c.tempestade !== false} calmo_t={c.calmo_t} />;
      case "mapa_exodo": return <MapaExodo />;
      case "navio": return <Navio hora={hora} tempestade={c.tempestade} respingo={c.respingo != null ? (frame - c.respingo * 30) / 30 : undefined} />;
      case "fundo_mar": return <FundoMar dur={durF} engolir={c.engolir !== false} />;
      case "ventre_peixe": return <VentrePeixe />;
      case "praia": return <Praia hora={hora} peixe={c.peixe} dur={durF} />;
      case "mapa_jonas": return <MapaJonas />;
      case "pulso_topo": return <PulsoTopo />;
      case "mapa_paulo": return <MapaPaulo />;
      case "fogueira": return <Fogueira dur={durF + OV} vibora={c.vibora} />;
      case "ribeiro": return <Ribeiro />;
      case "vale": return <Vale hora={hora} poeira={c.poeira} />;
      case "torre": return <Torre hora={hora} luz={c.luz} />;
      case "mapa_ela": return <MapaEla />;
      case "encosta": return <Encosta />;
      case "acampamento": return <Acampamento hora={hora} fogueira={c.fogueira} />;
      case "pasto": return <Pasto />;
      case "tenda_saul": return <TendaSaul variante={c.variante || "azul"} />;
      case "campo_estatua": return <CampoEstatua hora={hora} curvados={c.curvados} multidao={c.multidao !== false} />;
      case "fornalha": return <Fornalha hora={hora} dentro={c.dentro ?? 0} />;
      case "jerico": return <Jerico hora={hora} queda_t={c.queda_t} caida={c.caida} cortejo={c.cortejo} raabe={c.raabe} />;
      case "poco": return <Poco hora={hora} dentro={c.dentro} />;
      case "prisao_egito": return <PrisaoEgito hora={hora} />;
      case "palacio_egito": return <PalacioEgito hora={hora} />;
      case "celeiros": return <Celeiros hora={hora} vazio={c.vazio} />;
      case "fazenda": return <Fazenda hora={hora} vazia={c.vazia} dobro={c.dobro} fumaca={c.fumaca} />;
      case "casa_vento": return <CasaVento hora={hora} queda_t={c.queda_t} caida={c.caida} />;
      case "cinzas": return <Cinzas hora={hora} />;
      case "redemoinho": return <Redemoinho hora={hora} />;
      case "carmelo": return <Carmelo hora={hora} altar={c.altar} fogo_t={c.fogo_t} agua={c.agua} chuva={c.chuva} nuvem={c.nuvem} profetas={c.profetas} />;
      case "ceia": return <Ceia hora={hora} />;
      case "getsemani": return <Getsemani hora={hora} tochas={c.tochas} />;
      case "sala_sacerdotes": return <SalaSacerdotes hora={hora} moedas={c.moedas} />;
      case "arca": return <Arca hora={hora} fase={c.fase} chuva={c.chuva} animais={c.animais} pomba={c.pomba} arcoiris={c.arcoiris} porta_t={c.porta_t} agua_baixa={c.agua_baixa} arcoiris_fixo={c.arcoiris_fixo} />;
      default: return null;
    }
  })();
  // movimento de personagem: x1/y1/alt1 interpolados (com atraso t0 opcional, em fração da cena)
  const mover = (a: any) => {
    if (a.x1 === undefined && a.y1 === undefined && a.alt1 === undefined && a.rot1 === undefined && a.afunda1 === undefined) return a;
    const t0 = a.t0 ?? 0.1, t1 = a.t1 ?? 0.9;
    const t = interpolate(frame / (durF + OV), [t0, t1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.ease) });
    return { ...a, x: a.x + ((a.x1 ?? a.x) - a.x) * t, y: a.y + ((a.y1 ?? a.y) - a.y) * t, alt: a.alt + ((a.alt1 ?? a.alt) - a.alt) * t, rot: (a.rot ?? 0) + ((a.rot1 ?? (a.rot ?? 0)) - (a.rot ?? 0)) * t, afunda: (a.afunda ?? 0) + ((a.afunda1 ?? (a.afunda ?? 0)) - (a.afunda ?? 0)) * t };
  };
  const piscar = frame % 110 > 104;
  // ações (pegar, entregar, erguer, quebrar, funda…): só nas cenas que pedem — vídeos antigos ficam iguais
  const usaAcoes = (c.elenco || []).some((a: any) => a.acao || a.segura) || !!c.voo;
  const progA = frame / (durF + OV);
  const clima = c.clima || "neutro";
  // movimento extra do elenco por clima: pula de alegria, treme na tensão, respira fundo no suspense
  const vivo = (i: number) => clima === "alegria" ? -Math.abs(Math.sin(frame / 6 + i * 0.9)) * 16
    : clima === "tensao" && c.tremor ? Math.sin(frame * 2.4 + i) * 2.5
    : clima === "suspense" ? Math.sin(frame / 22 + i) * 4.5
    : Math.sin(frame / 18 + i) * 2.2;
  // agua em volta do personagem (pisando ou afundando) - vale com e sem acoes
  const agua = (a: any, i: number) => <>
    {a.pisa_agua && [0, 1, 2].map((k) => { const ph = ((frame * 1.6 + k * 22) % 66) / 66; return <ellipse key={k} cx={a.x} cy={a.y} rx={a.alt * (0.12 + 0.3 * ph)} ry={a.alt * (0.03 + 0.07 * ph)} fill="none" stroke="#E6F6F2" strokeWidth={4} opacity={0.85 * (1 - ph)} />; })}
    {(a.afunda ?? 0) > 0 && (() => { const topo = a.y - a.alt * a.afunda, fim = a.y + 60, cy = (topo + fim) / 2 + 10, o = Math.sin(frame / 6) * 8; const cor = c.tempestade || hora === "noite" ? "#33447A" : "#4A8BC0"; return <g><defs><radialGradient id={`ag${i}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={cor} stopOpacity={0.97} /><stop offset="0.72" stopColor={cor} stopOpacity={0.93} /><stop offset="1" stopColor={cor} stopOpacity={0} /></radialGradient></defs><ellipse cx={a.x} cy={cy} rx={a.alt * 0.46} ry={(fim - topo) / 2 + 34} fill={`url(#ag${i})`} /><path d={`M${a.x - a.alt * 0.34} ${topo + o} Q${a.x - a.alt * 0.17} ${topo - 18 - o} ${a.x} ${topo + o} Q${a.x + a.alt * 0.17} ${topo + 18 - o} ${a.x + a.alt * 0.34} ${topo + o}`} fill="none" stroke="#E6F6F2" strokeWidth={6} strokeLinecap="round" />{[0, 1].map((k) => { const ph = ((frame * 1.8 + k * 30) % 60) / 60; return <ellipse key={k} cx={a.x} cy={topo + 6} rx={a.alt * (0.2 + 0.25 * ph)} ry={a.alt * (0.04 + 0.05 * ph)} fill="none" stroke="#E6F6F2" strokeWidth={4} opacity={0.8 * (1 - ph)} />; })}</g>; })()}
  </>;
  const cenaA = usaAcoes ? (() => {
    const movidos = (c.elenco || []).map((a0: any) => mover(a0));
    const base = movidos.map((a: any, i: number) => {
      const a0 = c.elenco[i];
      const u = a0.x1 === undefined && a0.y1 === undefined ? 0 : interpolate(progA, [a0.t0 ?? 0.1, a0.t1 ?? 0.9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return { x: a.x + (c.tremor ? Math.sin(frame * 1.9 + i * 2) * 3 : 0), y: a.y, alt: a.alt, u, apoiado: false };
    });
    // elenco ORIGINAL (x -> x1) para o passo e o lado da corrida; so a rotacao vem do movimento
    return resolverCena((c.elenco || []).map((a0: any, i: number) => ({ ...a0, rot: movidos[i].rot })), base, progA, frame / FPS, (c.n || 1) * 37, c.voo || null, (i) => vivo(i));
  })() : null;
  return (
    <AbsoluteFill>
      <Camera c={c.camera} dur={durF} clima={clima} tremor={!!c.tremor}>
        {info ? <Info itens={c.info.itens} ops={c.info.ops} dur={durF} escuro={c.info.escuro} dy={c.info.dy || 0} t0={c.info.t0} passo={c.info.passo} seloX={c.info.selo_x} /> : fundo}
        {c.vida && !info && <FundoVivo cfg={{ ...(c.cenario === "rua_jerico" && c.arvore !== false ? { escondido: [[800, 955]] } : {}), ...(c.vida === true ? {} : c.vida) }} frame={frame} tinta={tinta} />}
        {c.multidao && (() => {
          // multidão: figurantes em 2 fileiras atrás do elenco (fileira de trás escurecida, sem rosto em destaque)
          const M = typeof c.multidao === "object" ? c.multidao : {};
          const yb = M.y ?? 1540, ab = M.alt ?? 420, n = M.n ?? 9;
          const FIG = ["discipulo", "mulher2", "jesse", "eliabe", "discipulo2", "escriba", "mulher2", "marinheiro", "jonas"];
          return (
            <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {[0, 1].map((fila) => Array.from({ length: n }, (_, k) => {
                const x = -40 + (k + (fila ? 0.5 : 0)) * (1160 / n) + Math.sin(k * 7.3 + fila) * 22;
                const y = yb - (fila ? 0 : 70) + Math.sin(frame / 9 + k * 1.7 + fila) * 4;
                const alt = ab * (fila ? 1 : 0.86) * (0.92 + 0.12 * Math.abs(Math.sin(k * 3.1)));
                const q = FIG[(k * 2 + fila * 3) % FIG.length];
                return <Personagem key={fila + "-" + k} quem={q} x={x} y={y} alt={alt} pose={(k + fila) % 3 === 0 ? "costas" : "em_pe"} expr="neutra" olhar={k % 2 ? 1 : -1} flip={k % 2 === 1} tinta={fila ? [0.78, 0.76, 0.86] : [0.58, 0.56, 0.7]} respira={Math.sin(frame / 14 + k) * 2} />;
              }))}
            </svg>
          );
        })()}
        {usaAcoes && cenaA!.chao.length > 0 && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{cenaA!.chao.map((it, n) => <DesenhaItem key={n} it={it} />)}</svg>
        )}
        <AbsoluteFill style={c.cenario === "barco_tempestade" ? { transform: `rotate(${balancoBarco(frame, c.tempestade !== false, c.calmo_t === undefined ? undefined : c.calmo_t * (durF + OV))}deg)`, transformOrigin: "540px 1600px" } : undefined}>
        {(c.elenco || []).map((a0: any, i: number) => {
          const a = mover(a0);
          if (usaAcoes) {
            // AÇÕES (motor dos filmes, src/cinema/Acoes.tsx): mãos, objetos, troca de pose, queda, funda…
            const E = cenaA!.atores[i];
            const m = E.copias.length > 1 ? E.copias[1].alfa : 0;
            const xt = E.pos.x;
            return (
              <svg key={i} width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
                {a.luz && <g><defs><radialGradient id={`luz${i}`}><stop offset="0" stopColor="#FFF6D0" stopOpacity={0.75} /><stop offset="0.55" stopColor="#FFE9A0" stopOpacity={0.25} /><stop offset="1" stopColor="#FFE9A0" stopOpacity={0} /></radialGradient></defs><ellipse cx={xt} cy={a.y - a.alt * 0.5} rx={a.alt * 0.75 * (1 + 0.04 * Math.sin(frame / 9))} ry={a.alt * 0.8} fill={`url(#luz${i})`} /></g>}
                <g transform={E.sx !== 1 ? `translate(${xt} 0) scale(${E.sx} 1) translate(${-xt} 0)` : undefined}>
                  {E.funda?.atras && <DesenhaFunda f={E.funda} />}
                  {E.copias.map((cp, n) => {
                    const op = E.copias.length < 2 ? undefined : n === 0 ? (m < .5 ? 1 : 1 - (m - .5) * 2) : (m < .5 ? m * 2 : 1);
                    return (op === undefined || op > .001) && <g key={n} opacity={op}>
                      <Personagem {...a} {...(cp.expr ? { expr: cp.expr } : {})} pose={cp.pose as any} flip={cp.flip} rot={cp.rot} x={xt} y={cp.y} alt={E.pos.alt}
                        respira={cp.respira} maoD={cp.maoD} maoE={cp.maoE} alcance={cp.alcance} cajado={cp.maoD || cp.maoE ? false : a.cajado} piscar={piscar} tinta={tinta} />
                    </g>;
                  })}
                  {E.itens.map((it, n) => <DesenhaItem key={n} it={it} />)}
                  {E.funda && !E.funda.atras && <DesenhaFunda f={E.funda} />}
                </g>
                {agua({ ...a, x: xt }, i)}
              </svg>
            );
          }
          return (
            <svg key={i} width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {a.luz && <g><defs><radialGradient id={`luz${i}`}><stop offset="0" stopColor="#FFF6D0" stopOpacity={0.75} /><stop offset="0.55" stopColor="#FFE9A0" stopOpacity={0.25} /><stop offset="1" stopColor="#FFE9A0" stopOpacity={0} /></radialGradient></defs><ellipse cx={a.x} cy={a.y - a.alt * 0.5} rx={a.alt * 0.75 * (1 + 0.04 * Math.sin(frame / 9))} ry={a.alt * 0.8} fill={`url(#luz${i})`} /></g>}
              <Personagem {...a} x={a.x + (c.tremor ? Math.sin(frame * 1.9 + i * 2) * 3 : 0)} piscar={piscar} tinta={tinta} respira={vivo(i)} />
              {agua(a, i)}
            </svg>
          );
        })}
        </AbsoluteFill>
        {usaAcoes && (cenaA!.poeiras.length + cenaA!.voos.length + cenaA!.impactos.length + cenaA!.quebras.length) > 0 && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            {cenaA!.quebras.map((q, n) => QUEBRA_DESENHO(q, n, frame, durF + OV))}
            {cenaA!.poeiras.map((e, n) => <DesenhaPoeira key={"p" + n} e={e} />)}
            {cenaA!.voos.map((v, n) => <DesenhaVoo key={"v" + n} v={v} />)}
            {cenaA!.impactos.map((e, n) => <DesenhaImpacto key={"i" + n} e={e} />)}
          </svg>
        )}
        {/* a mesa da coletoria fica NA FRENTE de quem está atrás dela */}
        {c.cenario === "coletoria" && <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><MesaCobranca moedas={c.moedas !== false} /></svg>}
        {/* pragas do Egito por cima do elenco: "praga" = {tipo,t0,t1,densidade,luz_x} ou lista */}
        {c.praga && (Array.isArray(c.praga) ? c.praga : [c.praga]).map((pr: any, n: number) =>
          <AbsoluteFill key={"praga" + n}><Praga tipo={pr.tipo} dur={durF + OV} t0={pr.t0} t1={pr.t1} densidade={pr.densidade} x0={pr.x0} x1={pr.x1} luz_x={pr.luz_x} /></AbsoluteFill>)}
        {(c.projetil || c.funda) && (() => {
          const f = frame / (durF + OV);
          const P = c.projetil, F = c.funda;
          const tp = P ? Math.min(1, Math.max(0, (f - P.t0) / (P.t1 - P.t0))) : 0;
          return (
            <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              {F && f >= F.t0 && f <= F.t1 && (() => { const a = (frame - F.t0 * (durF + OV)) * 0.9; return <g><circle cx={F.x} cy={F.y} r={86} fill="none" stroke="#FFF3C4" strokeWidth={4} opacity={0.5} strokeDasharray="14 18" /><line x1={F.x} y1={F.y} x2={F.x + Math.cos(a) * 86} y2={F.y + Math.sin(a) * 86} stroke="#1D1626" strokeWidth={6} /><circle cx={F.x + Math.cos(a) * 86} cy={F.y + Math.sin(a) * 86} r={11} fill="#FFF3C4" /></g>; })()}
              {P && f >= P.t0 && f <= P.t1 && (() => { const x = P.de[0] + (P.para[0] - P.de[0]) * tp, y = P.de[1] + (P.para[1] - P.de[1]) * tp - Math.sin(tp * Math.PI) * 40; const x0 = P.de[0] + (P.para[0] - P.de[0]) * Math.max(0, tp - 0.12), y0 = P.de[1] + (P.para[1] - P.de[1]) * Math.max(0, tp - 0.12) - Math.sin(Math.max(0, tp - 0.12) * Math.PI) * 40; return <g><line x1={x0} y1={y0} x2={x} y2={y} stroke="#FFF3C4" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><circle cx={x} cy={y} r={11} fill="#FFFFFF" /></g>; })()}
            </svg>
          );
        })()}
        {c.ancoras && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            {[250, 440, 640, 830].map((x, i) => {
              const tt = Math.min(1, Math.max(0, (frame / (durF + OV) - 0.1 - i * 0.14) / 0.14));
              const y2 = 1380 + tt * 440;
              return <g key={i} opacity={tt > 0 ? 1 : 0}><line x1={x} y1={1380} x2={x} y2={y2} stroke="#1D1626" strokeWidth={24} strokeLinecap="round" /><line x1={x} y1={1380} x2={x} y2={y2} stroke="#C9B48A" strokeWidth={14} strokeLinecap="round" />{tt >= 1 && <ellipse cx={x} cy={1820} rx={48} ry={14} fill="none" stroke="#E6F6F2" strokeWidth={6} opacity={0.8} />}</g>;
            })}
          </svg>
        )}
        {/* mesa da Ceia por cima do elenco */}
        {c.cenario === "ceia" && (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <CeiaFrente />
          </svg>
        )}
        {!info && !["mapa", "organograma", "mapa_imperio", "mapa_exodo", "mapa_paulo"].includes(c.cenario) && <Textura forca={0.55} />}
      </Camera>
      {/* vinheta suave */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(20,10,30,.45) 100%)", pointerEvents: "none" }} />
      <Clima clima={clima} durF={durF} tremor={!!c.tremor} primeira={c.n === 1} />
      {topoHistoria ? <TextoHistoria texto={c.narracao} ini={vIni} fim={vFim} /> : <>
        <TextoTela key={fi} clima={clima} tremor={!!c.tremor} texto={fase ? fase.texto : c.texto_tela} t0={fase ? faseT0 : Math.round((c.texto_t ?? 0) * FPS) + OV} />
        <Legenda texto={c.narracao} ini={vIni} fim={vFim} />
      </>}
    </AbsoluteFill>
  );
};

const ESC_TABUAS = 0.78; // tamanho do TabuasQuebrando em relação às tábuas na mão (Acoes)
// VIDA NO FUNDO (pedido do usuário, 2026-12-04: "mais coisas acontecendo no fundo, tipo pessoas andando"):
// gente pequena atravessando a rua atrás do elenco, uns com cesto/jarro na cabeça, uns parados conversando.
// Na cena: "vida": true ou {"n": 9, "y0": 1330, "y1": 1470, "alt": 270, "quem": [...], "parados": true}.
const VIDA_PADRAO = ["discipulo", "discipulo2", "mulher", "mulher2", "escriba", "jesse", "eliabe", "maria_tiago", "salome", "cleopas"];
const FundoVivo: React.FC<{ cfg: any; frame: number; tinta: [number, number, number] }> = ({ cfg, frame, tinta }) => {
  const quem: string[] = (cfg.quem || VIDA_PADRAO).filter((q: string) => FICHAS[q]);
  const n = cfg.n ?? 9, y0 = cfg.y0 ?? 1330, y1 = cfg.y1 ?? 1470, altBase = cfg.alt ?? 270;
  const r = (k: number, s: number) => { const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
  const gente = Array.from({ length: n }, (_, k) => {
    const prof = r(k, 1);                                // 0 = longe, 1 = perto
    const y = y0 + (y1 - y0) * prof, alt = altBase * (0.78 + 0.32 * prof);
    const parado = cfg.parados !== false && k % 4 === 3;
    const dir = r(k, 2) < 0.5 ? -1 : 1, vel = parado ? 0 : 1.1 + 1.6 * r(k, 3);
    const L = 1080 + 240, x = ((r(k, 4) * L + dir * vel * frame) % L + L) % L - 120;
    const passo = parado ? 0 : Math.abs(Math.sin(frame * 0.22 * vel + k)) * -alt * 0.025;
    const carga = r(k, 5) < 0.3 ? (r(k, 6) < 0.5 ? "cesto" : "jarro") : null;
    const esm = 0.74 + 0.2 * prof;                       // mais longe = mais apagado (perspectiva)
    return { k, x, y: y + passo, alt, flip: dir < 0, parado, carga, prof, t: [tinta[0] * esm, tinta[1] * esm, tinta[2] * (esm + 0.06)] as [number, number, number] };
  }).sort((a, b) => a.prof - b.prof);
  // "escondido": faixas x onde há algo MAIS PERTO que as pessoas (tronco, coluna): elas passam por trás
  const esc: [number, number][] = cfg.escondido || [];
  const livres = esc.length ? [...esc].sort((a, b) => a[0] - b[0]).reduce<[number, number][]>((acc, [a, b]) => {
    const ultimo = acc[acc.length - 1]; ultimo[1] = a; acc.push([b, 1200]); return acc; }, [[-200, 0]]) : null;
  const clip = "vivo" + Math.round((cfg.y0 ?? 1330) + esc.length * 7);
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {livres && <defs><clipPath id={clip}>{livres.map(([a, b], n) => <rect key={n} x={a} y={0} width={Math.max(0, b - a)} height={1920} />)}</clipPath></defs>}
    <g clipPath={livres ? `url(#${clip})` : undefined}>
    {gente.map((g) => <g key={g.k}>
      <Personagem quem={quem[g.k % quem.length]} x={g.x} y={g.y} alt={g.alt} flip={g.flip} pose="em_pe" expr="neutra"
        olhar={g.parado ? (g.k % 2 ? 1 : -1) : (g.flip ? -1 : 1)} tinta={g.t} respira={Math.sin(frame / 14 + g.k) * 1.5} />
      {g.carga && <DesenhaItem it={{ nome: g.carga, p: [g.x, g.y - g.alt * 1.02], esc: g.alt / 420 * 0.9, rot: 0 }} />}
    </g>)}
    </g>
  </svg>;
};

/** Desenho do objeto quebrado: usa a peça do cenário (TabuasQuebrando) se registrada, senão pedaços simples. */
const QUEBRA_DESENHO = (q: any, n: number, frame: number, durTot: number) => {
  const t0 = Math.round(q.t * durTot);
  if (q.nome === "tabuas") return <TabuasQuebrando key={"q" + n} x={q.p[0]} y={q.p[1]} esc={q.esc * ESC_TABUAS} t0={t0} dur={26} />;
  const k = Math.max(0, Math.min(1, (frame - t0) / 24));
  return <DesenhaQuebraSimples key={"q" + n} q={q} k={k} />;
};

export function criarVideo({ nome, roteiro, timeline }: { nome: string; roteiro: any; timeline: any }) {
  const DURACAO = Math.ceil(timeline.total * FPS);
  const Video: React.FC = () => {
    const frame = useCurrentFrame();
    // "fim_preto": false no roteiro = termina na imagem, sem escurecer (vídeos antigos seguem escurecendo)
    const fim = roteiro.fim_preto === false ? 0 : interpolate(frame, [DURACAO - 24, DURACAO - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ background: "#0E0A14" }}>
        {roteiro.cenas.flatMap((c: any, i: number) => {
          const k = timeline.cenas[i];
          const from = Math.round(k.inicio * FPS) - (i === 0 ? 0 : OV);
          // "plano2": {t, ...campos} divide a cena em 2 planos com corte seco em t s (mesma voz e legenda; o 2º troca só o que vier no plano2)
          const p2 = c.plano2;
          const k1 = p2 ? { ...k, dur: p2.t } : k;
          const dur = Math.round(k1.dur * FPS) + (i === 0 ? 0 : OV);
          const seqs = [
            <Sequence key={c.n} from={from} durationInFrames={dur}>
              <FadeIn on={i !== 0 && c.transicao !== "corte" && c.clima !== "impacto"} lento={c.clima === "suspense"}>
                <Cena c={c} k={k1} marcas={timeline.marcas} />
              </FadeIn>
            </Sequence>,
          ];
          if (p2) {
            const k2 = { ...k, inicio: k.inicio + p2.t, dur: k.dur - p2.t };
            seqs.push(
              <Sequence key={c.n + "b"} from={Math.round(k2.inicio * FPS) - OV} durationInFrames={Math.round(k2.dur * FPS) + OV}>
                <Cena c={{ ...c, ...p2, plano2: undefined }} k={k2} marcas={timeline.marcas} />
              </Sequence>,
            );
          }
          return seqs;
        })}
        <AbsoluteFill style={{ background: "#0E0A14", opacity: fim }} />
        {roteiro.cenas[roteiro.cenas.length - 1].fim && (
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fim, fontFamily: ANTON, color: "#FFC233", fontSize: 92, letterSpacing: 4, textAlign: "center" }}>
            {roteiro.versiculo.toUpperCase()}
          </AbsoluteFill>
        )}
        <Audio src={staticFile(`${nome}/audio.wav`)} />
      </AbsoluteFill>
    );
  };
  return { Video, DURACAO };
}

const FadeIn: React.FC<{ on: boolean; lento?: boolean; children: React.ReactNode }> = ({ on, lento, children }) => {
  const frame = useCurrentFrame();
  const o = on ? interpolate(frame, [0, lento ? OV + 6 : OV], [0, 1], { extrapolateRight: "clamp" }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
