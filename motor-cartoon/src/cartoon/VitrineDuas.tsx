import React from "react";
import { useCurrentFrame } from "remotion";
import { EstradaDeserto, Hospedaria, MonteMoria } from "./Cenarios19";
import { Personagem } from "./Personagem";

// Pés recolhidos e dobra do joelho dão perfil à pose ajoelhada, vista de frente no motor.
function Ajoelhado({x,y,alt,quem,...gesto}: React.ComponentProps<typeof Personagem>) {
  const ferido=quem==="homem_ferido";
  const local=`translate(${x} ${y}) scale(${(ferido?-1:1)*alt/420} ${alt/420})`;
  return <g>
    <g transform={local} stroke="#1D1626" strokeWidth={4} strokeLinejoin="round">
      <path d="M39-28q28 0 44-7l13-12q5-5 9 1l-2 19q-7 14-31 17l-36 3Z" fill={ferido?"#B38164":"#A87250"}/>
      {!ferido && <path d="M84-32l15 7m7-18-5 19" fill="none" stroke="#694D3B" strokeWidth={4}/>}
      <path d="M21-51q29-5 51 12l14 18q-7 15-46 17L17-10Z" fill={ferido?"#C9C1B3":"#BA8A47"}/>
    </g>
    <Personagem {...gesto} quem={quem} x={x} y={y} alt={alt} pose="ajoelhado"/>
    <g transform={local} strokeLinejoin="round" strokeLinecap="round">
      <path d="M13-54q-37-14-68-19-25-3-36 19-15 36 11 46 24 8 62 1l45-9"
        fill={ferido?"#D7D2C6":"#C99A4F"} stroke="#1D1626" strokeWidth={4}/>
      <path d="M-84-27q2 16 18 15l40-2-7-6q-28 5-51-7Z" fill={ferido?"#BBB4A6":"#AD813F"}/>
      <path d="M-64-62q23 0 49 13m-41-3 17 6" stroke={ferido?"#B2A896":"#AC8040"} strokeWidth={3} fill="none"/>
    </g>
  </g>;
}

const quadros = [
  <>
    <MonteMoria hora="manha" subida/>
    <Personagem quem="abraao" x={380} y={1650} alt={585} olhar={.9} olharY={-.23}
      maoD={[185,225]} maoE={[59,252]}/>
    <Personagem quem="isaque" x={640} y={1518} alt={444} olhar={-.9} olharY={.14}/>
  </>,
  <>
    <MonteMoria hora="dia" altar carneiro/>
    <Personagem quem="abraao" x={420} y={1648} alt={600} expr="surpresa" olhar={-.95} olharY={.72}
      maoE={[69,198]} maoD={[143,200]}/>
  </>,
  <>
    <EstradaDeserto hora="dia"/>
    <Ajoelhado quem="homem_ferido" x={460} y={1716} alt={547} expr="preocupada"
      olhar={.84} olharY={-.82} maoE={[86,308]} maoD={[102,274]}/>
    <Personagem quem="ladrao" x={800} y={1605} alt={562} expr="alerta" olhar={-.95} olharY={.53}
      maoE={[43,233]} maoD={[177,244]}/>
  </>,
  <>
    <EstradaDeserto hora="tarde" jumento/>
    <Ajoelhado quem="homem_ferido" x={300} y={1711} alt={513} expr="preocupada"
      olhar={.86} maoD={[174,271]} maoE={[99,286]}/>
    <Ajoelhado quem="samaritano" x={523} y={1724} alt={560} olhar={-.93} olharY={.32}
      maoE={[7,242]} maoD={[68,296]}/>
  </>,
  <>
    <Hospedaria hora="noite"/>
    <Personagem quem="comerciante" x={760} y={1618} alt={515} olhar={-.9} olharY={.14}
      maoE={[0,245]} maoD={[142,242]} tinta={[1,.92,.83]}/>
    <Personagem quem="samaritano" x={452} y={1687} alt={557} olhar={.91} olharY={-.38}
      maoD={[234,206]} maoE={[79,262]} tinta={[.96,.87,.82]}/>
    <g stroke="#6D534A" strokeWidth={2.5} fill="#D8C7A5">
      <ellipse cx={602} cy={1407} rx={10} ry={4}/><ellipse cx={606} cy={1402} rx={9} ry={4}/>
    </g>
  </>,
];

export const N_VITRINE_DUAS = quadros.length;
export const VitrineDuas: React.FC = () =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">{quadros[useCurrentFrame()]}</svg>;
