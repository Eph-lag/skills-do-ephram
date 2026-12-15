// Jericó, Lucas 19. Os pontos de apoio estão em pixels do quadro do motor.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, H, Halo, Palmeira, Reboco, W } from "./Cenarios";

const serie = (n: number) => Array.from({ length: n }, (_, i) => i);
const pos = (x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${s})`;
const Quadro = ({ children }: React.PropsWithChildren) =>
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}
    strokeLinecap="round" strokeLinejoin="round">{children}</svg>;

const luzes: Record<string, { alto: string; baixo: string; sol: string; x: number; y: number }> = {
  dia: { alto: "#75B8D0", baixo: "#F8E4BB", sol: "#FFF3C4", x: 408, y: 318 },
  manha: { alto: "#9ABACC", baixo: "#FFDEAA", sol: "#FFF2C0", x: 346, y: 695 },
  tarde: { alto: "#9696B2", baixo: "#F7BE8A", sol: "#FFE3A0", x: 576, y: 687 },
};

function Oasis({ hora }: { hora: string }) {
  const id = React.useId(), f = useCurrentFrame();
  const { alto, baixo, sol, x, y } = luzes[hora] ?? luzes.dia;
  return <g>
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor={alto}/><stop offset="1" stopColor={baixo}/></linearGradient></defs>
    <rect width={W} height={H} fill={baixo}/>
    <rect width={W} height={1090} fill={`url(#${id})`}/>
    <Halo id={id+"sol"} x={x} y={y} r={176} cor={sol} op={.8}/><circle cx={x} cy={y} r={49} fill={sol}/>
    <g fill={sol} opacity=".5" transform={pos(12*Math.sin(f/104),0)}>
      <path d="M-40 239q79-32 160-25 56-26 115-12l-56 11 129-2-82 13-112 1-71 16Z M573 401q88-28 155-22 36-15 99-8l-48 10 118 2-86 12-133-2Z"/>
      <path d="M232 498l112-16 84 5-68 5-64 9Z"/>
    </g>
    <path d="M0 922l142-110 71 17 174-131 72 23 59-40 106 82 73-20 84 49 112-74 55 18 132-87v546H0Z" fill="#BB9C91"/>
    <path d="M94 894l121-67 172-129 71 24-64-2-70 66-71 27-39 42Z M472 747l48-64 102 81-66-25-32-31Z" fill="#D9B6A0"/>
    <path d="M0 968q129-84 265-81l105-63 91 12 108-51 104 42 100-21 132 39 175-78v460H0Z" fill="#C7AE8B"/>
    {serie(13).map(i => <Palmeira key={i} x={i*92-22} y={1055+13*Math.sin(i)} s={.36+.09*Math.sin(i*7)} cor="#949877"/>)}
    <path d="M0 1002l109-20 144 11 167-29 115 9 118-17 172 27 141-16 114 7v291H0Z" fill="#D9BD91"/>
  </g>;
}

function Chao({ hora }: { hora: string }) {
  return <g>
    <path d="M0 1186q330-24 533-47 228 16 547 33v748H0Z" fill={hora === "tarde" ? "#DDB28A" : "#E4C396"}/>
    <path d="M0 1222l437-71 174-9-251 59-360 110Z M1080 1245l-344-79-99-12 258 94 185 87Z" fill="#C79E77"/>
    <path d="M0 1422q160-23 341-76l-136 61-205 51Z M849 1517l231-45v-19Z" fill="#ECD0A3"/>
    <g opacity=".22"><Reboco x={0} y={1460} w={W} h={490} n={39} seed={196} claro="#FAE2B5" escuro="#B68D69"/></g>
    <g fill="none" stroke="#B18C68" strokeWidth={4}>
      <path d="M-20 1787l65-19 61 2 29-13 m-63 15 27 8 M863 1835l56-22 67-1 57-32 m-81 33 24 10"/>
    </g>
    {[[83,1618,1],[195,1864,1.25],[977,1556,.7],[677,1797,.5],[283,1478,.51],[867,1391,.43]].map(([x,y,s]) =>
      <path key={x} transform={pos(x,y,s)} d="M-15 0l9-6 11 1 9 5-18 2Z m35 4 6-3 7 2-6 2Z" fill="#B8916B"/>)}
  </g>;
}

function Poeira() {
  const f = useCurrentFrame();
  return <g fill="#FFF2BB">{serie(42).map(i => <ellipse key={i}
    cx={(i*317+f*(.27+i%4*.08))%1110-15} cy={741+(i*113)%701+13*Math.sin(f/54+i)}
    rx={1.6+i%3} ry={1.1+i%2} opacity={.29+.21*Math.sin(f/40+i)}/>)}</g>;
}

