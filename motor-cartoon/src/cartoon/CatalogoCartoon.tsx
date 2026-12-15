// Catálogo visual da biblioteca Cartoon 2D: 1 frame por peça (para revisão). Composição "CatalogoCartoon".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { Personagem, FICHAS } from "./Personagem";
import { Quarto, Rua, Palacio, Mural, Sala, MesaTopo, TapeteTopo, Textura } from "./Cenarios";
import { SalaLamp, Trono, Escada, MapaBabilonia, Organograma, CovaTopo, PedraTopo, EntradaCova, CovaDentro, SalaDia, MapaImperio } from "./Cenarios2";
import { Ribeiro, Vale, MapaEla, Encosta, Acampamento, Pasto, TendaSaul } from "./Cenarios3";
import { MargemMar, MarAberto, MapaExodo } from "./Cenarios4";
import { GrandePeixe, FundoMar, VentrePeixe, Praia, MapaJonas, Navio } from "./Cenarios5";
import { PulsoTopo, MapaPaulo, Fogueira } from "./Cenarios6";
import { Info } from "./Info";
const { fontFamily: ANTON } = loadFont();

const ICONES = ["pergaminho", "orar", "leao", "sol", "calendario", "coura", "lanca", "bau", "princesa", "casa", "armadura_x", "cajado_funda", "pedras", "carruagem", "navio", "sonda", "numero"];
const CEN: [string, React.ReactNode][] = [
  ["quarto tarde", <Quarto hora="tarde" />], ["quarto noite", <Quarto hora="noite" silJanela />], ["rua tarde", <Rua hora="tarde" />], ["rua noite", <Rua hora="noite" danielJanela />],
  ["palacio", <Palacio />], ["mural", <Mural />], ["sala", <Sala harpa banco />], ["mesa_topo", <MesaTopo seloT={20} />], ["tapete_topo", <TapeteTopo />],
  ["sala_lamp", <SalaLamp janela />], ["trono noite", <Trono hora="noite" />], ["trono por", <Trono hora="por" />], ["escada", <Escada />], ["mapa", <MapaBabilonia />],
  ["organograma", <Organograma />], ["cova_topo", <CovaTopo dur={150} />], ["pedra_topo", <PedraTopo seloT={10} />], ["entrada_cova", <EntradaCova />], ["cova_dentro", <CovaDentro dur={150} />],
  ["sala_dia", <SalaDia />], ["mapa_imperio", <MapaImperio />], ["ribeiro", <Ribeiro />], ["vale por", <Vale hora="por" />], ["vale dia", <Vale hora="dia" poeira />],
  ["mapa_ela", <MapaEla />], ["encosta", <Encosta />], ["acampamento dia", <Acampamento hora="dia" fogueira />], ["acampamento madrugada", <Acampamento hora="madrugada" />],
  ["pasto", <Pasto />], ["tenda azul", <TendaSaul variante="azul" />], ["tenda bege", <TendaSaul variante="bege" />],
  ["margem_mar tarde", <MargemMar hora="tarde" />], ["mar_aberto", <MarAberto hora="noite" dur={150} />], ["mapa_exodo", <MapaExodo />],
  ["fundo_mar", <FundoMar dur={150} />], ["ventre_peixe", <VentrePeixe />], ["praia manha", <Praia hora="manha" peixe dur={150} />], ["mapa_jonas", <MapaJonas />],
  ["navio dia", <Navio hora="dia" />], ["navio tempestade", <Navio hora="noite" tempestade />], ["pulso_topo", <PulsoTopo />], ["mapa_paulo", <MapaPaulo />], ["fogueira", <Fogueira dur={150} vibora={{ t0: 0.2, t1: 0.6 }} />],
];
type Item = { tipo: "ficha"; id: string } | { tipo: "peixe"; boca: number } | { tipo: "cen"; i: number } | { tipo: "icones"; lista: string[] };
export const ITENS: Item[] = [
  ...Object.keys(FICHAS).map((id) => ({ tipo: "ficha", id }) as Item),
  ...[0, 0.5, 1].map((boca) => ({ tipo: "peixe", boca }) as Item),
  ...CEN.map((_, i) => ({ tipo: "cen", i }) as Item),
  ...Array.from({ length: Math.ceil(ICONES.length / 3) }, (_, k) => ({ tipo: "icones", lista: ICONES.slice(k * 3, k * 3 + 3) }) as Item),
];
export const N_CATALOGO = ITENS.length;

const Rotulo: React.FC<{ t: string }> = ({ t }) => (
  <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: ANTON, fontSize: 90, color: "#1A1405", background: "#FFC233", padding: "8px 0" }}>{t}</div>
);

export const CatalogoCartoon: React.FC = () => {
  const frame = useCurrentFrame();
  const it = ITENS[Math.min(frame, ITENS.length - 1)];
  if (it.tipo === "ficha") {
    const poses: [string, any][] = [["em_pe", { expr: "alerta" }], ["costas", {}], ["ajoelhado", { expr: "serena" }], ["sentado", { expr: "preocupada" }]];
    return (
      <AbsoluteFill style={{ background: "#E9DCC0" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {poses.map(([pose, p], k) => <Personagem key={k} quem={it.id} pose={pose as any} {...p} x={k % 2 ? 790 : 290} y={k < 2 ? 900 : 1700} alt={620} />)}
        </svg>
        <Rotulo t={it.id} />
      </AbsoluteFill>
    );
  }
  if (it.tipo === "peixe") {
    return (
      <AbsoluteFill style={{ background: "#1B3A5C" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><GrandePeixe x={540} y={1000} esc={1} boca={it.boca} /></svg>
        <Rotulo t={`peixe boca ${it.boca}`} />
      </AbsoluteFill>
    );
  }
  if (it.tipo === "icones") {
    return <AbsoluteFill style={{ background: "#2B2118" }}><Info itens={it.lista.map((icone) => ({ icone, label: icone.toUpperCase(), texto: icone === "numero" ? "40" : icone === "calendario" ? "40" : undefined }))} ops={["→", "→"]} dur={150} escuro dy={60} /><Rotulo t="ícones" /></AbsoluteFill>;
  }
  const [nome, el] = CEN[it.i];
  return <AbsoluteFill style={{ background: "#000" }}>{el}<Textura forca={0.55} /><Rotulo t={nome} /></AbsoluteFill>;
};
