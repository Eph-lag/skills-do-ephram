// Lucas 15. As coordenadas são as mesmas do elenco (1080 × 1920).
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, W } from "./Cenarios";
import { Ovelha } from "./Cenarios3";

const serie = (n: number) => Array.from({length: n}, (_, i) => i);
const pos = (x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${s})`;

function Quadro({children}: React.PropsWithChildren) {
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{position:"absolute", inset:0}}
    strokeLinejoin="round" strokeLinecap="round">
    {/* Tintas da ficha filho_trapos em coordenadas locais da roupa, nas duas poses. */}
    <defs>
      <pattern id="prodigo-linho" patternUnits="userSpaceOnUse" width={240} height={420}>
        <rect width={240} height={420} fill="#C3AB87"/>
        <path d="M73 278l5-9 10 2 4-6 11 4-7 9-14 2Z M123 358l4-9 14-4 4 9-9 6Z" fill="#AA916F"/>
        <g transform="rotate(-9 151 259)">
          <path d="M136 245l27 1-2 25-24-2Z" fill="#968264" stroke="#75604D" strokeWidth={1.5}/>
          <path d="M138 247l22 1-1 19-19-1Z" fill="none" stroke="#D8C39E" strokeWidth={2} strokeDasharray="3 4"/>
        </g>
        <path d="M76 322l23 2-3 25-25-4Z" fill="#AE916D" stroke="#816C55" strokeWidth={1.8}/>
        <path d="M75 326l5-1m-6 7 5-1m13 13 4 1m-2-8 4 1" stroke="#E4D0A9" strokeWidth={2}/>
      </pattern>
      <pattern id="prodigo-barra" patternUnits="userSpaceOnUse" width={240} height={88}>
        <rect width={240} height={88} fill="#A18A69"/>
        <path d="M68 44l4-13 3 14m20 4 6-9 4 10m48-6 6-14 1 15" stroke="#705D4E" fill="#7F6954" strokeWidth={2}/>
        <path d="M82 39l8 2m26 4 14 1m36-8 6-2" stroke="#C7AE87" strokeWidth={2}/>
      </pattern>
    </defs>
    {children}
  </svg>;
}

const luzes: Record<string, [string,string,string,number,number]> = {
  manha: ["#9CBEC8","#FFDFAD","#FFF2C9",335,535],
  dia: ["#71B3CE","#F3E6C4","#FFF4CD",585,355],
  tarde: ["#A69EB4","#F9BA84","#FFE3A3",781,603],
  noite: ["#212A4A","#787695","#FFF1CB",579,340],
};
function Ceu({hora, seca=false}: {hora:string; seca?:boolean}) {
  const id=React.useId(), f=useCurrentFrame(), noite=hora==="noite";
  const [alto,baixo,luz,x,y]=luzes[hora] ?? luzes.dia;
  return <g>
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor={seca && hora==="dia"?"#D1AE93":alto}/><stop offset="1" stopColor={baixo}/></linearGradient></defs>
    <rect width={W} height={1260} fill={`url(#${id})`}/>
    {seca && !noite && <rect width={W} height={1260} fill="#EEBC88" opacity={.54}/>}
    {noite && <Estrelas n={80} seed={181} ymax={895}/>}
    <Halo id={id+"sol"} x={x} y={y} r={noite?120:195} cor={luz} op={.83}/>
    {noite ? <path transform={pos(x,y)} d="M12-41A44 44 0 1 0 38 22Q6 37-9 7q-14-24 21-48Z" fill={luz}/>
      : <circle cx={x} cy={y} r={55} fill={luz}/>}
    <g transform={pos(17*Math.sin(f/95),0)} fill={noite?"#AC9AB0":seca?"#FCE1B3":"#FEF0D3"} opacity={noite?.23:.76}>
      <path d="M-75 310q55-21 130-22 42-24 89-16 36-36 89-27 24 3 40 22l64 4 59 12-141 5-52 11-104 0-82 14Z"/>
      <path d="M526 519q55-19 115-16 35-25 82-18 30-31 76-20 20 5 39 19l90 7-35 8-97 2-65 13Z M716 547l92-11 84 2-34 7Z"/>
      <path d="M855 205q53-21 111-18 26-23 57-21l27 9 83-1v16l-105 3-57 9Z"/>
    </g>
  </g>;
}

function ArvoreSeca() {
  return <g transform="translate(95 1190)" stroke="#614B43" strokeWidth={5}>
    <ellipse cx={48} cy={2} rx={98} ry={11} fill="#AB835F" stroke="none"/>
    <path d="M-60 4Q-12-9-12-76L-17-192Q-11-246-22-275L-73-351-123-377-163-425-116-389-82-377-99-432-138-479-91-442-58-372-12-319-3-410-29-493-69-531-85-577-63-540-32-518-44-582-39-641-33-578-8-508 1-567 28-615 12-556 8-488 19-429 64-475 87-554 86-608 97-558 90-502 136-524 175-583 145-516 86-477 30-401Q9-321 13-267L55-314 89-326 131-371 100-319 66-300 17-231Q5-163 17-91 26-27 77-4L46-7 16-21 23-3 7-12-6 4-3-14Z" fill="#93704D"/>
    <path d="M-40-1Q0-23-4-106L-9-208-4-280-12-308 5-396 9-430 7-370-1-301 3-248Q-5-155 6-84 16-36 8-27L1-41-5-22Z" fill="#C09A69" stroke="none"/>
    <path d="M16-38q-13-67-10-132m0-45 6-33 35-41m-57-58 6-57-14-48" fill="none" stroke="#73573F" strokeWidth={4}/>
    <path d="M101-321l40-18 23-25m-27 27 14 1m-90-134 2-35-8-19m-112-11-33-6-16-15" fill="none" strokeWidth={4}/>
  </g>;
}