// Uma folha de tamareira é formada por folíolos ao longo da mesma nervura curva.
function Tamareira({ x, y, s, espelho = false }: { x: number; y: number; s: number; espelho?: boolean }) {
  const f = useCurrentFrame();
  return <g transform={`${pos(x,y,s)} scale(${espelho ? -1 : 1} 1)`}>
    <path d="M-30 0Q15-200 14-426q0-124 43-265l24 10Q49-526 54-411 64-153 19 0Z" fill="#9A7753" stroke="#4E4538" strokeWidth={6}/>
    <path d="M-25-4Q23-223 21-417q-2-139 40-266l7 1Q31-499 35-412 39-192-3-2Z" fill="#C8A171"/>
    {serie(14).map(i => {
      const t=i/14, px=23*(1-t)*t*3+51*t*t;
      return <path key={i} transform={pos(px,-28-646*t,1-t*.36)} d="M-17-12l17 11 20-8-8 12-13 4-16-9Z" fill="#745D45"/>;
    })}
    <g transform={pos(71,-679)}>
      {[[-1,21,1],[-1,-10,1.05],[-1,-39,.9],[-1,-67,.73],[1,-62,.78],[1,-36,1],[1,-7,1.08],[1,23,.95]].map(([lado,a,tamanho],i) =>
        <g key={i} transform={`scale(${lado} 1) rotate(${a+2.2*Math.sin(f/45+i*.9)}) scale(${tamanho})`}>
        <path d="M-3 3Q106-124 228 5Q110-108 3 6Z" fill="#526744"/>
        {serie(12).map(j => {
          const t=(j+.6)/12, xx=228*t, yy=5-229*t*(1-t);
          const len=15+48*Math.sin(Math.PI*t);
          return <path key={j} transform={pos(xx,yy)} d={`M-3 3q9 -20 37 ${-len*.72}Q20 -7 4 4q20 3 33 ${len}Q12 26-3 3Z`}
            fill={j%3===0 ? "#81924F" : i%2 ? "#5D794A" : "#75894F"}/>;
        })}
      </g>)}
      <path d="M-5 0q-29 18-32 54m37-51q20 11 21 38" fill="none" stroke="#8F723E" strokeWidth={6}/>
      {[[-38,53],[19,42]].map(([a,b]) => <g key={a} transform={pos(a,b)}>{serie(11).map(i =>
        <ellipse key={i} cx={Math.sin(i*2)*11} cy={i*3.3} rx={6} ry={10} fill={i%2 ? "#AE743F" : "#86533B"}/>)}</g>)}
    </g>
  </g>;
}

function Fachada({ x, y, s, adobe = false }: { x: number; y: number; s: number; adobe?: boolean }) {
  const parede=adobe ? "#D5A278" : "#E4C7A0", sombra=adobe ? "#AE795C" : "#BE9B7E";
  return <g transform={pos(x,y,s)} stroke="#70574B" strokeWidth={4}>
    <path d="M0-365l165-14 109 46v319L159 0 0-4Z" fill={parede}/>
    <path d="M164-373l110 41v318L159 0Z" fill={sombra}/>
    <path d="M-7-391l174-15 114 44v32l-116-38-172 15Z" fill={parede}/>
    <path d="M-8-358l173-14 115 41v13l-115-38L-8-342Z" fill="#916E58" stroke="none"/>
    <path d="M29-8v-156q26-29 59-4V-5Z" fill="#705448"/>
    <path d="M37-7v-149q17-12 37-8v157Z" fill="#8A6950" strokeWidth={3}/>
    <path d="M49-151V-9m14-146V-8 M29-173l64-4v13l-64 4Z" fill="#C19770" stroke="#695042" strokeWidth={3}/>
    <path d="M109-264l32-2v52l-32 3Z M198-263l36 13v46l-36-12Z" fill="#655045"/>
    <path d="M106-210l39-4v8l-39 4Z" fill="#E5CAA1"/>
    <path d="M6-91l29-1m-14-3v-15l31-2m43-84 37-2 1-17m61 92 23 7 1 16 32 10" fill="none" stroke={sombra} strokeWidth={3}/>
    {[4,39,73,108,142].map(i => <path key={i} d={`M${i} ${-342-i*.08}l8-1 1 13-8 1Z`} fill="#705447" strokeWidth={2}/>)}
  </g>;
}

function Toldo({ x, y, s, verde = false }: { x: number; y: number; s: number; verde?: boolean }) {
  const f=useCurrentFrame(), onda=3.4*Math.sin(f/29);
  const cores=verde ? ["#487C78","#E8CAA0"] : ["#AD584A","#F0CB98"];
  return <g transform={pos(x,y,s)} strokeLinejoin="round">
    <path d="M-45-5L359 23 500 178Q255 185-45 130Z" fill={cores[0]} stroke={CT} strokeWidth={6}/>
    {serie(8).map(i => {
      const a=-45+i*50.5,b=-45+i*68, topo=i*3.5-5, frente=130+i*6+onda;
      return <g key={i}>
        <path d={`M${a} ${topo}l50.5 3.5Q${b+48} ${frente-31} ${b+68} ${frente+6}l-68-6Q${b-6} ${frente-28} ${a} ${topo}Z`} fill={cores[i%2]}/>
        <path d={`M${b} ${frente}l68 6-1 17q-11 17-32 12-25-2-35-17Z`} fill={i%2 ? "#D6AE82" : verde ? "#386460" : "#8A4842"} stroke={CT} strokeWidth={3.5}/>
      </g>;
    })}
    <path d="M-44-5l405 28" stroke="#60493B" strokeWidth={9}/>
  </g>;
}

function Jarro({ x,y,s=1,cor="#B86D50" }: { x:number; y:number; s?:number; cor?:string }) {
  return <g transform={pos(x,y,s)} stroke={CT} strokeWidth={4.5}>
    <path d="M12-86q32-15 34 6 2 18-27 33l-5-8q21-11 22-24 0-9-18 1Z" fill={cor}/>
    <path d="M-13-100q11-5 29 0l-4 25q32 15 22 48Q26-4 12 0h-25q-22-15-25-41-2-23 27-35Z" fill={cor}/>
    <path d="M9-71q18 14 13 36Q19-14 2-4l11 2q29-13 24-47-2-13-17-22Z" fill="#804E41" stroke="none"/>
    <path d="M-22-53q-8 12-3 23" fill="none" stroke="#E7AC7B" strokeWidth={5}/>
    <ellipse cy={-100} rx={17} ry={5} fill="#804F40"/>
  </g>;
}

