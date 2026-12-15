import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, W } from "./Cenarios";

const pos = (x: number, y: number, s = 1) => "translate("+x+" "+y+") scale("+s+")";
const giro = (a: number, x = 0, y = 0) => "rotate("+a+" "+x+" "+y+")";

function Quadro({children}: React.PropsWithChildren) {
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{position:"absolute", inset:0}}
    strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="moria-barba" width="1" height="1" patternContentUnits="objectBoundingBox">
        <rect width="1" height="1" fill="#F3EEE3"/>
        <path d="M.04 .38Q.13 .7 .32 .78L.27 .69Q.42 .91 .55 .92Q.65 .88 .72 .78L.71 .86Q.88 .71 .96 .47Q.81 1 .5 1Q.16 .96 .04 .38Z" fill="#D3C7B7"/>
        <path d="M.26 .48q.04 .13 .11 .18m.27-.02 .08-.12" fill="none" stroke="#E0D7C8" strokeWidth=".016"/>
      </pattern>
      <pattern id="jerico-listras" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)">
        <rect width="20" height="20" fill="#AB5147"/><path d="M0 6h20" stroke="#F6E2BC" strokeWidth="7"/>
        <path d="M0 13h20" stroke="#773B3B" strokeWidth="2"/>
      </pattern>
      <pattern id="jerico-linho" width="240" height="420" patternUnits="userSpaceOnUse">
        <rect width="240" height="420" fill="#DDD9CE"/>
        <path d="M65 268l19-7 7 3 15-4-10 8-20 7Z M155 284l9-12 11 2-6 9Z M66 349l17-9 16 2 10-4-8 9-24 7Z" fill="#B9AD97"/>
        <path d="M137 242l-6 15 7-6-4 13 11-22-6 5Z M157 327l-10 21 8-7-4 10 12-24Z" fill="#8D8074"/>
        <path d="M64 278l12-4m22-10 6-2m43 89 6-7" stroke="#EEE9DB" strokeWidth="2.5"/>
      </pattern>
      <pattern id="jerico-bainha" width="31" height="18" patternUnits="userSpaceOnUse">
        <rect width="31" height="18" fill="#C5BFB0"/><path d="M4 18l8-17-1 12 7-6-5 11Z" fill="#928579"/>
      </pattern>
    </defs>
    {/* Alongar apenas a barba branca desta ficha, conservando olhos e boca nas poses do motor. */}
    <style>{`
      path[fill="#F3EEE3"][d^="M62 88 Q66"] { fill: url(#moria-barba); transform: matrix(1,0,0,1.85,0,-89.25); }
      path[fill="#F3EEE3"][d^="M62 132 Q66"] { fill: url(#moria-barba); transform: matrix(1,0,0,1.85,0,-126.65); }
    `}</style>
    {children}
  </svg>;
}

const luz: Record<string, [string,string,string,number,number]> = {
  manha:["#91BEC5","#FFDEAA","#FFF2CD",252,533],
  dia:["#75B6CD","#F7E3B6","#FFF4D1",719,348],
  tarde:["#A499B4","#FFC287","#FFE5AB",827,627],
  noite:["#202844","#77728D","#FFEEC5",280,344],
};
function Ceu({hora, quente=false}: {hora:string; quente?:boolean}) {
  const id=React.useId(), f=useCurrentFrame(), noite=hora==="noite";
  const [alto,baixo,sol,x,y]=luz[hora] ?? luz.dia;
  return <g>
    <defs><linearGradient id={id} x2="0%" y2="100%">
      <stop stopColor={quente && hora==="dia" ? "#A5BACA" : alto}/>
      <stop offset=".72" stopColor={baixo}/><stop offset="1" stopColor={noite?"#988899":"#F6D5A4"}/>
    </linearGradient></defs>
    <rect width={W} height={1320} fill={"url(#"+id+")"}/>
    {noite && <Estrelas seed={193} n={72} ymax={847}/>}
    <Halo id={id+"luz"} x={x} y={y} r={noite?109:192} cor={sol} op={.64}/>
    {noite ? <path transform={pos(x,y)} d="M11-39A42 42 0 1 0 38 20Q9 34-8 9-22-17 11-39Z" fill={sol}/>
      : <circle cx={x} cy={y} r={52} fill={sol}/>}
    <g transform={pos(17*Math.sin(f/103),0)} fill={noite?"#B9B1C2":"#FFF0D5"} opacity={noite?.17:.76}>
      <path d="M-48 356q63-25 145-28 33-25 77-22 38-35 97-29l31 15 63 1 47 14-89 3-66 12-83 0-89 19Z"/>
      <path d="M526 525q37-19 102-19 51-27 96-17l52-6 86 9-101 8-63 10-79 2Z M671 539l100-8 61 2-64 8Z"/>
      <path d="M836 198l91-13 50 2 51-14 79 3v10l-91 3-69 11Z"/>
    </g>
  </g>;
}