function Cerca() {
  const postes=[[ -12,1268,-8],[134,1221,6],[294,1181,-4],[467,1154,7],
    [630,1142,-5],[789,1153,6],[946,1184,-7],[1091,1230,2]];
  return <g stroke="#54443E" strokeWidth={4}>
    {postes.slice(0,-1).map(([x,y],i)=>{
      const [xx,yy]=postes[i+1];
      return <g key={x}>{[32,65].map((h,j)=><path key={h}
        d={`M${x-7} ${y-h}l${(xx-x)*.54} ${(yy-y)*.45+4}L${xx+6} ${yy-h+2}v${9+j*2}l${(x-xx)*.49} ${(y-yy)*.46+2}L${x-7} ${y-h+11}Z`}
        fill={j?"#A98058":"#967352"}/>)}</g>;
    })}
    {postes.map(([x,y,a])=><g key={x} transform={`${pos(x,y)} rotate(${a})`}>
      <path d="M-6 2l-3-83 6-12 5 7 6-2-1 88Z" fill="#AA845D"/>
      <path d="M-3-68l2 55" stroke="#D0A97C" strokeWidth={2.8}/>
      <path d="M-9-57l17-3m-17 8 17-3" stroke="#6E5441" strokeWidth={3.4}/>
    </g>)}
    <path d="M-28 1530l53-243 9 4-53 272Z M1069 1303l38 59v25l-42-68Z" fill="#977351"/>
    <path d="M12 1326l1-70 7-12 6 7 3 77Z M1060 1332l1-104 10-9 6 12-3 103Z" fill="#A17C58"/>
  </g>;
}

function Porco({x,y,s,inverte=false,cinza=false}: {x:number;y:number;s:number;inverte?:boolean;cinza?:boolean}) {
  const f=useCurrentFrame(), fase=x*.37;
  const pele=cinza?"#B4A2A0":"#DBA29A", sombra=cinza?"#95858A":"#B67D79";
  return <g transform={`${pos(x,y,s)} scale(${inverte?-1:1} 1)`} stroke={CT} strokeWidth={5}>
    <ellipse cx={2} cy={1} rx={78} ry={11} fill="#61483F" opacity={.35} stroke="none"/>
    <path d="M-50-34l3 32 12 1 5-34m54-1 3 32h12l7-39" fill={sombra}/>
    <g transform={`rotate(${8*Math.sin(f/6+fase)} -64 -52)`} fill="none">
      <path d="M-61-47q-16-3-18-16-1-15 9-14 11 2 4 12-10 10-20-2" strokeWidth={8}/>
      <path d="M-61-47q-16-3-18-16-1-15 9-14 11 2 4 12-10 10-20-2" stroke={pele} strokeWidth={3.7}/>
    </g>
    <path d="M-69-47q0-34 31-42 37-11 75 5 32 13 26 44-3 17-23 22l-8 19-13 1-2-16q-28 7-51-2l-8 19-14-2 2-23q-15-8-15-25Z" fill={pele}/>
    <path d="M-62-41q17 22 44 19 28 2 56-15l-1 13-10 8-6 10-1-15q-27 8-53-3l-6 9 1-10q-18-6-24-16Z" fill={sombra} stroke="none"/>
    <path d="M-49-65q5-13 17-9 8-10 22-5-5 1-8 10-10 10-16 2-7 8-15 2Z" fill={sombra} stroke="none"/>
    <path d="M-49-1l7 1m63-1 8-1" stroke="#665359" strokeWidth={5}/>
    <g transform={`rotate(${22+10*Math.sin(f/12+fase)} 34 -49)`}>
      <path d="M38-67l1-26q16 3 19 22" fill={sombra}/>
      <path d="M23-62q6-17 25-15 22 2 28 24l12 9-2 18q-26 17-50 3-15-6-15-19" fill={pele}/>
      <path d="M25-64q-7-14-20-21 14-5 29-1l10 8-10 17q-6 5-9-3Z" fill={pele}/>
      <path d="M16-82q12-1 20 6l-6 9Z" fill={sombra} stroke="none"/>
      <path d="M46-30q6 4 12 0" fill="none" stroke="#986F6E" strokeWidth={2.7}/>
      <ellipse cx={81} cy={-34} rx={17} ry={12} fill={cinza?"#BC8E92":"#D18D8B"}/>
      <path d="M76-35l1 3m10-5v3" strokeWidth={3.8}/>
      <ellipse cx={60} cy={-54} rx={3.6} ry={4.4} fill={CT} stroke="none"/>
      <circle cx={61} cy={-55.5} r={1} fill="#FFF2D8" stroke="none"/>
    </g>
  </g>;
}