function Cesto({ x,y,s=1 }: { x:number; y:number; s?:number }) {
  return <g transform={pos(x,y,s)} stroke="#503A30" strokeWidth={4}>
    <path d="M-56-45q55-15 112 0L44-8q-39 17-86 1Z" fill="#BB9059"/>
    <path d="M-47-32q50 13 96 1m-91 12q40 10 85 0" fill="none" stroke="#8B633F"/>
    {[-35,-18,0,18,35].map(i=><path key={i} d={`M${i*1.24}-44l${-i*.26} 37`} fill="none" stroke="#DBB67A" strokeWidth={3}/>)}
    <ellipse cy={-45} rx={57} ry={11} fill="#8A643F"/>
  </g>;
}

function Banca() {
  return <g>
    <path d="M18 855v437m255-298v294" stroke={CT} strokeWidth={15}/><path d="M18 855v437m255-298v294" stroke="#866245" strokeWidth={8}/>
    <path d="M-18 1218l258 8 11 16-268-7Z M-5 1234l13 1v80H-5Z M218 1240l13 1-3 66h-12Z" fill="#9F704F" stroke={CT} strokeWidth={5}/>
    {[50,155].map((x,k)=><g key={x}><Cesto x={x} y={1226+k*4} s={.86}/>
      {serie(22).map(i=>{
        const cx=x+(i%8-3.4)*10.3+Math.floor(i/8)*2,cy=1186-Math.floor(i/8)*8+2*Math.sin(i*3)+k*4;
        return k ? <path key={i} transform={pos(cx,cy)} d="M-8 5q-3-6 3-12l3-5 3 2 1 4q11 7 6 12-6 5-16-1Z" fill={i%3 ? "#92646A" : "#9A9661"} stroke="#624A46" strokeWidth={1.8}/> :
          <ellipse key={i} cx={cx} cy={cy} rx={8} ry={5.5} transform={`rotate(-24 ${cx} ${cy})`} fill={i%3 ? "#AE7144" : "#CD8F56"} stroke="#694833" strokeWidth={1.8}/>;
      })}</g>)}
    <Jarro x={245} y={1226} s={.48}/>
    {[52,91].map((x,i)=><g key={x} transform={pos(x,978+i*6)}>
      <path d="M0-29q-2 28 4 49m-3-26-9 13" stroke="#866844" strokeWidth={3} fill="none"/>
      {serie(14).map(j=><ellipse key={j} cx={(j%4-1.5)*(9-j*.34)} cy={7+Math.floor(j/4)*8+3*Math.sin(j*3)}
        rx={4.8} ry={7} fill={j%3 ? "#AA663C" : "#D3934F"} stroke="#674432" strokeWidth={1.7}/>)}
    </g>)}<Toldo x={-18} y={869} s={.58}/>
  </g>;
}

function Folhagem({ x, y, s, fase }: { x:number; y:number; s:number; fase:number }) {
  const f=useCurrentFrame();
  return <g transform={`${pos(x,y,s)} rotate(${1.15*Math.sin(f/58+fase)})`}>
    <path d="M-148 22q-29-13-16-37-4-23 20-34 8-28 39-26 16-32 47-23 22-38 60-22 26-22 56-3 39-13 59 18 36-3 47 29 33 9 27 39 18 22-2 41-4 26-36 29-25 25-56 11-29 24-58 9-28 21-58 4-34 12-55-10-47 13-74-25Z"
      fill="#5E804E" stroke="#303E36" strokeWidth={5.5}/>
    <path d="M-163 2q24 24 51 6 29 20 55 3 30 16 57-7 29 9 52-11 32 11 52-15 42 4 61-25l17-9q12 20-1 38 7 33-36 46-24 24-57 11-27 23-57 9-26 19-56 5-35 11-57-11-52 12-81-30Z" fill="#436749"/>
    <path d="M-143-26q10-30 47-28 15-32 49-21 25-32 58-16 29-20 52-6 24-11 44 9-30-6-47 12-34-11-58 9-25-5-46 12-39-10-62 10-18-3-37 19Z" fill="#92A559"/>
    {serie(12).map(i => {
      const a=-124+(i*61)%239, b=-43+(i*37)%66;
      return <g key={i} transform={`${pos(a,b,.63+(i%3)*.16)} rotate(${(i*32)%77-39})`}>
        <path d="M0 2Q-17 5-22-11-8-14 0-2 3-17 16-19 20-5 0 2Z" fill={i%3 ? "#779354" : "#A6B66A"}/>
      </g>;
    })}
  </g>;
}

