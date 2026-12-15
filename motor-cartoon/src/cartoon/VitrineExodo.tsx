import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { Bezerro, Deserto, RuaPascoa, Sarca, Sinai, TabuasQuebrando, TopoSinai } from "./Cenarios15";
import { Personagem } from "./Personagem";

const Atores = ({ children }: React.PropsWithChildren) =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const irmaos = <Atores>
  <Personagem quem="moises" x={325} y={1670} alt={545} cajado olhar={.55} />
  <Personagem quem="arao" x={701} y={1704} alt={560} olhar={-.55} />
</Atores>;
const pastor = <Atores><Personagem quem="moises" x={292} y={1608} alt={539} pose="costas_ajoelhado" /></Atores>;
const guia = <Atores><Personagem quem="moises" x={246} y={1683} alt={500} cajado olhar={.65} /></Atores>;
const arao = <Atores><Personagem quem="arao" x={836} y={1748} alt={462} olhar={-.75} /></Atores>;

// Cada grupo ocupa um intervalo contíguo da vitrine. As fases em fração
// acompanham a duração efetiva da composição, assim como numa Sequence do filme.
type Amostra = { imagem: React.ReactNode; tempo: number; fracao?: boolean };
const amostras = (imagem: React.ReactNode, tempos: number[], fracao = false): Amostra[] =>
  tempos.map(tempo => ({ imagem, tempo, fracao }));

const itens = [
  ...amostras(<><Sinai />{irmaos}</>, [0]),
  ...amostras(<Sinai hora="aurora" raios_sol tendas />, [0]),
  ...amostras(<Sinai hora="manha" raios_sol />, [20]),
  ...amostras(<Sinai hora="tarde" fumaca tendas />, [0,19,35]),
  ...amostras(<Sinai nuvem />, [0,32]),
  ...amostras(<Sinai nuvem relampago fumaca tendas />, [6,12,18,34]),
  ...amostras(<Sinai hora="noite" fogueira_longe tendas />, [0,9,22]),
  ...amostras(<Sarca />, [0,14]),
  ...amostras(<><Sarca sandalias />{pastor}</>, [7,22,35]),
  ...amostras(<RuaPascoa />, [0,.26,.52,.72,1], true),
  ...amostras(<RuaPascoa pintar_t0={0} pintar_t1={0} vento />, [0,12,33]),
  ...amostras(<Deserto />, [0]),
  ...amostras(<Deserto hora="manha" povo />, [0,13,31]),
  ...amostras(<><Deserto hora="tarde" povo />{guia}</>, [22]),
  ...amostras(<Deserto fogo />, [0]),
  ...amostras(<Deserto fogo povo />, [2,17,34]),
  ...amostras(<Bezerro />, [0]),
  ...amostras(<Bezerro altar />, [26]),
  ...amostras(<Bezerro danca />, [11]),
  ...amostras(<><Bezerro danca altar />{arao}</>, [0,15,32]),
  ...amostras(<TopoSinai />, [0]),
  ...amostras(<TopoSinai tabuas />, [0,.23,.44,.72,1], true),
  ...amostras(<TopoSinai quebradas />, [0]),
  ...amostras(<><Sinai hora="tarde" tendas />{guia}
    <TabuasQuebrando x={632} y={1610} esc={1.32} t0={13} dur={26} /></>, [0,1,8,12,13,17,24,33,39]),
];

export const N_VITRINE_EXODO = itens.length;
export const VitrineExodo: React.FC = () => {
  const item = itens[useCurrentFrame()];
  const frame = item.fracao ? Math.round(item.tempo * (N_VITRINE_EXODO - 1)) : item.tempo;
  return <AbsoluteFill><Freeze frame={frame}>{item.imagem}</Freeze></AbsoluteFill>;
};