function Cocho() {
  return <g stroke={CT} strokeWidth={6}>
    <ellipse cx={259} cy={1731} rx={162} ry={15} fill="#95704F" opacity={.45} stroke="none"/>
    <path d="M145 1677l25 1-2 62-18 4Z M374 1667l20-2 8 55-18 5Z" fill="#806046"/>
    <path d="M120 1653l31-29 269-8-25 40Z" fill="#C1996C"/>
    <path d="M137 1649l20-16 245-9-16 21Z" fill="#5D4538" strokeWidth={3}/>
    {[[151,1642,-14],[182,1632,4],[230,1634,-13],[265,1634,1],[306,1629,-8],[336,1625,2],[202,1643,-16]].map(([x,y,a],i)=>
      <g key={x} transform={`${pos(x,y)} rotate(${a})`} strokeWidth={2.8}>
        <path d="M0 0q13 5 34-2 16-6 21-17 2-6 6-2 5 10-6 19Q29 17 7 12-1 10 0 0Z" fill={i%2?"#8C5238":"#72432F"}/>
        <path d="M8 5q17 4 35-5" stroke="#C08A57" fill="none" strokeWidth={2}/>
      </g>)}
    <path d="M120 1653l275-11-16 67-235 15Z" fill="#AA7950"/>
    <path d="M395 1642l25-26-12 67-29 26Z" fill="#7B563D"/>
    <path d="M121 1653l274-11-3 11-265 12Z" fill="#D2A273" strokeWidth={3}/>
    <path d="M139 1690l249-13m-225-6 78-4m35 33 69-5m-183 14 49-3" stroke="#755239" strokeWidth={3} fill="none"/>
    <path d="M157 1656l12-1 12 62-12 1Z M350 1647h11l-9 62-12 1Z" fill="#95724E" strokeWidth={3}/>
    <path d="M284 1663q15-6 29-1-14 7-29 1Z" fill="#80583E" stroke="none"/>
  </g>;
}

function Moscas() {
  const f=useCurrentFrame();
  return <g>{[[162,1599],[234,1609],[863,1479],[938,1434],[104,1492],[754,1223]].map(([x,y],i)=>
    <g key={x} transform={pos(x+11*Math.sin(f/8+i*2),y+6*Math.sin(f/5.3+i))}>
      <path d="M0 0q-8-2-6-6 4-1 6 4 1-6 6-5 4 4-6 7Z" fill="#ECD8BA" stroke="#74625B" strokeWidth={1.2}/>
      <ellipse rx={3.2} ry={2.1} fill="#443B3D"/>
    </g>)}</g>;
}

function PoeiraDaSeca() {
  const f=useCurrentFrame();
  return <g fill="#F3D2A0" opacity={.57} transform={pos(19*Math.sin(f/73),0)}>
    <path d="M-29 972q122-25 234-16l-61 6-91 2-58 13Z M602 999q64-13 147-11l-37 7Z"/>
    <path d="M338 920q67-13 134-9l-25 4-79 5Z M866 911l74-10 81-2-56 8Z"/>
    {serie(22).map(i=><ellipse key={i} cx={(i*157)%1110} cy={919+(i*31)%107+3*Math.sin(f/52+i)}
      rx={1.8+i%3} ry={1.3} />)}
  </g>;
}