function Sicomoro() {
  return <g>
    <ellipse cx={848} cy={1753} rx={178} ry={27} fill="#715C49" opacity=".27"/>
    <path d="M694 1759Q778 1731 788 1638Q797 1562 819 1492Q851 1401 830 1329Q814 1252 850 1166Q878 1108 894 1033Q931 872 917 777L904 698Q831 638 767 606L626 548 548 481 638 532 765 563 882 615 862 526 775 441 700 398 650 344 730 389 818 429 874 480 861 391 883 326 888 419 938 507 969 631 1029 549 1083 411 1079 507 1059 577 1124 543 1171 482 1145 560 1073 622 1001 741 981 915 1040 844 1093 743 1092 801 1058 875 983 989Q972 1100 930 1195Q900 1266 920 1345Q944 1447 901 1546Q853 1660 889 1706Q908 1736 972 1755Q919 1754 878 1734Q862 1746 848 1758L832 1749Q811 1768 782 1771L791 1748Q746 1764 694 1759Z"
      fill="#9E7956" stroke={CT} strokeWidth={8}/>
    <path d="M716 1754q82-53 84-112 7-73 37-163 27-86 7-160-15-65 13-133 42-94 55-169 29-135 17-213l-12-107-105-83 95 58 32 14 6 117q18 134-24 248-44 126-50 194-2 64 9 103 13 64-22 145-53 122-38 192l-38 51 11-47Z" fill="#C39A6E"/>
    <path d="M842 1748q-23-79 20-169 65-139 34-234-13-57 9-127 8-36 26-61-23 84-10 145 31 114-25 241-54 117-18 163l45 37-58-24Z" fill="#735A46"/>
    <path d="M961 895q-11-127 7-179l59-100-48 117Z M908 616l-44-96 63 92 23 70Z" fill="#705744"/>
    {/* O apoio material é horizontal no trecho pisável. A ponta volta a ramificar à esquerda. */}
    <path d="M895 1010H641q-24-1-40-17l-33-44-15-9q8 27 26 59-38-5-72-25 25 34 80 52 32 33 72 36 107 4 161 29 33 15 36 58 39-50 58-103l14-56Z"
      fill="#A7835E" stroke={CT} strokeWidth={7}/>
    <path d="M634 1015h251l-36 18q-83-13-165-9-25 0-50-9Z" fill="#D4AB79"/>
    <path d="M615 1041q100 13 171 12 79 3 94 42l-22 39q-5-38-49-51-67-20-138-24Z" fill="#7F6049"/>
    <g fill="none" stroke="#765B45" strokeWidth={4.5}>
      <path d="M813 1705q2-79 34-151m12-32q26-58 19-96 M855 1378q-17-83 7-131 M942 949q13-83 3-153 M635 1034q74 6 107 4m23 0q42-1 65 5"/>
      <path d="M864 1292q-9-28 3-56 18-34 11-55-15 32-24 46-19 33 10 65Z"/>
    </g>
    {[[594,1006,.7],[874,1110,.86],[931,775,.65],[816,1602,.57]].map(([x,y,s])=><g key={x} transform={pos(x,y,s)}>
      <path d="M0 0q2 15-14 29m12-18 12 11" fill="none" stroke="#594833" strokeWidth={4}/>
      {[[-15,30],[-3,21],[12,26]].map(([a,b],i)=><g key={a}><path transform={pos(a,b)} d="M-4-8l5-4 2 6q10 4 8 13-2 12-14 10-11-3-8-14Z" fill={i%2 ? "#BC8055" : "#A07155"} stroke="#674C3C" strokeWidth={2.5}/><circle cx={a} cy={b+12} r={2} fill="#6F4B3D"/></g>)}
    </g>)}
    <g transform="translate(567 969)" stroke="#415639" strokeWidth={3}>
      <path d="M0 0q-16-27-47-37m23 12-1-32" fill="none"/>
      <path d="M-40-34q-29 2-41-21 30-8 41 21Z M-25-28q-25-17-17-44 22 5 17 44Z M-11-15q2-29 25-40 7 26-25 40Z" fill="#78914F"/>
    </g>
    {[[760,303,1.24],[995,270,1.41],[539,445,1.12],[672,489,.96],[850,426,1.2],[1042,525,1.3],[1131,694,.97],[488,514,.68],[740,565,.70]].map(([x,y,s],i)=>
      <Folhagem key={i} x={x} y={y} s={s} fase={i}/>)}
  </g>;
}

export const RuaJerico: React.FC<{ hora?: string; arvore?: boolean }> = ({ hora="dia", arvore=true }) =>
  <Quadro>
    <Oasis hora={hora}/><Chao hora={hora}/>
    <Fachada x={430} y={1154} s={.40}/><Fachada x={537} y={1151} s={.50} adobe/>
    <Fachada x={672} y={1173} s={.59}/><Fachada x={307} y={1176} s={.59} adobe/>
    <Tamareira x={324} y={1179} s={.78}/><Tamareira x={876} y={1200} s={.86} espelho/>
    <Fachada x={189} y={1206} s={.77}/><Fachada x={784} y={1221} s={.9}/>
    <Tamareira x={-46} y={1274} s={1.45}/>
    <Fachada x={-140} y={1291} s={1.39} adobe/><Fachada x={987} y={1280} s={1.36} adobe/>
    <g stroke="#866D58" strokeWidth={3.5}>
      <path d="M222 1287v-20h21v-21h21v-21h21v-21h21v-21h21v-21h23v102Z" fill="#DFC49D"/>
      <path d="M228 1271h19m0-20h20m0-21h20m0-21h20m0-22h20" fill="none"/>
      <path d="M220 1289l131-124 12 3v100l-126 26Z" fill="#BE9A79"/>
    </g>
    <g transform="translate(995 0) scale(-1 1)"><Toldo x={-16} y={974} s={.46} verde/></g>
    <Banca/><Poeira/>{arvore && <Sicomoro/>}
  </Quadro>;