// No horizonte, as cristas perdem o contorno e o contraste.
function Macicos() {
  return <g>
    <path d="M0 851l112-41 60 5 93-74 53-6 67-57 94 47 68 0 114 74 49-12 84 20 93-63 78-8 115-82v521H0Z" fill="#B7ACA3"/>
    <path d="M89 850l152-73 34-27 52-5 58-67-33 75-58 16-41 38-61 12Z M811 839l77-81 80-11 112-93-69 99-84 32-24 26Z" fill="#D9C6AB"/>
    <path d="M0 830l83 3 99 60 88-23 100 26 111-61 83-19 107-89 54-8 53-61 76 28 72 63 74 18 80 68v325H0Z" fill="#A38E82"/>
    <path d="M308 937l168-82 93-28 112-87 57-10 40-72-11 82-56 32-76 75-80 21-54 40Z M829 697l72 58 68 29 41 31-62-19-62-27Z" fill="#CFB799"/>
    <path d="M-15 790l115 54 61 1 87 88 99 33 62 66 117-20 85-60 74-7 105-90 63-16 70-72 73 8 116 78v397H0Z" fill="#9C8072"/>
    <path d="M0 805l99 54 50 3 62 73 115 40 48 53-93-39-91-19-56-64-47-10Z M588 1001l98-47 110-85 58-14 68-88-36 87-60 40-73 75-85 16Z" fill="#C4A789"/>
    <path d="M429 910l40-18 44-9 40-26 42-8-43 14-34 24-49 11Z M705 781l34-19 20-19-13 23Z M815 705l30 37 25 10 24 22-31-17-27-9Z" fill="#BBA291"/>
    <path d="M107 911l44 13 30 35 70 31-72-24-36-36Z M817 923l37-32 28-12 24-31-16 33-29 16Z M941 848l37 21 21 31-30-27Z" fill="#B4957E"/>
    <path d="M-9 935l102 31 128 85 158 34 151 81 181-99 84-7 108-59 101-32 89-69v303H0Z" fill="#AF9780"/>
  </g>;
}

function Pedra({x,y,s=1,espelho=false}: {x:number;y:number;s?:number;espelho?:boolean}) {
  return <g transform={pos(x,y,s)+" scale("+(espelho?-1:1)+" 1)"}>
    <path d="M-53-1q42-14 132-4l-17 9-80 3Z" fill="#745B50" opacity={.32}/>
    <path d="M-49-6l9-25 22-18 40 4 17 16 12 24-18 9-64-1Z" fill="#B6906F" stroke="#564440" strokeWidth={3.7}/>
    <path d="M-45-9l10-21 21-15 35 3-14 8-25 4Z" fill="#DFC4A0"/>
    <path d="M-13-4l19-25 17-12 13 14 11 22-16 6Z" fill="#95735F"/>
    <path d="M-26-16l14-7 10-1m18 12 4-10 8-4" stroke="#876953" strokeWidth={2.3} fill="none"/>
  </g>;
}

function Moita({x,y,s=1}: {x:number;y:number;s?:number}) {
  const f=useCurrentFrame();
  return <g transform={pos(x,y,s)}>
    <ellipse cy={1} rx={41} ry={6} fill="#82694E" opacity={.32}/>
    <g transform={giro(2.2*Math.sin(f/43+x))} fill="none" stroke="#796446" strokeWidth={3.8}>
      <path d="M-5 0q-1-24-20-39m15 18-19-3-9-8m15-4-1-13M0 0q11-25 7-57m1 30 15-16 2-12M4-9l27-16 12-19m-12 19 15-4M-3-2l-13-11-22-5"/>
      <g fill="#92905D" stroke="none"><path d="M-24-35q-13 1-19-9 13-1 19 9Zm31-7q-10-5-10-17 10 4 10 17Zm13 3q-3-10 6-19 4 10-6 19Zm15 10q9-10 20-9-6 10-20 9Z"/></g>
    </g>
  </g>;
}

function Cascalho({cor="#B79776"}: {cor?:string}) {
  return <g fill={cor} opacity={.73}>
    {Array.from({length:29},(_,i)=>{
      const x=(83+i*263)%1080, y=1280+(i*193)%639, s=(y-1000)/800;
      return <path key={i} transform={pos(x,y,s)} d={i%3 ? "M-14 2l8-4 14-1 6 3-10 1Z m24 3 7-2 5 1-4 2Z" : "M-27 3l20-6 17-1 12 1-22 3Z"}/>;
    })}
  </g>;
}