export const Chiqueiro: React.FC<{hora?:string}> = ({hora="dia"}) =>
  <Quadro>
    <Ceu hora={hora} seca/>
    <path d="M0 833l126-49 78 7 104-43 72-3 88-48 114 8 132 66 85-16 82 19 126-78 94-9v474H0Z" fill="#C4A48A"/>
    <path d="M0 875l119-28 76 12 137-41 81-65 100-9 47-27 64 2-21 17-65 3-43 33-70 13-58 55-111 43Z" fill="#DCC19C"/>
    <path d="M0 908l114-38 96-8 115 32 107-19 131-52 98-2 88-55 143-12 79-52 110-19v427H0Z" fill="#B78F72"/>
    <path d="M569 893l96-49 89-12 32-36 126-15 67-56 111-17-85 30-57 62-117 18-36 29-97 9Z" fill="#D9B18A"/>
    <path d="M0 1003q162-43 315-16 116 20 266-26 198-63 499-70v320H0Z" fill="#C8A178"/>
    <path d="M0 1064q188-55 411-24t378-21l291-64v965H0Z" fill="#DBB487"/>
    <path d="M0 1111q167-31 299-13l-135 1-126 23Zm706-74 182-33 124-8-116 18Z" fill="#EAD0A3"/>
    <PoeiraDaSeca/><ArvoreSeca/>
    <path d="M-17 1252q262-119 583-113 305-4 538 80v340l-70 40-98-8-75-45-113-21 91-6q34-7-31-33-48-22-145-27l58-10q56-15-31-32-105-20-244-19l-221 14-103 18-137 8Z" fill="#A98165"/>
    <path d="M-25 1264q388-108 570-88l-165 17-225 53-180 54Z M741 1245q193-3 341 44v57l-66-36-148-29Z M851 1526q109-17 226 2l-34 22-99 2Z" fill="#876856"/>
    <path d="M34 1526q44-29 121-25l65 15-43 10-92 4-31 16-75 2Z" fill="#A07B60"/>
    <g fill="none" stroke="#CAA589" strokeWidth={3.5}>
      <path d="M785 1285q35-5 53-1m16 0 14 2 M948 1509q30-4 71 0m-36 5 17 1 M85 1271l35-5m55-11 31-3"/>
    </g>
    <Cerca/>
    <Porco x={608} y={1213} s={.67} cinza/><Porco x={824} y={1277} s={.85} inverte/>
    <Porco x={172} y={1290} s={.96}/>
    <g fill="none" stroke="#A48264" strokeWidth={3.5}>
      <path d="M-6 1409l91-14 38 4 37-12m-75 8-22-11m711 13 49-9 29 5 46-8m-46 8 9 12"/>
      <path d="M-19 1813l102-28 43 6 59-27m-103 21-31-24-34 1m108 29 54 16 67-4m420 81 75-45 63 2 47-23 106 4 59-29m-212 48 8-22-34-16m150 18 43 23 47 1"/>
      <path d="M438 1604l38-10 32 2 40-15m-73 13-11-10 M830 1692l71-21 55 7 45-17"/>
    </g>
    <g fill="#AF8964">
      <path d="M-9 1786l65-20 48 12 51-16 56 9 46-12-44 16-57-6-50 16-50-12-65 22Z M56 1769l-19-23 28-18-23 19 23 20Z"/>
      <path d="M734 1873l78-37 47 4 61-23 63 10 42-25 66 3-66 4-42 25-62-10-60 23-45-5Z M922 1823l-15-26-32-14 37 12 20 25Z"/>
    </g>
    {[[44,1630,1],[1028,1703,1.3],[37,1820,1.6],[328,1474,.6],[764,1366,.5],[920,1790,.9],[556,1192,.6]].map(([x,y,s])=>
      <g key={x} transform={pos(x,y,s)} fill="none" stroke="#9C805D" strokeWidth={3}>
        <path d="M0 0l-5-20-9-8m14 28 4-25-5-9m0 34 14-19 8-3m-11 7 1-12"/>
        <path d="M16 1h14m5-2h5" stroke="#BA9671"/>
      </g>)}
    <Porco x={92} y={1545} s={1.05} cinza/><Porco x={920} y={1540} s={1.36} inverte/>
    <Cocho/><Moscas/>
    {hora==="noite" && <rect width={W} height={H} fill="#263253" opacity={.47}/>}
  </Quadro>;

function Oliveira({x,y,s}: {x:number;y:number;s:number}) {
  const f=useCurrentFrame();
  return <g transform={pos(x,y,s)} stroke="#535847" strokeWidth={4}>
    <ellipse cy={1} cx={12} rx={58} ry={8} fill="#575D46" opacity={.35} stroke="none"/>
    <path d="M-29 0q28-22 10-63l-32-38 12-7 33 29 7-45 13 1-4 65 23-26 15-31 8 6-11 37-31 39q-7 15 5 28l18 7-32-2-13-7Z" fill="#857557"/>
    <path d="M-15-3q20-26 8-55l9 11q11 22-6 40Z" fill="#BDAC80" stroke="none"/>
    <g transform={`rotate(${1.5*Math.sin(f/51+x)} 0 -84)`}>
      {[[-49,-113,.77],[-3,-141,.93],[49,-117,.8],[-13,-102,.8]].map(([a,b,k],i)=>
        <g key={a} transform={pos(a,b,k)}>
          <path d="M-64 2q-12-18 6-27 1-20 27-21 13-18 33-9 24-14 42 2 22-2 24 18 21 7 13 24-7 17-31 18-16 15-36 6-23 13-41 1-24 5-37-12Z" fill={i===3?"#62795B":"#7A906A"}/>
          <path d="M-55-18q12-15 27-12 16-15 31-11 20-12 36 1-22-2-37 10-14-5-29 7Z" fill="#A4AD7E" stroke="none"/>
          <path d="M-28-10l8-4m20 8 9-4m17-13 8-4m-22 28 8-4" stroke="#B3BD91" strokeWidth={3.4}/>
        </g>)}
    </g>
  </g>;
}