function Portao() {
  // Aduelas radiais circundam o vão real; o oásis aparece através da porta.
  const cx=720, cy=965, interno=173, externo=237;
  const ponto=(raio:number,a:number) => `${cx+raio*Math.cos(a)} ${cy-raio*Math.sin(a)}`;
  return <g>
    <path d="M-10 576l549-39 550 27v717l-196-44V965a173 173 0 0 0-346 0v239l-557 70Z" fill="#DFC49D" stroke="#715B4E" strokeWidth={5}/>
    <path d="M-10 611l550-37 549 27v28l-549-29-550 41Z" fill="#B69A7D"/>
    <path d="M-9 554l547-38 550 24v28l-549-25-548 38Z" fill="#F2DAB3" stroke="#826854" strokeWidth={4}/>
    <g fill="none" stroke="#B89B7C" strokeWidth={4}>
      <path d="M29 744l156-10 3-57 143-9m-34 2 3 48 102-6m20-68 111-6 2 55 105 4m-52-2-2 37 M823 652l111 4 1 46 156 8m-65-8v48M973 951l117 4m-82-5v-44l79 1 M361 1003l124-9 1-54 24-3m-91 58v48l-95 8"/>
    </g>
    <path d="M547 964a173 173 0 0 1 346 0v273l-36-7V966q-1-142-142-142-113 1-149 118Z" fill="#9D7F67" stroke="#846D5D" strokeWidth={4}/>
    {[0,1].map(k=><g key={k}>{serie(5).map(i=><path key={i} d={k
      ? `M893 ${966+i*55}l63 2v54l-63-3Z` : `M484 ${968+i*49}l63-3v49l-63 4Z`} fill={i%2 ? "#D9BB94" : "#E9CFAB"} stroke="#8F755E" strokeWidth={3.5}/>)}</g>)}
    {serie(13).map(i=>{
      const a=Math.PI*i/13,b=Math.PI*(i+1)/13,r=externo+(i===6 ? 18 : i%3===0 ? 3 : 0);
      return <path key={i} d={`M${ponto(interno,a)} A${interno} ${interno} 0 0 0 ${ponto(interno,b)} L${ponto(r,b)} A${r} ${r} 0 0 1 ${ponto(r,a)}Z`}
        fill={["#ECD2A9","#D8B995","#E4C7A0"][i%3]} stroke="#806856" strokeWidth={4}/>;
    })}
    <path d="M478 962h74v15h-74Z M889 962h75v15h-75Z" fill="#F1D6AC" stroke="#806856" strokeWidth={4}/>
    <path d="M988 459l98-15v840l-98-17Z" fill="#C8A782" stroke="#846951" strokeWidth={4}/>
    <path d="M974 452l114-18v29l-114 18Z" fill="#E7C9A1" stroke="#846951" strokeWidth={4}/>
  </g>;
}

function Saco({x,y,s=1}: {x:number; y:number; s?:number}) {
  return <g transform={pos(x,y,s)} stroke={CT} strokeWidth={4.5}>
    <path d="M-18-81l-10-17 15 3 10-8 10 6 15-4-9 23q6 10 20 24 21 23 14 40-5 17-45 17-42 1-49-12-8-20 12-44Z" fill="#AF8D62"/>
    <path d="M9-74q35 43 13 58-10 9-40 11 48 7 61-9 12-18-13-43Z" fill="#896B50" stroke="none"/>
    <path d="M-18-79l32-3m-30 7 28-3m-17 9-11 20m21-21 8 18" fill="none" stroke="#634F3D" strokeWidth={4}/>
  </g>;
}

function Balanca() {
  return <g transform="translate(202 1493)" stroke={CT} strokeWidth={4} fill="#BC9358">
    <path d="M-28 0q2-9 22-11l2-123h9l3 123Q25-9 29 0Z"/><circle cy={-140} r={8}/>
    <path d="M-70-125l67-15 7-1 65 1v7l-65 1-72 15Z" fill="#CEA86A"/>
    {[[-63,-119],[63,-133]].map(([x,y])=><g key={x} transform={pos(x,y)}>
      <path d="M0 0l-25 55m25-55 25 55M0 0v53" fill="none" stroke="#63513D" strokeWidth={2.8}/>
      <path d="M-27 54q26 4 54 0-7 25-28 21-16-2-26-21Z"/><path d="M-17 60l17 5" stroke="#F1CA80"/>
    </g>)}
  </g>;
}

function Pilha({ x,y,n,prata }: { x:number; y:number; n:number; prata?:boolean }) {
  return <g transform={pos(x,y)} stroke="#4E4541" strokeWidth={2.4}>
    {serie(n).map(i=><g key={i} transform={pos(i%2*2,-i*5)}>
      <path d="M-18-4q17-7 36 0v5q-17 9-36 0Z" fill={prata ? "#989C97" : "#AB7147"}/>
      <ellipse cy={-4} rx={18} ry={5} fill={prata ? "#DFDFCD" : "#D79E62"}/>
    </g>)}
    <path d={`M-7 ${-n*5+1}l6-2 6 2-5 1Z`} fill={prata ? "#9DA098" : "#A66E47"} stroke="none"/>
  </g>;
}

