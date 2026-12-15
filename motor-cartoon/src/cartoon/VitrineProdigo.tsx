import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CasaDoPai, Chiqueiro } from "./Cenarios18";
import { CONTORNO, FICHAS, Personagem } from "./Personagem";

const Elenco = ({children}: React.PropsWithChildren) =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:"absolute", inset:0}}>{children}</svg>;

function Fome() {
  const recorte=React.useId();
  return <>
    <Chiqueiro hora="dia"/>
    <Elenco>
      {/* O rapaz dobra as pernas diante do cocho; a mão continua livre acima das vagens. */}
      <defs><clipPath id={recorte}><path d="M200 1190h330v405h-174l-25 44h-85Z"/></clipPath></defs>
      <ellipse cx={391} cy={1733} rx={87} ry={9} fill="#765942" opacity={.3}/>
      <g stroke={CONTORNO} strokeLinejoin="round" strokeLinecap="round">
        <path d="M470 1644q10 34 5 48l-45 30m-55-83q10 32 4 46l-37 36" fill="none" strokeWidth={9}/>
        {[[331,1729],[419,1729]].map(([x,y])=><g key={x} transform={`translate(${x} ${y}) rotate(-6)`}>
          <path d="M-19 1q2-10 18-12l16-3 6 15q-17 9-40 5Z" strokeWidth={4} fill={FICHAS.filho_trapos.pele}/>
          <path d="M-18 5q22 3 38-4m-15-12 7 12" fill="none" stroke="#76563D" strokeWidth={4}/>
        </g>)}
        <path d="M337 1593q30-17 57-11l54 5 40 6q16 35 3 61-13 24-56 20l-38-9-15-18-16 5-11-11-15 3-8-25Z"
          fill="#BEA481" strokeWidth={6}/>
        <path d="M341 1618l22 12 14-6 8 9 17 5-8 13-12-4-16 5-11-11-15 3Z" fill="#A18A69" strokeWidth={3.5}/>
        <path d="M380 1599q18 17 22 39m10 10q18 8 40 5" fill="none" stroke="#8A7159" strokeWidth={3.3}/>
        <path d="M447 1613l20-5 6 20-21 6Z" fill="#9C8365" stroke="#806951" strokeWidth={2.6}/>
        <path d="M448 1618l6-2m12 7 5-2" stroke="#DDC49C" strokeWidth={2.7}/>
      </g>
      <g clipPath={`url(#${recorte})`}>
        <g transform="translate(411 0) scale(.87 1) translate(-411 0)">
          <Personagem quem="filho_trapos" pose="sentado" x={411} y={1692} alt={495} expr="preocupada"
            olhar={-.9} olharY={.94} maoE={[12,351]} maoD={[122,307]}/>
        </g>
      </g>
    </Elenco>
  </>;
}

function Volta() {
  return <>
    <CasaDoPai hora="dia"/>
    <Elenco>
      <Personagem quem="pai_prodigo" x={450} y={1635} alt={548} expr="sereno" olhar={.96} olharY={.18}
        maoD={[258,197]} maoE={[91,211]}/>
      <g transform="translate(780 0) scale(.87 1) translate(-780 0)">
        <Personagem quem="filho_trapos" x={780} y={1707} alt={528} expr="preocupada" olhar={-.95}
          olharY={-.32} maoE={[106,195]} maoD={[123,226]}/>
      </g>
    </Elenco>
  </>;
}

function Festa() {
  return <>
    <CasaDoPai hora="noite" festa/>
    <Elenco>
      <Personagem quem="pai_prodigo" x={363} y={1654} alt={553} expr="sereno" olhar={.85}
        maoD={[235,185]} maoE={[79,223]} tinta={[.96,.88,.82]}/>
      <Personagem quem="filho_prodigo" x={584} y={1681} alt={545} expr="sereno" olhar={-.75}
        maoE={[100,199]} tinta={[.96,.89,.87]}/>
    </Elenco>
  </>;
}

const itens=[Fome,Volta,Festa];
export const N_VITRINE_PRODIGO=itens.length;
export const VitrineProdigo: React.FC = () => {
  const Item=itens[useCurrentFrame()];
  return <AbsoluteFill><Item/></AbsoluteFill>;
};