function Tamareira() {
  const f=useCurrentFrame();
  return <g transform="translate(1002 1148)" strokeLinejoin="round">
    <path d="M-24 0q44-180 31-388-17-239-74-395l20-10Q14-662 30-425 60-148 18 2Z" fill="#A7855A" stroke="#514B3C" strokeWidth={5}/>
    {serie(17).map(i=>{
      const t=i/17, x=18+48*t-126*t*t;
      return <path key={i} transform={pos(x,-24-i*45,1-.34*t)} d="M-14-8l15 9 15-13-7 16-9 5-14-12Z" fill="#775F47"/>;
    })}
    <g transform="translate(-57 -786)">
      {[[-1,27,.96],[-1,-1,1.14],[-1,-29,.97],[-1,-65,.75],[1,-66,.84],[1,-29,.99],[1,3,1.02],[1,35,.9]].map(([dir,a,s],i)=>
        <g key={i} transform={`scale(${dir} 1) rotate(${a+1.7*Math.sin(f/59+i)}) scale(${s})`}>
          <path d="M0 0q104-103 224 13Q116-73 0 6Z" fill="#667448"/>
          {serie(13).map(j=>{
            const t=(j+.25)/13, yy=13*t-195*t*(1-t), len=13+47*Math.sin(Math.PI*t);
            return <path key={j} transform={pos(220*t,yy)} d={`M0 0q12 -19 28 ${-len*.7}Q18 -4 4 3q16 2 26 ${len}Q7 35 0 0Z`}
              fill={j%4===0?"#9CA463":i%2?"#6F884E":"#597546"}/>;
          })}
        </g>)}
      {[[-17,30],[14,40]].map(([x,y])=><g key={x} transform={pos(x,y)}>
        <path d="M0 0q4-18 11-28" fill="none" stroke="#80683D" strokeWidth={5}/>
        {serie(10).map(i=><ellipse key={i} cx={Math.sin(i*1.9)*9} cy={i*3} rx={5.8} ry={8} fill={i%3?"#A5753F":"#CA8D46"}/>)}
      </g>)}
    </g>
  </g>;
}

function CasaDePedra({festa}: {festa:boolean}) {
  const janela=festa?"#FFCA7A":"#635447";
  return <g stroke="#746052" strokeWidth={4}>
    <g stroke="#967E62" strokeWidth={3}>
      <path d="M-8 1115l220-2-10 14q-121 5-213 42Z M312 1104l127-7-2 25-107 12Z" fill="#C4AD85"/>
      <path d="M-8 1139q109-32 213-29l5 10q-126 3-218 34Z M318 1104l121-11 5 7-121 13Z" fill="#E5CBA0"/>
      <path d="M18 1147l1 12m30-36 1 9m30 2 4 10m45-20v8m237-26 1 17m42-25-1 13" fill="none" strokeWidth={2.3}/>
    </g>
    {/* Ala alta atrás da fachada; beirais de barro sobre vigas curtas. */}
    <path d="M42 930V723l155-8 62 27v183Z" fill="#E9CEAA"/>
    <path d="M197 715l62 27v183l-61-9Z" fill="#BF9F81"/>
    <path d="M32 710l166-7 71 27v17l-72-22-165 7Z" fill="#F7E1BA"/>
    <path d="M36 734l161-6 64 22-1 12-62-18-162 7Z" fill="#AA8B71" stroke="none"/>
    <path d="M70 774l37-2v53l-37 2Z M136 770l32-2v50l-32 2Z" fill={janela}/>
    <path d="M86 774v51m65-55v48" stroke="#957A5F" strokeWidth={5}/>
    <path d="M5 876l321-15 107 44-3 208-422 9Z" fill="#E6CCA6"/>
    <path d="M326 861l107 44-3 208-101-11Z" fill="#B69A7C"/>
    <path d="M-4 863l331-16 117 44-2 21-115-39-331 17Z" fill="#F5DEB7"/>
    <path d="M2 892l325-17 109 39v14l-109-31-325 14Z" fill="#BA9E80" stroke="none"/>
    {serie(8).map(i=><path key={i} d={`M${13+i*40} ${886-i*2}l9-1v9l-9 2Z`} fill="#8F745D" strokeWidth={2}/>)}
    <path d="M12 1115l318-9 100 6v8l-421 10Z" fill="#987F65" stroke="none"/>
    <g stroke="#BA9F81" strokeWidth={3} fill="none">
      <path d="M12 949l48-2v-24m-47 110 62-2 1-23 26-1m52-83 45-3 1-15 M121 1090l50-1v-22l28-1M280 939l45-2m-22 1v20l22-1 M338 1007l43 11v-26l43 13m-32 81 33 5 M50 846l32-1"/>
    </g>
    <path d="M61 956l69-4v70l-69 3Z" fill={janela}/>
    <path d="M61 955l68-4v10l-59 4v57h-9Z" fill="#8E735A" stroke="none"/>
    <path d="M84 963v58m22-60v59" stroke="#AD906E" strokeWidth={6}/>
    <path d="M53 1025l83-4 4 8-84 5Z" fill="#F0D9AF"/>
    <path d="M215 1120v-100a45 45 0 0 1 90 0v100Z" fill="#CEB28E"/>
    <g stroke="#957B63" strokeWidth={2.8}>
      {serie(7).map(i=><path key={i} transform={`rotate(${-180*i/6} 260 1020)`} d="M293 1020h12"/>)}
      <path d="M216 1052h13m-13 35h13m63-33h12m-12 33h12"/>
    </g>
    <path d="M228 1120v-100a32 32 0 0 1 64 0v100Z" fill={festa?"#EEB169":"#574940"}/>
    <path d="M229 1118v-98q0-22 13-26l8 12v103Z" fill="#997653" strokeWidth={2.8}/>
    <path d="M212 1120h95l9 7-112 2Z" fill="#F0D3AA"/>
    <path d="M361 959l34 10v50l-34-7Z" fill={janela}/>
    <path d="M376 964v50" stroke="#8F7559" strokeWidth={5}/>
  </g>;
}