export function MesaCobranca({ moedas=true }: { moedas?:boolean }) {
  return <g strokeLinejoin="round">
    <ellipse cx={331} cy={1667} rx={224} ry={21} fill="#765845" opacity=".22"/>
    <g stroke={CT} strokeWidth={6}>
      <path d="M167 1503h22l-4 118h-18Z M468 1505h20v117h-21Z" fill="#78533D"/>
      <path d="M146 1526h25l-4 139h-24Z M478 1526h24l4 139h-24Z" fill="#A2734E"/>
      <path d="M151 1553l353-1-3-24-350-4Z" fill="#80593F"/>
      <path d="M144 1487h352l24 24H120Z" fill="#C79C6A"/>
      <path d="M120 1511h400v20H120Z" fill="#A77950"/>
    </g>
    <path d="M161 1496h312m-339 24h92m143 0h104" stroke="#805B40" strokeWidth={3}/>
    <Balanca/><Saco x={456} y={1496} s={.62}/>
    <g transform="translate(302 1499) rotate(-5)" stroke="#634A36" strokeWidth={3}>
      <path d="M-24-15l58-2 14 15-60 3Z" fill="#E6C79A"/><path d="M-22-18q5-4 8 3l14 15q-4 9-12 0l-12-14Z" fill="#C9A879"/>
      <path d="M0-10l23-1m-19 5 22-1" stroke="#967357" strokeWidth={2}/>
    </g>
    {moedas && <><Pilha x={385} y={1497} n={5} prata/><Pilha x={414} y={1504} n={3}/><Pilha x={358} y={1505} n={2} prata/></>}
  </g>;
}

export const Coletoria: React.FC<{ hora?: string; moedas?: boolean }> = ({ hora="dia", moedas=true }) =>
  <Quadro>
    <Oasis hora={hora}/><Chao hora={hora}/>
    <path d="M512 1200q103-63 207-81 105-24 56-45l-57-23q74 10 94 24 54 37-53 65-76 18-103 64Z" fill="#EFD3A3"/>
    <Fachada x={775} y={1105} s={.29} adobe/><Fachada x={847} y={1117} s={.36}/>
    <Tamareira x={1016} y={1168} s={1.34} espelho/><Tamareira x={595} y={1124} s={.46}/>
    <Portao/>
    <path d="M0 1093l400-66-47-190L0 778Z" fill="#967863" opacity=".28"/>
    <g transform="translate(60 1048) skewY(-4)" stroke="#836751" strokeWidth={4}>
      <path d="M0 0h127v124H0Z" fill="#9C7B60"/><path d="M8 10h108v106H8Z" fill="#74604F"/>
      <Jarro x={34} y={112} s={.55} cor="#BA8561"/><Jarro x={87} y={112} s={.72} cor="#9C7058"/>
      <path d="M-5 117h136v13H-5Z" fill="#D5B185"/>
    </g>
    <path d="M23 766v851m547-741 6 611" stroke={CT} strokeWidth={16}/>
    <path d="M23 766v851m547-741 6 611" stroke="#98704D" strokeWidth={9}/>
    <path d="M574 890l-70 86m-482-111 67 71" stroke="#71513F" strokeWidth={10}/>
    <Toldo x={-31} y={648} s={1.21} verde/>
    <Saco x={38} y={1574} s={1.16}/><Cesto x={47} y={1652} s={1.27}/>
    <Saco x={1038} y={1463} s={1.42}/><Cesto x={976} y={1496} s={.95}/><Jarro x={1067} y={1510} s={.86}/>
    <Poeira/><MesaCobranca moedas={moedas}/>
  </Quadro>;

function Coluna({ x, y, s }: { x:number; y:number; s:number }) {
  return <g transform={pos(x,y,s)} stroke="#624F48" strokeWidth={4.5}>
    <path d="M-45-18l11-29 8-691h50l11 691 13 29Z" fill="#EBD7AE"/>
    <path d="M11-733l17 1 8 686-19 4Z" fill="#C7A78B" stroke="none"/>
    <path d="M-19-714l-6 647m21-653-1 650" stroke="#F9E9C7" fill="none" strokeWidth={5}/>
    <path d="M-47-18h96V0h-96Z M-40-39h81l7 15h-95Z M-60-776H59v18H-60Z" fill="#D2B391"/>
    <path d="M-49-756h98q-6 20-19 26h-61q-13-8-18-26Z" fill="#F2DFB8"/>
    <path d="M-32-734h65v11h-65Z M-34-53h69v11h-69Z" fill="#B89976"/>
  </g>;
}

function Planta({ x, y, s }: { x:number; y:number; s:number }) {
  const f=useCurrentFrame();
  return <g transform={pos(x,y,s)}>
    <g transform={`translate(0 -100) rotate(${1.9*Math.sin(f/56+x)})`}>
      {[-55,-27,6,33,58].map((a,i)=><g key={a} transform={`rotate(${a}) scale(${.78+.19*(i%2)})`}>
        <path d="M0 2Q-10-71 8-174" fill="none" stroke="#596A43" strokeWidth={5}/>
        {serie(5).map(j=><path key={j} transform={pos(j*.9,-25-j*29,.93-j*.09)} d="M0 4q-31-4-35-39 26 0 35 32 11-35 36-42-3 33-36 49Z" fill={i%2 ? "#677E4D" : "#849353"} stroke="#4A6241" strokeWidth={2.5}/>)}
      </g>)}
    </g>
    <path d="M-47-108h94l-7 55Q31-15 16-5l4 7h-41l4-9q-28-27-30-59Z" fill="#B77352" stroke={CT} strokeWidth={5}/>
    <path d="M15-9q23-43 18-93h12q2 63-28 92Z" fill="#92543F"/>
    <path d="M-46-87q45 12 91 0m-86 17q43 10 83 0" fill="none" stroke="#E0B47C" strokeWidth={5}/>
    <path d="M-50-114q51-9 101 0v11q-48 10-101-1Z" fill="#CF956C" stroke={CT} strokeWidth={4}/>
  </g>;
}