function Encosta({subida}: {subida:boolean}) {
  return <g>
    <path d="M0 1186l84-24 35-22 109-18 89 9 150-24 92-36 153-14 99-45 97 2 85-33 87-9v948H0Z" fill="#C7AA87"/>
    <path d="M0 1207l141-48 91-13 96 6 148-24 101-36 146-13 100-41 92-2 110-40-70 40-107 19-113 44-139 10-97 43-161 20-108-1-134 35Z" fill="#DFC7A0"/>
    <path d="M0 1262l162-43 147-11 116 4-126 9-125 12-89 33-85 14Zm715-107 101-43 159-24 105-35v28l-91 25-157 24Z" fill="#AE9074"/>
    {subida ? <g>
      <path d="M-80 1731Q160 1646 360 1551T704 1372Q808 1322 887 1247T1088 1127L1101 1180Q997 1224 952 1299T794 1454Q658 1545 526 1676T221 1920H0Z" fill="#E7C59A"/>
      <path d="M119 1920q219-172 392-319 131-110 234-174-119 99-230 199L189 1920Z M841 1369q75-50 112-109-23 56-94 103Z" fill="#D8B18A"/>
      <path d="M0 1698q186-80 330-148l-41 30-164 76-125 61Z M709 1371q100-49 178-124l-39 46-74 56Z" fill="#F1D7AF"/>
      <path d="M-9 1579l101-54 86-18 50-34-45 43-83 19-109 60Z M677 1697l49-33 82-32 40-4-46 14-70 30Z" fill="#B99A7A"/>
    </g> : <g>
      <path d="M-5 1330q167-55 371-46l223-23 206 10 292-37v686H0Z" fill="#D9BD97"/>
      <path d="M0 1328l155-37 221-13 62 4-116 6-160 16-86 25Z M770 1286l145-8 165-32v24l-146 24Z" fill="#E9CFAA"/>
      <path d="M-5 1804l148 8 107 28 167 13-80 9-95-5-127-27-120-3Zm765 49 97-47 96-6 127-51v31l-118 42-101 1Z" fill="#C8A886"/>
    </g>}
    <Cascalho/>
    <Pedra x={57} y={1240} s={1.35}/><Pedra x={118} y={1243} s={.43}/>
    <Moita x={150} y={1237} s={.64}/><Moita x={990} y={1112} s={.53}/>
    <Pedra x={978} y={1561} s={1.12} espelho/><Moita x={1035} y={1558}/>
    <Moita x={73} y={1614} s={.77}/><Pedra x={43} y={1640} s={.53}/>
    <Pedra x={1002} y={1850} s={1.86}/><Pedra x={885} y={1861} s={.6} espelho/>
    <Moita x={925} y={1846} s={1.17}/><Pedra x={21} y={1870} s={1.14}/>
    <g fill="none" stroke="#AC8D70" strokeWidth={3.3}>
      <path d="M856 1786l46-20 32 3 64-23m-61 23 18 10 27 1 M14 1487l44-14 37 1 27-11m-65 10-13-7"/>
      <path d="M222 1871l31-10 23 2m19-6 18-4 M827 1341l25-12 21-2m12-4 14-3"/>
    </g>
  </g>;
}

function Altar() {
  const fiadas=[
    [563,1598,95,39],[655,1599,107,42],[759,1597,94,40],
    [576,1559,124,40],[697,1558,143,42],
    [570,1523,82,36],[648,1520,109,39],[754,1521,94,37],
  ];
  return <g stroke={CT} strokeWidth={5}>
    <ellipse cx={724} cy={1640} rx={164} ry={15} fill="#785C52" opacity={.28} stroke="none"/>
    {fiadas.map(([x,y,w,h],i)=><g key={i} transform={pos(x,y)}>
      <path d={`M0 9l10-8L${w*.63} -2 ${w-8} 1 ${w} 11 ${w-3} ${h-6} ${w-15} ${h} 14 ${h-1} 0 ${h-8}Z`}
        fill={["#A08A77","#AE9B82","#917D70"][i%3]}/>
      <path d={`M4 10l8-7 ${w*.5}-2 ${w*.28} 3-14 5-37 1-14 5Z`} fill="#D9C4A5" stroke="none"/>
      <path d={`M${w*.56} ${h-4}l13-7 16-2 10-9-2 15-12 4Z`} fill="#827166" stroke="none"/>
    </g>)}
    {[[617,1513,-12,138],[708,1504,-9,105],[603,1515,1,170],[649,1498,3,153],[696,1512,-4,116]].map(([x,y,a,w],i)=>
      <g key={i} transform={pos(x,y)+" "+giro(a)} strokeWidth={4}>
        <path d={`M0-8l${w-8}-2 9 5 1 10-9 4L0 8Z`} fill={i%2?"#916142":"#A1704C"}/>
        <path d={`M15-3l${w*.43}-2m12 6 ${w*.22}-1`} fill="none" stroke="#D7A778" strokeWidth={2.6}/>
        <ellipse rx={7} ry={8} fill="#E1B882"/><path d="M-2-3q7-3 4 5" fill="none" stroke="#967052" strokeWidth={2}/>
      </g>)}
  </g>;
}