function Trigo({x,y,s}: {x:number;y:number;s:number}) {
  const f=useCurrentFrame();
  return <g transform={pos(x,y,s)} stroke="#8E723F" strokeWidth={2.7}>
    {[-22,2,23].map((a,i)=><g key={a} transform={`rotate(${a+2*Math.sin(f/48+x)} ) scale(${i===1?1:.8})`}>
      <path d="M0 0q-3-35 1-78m-2 61q-15-7-17-23 14 9 17 23m1-8q13-19 21-21-4 12-21 21" fill="#AF995A"/>
      {[0,1,2,3].map(j=><g key={j} transform={pos(1,-42-j*8,1-j*.1)}>
        <path d="M0 2q-12-2-12-14 11 3 12 14 2-12 13-17-1 12-13 17Z" fill="#EAC374"/>
        <path d="M-11-11l-4-10m26 8 5-11" fill="none" strokeWidth={1.5}/>
      </g>)}
    </g>)}
  </g>;
}

function Campos() {
  return <g>
    <path d="M0 839q86-20 158 0l98 30 129-26 142-78 90 19 122-83 81-6 91-55 73 17 96-29v516H0Z" fill="#ADAEA0"/>
    <path d="M382 927l203-109 71-9 94-66 83-15 105-59-82 69-84 26-99 72-81 4Z" fill="#D2CEB3"/>
    <path d="M0 935q168-56 349-14 136 34 263-33 182-102 468-100v426H0Z" fill="#94A487"/>
    <path d="M356 1016q229-48 334-104 145-78 390-94v222l-440 98Z" fill="#ACAF78"/>
    <path d="M540 1006q262-60 314-128l164-34q-108 100-295 150Z M807 1023q122-36 273-120v50l-106 40Z" fill="#D4BF81"/>
    <path d="M0 1094q196-37 399-7 143 19 241-15 219-78 440-67v915H0Z" fill="#BCAC75"/>
    <path d="M493 1130q172-24 297-77 153-28 290-22v38q-124-5-268 18-145 55-319 62Z" fill="#DFC27D"/>
    <path d="M518 1164q175-15 302-65 155-28 260-16v51l-144 20-136 37Z" fill="#849460"/>
    <g fill="none" strokeWidth={2.7}>
      <path d="M545 1105q130-25 229-63 85-25 173-25m-320 83q110-28 152-47 68-20 131-23" stroke="#B4A572"/>
      <path d="M741 937q65-32 95-61m-78 56q57-28 87-61m10 23 47-27m25-20 11-10" stroke="#AFAB78"/>
    </g>
    <path d="M-15 1134q176-48 360-13 93 17 175 12-140 68-290 68l-245 44Z" fill="#9BA06B"/>
    <path d="M0 1262q205-84 443-81 184 8 400-29 145-20 237-55v270l-560 112L0 1581Z" fill="#D8B971"/>
    {[0,1,2,3].map(i=><path key={i} d={`M${358+91*i} ${1260+22*i}Q${675+65*i} ${1163+26*i} 1080 ${1135+26*i}q-167 29-310 58l-289 70Z`} fill="#C6A15F"/>)}
    <path d="M0 1293q200-82 372-86-123 20-286 89l-86 37Z" fill="#E8CC89"/>
    <path d="M622 1309q265-13 458-69v77q-235 47-343 39Z" fill="#8B9864"/>
    {[[537,1067,.33],[647,1032,.29],[718,1008,.23],[817,970,.21],[880,951,.19],[606,1191,.62],[544,1196,.38],[1057,1221,.59]].map(([x,y,s])=>
      <Oliveira key={x} x={x} y={y} s={s}/>)}
    {[[672,1126,.22],[720,1124,.19],[761,1110,.17],[806,1103,.20],[842,1106,.15]].map(([x,y,s])=>
      <Ovelha key={x} x={x} y={y} s={s}/>)}
    {[[607,1231,.43],[626,1228,.34],[865,1183,.34],[933,1173,.32],[966,1171,.38],[45,1233,.48]].map(([x,y,s])=>
      <Trigo key={x} x={x} y={y} s={s}/>)}
  </g>;
}