function Lamparina({x,y,s}: {x:number; y:number; s:number}) {
  const f=useCurrentFrame(), id=React.useId(), vento=Math.sin(f/6+x);
  return <g transform={pos(x,y,s)}>
    <path d="M-41-148q40 0 41 25v31m-1-2-24 66m24-66 26 68" fill="none" stroke="#684E3F" strokeWidth={4}/>
    <circle cy={-95} r={6} fill="none" stroke="#6F5641" strokeWidth={3}/>
    <Halo id={id} x={36} y={-44} r={95} cor="#FFD269" op={.71+.08*vento}/>
    <path d={`M32-27Q18-40 34-52q7-7 ${3+vento*4}-22 23 27 6 47Z`} fill="#F5A145" stroke="#B77538" strokeWidth={2.2}/>
    <path d="M35-27q-9-10 3-24 8 15 3 24Z" fill="#FFF3AB"/>
    <path d="M-37-32q17-15 42-7l18 5 17-5 9 7-14 9Q17-1-6-1q-26-2-31-31Z" fill="#B77A49" stroke={CT} strokeWidth={4.5}/>
    <path d="M-25-29q14-7 30-2m22-1 10-2" stroke="#EAC181" strokeWidth={4} fill="none"/>
  </g>;
}

function Tapete() {
  // O motivo é tecido no plano do tapete e cresce em direção à câmera.
  const p=(u:number,v:number) => `${255-210*v+(480+420*v)*u} ${1491+393*v}`;
  const losango=(u:number,v:number,w:number,h:number) =>
    `M${p(u-w,v)}L${p(u,v-h)} ${p(u+w,v)} ${p(u,v+h)}Z`;
  return <g>
    {serie(46).map(i=><path key={i} d={`M${p(i/45,1)}l${-5+i*.2} ${12+(i%3)*2}m0 -10 2 10`} stroke="#AD8359" strokeWidth={4}/>)}
    <path d={`M${p(0,0)}L${p(1,0)} ${p(1,1)} ${p(0,1)}Z`} fill="#A35B53" stroke="#754C45" strokeWidth={5}/>
    {[.024,.087].map((b,i)=><path key={b} d={`M${p(b,b)}L${p(1-b,b)} ${p(1-b,1-b)} ${p(b,1-b)}Z`}
      fill={i ? "#AC6558" : "none"} stroke={i ? "#D3AB78" : "#DDB986"} strokeWidth={i ? 4 : 6}/>)}
    {[.14,.50,.86].map(u=><g key={u}>{[.25,.5,.75].map(v=><path key={v} d={losango(u,v,.028,.05)} fill="#D4A477"/>)}</g>)}
    {[.32,.68].map(u=><g key={u}><path d={losango(u,.5,.145,.31)} fill="#704F53" stroke="#DFB489" strokeWidth={4}/>
      <path d={losango(u,.5,.107,.234)} fill="#AA735C" stroke="#CA9B73" strokeWidth={3}/>
      <path d={losango(u,.5,.053,.113)} fill="#E1BC8C"/></g>)}
    {serie(22).map(i=><path key={i} d={losango(.05+i*.043,.95,.013,.016)} fill="#D9B083"/>)}
  </g>;
}

function Banquete() {
  return <g>
    <ellipse cx={230} cy={1424} rx={265} ry={14} fill="#866B5B" opacity=".26"/>
    <path d="M-24 1376h520v15H-24Z M25 1386h22l-3 40H26Z M444 1386h23l4 40h-23Z" fill="#8A6249" stroke={CT} strokeWidth={5}/>
    <path d="M0 1350l452-1 44 26-533 4Z" fill="#D7AE7B" stroke={CT} strokeWidth={5}/>
    <path d="M83 1351h119l13 24v30q-59 6-124 1v-28Z" fill="#697F7C" stroke="#465757" strokeWidth={3}/>
    <path d="M94 1398q65 5 119-1" fill="none" stroke="#DBBA80" strokeWidth={4}/>
    <Jarro x={65} y={1358} s={1.02} cor="#9D5547"/><Jarro x={112} y={1360} s={.64} cor="#CD986F"/>
    <g transform="translate(211 1357)" stroke="#72553D" strokeWidth={3}>
      <ellipse cy={2} rx={61} ry={11} fill="#B58655"/>
      {[[-21,-5,-12],[16,-11,7],[7,0,3]].map(([x,y,a])=><g key={a} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path d="M-27 0q3-15 25-17 21-1 30 14 1 8-25 10-24 1-30-7Z" fill="#DCAB63"/><path d="M-12-6l6-5m3 6 7-6" stroke="#F6D396" fill="none"/>
      </g>)}
    </g>
    <g transform="translate(320 1359)">
      <ellipse cy={2} rx={40} ry={9} fill="#C29B63" stroke="#76563C" strokeWidth={3}/>
      {serie(18).map(i=><circle key={i} cx={(i%7-3)*7+(i>13 ? 8 : 0)} cy={-Math.floor(i/7)*7+3*Math.sin(i)} r={6.7} fill={i%3 ? "#77586C" : "#976B78"} stroke="#584554" strokeWidth={1.8}/>)}
      <path d="M-4-18q4-10 18-14l-5 10q-6 5-13 4Z" fill="#697A4E"/>
    </g>
    {[371,423].map((x,i)=><g key={x} transform={pos(x,1357+i*4,.82)} stroke="#6E503A" strokeWidth={3}>
      <path d="M-17-32h34q-1 19-14 20v8l9 4h-24l9-4v-8q-13-2-14-20Z" fill="#CD9D5E"/>
      <ellipse cy={-32} rx={17} ry={4} fill="#885A47"/>
    </g>)}
  </g>;
}

