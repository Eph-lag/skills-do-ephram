import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { balancoBarco, BarcoTempestade, PatioSacerdote, PatioTemplo } from "./Cenarios17";
import { Personagem } from "./Personagem";

const Elenco = ({children}:React.PropsWithChildren) =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:"absolute", inset:0}}>{children}</svg>;

function Templo({pedras}: {pedras:boolean}) {
  return <>
    <PatioTemplo pedras={pedras} hora={pedras ? "manha" : "tarde"}/>
    <Elenco>
      <Personagem quem="jesus" x={324} y={1665} alt={591} olhar={.8} olharY={.4} maoD={[203,210]}/>
      <Personagem quem="mulher_acusada" x={749} y={1706} alt={526} olhar={-.85} olharY={pedras ? .65 : -.39}
        expr={pedras ? "preocupada" : "sereno"} maoE={[99,229]}/>
    </Elenco>
  </>;
}

function Sacerdote({fogueira=true}: {fogueira?:boolean}) {
  const id=React.useId();
  return <>
    <PatioSacerdote galo_t={.5} fogueira={fogueira}/>
    <Elenco>
      <defs><clipPath id={id}><path d="M558 1029V884a142 142 0 0 1 284 0v145Z"/></clipPath></defs>
      <g clipPath={`url(#${id})`}><Personagem quem="jesus" x={700} y={1118} alt={273} olhar={-.5} olharY={.9}/></g>
      <Personagem quem="pedro" x={573} y={1695} alt={512} expr="preocupada" olhar={.8} olharY={-.9}
        maoE={[90,207]} tinta={[.85,.79,.85]}/>
    </Elenco>
  </>;
}

function Barco({bonanca=false, dormindo=false}: {bonanca?:boolean; dormindo?:boolean}) {
  const f=useCurrentFrame();
  return <>
    <BarcoTempestade calmo_t={bonanca ? 0 : undefined}/>
    <Elenco><g transform={`rotate(${balancoBarco(f,true,bonanca ? 0 : undefined)} 540 1600)`}>
      <Personagem quem="discipulo" x={319} y={1600} alt={465} olhar={1} olharY={dormindo ? .65 : -.4}
        expr={bonanca ? "neutra" : "surpresa"} maoD={[198,198]}/>
      {dormindo
        ? <Personagem quem="jesus" x={516} y={1512} alt={380} rot={88} expr="serena" maoE={[113,210]}/>
        : <Personagem quem="jesus" x={623} y={1600} alt={538} olhar={-.8} maoE={[21,150]} expr="sereno"/>}
    </g></Elenco>
  </>;
}

// A composição dura só oito quadros. O início negativo fornece o instante
// local da cena mesmo quando ele ultrapassa o último quadro da vitrine.
function Amostra({frame,children}: React.PropsWithChildren<{frame:number}>) {
  return <Freeze frame={0}><Sequence layout="none" from={-frame} durationInFrames={frame+1}>
    {children}
  </Sequence></Freeze>;
}
const itens = [
  <Amostra frame={14}><Templo pedras/></Amostra>,
  <Amostra frame={58}><Templo pedras={false}/></Amostra>,
  <Amostra frame={0}><Sacerdote/></Amostra>,
  <Amostra frame={18}><Sacerdote/></Amostra>,
  <Amostra frame={44}><Sacerdote fogueira={false}/></Amostra>,
  <Amostra frame={8}><Barco dormindo/></Amostra>,
  <Amostra frame={15}><Barco bonanca/></Amostra>,
  <Amostra frame={36}><Barco bonanca/></Amostra>,
];
export const N_VITRINE_TRES = itens.length;
export const VitrineTres: React.FC = () => <AbsoluteFill>{itens[useCurrentFrame()]}</AbsoluteFill>;
