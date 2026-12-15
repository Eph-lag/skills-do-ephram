import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { CampoEgito, Nilo, Praga } from "./Pragas";
import { MarAberto } from "./Cenarios4";
import { PalacioEgito } from "./Cenarios11";
import { Personagem } from "./Personagem";

const dur = 121;
const horas = ["dia", "manha", "tarde", "aurora", "noite"];
const tipos = ["ras", "mosquitos", "moscas", "gafanhotos", "granizo", "escuridao"] as const;
const Elenco = ({ farao = false, margem = false }: { farao?: boolean; margem?: boolean }) =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {margem ? <>
      <ellipse cx={339} cy={1518} rx={68} ry={10} fill="#644E3E" opacity=".3"/>
      <path d="M381 1364 Q464 1375 604 1400" fill="none" stroke="#30262A" strokeWidth={12} strokeLinecap="round"/>
      <path d="M381 1364 Q464 1375 604 1400" fill="none" stroke="#99704F" strokeWidth={6} strokeLinecap="round"/>
      <Personagem quem="moises" x={341} y={1512} alt={430} maoD={[196,272]}/>
    </> : <>
      <ellipse cx={farao?680:540} cy={1613} rx={83} ry={12} fill="#4A3C34" opacity=".3"/>
      {farao ? <Personagem quem="farao" x={680} y={1607} alt={555} expr="preocupada" flip/> :
        <Personagem quem="moises" x={540} y={1607} alt={555} pose="braco_erguido" cajado/>}
    </>}
  </svg>;

const item = (f: number, cena: React.ReactNode) => <Freeze frame={f}>{cena}</Freeze>;
const mar = (f: number, props: Partial<React.ComponentProps<typeof MarAberto>>, elenco = false) =>
  item(f, <><MarAberto hora="manha" dur={dur} {...props}/>{elenco && <Elenco/>}</>);
const abre = { abre_t0: .1, abre_t1: .72 };
const itens = [
  // 0–8: as cinco horas do Nilo e quatro estágios após o toque.
  ...horas.map(hora=>item(0,<><Nilo hora={hora}/><Elenco margem/></>)),
  ...[15,39,68,119].map(f=>item(f,<><Nilo dur={dur} sangue_t0={.09} sangue_t1={.87} sangue_x={604} sangue_y={1400}/><Elenco margem/></>)),
  // 9–18: os dois estados do campo nas cinco horas.
  ...[false,true].flatMap(destruido=>horas.map(hora=>item(45,<><CampoEgito hora={hora} destruido={destruido}/><Elenco/></>))),
  // 19–42: entrada, avanço, auge e saída de cada praga, por cima do elenco.
  ...tipos.flatMap(tipo=>[0,26,72,112].map(f=>item(f,<>
    {tipo==="ras" || tipo==="moscas" ? <PalacioEgito hora="dia"/> : <CampoEgito/>}
    <Elenco farao/><Praga tipo={tipo} dur={dur}/>
  </>))),
  // 43–46: faixa iluminada, recorte horizontal e densidades extremas.
  ...[36,84].map(f=>item(f,<><CampoEgito/><Elenco farao/><Praga tipo="escuridao" dur={dur} luz_x={825}/></>)),
  item(73,<><CampoEgito/><Elenco/><Praga tipo="mosquitos" dur={dur} densidade={.5} x0={140} x1={850}/></>),
  item(72,<><CampoEgito destruido/><Elenco/><Praga tipo="gafanhotos" dur={dur} densidade={1.5}/></>),
  // 47–52: mar inteiro, abertura, passagem e quadro antigo no mesmo instante.
  ...[0,33,55,78,96].map(f=>mar(f,abre,f>=55)), mar(96,{},true),
  // 53–58: fechamento antigo e abertura seguida de fechamento, com os carros.
  ...[23,72,111].map(f=>mar(f,{hora:"noite",carros:true,fecha:true})),
  ...[18,60,109].map(f=>mar(f,{hora:"noite",carros:true,fecha:true,abre_t0:0,abre_t1:.46})),
  // 59–60: meio da abertura sob as demais luzes do mar.
  ...["dia","tarde"].map(hora=>mar(57,{...abre,hora},true)),
  // 61: clarão entre duas descargas do granizo.
  item(89,<><CampoEgito/><Elenco/><Praga tipo="granizo" dur={dur}/></>),
];
export const N_VITRINE_PRAGAS = itens.length;
export const VitrinePragas: React.FC = () => <AbsoluteFill>{itens[useCurrentFrame()]}</AbsoluteFill>;