function CarneiroNaMoita() {
  const f=useCurrentFrame(), sacode=Math.sin(f/5)*(.48+.52*Math.cos(f/19)**2);
  return <g transform={pos(200,1560)} stroke={CT} strokeWidth={5}>
    <ellipse cx={-6} cy={0} rx={119} ry={13} fill="#82634F" stroke="none" opacity={.36}/>
    <g transform="translate(-94 -4)" stroke="#6F5240" strokeWidth={6} fill="none">
      <path d="M-28 0q17-46 10-74l-16-36m20 63 15-42 4-52m-9 79 24-32 18-54m-24 68 37-20 14-29m-69 40-28-27-8-31"/>
      <path d="M-27-95l1-16m10 35 8-13m14-32 8-8m19-2 14-6m-3 21 12-6" strokeWidth={3}/>
    </g>
    <g transform={giro(1.7*sacode,-50,-140)}>
      <path d="M-27-70l7 35-7 29 12 4 14-31 3-33m57-4 7 31-3 32 13 1 9-34-5-38" fill="#A89177"/>
      <path d="M-48-67l5 30-11 31 13 5 19-34 7-29m42-4 8 35 1 30h15l4-37-4-37" fill="#D6BFA0"/>
      <path d="M-55-9l14 4-2 6-17-2Z M35-9h15l3 9H35Z M-28-11l12 3-1 5-14-1Z M62-12l14 1 2 6H61Z" fill="#594B47" strokeWidth={3}/>
      <path d="M79-111q23-1 20 31-14 4-23-14" fill="#EEE1C6"/>
      <path d="M-71-116q-5-16 10-26 0-20 23-21 10-15 28-10 18-12 34-2 21-8 33 7 26-3 31 17 17 7 11 26 10 16-5 30 0 16-20 19-10 16-28 9-15 13-31 4-20 11-33-4-21 6-29-12-21-1-20-22Z" fill="#F3E6CE"/>
      <path d="M-63-98q9 11 22 6 8 16 26 9 14 11 31 1 15 8 28-3 23 6 36-14-2 14-17 16-8 15-27 10-15 13-30 4-18 9-33-4-19 6-28-13Z" fill="#CFBFA4" stroke="none"/>
      <path d="M-23-137q0-12 12-11 6-8 16-3m18 30q5-11 17-7m9-16q7-7 14-3m-71 40q8 6 14-3" stroke="#C2AA8B" fill="none" strokeWidth={3}/>
      <g transform={giro(-3*sacode,-60,-146)}>
        <path d="M-70-152q-25-13-23-35 3-20 24-21 22 0 28 22-14-9-22-4-11 10 1 21Z" fill="#BD9768"/>
        <path d="M-46-153q-17-21-38-8-11 9-15 29l-12 15q-6 14 9 21 18 5 37-13 23-15 19-44Z" fill="#DECCAE"/>
        <path d="M-104-118q-9-1-11 7 3 9 15 8l6-9Z" fill="#715A50" strokeWidth={3}/>
        <ellipse cx={-86} cy={-137} rx={4} ry={5} fill={CT} stroke="none"/>
        <path d="M-67-145q15-7 29 6-7 11-18 7Z" fill="#D2B695"/>
        <path d="M-50-143q-19 1-23-19-4-22 16-31 20-8 35 7 14 16 6 33-9 21-29 15-15-4-13-18 2-13 14-11 7 2 6 9-4-5-9-1-4 6 4 8 10 2 15-10 4-13-6-20-12-8-22 0-12 10-4 26Z" fill="#BE935D"/>
        <path d="M-64-179l10 5m3-16 3 9m14-8-3 9m14 1-8 5m12 8-8 1m6 11-8-4" fill="none" stroke="#896644" strokeWidth={2.8}/>
      </g>
    </g>
    {/* A forquilha passa à frente da espira. O corpo recua em torno desse ponto. */}
    <path d="M-114 0q20-58 35-96l9-46 24-24-18 30-7 43-17 65-10 29Z" fill="#93714E" stroke="#584337" strokeWidth={4}/>
    <path d="M-82-78l-20-25-8-28 14 23 17 17m9-43-6-26 11 18m5-11 11-2 9-11-6 15-16 6" fill="#94724E" stroke="#584337" strokeWidth={3}/>
  </g>;
}

export function MonteMoria({hora="dia",altar=true,carneiro=false,subida=false}: {
  hora?:string; altar?:boolean; carneiro?:boolean; subida?:boolean;
}) {
  return <Quadro>
    <Ceu hora={hora}/><Macicos/><Encosta subida={subida}/>
    {carneiro && <CarneiroNaMoita/>}{altar && !subida && <Altar/>}
    {hora==="noite" && <rect width={W} height={H} fill="#202A50" opacity={.46}/>}
  </Quadro>;
}