function Estrada() {
  return <g>
    <path d="M-20 1388q229-76 480-60 380 40 640-83v695H-20Z" fill="#B5AA74"/>
    <path d="M-14 1540q135-19 253-7l123 105-190-24-186 31Z M824 1353q162-32 268-26v68l-111-7Z" fill="#A3A16E"/>
    <path d="M232 1120C217 1188-65 1220-60 1350C-50 1490 261 1556 388 1750Q438 1841 305 1930H1180V1790C1010 1670 848 1569 620 1460C410 1365 168 1364 109 1306C49 1235 288 1180 286 1120Z" fill="#E9C998"/>
    <path d="M232 1121q-21 44-108 81-130 61-147 104l-39 28q8-69 143-124 121-57 151-89Z M-17 1436q41 64 165 119 174 80 241 199-55-131-217-216Q31 1473-17 1436Z M566 1439q176 58 386 198l134 93v23q-197-149-520-314Z" fill="#CBA779"/>
    <g fill="none" stroke="#D6B385" strokeWidth={3.5}>
      <path d="M252 1142q-7 19-38 35m-19 11-27 13m-46 173q35 22 83 35m19 7 42 15m-54 76 49 23m449 59 64 37m-275 53 36 23m321 110 83 41"/>
    </g>
    <path d="M0 1847q91-38 217-52l-43 17 65-6-90 18-149 51Z M989 1407l91-15v8l-70 11Z" fill="#9D9967"/>
    {[[20,1750,.96],[58,1752,.72],[17,1765,1.18],[127,1845,1.23],[174,1842,.8],[89,1858,1.3],[229,1830,.64],[1045,1478,.85],[1071,1484,1],[994,1457,.56]].map(([x,y,s])=>
      <Trigo key={x} x={x} y={y} s={s}/>)}
    {[[80,1630,1],[281,1857,1],[970,1377,.63],[51,1460,.57],[632,1778,.6],[989,1895,.8]].map(([x,y,s])=>
      <g key={x} transform={pos(x,y,s)} fill="#B79C75">
        <path d="M-15 0l7-5 13-1 7 5-12 2Z M18 4l8-3 6 2-5 2Z"/>
      </g>)}
  </g>;
}

function Chama({x,y,s,pendente=false}: {x:number;y:number;s:number;pendente?:boolean}) {
  const id=React.useId(), f=useCurrentFrame(), vento=Math.sin(f*.23+x);
  return <g transform={pos(x,y,s)}>
    <Halo id={id} x={0} y={-16} r={96+3*vento} cor="#FFB45F" op={.78}/>
    {pendente ? <g stroke="#56433B" strokeWidth={3.2}>
      <path d="M0-91v27l-20 50m20-50 19 52" fill="none"/>
      <path d="M-23-14q12-9 27-4l19-5 5 5-11 9Q1 9-18-4Z" fill="#B87B49"/>
      <path d="M-17-11l15-2" stroke="#EABA76"/>
    </g> : <g stroke="#473B39" strokeWidth={4}>
      <path d="M-6 55l-6-62h23L5 54Z" fill="#946344"/>
      <path d="M-11 1l21-2-1 9-18 1Z M-9 13l17-1" fill="#5F5050"/>
    </g>}
    <g transform={pendente?"translate(20 -19) scale(.57)":undefined}>
      <path d={`M-10-2Q-22-16-10-35q0 7 5 10Q-9-39 ${4+4*vento}-52q-2 14 7 21 17 17 1 29Z`} fill="#F39B49" stroke="#A45C3E" strokeWidth={2.5}/>
      <path d="M-4-2q-6-11 6-25 0 10 5 13l1 9Z" fill="#FFF2AB"/>
    </g>
  </g>;
}

function Guirlanda({x1,y1,x2,y2,queda}: {x1:number;y1:number;x2:number;y2:number;queda:number}) {
  const f=useCurrentFrame(), cores=["#BE635A","#DAAF65","#648D87","#AA7889","#C98C57"];
  // Posição e tangente da corda em cada nó mantêm o tecido preso durante o balanço.
  const y=(t:number)=>y1+(y2-y1)*t+4*queda*t*(1-t);
  return <g>
    <path d={`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+2*queda} ${x2} ${y2}`} fill="none" stroke="#544844" strokeWidth={5}/>
    {serie(12).map(i=>{
      const t=(i+.5)/12, x=x1+(x2-x1)*t;
      const a=Math.atan2(y2-y1+4*queda*(1-2*t),x2-x1)*180/Math.PI;
      return <g key={i} transform={`${pos(x,y(t))} rotate(${a})`}>
        <path d="M-13 1l28 1-2 26-7 19-6-8-9 10 1-22Z" transform={`skewX(${6+5*Math.sin(f/19+i*.8)})`}
          fill={cores[i%5]} stroke="#62504A" strokeWidth={2.3}/>
        <path d="M-9 7l17 1" stroke="#EAD0A3" strokeWidth={2.5}/>
      </g>;
    })}
    {[.25,.73].map(t=><Chama key={t} x={x1+(x2-x1)*t} y={y(t)+68} s={.75} pendente/>)}
  </g>;
}