export const CasaZaqueu: React.FC<{ banquete?: boolean }> = ({ banquete=true }) => {
  const id=React.useId();
  return <Quadro>
    <Oasis hora="tarde"/>
    <Tamareira x={640} y={888} s={.88}/><Tamareira x={748} y={894} s={.62} espelho/>
    <path d="M0 633l1080-15v722H0Z" fill="#E8C898"/>
    <path d="M0 626l1080-16v30L0 661Z" fill="#F3D9AE" stroke="#A78065" strokeWidth={4}/>
    <path d="M0 663l1080-21v26L0 691Z" fill="#C5A183"/>
    <g transform="translate(0 686) rotate(-1.1)">
      <path d="M0 0h1080v25H0Z" fill="#B87760"/><path d="M0 4h1080m-1080 17h1080" stroke="#E5BD87" strokeWidth={3}/>
      {serie(31).map(i=><path key={i} transform={pos(2+i*36,12)} d="M-12 0l12-6 12 6-12 6Z" fill="#DFB582"/>)}
    </g>
    <rect y={1046} width={1080} height={238} fill="#B77562"/>
    <path d="M0 1056h1080m-1080 12h1080m-1080 174h1080" stroke="#E2B985" strokeWidth={6}/>
    {[55,304,553,802].map(x=><g key={x} stroke="#D8A480" strokeWidth={4} fill="none">
      <path d={`M${x} 1085h209v135h-209Z m12 11h185v112h-185Z`}/>
      <g transform={pos(x+104,1153)} fill="#D9A880" strokeWidth={2.5}>
        <path d="M0 21q-42-1-54-28 28 1 48 20-25-25-19-42Q-5-19 0 6q3-24 24-38 6 19-19 45 19-18 49-21-13 26-54 29Z"/>
        <path d="M-23 28q21-6 46 0" fill="none"/>
      </g></g>)}
    <g transform="translate(529 1030)">
      <path d="M-116 0v-145a116 116 0 0 1 232 0V0Z" fill="#DCB082" stroke="#AF8767" strokeWidth={5}/>
      <path d="M-95-5v-138a95 95 0 0 1 190 0v138Z" fill="#8D7467"/>
      <path d="M-78-5v-138a84 84 0 0 1 155-44q-76-62-122 4-18 22-17 47V-5Z" fill="#785F55"/>
      <Planta x={6} y={-10} s={.57}/><path d="M-119-1h238v13h-238Z" fill="#E6C69C" stroke="#AC856A" strokeWidth={4}/>
    </g>
    <path d="M0 1281l1080-11v650H0Z" fill="#DFBF99"/>
    <g fill="none" stroke="#C4A58A" strokeWidth={3}>
      <path d="M441 1280L-95 1920 M510 1280l-192 640m278-642 145 642m-64-645 545 645 M0 1321l1080-6 M0 1411l1080-9 M0 1567l1080-7 M0 1814l1080-8"/>
    </g>
    <path d="M0 1265l274 13-274 169Z M1080 1242l-258 32 258 143Z" fill="#B4937C"/>
    <Coluna x={239} y={1290} s={.82}/><Coluna x={843} y={1284} s={.83}/>
    <path d="M-10 0h123l194 630-103 55L-10 369Z M1090 0H967L787 634l92 50 211-351Z" fill="#A27861" stroke="#634C43" strokeWidth={5}/>
    <path d="M-10 118l253 527 56-19L103 0H56l198 604Z M1090 110L840 642l-31-18L1001 0h43L857 579Z" fill="#C29673"/>
    <path d="M-10 244l265 404-41 27L-10 380Z M1090 244L845 649l24 28 221-327Z" fill="#E4BE91" stroke="#92715D" strokeWidth={4}/>
    <path d="M0 0h1080v58L0 121Z" fill="#795A4C" stroke="#543F39" strokeWidth={6}/>
    <path d="M0 87l1080-63v12L0 105Z" fill="#B18766"/>
    <defs><linearGradient id={id} x1="0" y1="0" x2=".35" y2="1"><stop stopColor="#FFF1B8" stopOpacity=".37"/><stop offset="1" stopColor="#FFE7A8" stopOpacity=".06"/></linearGradient></defs>
    <path d="M304 110l214-12 527 1450-398-181Z" fill={`url(#${id})`}/>
    <Coluna x={58} y={1462} s={1.47}/><Coluna x={1032} y={1449} s={1.48}/>
    <Lamparina x={141} y={692} s={1.15}/><Lamparina x={923} y={705} s={1.03}/>
    <Planta x={977} y={1433} s={1.16}/><Planta x={116} y={1283} s={.91}/>
    <Tapete/>{banquete && <Banquete/>}
  </Quadro>;
};