// De perfil, mirando à esquerda. As quatro patas têm silhuetas independentes.
export function Jumento({x,y,s=1,flip=false}: {x:number;y:number;s?:number;flip?:boolean}) {
  const f=useCurrentFrame();
  return <g transform={pos(x,y,s)+" scale("+(flip?-1:1)+" 1)"} stroke={CT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cy={1} cx={1} rx={117} ry={13} fill="#4C4042" stroke="none" opacity={.28}/>
    <path d="M-65-117l14 58 2 50h14l3-57-2-59m87 3 17 43-9 30 8 37 12 2-3-37 16-38-8-47" fill="#827D80"/>
    <path d="M-85-185q30 21 67 12 67-15 103 8 27 20 18 61l-10 47-4 49-16 3-1-53 1-25-19-22q-42 17-83 4l-12 43-4 53-15 1-2-57-4-48q-25-13-32-37l-17-44Z" fill="#AAA6A5"/>
    <path d="M-87-149q18 28 39 37 48 17 103-5l24 31-4 50-2-26 1-25-22-16q-42 16-82 4l-10 28 2-36q-38-10-49-42Z" fill="#8D888C" stroke="none"/>
    <path d="M-59-124l-7 34 1 38m137-90 8 14 1 22" fill="none" stroke="#797479" strokeWidth={3}/>
    <path d="M-65-11l17-1 2 12h-25Z M71-12l16-2 2 14H66Z M-49-16h15l2 9-19 1Z M70-17l13-2 5 9-17 2Z" fill="#524A50" strokeWidth={3}/>
    <g transform={giro(8*Math.sin(f/18),95,-154)}>
      <path d="M91-159q31 9 28 63l3 11" fill="none" strokeWidth={8}/>
      <path d="M92-159q28 10 25 60" fill="none" stroke="#989094" strokeWidth={3.8}/>
      <path d="M119-103q14 6 9 24l-6 8-2-8-5 6q-8-15 4-30Z" fill="#514852" strokeWidth={3}/>
    </g>
    <path d="M-91-211q8-18 14-16l5 14 7-9 3 15 7-5 5 14 10 19-26 10Z" fill="#554C51"/>
    <path d="M-45-154q-21-21-32-54-5-18-21-18-20 1-24 21l-7 31-12 18q-2 14 16 18 16 3 34-24 9 33 27 42Z" fill="#A8A4A5"/>
    <g transform={giro(-4+4*Math.sin(f/20),-98,-216)}>
      <path d="M-106-213q-20-22-19-67 17 7 24 28l7 35Z" fill="#928D91"/>
      <path d="M-105-222q-13-19-16-45 12 13 16 45Z" fill="#C7A8A4" stroke="none"/>
    </g>
    <g transform={giro(4+5*Math.sin(f/17+.7),-94,-217)}>
      <path d="M-101-216q-4-45 14-75 11 16 4 44l-10 34Z" fill="#B4B0AF"/>
      <path d="M-98-223q2-32 11-51 3 23-11 51Z" fill="#D2AEA7" stroke="none"/>
    </g>
    <path d="M-125-174q-12 4-18 17-4 13 10 18 14 7 25-9l6-10Z" fill="#DAD4BF" strokeWidth={4}/>
    <path d="M-138-155l4-3m-2 15q7 3 12-1" strokeWidth={3}/>
    <ellipse cx={-110} cy={-194} rx={6} ry={7} fill={CT} stroke="none"/><circle cx={-112} cy={-197} r={1.8} fill="#FFEFDA" stroke="none"/>
    <path d="M-115-207q6-4 11-1" fill="none" strokeWidth={3}/>
    <path d="M-126-171l22 12 4-6-24-12Z M-105-162l18-59 5 2-17 60Z" fill="#986C4B" strokeWidth={2.8}/>
    <circle cx={-102} cy={-161} r={5} fill="#CFAB72" strokeWidth={2.5}/>
    <path d="M-45-175q40 4 85-7l28 11-9 64q-38 12-91 1Z" fill="#9B4D43"/>
    <path d="M-36-125q44 8 95-3l-1 12q-49 12-92 3Z" fill="#E2BA83" strokeWidth={2}/>
    <path d="M-37-173q37-7 74-12l22 7-7 13-87 7Z" fill="#BE9062" strokeWidth={4}/>
    <path d="M-20-164l9-1 3 73-9-2Z" fill="#70513F" strokeWidth={3}/>
    <path d="M9-158l40-5 12 15-1 39q-22 11-51 5l-8-31Z" fill="#B68A5B" strokeWidth={4}/>
    <path d="M5-156l43-7 12 11-9 22-29 7-19-13Z" fill="#CEAA78" strokeWidth={3.3}/>
    <path d="M28-136l8-1 3 19-8 2Z" fill="#785642" strokeWidth={2.4}/>
    <path d="M7-116l3 7m5-2 3 3m27-3 6-2" fill="none" stroke="#E5C493" strokeWidth={2.6}/>
  </g>;
}

function Abutre() {
  const f=useCurrentFrame(), t=f/112;
  return <g transform={pos(452+92*Math.cos(t),568+25*Math.sin(t))+" "+giro(11*Math.sin(t))}
    fill="#65565A" opacity={.87}>
    <path d="M-36-8l5-1 5 3-2-5 11 6 8 1 9 6 8-7 12-4 12-6-3 5 7-3-6 7-13 7-12 2-3 6-6 1-1-6-12-4-11-2Z"/>
    <path d="M-2 3l2-7 5-2 3 3-4 1-1 6Z"/>
  </g>;
}

function Desfiladeiro() {
  return <g>
    <path d="M0 745l91-26 136 13 26 56 70 20 38 59 127 25 51 65 139 22 114 151H0Z" fill="#C19077"/>
    <path d="M0 742l91-23 135 13-24 18-124 0-78 21Z M229 786l25-4 66 24-18 10-84-10Z M318 865l45-4 121 25-23 12-109-13Z" fill="#E4B791"/>
    <path d="M0 792l90-29 102 3 31 41 79 12 15 34-85-15-45-42-85-9L0 820Z M0 850l115-29 63 6 44 35 99 20 29 23-119-24-58-36-67-3L0 874Z" fill="#AE7E6B"/>
    <path d="M1080 595l-99 18-22 37-129 52-20 61-69 21-56 91-91 35-58 73-77 45-62 131h683Z" fill="#C9A285"/>
    <path d="M1080 595l-88 35-28 40-116 41-14 44 52-15 72-51 122-51Z M812 766l-68 18-54 93 31-24 41-48 70-23Z" fill="#E8C6A0"/>
    <path d="M1080 689l-109 44-72 48-58 15-45 43 103-33 91-54 90-24Zm0 69-99 43-81 46-112 27-50 57 86-38 90-21 97-49 69-19Z" fill="#B58F79"/>
    <path d="M0 770l86-27 64 1-56 7-94 30Z M205 786l35 15 42 5-47-1Z M1027 660l53-20v8l-53 18-47 24Z M834 789l41-15 37-24-24 23Z" fill="#E4B996"/>
    <path d="M0 868l127 15 93 57 101 14 81 68 94 17 80 53 138-130 86-11 75-60 205-66v434H0Z" fill="#C6A080"/>
    <path d="M0 866l121 11 107 57 101 16 74 66 85 17-100-2-82-59-100-14-91-53L0 893Zm682 166 45-64 71-23 79-59 203-65v22l-183 68-79 57-74 17Z" fill="#E2BC94"/>
    <path d="M0 1041l203-31 191 41 156 30 138-24 130-56 135-3 127-50v972H0Z" fill="#CCA081"/>
    <path d="M0 1119l147-39 137 7 95 23-129-11-107 3-143 37Z M854 1082l96-33 130-14v25l-118 6Z" fill="#B78B70"/>
    {/* A estrada serpenteia pelo vale e se alarga para ocupar o palco inteiro. */}
    <path d="M556 995q131 4 135 30 6 28-117 59-73 19-29 37 32 15 185 35 170 23 182 66 20 51-116 103-127 50-138 97-7 44 172 82 184 37 250 93v323H0v-399q113-125 385-205 263-70 301-94 51-28-79-53-186-36-210-69-27-36 117-68 145-32 142-52-1-15-100-25Z" fill="#E9C797"/>
    <path d="M559 995q146 2 139 34-7 29-120 57-40 10-46 18-16-15 44-31 121-30 110-52-7-15-127-26Z M910 1214q40 55-100 112-127 49-143 88-5 12 6 22-33-10-19-36 18-37 137-87 140-55 119-99Z" fill="#B98F70"/>
    <path d="M0 1530q130-128 399-202 241-64 295-98-20 35-149 76-278 82-395 145L0 1569Z M778 1546q175 40 302 103v35q-118-70-302-138Z" fill="#F3D8AC"/>
    <path d="M-15 1790q65-42 146-52l-31 21-58 13-44 29Z M761 1897q121-38 211-32l67 7-112 0Z" fill="#DAB68B"/>
    <Cascalho cor="#BB9875"/>
    <Moita x={950} y={1168} s={.65}/><Moita x={89} y={1284} s={.65}/>
  </g>;
}

function Rochedos() {
  return <g>
    <g stroke="#654A41" strokeWidth={5}>
      <path d="M-26 1277l-4-196 42-69 85-20 81 38 28 88-15 75-63 65-64 20Z" fill="#AD7D62"/>
      <path d="M-25 1081l42-65 77-19 76 36-67 2-55 41-34 77Z" fill="#D5A47C" stroke="none"/>
      <path d="M183 1053l18 68-14 66-62 65-68 16 38-51 49-46 14-78Z" fill="#886456" stroke="none"/>
      <path d="M-10 1274l24-83 47-34 61 11 23 42-14 52-50 27Z" fill="#BD906C"/>
      <path d="M2 1247l16-52 45-32 53 10-42 7-30 24Z" fill="#E5B98D" stroke="none"/>
      <path d="M924 1197l18-121 42-33 12-92 58-59 62-8 8 368-116-12Z" fill="#B58268"/>
      <path d="M932 1193l16-111 44-34 12-94 53-56 35-7-40 63-7 89-36 35-20 83Z" fill="#E0B18A" stroke="none"/>
      <path d="M1028 1040l48-32 31-4m-80 53 29-11m-895 29-36 24-18 38-19 19" fill="none" stroke="#8F6956" strokeWidth={3}/>
    </g>
    <Pedra x={968} y={1252} s={1.18} espelho/><Pedra x={891} y={1246} s={.38}/>
    <Pedra x={30} y={1768} s={1.62}/><Moita x={93} y={1753} s={1.06}/>
    <Pedra x={1037} y={1869} s={2.15} espelho/><Pedra x={924} y={1884} s={.54}/>
  </g>;
}

export function EstradaDeserto({hora="dia",pedras=true,jumento=false}: {
  hora?:string; pedras?:boolean; jumento?:boolean;
}) {
  return <Quadro><Ceu hora={hora} quente/><Macicos/><Abutre/><Desfiladeiro/>
    {pedras && <Rochedos/>}{jumento && <Jumento x={820} y={1740} s={1.24}/>}
    {hora==="noite" && <rect width={W} height={H} fill="#222747" opacity={.48}/>}
  </Quadro>;
}

function Fachada({noite}: {noite:boolean}) {
  const junta=noite?"#665968":"#B29578", clara=noite?"#A18C88":"#E6CAA0";
  const parede=noite?"#857576":"#D6B58E", face=noite?"#655B6A":"#AE8B70";
  const beiral=noite?"#AE9690":"#ECD4AD", sombra=noite?"#4B4658":"#846E60";
  const janela=noite?"#FFD28A":"#735647";
  return <g stroke={sombra} strokeWidth={4}>
    <path d="M306 1014V685l490-17 166 71v333Z" fill={parede}/>
    <path d="M796 668l166 71v333l-168-46Z" fill={face}/>
    <path d="M294 662l504-17 176 75v23l-177-69-503 18Z" fill={beiral}/>
    <path d="M302 694l494-17 166 69v14l-167-66-493 17Z" fill={sombra} stroke="none"/>
    {[326,387,448,510,571,632,693,754].map((x,i)=><path key={x} transform={pos(x,690-i*2)}
      d="M-5-3l12-1v13l-10 1Z" fill="#644F48" strokeWidth={2}/>)}
    <path d="M338 978V797q0-38 29-39t32 35v181Z" fill="#503E43"/>
    <path d="M347 975V802q0-28 18-33l12 8v194Z" fill="#946E53"/>
    {[[486,779],[624,774]].map(([x,y])=><g key={x} transform={pos(x,y)}>
      <path d="M0 0l66-3v72l-66 3Z" fill={janela}/>
      <path d="M0 0l66-3v10L8 9v60l-8 3Z" fill="#816651" stroke="none"/>
      <path d="M22 0v66m21-68v67" stroke="#795A47" strokeWidth={6}/>
      <path d="M-7 73l80-4 2 9-81 4Z" fill={beiral}/>
    </g>)}
    <g transform="translate(623 842)" strokeWidth={2.6}>
      <path d="M-7 0l80-3-8 52q-32 8-68 2Z" fill={noite?"#985B60":"#AE6557"}/>
      <path d="M-2 32q33 5 68-2l-1 7q-35 7-67 2Z" fill="#D6B188" stroke="none"/>
      <path d="M-3 43q32 6 68-1m-64 10-1 6m9-5-1 6m9-6-1 6m9-5-1 5m9-5-1 5m10-6-1 6m9-6-1 5m9-7-1 6" fill="none" stroke="#C29A7A" strokeWidth={2}/>
    </g>
    <path d="M838 780l45 17v61l-45-15Z" fill="#514957"/>
    <path d="M858 789v59" stroke={junta} strokeWidth={5}/>
    <path d="M285 947l494-15 228 81-2 206-711 37Z" fill={parede}/>
    <path d="M778 932l229 81-2 206-227-30Z" fill={face}/>
    <path d="M279 932l501-15 238 83-2 20-238-75-500 15Z" fill={beiral}/>
    <path d="M292 961l486-13 226 73v15l-227-67-485 10Z" fill={sombra} opacity={.62} stroke="none"/>
    {/* Juntas em trechos descontínuos deixam visível o reboco sobre a alvenaria. */}
    <g fill="none" stroke={junta} strokeWidth={3}>
      <path d="M414 754l51-2v-20l41-2m63 156 71-2v-24l39-1m53-133 2 19 37-1 M310 730l58-2m-34 1v17m56 152 62-2 1 21 41-2"/>
      <path d="M423 1036l75-3 1-26 35-1m-141 154 64-1v24l48-2m163-170 101-3m-31 2v24l32-1m43 89 60 14v-20l47 12m-26 65 72 12m-23-3v-24"/>
    </g>
    <path d="M512 1236v-136a89 89 0 0 1 178 0v132Z" fill={clara}/>
    {[-87,-59,-30,0,31,60,87].map(a=><path key={a} transform={giro(a,601,1100)} d="M601 1014v23" stroke={junta} strokeWidth={3}/>)}
    <path d="M533 1234v-135a68 68 0 0 1 136 0v132Z" fill={noite?"#F3AC60":"#E4AB69"}/>
    <path d="M544 1229v-129q0-43 31-57l23 18v153Z" fill="#946347"/>
    <path d="M553 1219v-121m15 113v-131m17 126v-137" fill="none" stroke="#77513F" strokeWidth={3}/>
    <path d="M601 1066l10-6v156l-10 5Z" fill="#C08854" stroke="none"/>
    <path d="M504 1234l188-5 18 9-212 6Z" fill={beiral}/>
    <path d="M716 1074l30-2v54l-30 1Z" fill="#4B4246"/>
    <path d="M828 1076l50 11v61l-50-9Z" fill={janela}/><path d="M852 1083v57" stroke="#79614E" strokeWidth={5}/>
    {/* A escada tem um patamar contínuo até a porta do andar superior. */}
    <path d="M60 1237l247-295 102-4v21l-29 15-1 263-226 9Z" fill={face}/>
    <path d="M283 1238v-63a31 31 0 0 1 62 0v60Z" fill={sombra}/>
    <path d="M288 1234v-57q0-18 13-24v79Z" fill="#79615A" stroke="none"/>
    <path d="M204 1198l52-2v-22l48-2m-45 50 44-2v-17l22-2m-1-125 40-2" fill="none" stroke={junta} strokeWidth={3}/>
    {Array.from({length:12},(_,i)=><g key={i} transform={pos(56+21*i,1225-24*i)}>
      <path d="M0 0l32-9 65-1-15 10Z" fill={beiral} strokeWidth={2.6}/>
      <path d="M0 0h82v18l-82 3Z" fill={parede} strokeWidth={2.8}/>
    </g>)}
    <path d="M304 947l28-12 78-1v15l-29 12-77 1Z" fill={clara}/>
  </g>;
}

function Poco({noite}: {noite:boolean}) {
  return <g transform={pos(106,1280,.82)} stroke={noite?"#484353":"#6D584A"} strokeWidth={4.5}>
    <ellipse cx={6} rx={112} ry={13} fill="#493E46" stroke="none" opacity={.25}/>
    <path d="M-86-67h173l-6 63q-72 23-160 0Z" fill={noite?"#837777":"#C4AA89"}/>
    <path d="M-80-34q81 18 163 0m-123-29-2 32m35 3v33m45-68-2 33" fill="none" strokeWidth={3}/>
    <ellipse cy={-65} rx={91} ry={22} fill={noite?"#A3928E":"#E0C7A5"}/>
    <ellipse cy={-66} rx={66} ry={12} fill="#48444C"/>
    <path d="M-72-73v-117l9-1 2 119Zm140-2v-119l10-2-1 120Z" fill="#907355"/>
    <path d="M-83-187l156-9 12 5-2 8-166 8Z" fill="#A4815C"/>
    <path d="M15-190q5 73-4 120m-4-121 1 11m5-12 1 11m5-11 1 9" fill="none" stroke="#BA9870" strokeWidth={3.2}/>
  </g>;
}

function Lamparina() {
  const f=useCurrentFrame(), id=React.useId(), tremor=Math.sin(f/5)*Math.cos(f/13);
  return <g transform={pos(733,1048)}>
    <Halo id={id} x={-5} y={-15} r={115} cor="#FFA449" op={.76+.07*tremor}/>
    <path d="M-22 8l48-2 5 6-52 3Z" fill="#725541" stroke="#463B40" strokeWidth={3}/>
    <path d="M-16-4l18 2q9-9 20-4l3 7q-20 15-37 2Z" fill="#C2824C" stroke="#533B36" strokeWidth={3.5}/>
    <path transform={giro(4*tremor,-14,-5)} d="M-15-4q-11-6-2-17l4-11q9 15 6 21-2 5-8 7Z" fill="#FFBC52"/>
    <path d="M-14-5q-5-5 2-14 6 9-2 14Z" fill="#FFF4BC"/>
  </g>;
}

function Talhas({noite}: {noite:boolean}) {
  return <g stroke={noite?"#50434A":"#684E42"} strokeWidth={4}>
    {[[947,1232,1],[997,1237,.66]].map(([x,y,s])=><g key={x} transform={pos(x,y,s)}>
      <ellipse cy={1} rx={36} ry={6} fill="#66545A" opacity={.4} stroke="none"/>
      <path d="M-15-68q-25-11-24 6 0 14 17 19m40-25q22-14 20 4-1 12-16 18" fill="none" strokeWidth={6}/>
      <path d="M-13-83h26l-2 14q2 9 13 17 21 24-8 47-15 11-30 0-30-29-10-50 15-10 13-16Z" fill={noite?"#A2766F":"#C1825C"}/>
      <path d="M10-70q2 10 12 19 18 22-10 45-8 3-15 1 21-18 18-39Z" fill={noite?"#846268":"#A36B55"} stroke="none"/>
      <ellipse cy={-82} rx={16} ry={5} fill="#76554F"/>
      <path d="M-24-42q20 6 45 0m-43 7q16 5 30 4" fill="none" stroke={noite?"#CCA08A":"#ECC28D"} strokeWidth={2.5}/>
    </g>)}
  </g>;
}

export function Hospedaria({hora="tarde",jumento=true}: {hora?:string; jumento?:boolean}) {
  const noite=hora==="noite", palha=noite?"#B4956C":"#C59F5D", id=React.useId();
  return <Quadro><Ceu hora={hora}/>
    <defs><filter id={id} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix"
      values=".35 0 0 0 .055 0 .35 0 0 .074 0 0 .39 0 .16 0 0 0 1 0"/></filter></defs>
    <g filter={noite?"url(#"+id+")":undefined}><Macicos/></g>
    <path d="M0 1180q261-27 450-8 232 13 630-66v814H0Z" fill={noite?"#978487":"#D8BA98"}/>
    <path d="M0 1268q297-60 534-52l341-35 205 3v36l-185 4-337 23-331 7Z" fill={noite?"#776876":"#B59B81"}/>
    <Fachada noite={noite}/>
    <path d="M525 1244l148-6 130 63 75 20-346 48-116-12Z" fill={noite?"#DBAD85":"#F3D1A3"} opacity={.61}/>
    <Poco noite={noite}/><Talhas noite={noite}/><Lamparina/>
    <g fill={noite?"#877579":"#C9AA89"}>
      <path d="M0 1537l130-32 112 3-98 9-96 27Z M901 1549l93-19 86-2v14l-72-4Z M-10 1842l199-48 109 3-121 12-129 36Z"/>
      <path d="M873 1808l113-24 94 4v14l-104-5Z M305 1377l67-7 53 2-75 6Z"/>
    </g>
    <Cascalho cor={noite?"#84737B":"#BF9E7E"}/>
    {[[61,1577,1.15],[88,1765,1.6],[894,1230,.72],[1022,1567,1.2],[949,1823,1.3]].map(([x,y,s])=>
      <g key={x} transform={pos(x,y,s)} stroke={palha} strokeWidth={3} fill="none">
        <path d="M-37 3l30-8m-11 10 32-13m-13 15 29-8m-46-9 32 11m15-5 19 4m-25 0 17-11m-61 11 19 2"/>
      </g>)}
    {jumento && <g strokeLinecap="round">
      <path d="M22 1696l1-230 11-8 9 7-3 230Z" fill="#977257" stroke={CT} strokeWidth={5}/>
      <Jumento x={170} y={1700} s={1.02}/>
      <path d="M66 1536q-36 42-33-22m-10 1 17-4m-17 10 17-5" fill="none" stroke="#4D4143" strokeWidth={6}/>
      <path d="M66 1536q-36 42-33-22m-10 1 17-4m-17 10 17-5" fill="none" stroke="#C4A479" strokeWidth={3}/>
    </g>}
  </Quadro>;
}