function MesaDaFesta() {
  return <g transform="translate(687 1366)" stroke="#4C3932" strokeWidth={4}>
    <ellipse cx={197} cy={62} rx={195} ry={10} fill="#3D3741" opacity={.4} stroke="none"/>
    <path d="M12 8h13l-1 53H11Z M338 6h13l3 53h-14Z" fill="#916547"/>
    <path d="M-7-11l334-10 48 14-378 18Z" fill="#D4AC79"/>
    <path d="M-3 11L375-7l-1 14L-2 24Z" fill="#A37A52"/>
    <path d="M33-12l67-2 23 15 1 32-70 5-2-33Z" fill="#A05B56"/>
    <path d="M59 29l61-5m-61 10 61-5" fill="none" stroke="#E1B675" strokeWidth={2.5}/>
    {/* Bezerro dourado sobre a travessa, com quartos dobrados e ervas. */}
    <g transform="translate(227 -21)" strokeWidth={3}>
      <ellipse cx={3} cy={1} rx={76} ry={12} fill="#D6A669"/>
      <path d="M-62-3q-10-18 4-23 13-5 16-16 7-17 40-15 27 1 41 21l11 13-9 9-19-2-9 8Z" fill="#AB633C"/>
      <path d="M-31-34q13-24 44-12-22-4-36 16Z" fill="#D79352" stroke="none"/>
      <path d="M-52-21q15-14 28-7 8 5 0 11l-22 2-9 8-7-6Z M14-22q18-18 31-7l12 14-7 4-14-9-18 8Z" fill="#C17A47"/>
      <path d="M33-38l13-17 14 7 9 1 1 8-17 5-11 7Z" fill="#BA7648"/>
      <path d="M46-49l-3-10 11 6m6 8 4-1" fill="#C79762"/>
      <path d="M-11-41l-5 10m15-10-5 9m15-7-4 8" fill="none" stroke="#E5A963" strokeWidth={2.4}/>
      <path d="M-67 0q3-10 12-10l-4 7 14-4-8 8Z M31 2q7-11 14-11l-4 8 15-6-7 8Z" fill="#74834F" strokeWidth={1.8}/>
    </g>
    {[[-1,-14,.72],[43,-13,.91]].map(([x,y,s],i)=><g key={x} transform={pos(x,y,s)} strokeWidth={3.5}>
      <path d="M9-42q26-15 24 7-1 17-21 16l-1-7q14 0 13-12 0-7-13 1Z" fill="#B27A54"/>
      <path d="M-9-52h19l-3 13q4 10 13 18 8 16-5 22-21 7-33-4-6-10 2-20 12-10 10-17Z" fill={i?"#B47555":"#D09B70"}/>
      <path d="M-10-53l20 0 1 5-21 1Z" fill="#D9A579"/>
      <path d="M-16-18q15 7 35 1" fill="none" stroke="#E2BB88"/>
    </g>)}
    <g transform="translate(109 -13)" strokeWidth={2.4}>
      <ellipse cy={4} rx={35} ry={7} fill="#AA825B"/>
      {[[0,-8],[-12,2],[12,1]].map(([x,y])=><g key={x} transform={pos(x,y)}>
        <path d="M-19 0q2-13 19-14 17 0 20 12-1 7-20 7-17 0-19-5Z" fill="#DBA861"/>
        <path d="M-6-4l5-5m4 6 5-5" fill="none" stroke="#FFE0A0"/>
      </g>)}
    </g>
    <g transform="translate(325 -15)" strokeWidth={2}>
      <ellipse cy={1} rx={29} ry={6} fill="#A57C57"/>
      {serie(15).map(i=><circle key={i} cx={(i%5)*7-14+(Math.floor(i/5)%2)*3} cy={-Math.floor(i/5)*6}
        r={5.5} fill={i%2?"#836075":"#A37685"}/>)}
      <path d="M0-16q8-11 23-10l-5 9-13 3Z" fill="#7E915E"/>
    </g>
  </g>;
}

export const CasaDoPai: React.FC<{hora?:string; festa?:boolean}> = ({hora="dia", festa=false}) => {
  const id=React.useId(), noite=hora==="noite";
  return <Quadro>
    <Ceu hora={hora}/>
    <defs><filter id={id} colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values=".42 .04 .055 0 .035  .03 .41 .06 0 .044  .035 .10 .49 0 .125  0 0 0 1 0"/>
    </filter></defs>
    <g filter={noite?`url(#${id})`:undefined}>
      <Campos/><Tamareira/>
      <Oliveira x={406} y={1113} s={.83}/>
      <Estrada/><CasaDePedra festa={festa}/>
    </g>
    {festa && <g>
      {noite && <g fill="#F4BE70">
        <path d="M71 965l10-1v57l-10 1Z M88 964l14-1v57l-14 1Z M111 962l15-1v58l-15 1Z M250 1119v-114l-7-12q27-13 44 10 3 7 3 18v97Z"/>
        <path d="M248 1129l51-1 18 16-93 5Z" opacity={.36}/>
      </g>}
      <Guirlanda x1={-48} y1={555} x2={195} y2={707} queda={25}/>
      <Guirlanda x1={197} y1={708} x2={983} y2={660} queda={108}/>
      <Chama x={196} y={1029} s={.63}/>
      <Chama x={1010} y={1271} s={.91}/>
      <path d="M1007 1319h8l5 62-9 1Z" fill="#775642" stroke="#48393A" strokeWidth={3}/>
      <g transform="translate(927 1387) scale(1 .24)"><Halo id={id+"mesa"} x={0} y={0} r={177} cor="#FFC57D" op={.42}/></g>
      <MesaDaFesta/>
    </g>}
  </Quadro>;
};
