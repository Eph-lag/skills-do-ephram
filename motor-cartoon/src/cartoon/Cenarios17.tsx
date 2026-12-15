import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const serie = (n: number) => Array.from({ length: n }, (_, i) => i);
const pos = (x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${s})`;
const limitar = (n: number) => Math.min(1, Math.max(0, n));
const suave = (t: number) => limitar(t) ** 2 * (3 - 2 * limitar(t));
const Quadro = ({ children }: React.PropsWithChildren) =>
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}
    strokeLinecap="round" strokeLinejoin="round">{children}</svg>;

function useQuadroInicial(fracao?: number) {
  const { durationInFrames } = useVideoConfig();
  return fracao === undefined ? undefined : Math.round(limitar(fracao) * (durationInFrames - 1));
}

const horas: Record<string, [string,string,string,number,number]> = {
  manha: ["#8FB7CC","#FFDEAF","#FFF3CD",330,512],
  dia: ["#76B6CF","#E4EACF","#FFF5CF",442,317],
  tarde: ["#999DB7","#F7C192","#FFE8AF",781,557],
  por: ["#857DA4","#F4AC8B","#FFDF9D",756,649],
  noite: ["#1F2947","#606181","#FFEDC7",306,357],
};

function Ceu({hora}: {hora: string}) {
  const id = React.useId(), f = useCurrentFrame();
  const [alto, baixo, luz, x, y] = horas[hora === "meio" ? "dia" : hora] ?? horas.manha;
  return <g>
    <defs><linearGradient id={id} x2="0%" y2="100%"><stop stopColor={alto}/><stop offset="1" stopColor={baixo}/></linearGradient></defs>
    <rect width={W} height={1320} fill={`url(#${id})`}/>
    {hora === "noite" && <Estrelas n={77} seed={149} ymax={842}/>}
    <Halo id={id+"luz"} x={x} y={y} r={hora === "noite" ? 123 : 208} cor={luz} op={.65}/>
    {hora === "noite"
      ? <path transform={pos(x,y)} d="M19-37A42 42 0 1 0 38 21Q-12 38-10-6Q-8-26 19-37Z" fill={luz}/>
      : <circle cx={x} cy={y} r={52} fill={luz}/>}
    <g transform={pos(17*Math.sin(f/110),0)} fill={baixo} opacity={hora === "noite" ? .21 : .73}>
      <path d="M-71 313q83-31 181-28 52-27 104-18l-38 12 131 0-76 14-110 0-80 19Z M568 399q62-22 145-22 53-30 114-21l-56 16 143-5-70 16-108 0-78 14Z"/>
      <path d="M74 587l94-15 111 1-59 10-79 1Z M692 231l97-17 79 4-59 7Z"/>
    </g>
  </g>;
}

function Santuario() {
  return <g stroke="#876F60" strokeWidth={3.5}>
    <path d="M224 887h633v209H224Z" fill="#D7C3AA"/>
    <path d="M210 878h661v16H210Z M332 682l37-18h324l47 20v397H332Z" fill="#F7EBD5"/>
    <path d="M688 665l52 20v397h-52Z" fill="#CEB59F"/>
    <path d="M325 665h369l54 20v19l-55-15H325Z" fill="#C89B53"/>
    <path d="M321 649h377l55 21-5 15-55-17H325Z" fill="#F4DEAB"/>
    {serie(23).map(i => <path key={i} d={`M${331+i*16} 648l4-15 4 15Z`} fill="#D7AF60" strokeWidth={1.6}/>)}
    <path d="M354 714h316v27H354Z M368 748h25v323h-25Z M632 748h25v323h-25Z" fill="#E3C68F"/>
    <path d="M357 718h310v5H357Z M358 736h309v4H358Z" fill="#FFF1CD" stroke="none"/>
    {serie(12).map(i=><path key={i} transform={pos(372+i*25,730)} d="M-7 0l7-3 7 3-7 3Z" fill="#AC844F" stroke="none"/>)}
    <g stroke="#C9B5A1" strokeWidth={2.5} fill="none">
      <path d="M334 792h31m-22-4v-30h19m-29 116h32m-13 0v39h12m301-116h21m-11 0v34h12m-20 92h21"/>
      <path d="M697 756l40 12m-25-8v36l25 8m-40 136 39 13m-20-7v36"/>
    </g>
    <path d="M328 692h365l46 15v13l-47-14H329Z" fill="#AB947F" stroke="none" opacity={.53}/>
    <path d="M402 1057V770h222v287Z" fill="#C6994D"/>
    <path d="M416 1057V784h194v273Z" fill="#F8DC94"/>
    <path d="M438 1057V809h150v248Z" fill="#85684F"/>
    <path d="M452 1057V825h122v232Z" fill="#695156"/>
    <path d="M457 829h112v218H457Z" fill="#905F63" stroke="none"/>
    <path d="M470 835v201m19-201v201m52-201v201m18-201v201" stroke="#A87670" strokeWidth={5}/>
    <g fill="#F2CB73" stroke="#BA9154" strokeWidth={2.8}>
      <path d="M423 776q29 17 54 1t47-1q28 13 56-1 14-7 27-4" fill="none"/>
      {[441,472,511,550,584].map((x,i)=><g key={x} transform={pos(x,777+i%2*4)}>
        <path d="M0 2q-9-14-16-10 1 9 16 10q9-12 15-8-3 8-15 8Z"/>
        <circle cx={-3} cy={5} r={3.8}/><circle cx={3} cy={5} r={3.8}/><circle cy={10} r={3.5}/>
      </g>)}
    </g>
    {serie(7).map(i=><g key={i}>
      <path d={`M${313-i*19} ${1050+i*20}h${446+i*38}l10 11H${302-i*19}Z`} fill="#F0DBB9"/>
      <path d={`M${302-i*19} ${1061+i*20}h${467+i*38}v10H${302-i*19}Z`} fill="#C6A78D"/>
    </g>)}
  </g>;
}

// As bases das colunas delimitam a faixa de circulação do pátio.
function Portico({espelho = false}: {espelho?: boolean}) {
  return <g transform={espelho ? "translate(1080 0) scale(-1 1)" : undefined}>
    <path d="M-35 377l420 509v232L-35 1281Z" fill="#AB9182"/>
    <path d="M-15 544l383 382v55L-15 698Z" fill="#BDA596"/>
    {[[88,1175,.81],[212,1124,.58],[285,1096,.40],[337,1073,.29]].map(([x,y,s])=>
      <g key={x} transform={pos(x,y,s)}>
        <path d="M-32 0v-334q-1-37 30-44 34-6 35 30V-8Z" fill="#8C7A72"/>
        <path d="M-32 0v-334q-2-47 36-44-28 10-27 49V-1Z" fill="#776B66"/>
        <path d="M-35-330q-2-52 34-56 35-3 37 39" stroke="#CDB69E" strokeWidth={7} fill="none"/>
      </g>)}
    {[[367,1091,.40],[315,1118,.55],[249,1153,.74],[154,1207,1.02],[12,1282,1.44]].map(([x,y,s])=>
      <g key={x} transform={pos(x,y,s)} stroke={s>1.3 ? CT : "#806D60"} strokeWidth={4}>
        <path d="M-23-577Q-21-365-31-36h62Q21-365 23-577Z" fill="#E6D0AF"/>
        <path d="M8-573h14q-1 245 8 534H9q3-300-1-534Z" fill="#B69B85" stroke="none"/>
        <path d="M-14-550l-7 480m16-479-3 487" fill="none" stroke="#FAE9C9" strokeWidth={4}/>
        <path d="M-32-434q29 4 56 1m-50 183q23 3 50 0" fill="none" stroke="#BCA48F" strokeWidth={2}/>
        <path d="M-44-617h88v13l-11 5q-4 16-12 23h-42q-9-9-12-23l-11-5Z" fill="#ECD7B8"/>
        <path d="M-34-601q14 7 14 17-13-4-14-17Z M-12-597q12 2 12 15-12-3-12-15Z M23-602q-12 8-13 18 13-5 13-18Z" fill="#BFA38A" strokeWidth={2}/>
        <path d="M-29-579h58v9h-58Z M-34-36h68l3 12h-74Z M-40-23h80v12h-80Z M-46-10h92V0h-92Z" fill="#F1DFC1"/>
      </g>)}
    <g stroke="#68574F" strokeWidth={4}>
      <path d="M-22 197l408 634v46L-22 360Z" fill="#E4C9A5"/>
      <path d="M-22 205l408 626v17L-22 249Z" fill="#F6E2C3"/>
      <path d="M-22 298l408 558v22L-22 364Z" fill="#BE9F81"/>
      <path d="M-22 357l408 516v15L-22 393Z" fill="#F0D8B7"/>
    </g>
    {serie(12).map(i=>{
      const t=i/12, x=383*(1-(1-t)**1.6), y=249+1.54*x, s=1-x/510;
      return <path key={i} transform={pos(x,y,s)} d="M0 0l10 15v15L0 15Z" fill="#947969"/>;
    })}
  </g>;
}

function Lajes() {
  const linhas=[1190,1211,1241,1283,1340,1418,1522,1662,1849,2098];
  return <g>
    <rect y={1130} width={W} height={790} fill="#E5CBA6"/>
    {linhas.slice(0,-1).map((y,i)=>{
      const base=linhas[i+1], passo=(y-1050)*.67, passoBase=(base-1050)*.67;
      return <g key={y} stroke="#B79B80" strokeWidth={1.6+i*.28}>
        {serie(17).map(j=>{
          const k=j-8+i%2*.5;
          return <path key={j} d={`M${540+k*passo} ${y}h${passo}L${540+(k+1)*passoBase} ${base}h-${passoBase}Z`}
            fill={["#E9D2B0","#E6CCAA","#ECD6B5","#E5CAA6"][(i*3+j*7)%4]}/>;
        })}
      </g>;
    })}
    <path d="M0 1249l156-36 332 93-89 1-318-62-81 29Z M0 1310l65-29 352 140-109-13Z" fill="#A08879" opacity={.34}/>
    <g opacity={.13}><Reboco x={0} y={1300} w={1080} h={610} n={36} seed={172} claro="#FFF0C7" escuro="#B49173"/></g>
  </g>;
}

function Pedra({x,y,s}: {x:number; y:number; s:number}) {
  return <g transform={pos(x,y,s)}>
    <ellipse cx={9} cy={1} rx={46} ry={8} fill="#AC9279"/>
    <path d="M-37-3l5-16 20-13 26 3 19 17-6 11-27 5Z" fill="#B8A79B" stroke={CT} strokeWidth={4.5}/>
    <path d="M-31-16l20-12 22 3-9 9-17 6Z" fill="#E5D5BE"/>
    <path d="M4-13l11-10 15 12-6 8-27 4Z" fill="#8F807B"/>
  </g>;
}

export const PatioTemplo: React.FC<{hora?: string; pedras?: boolean}> = ({hora="manha", pedras=true}) =>
  <Quadro>
    <Ceu hora={hora}/>
    <path d="M0 965l159-82 86 27 152-72 136 50 131-79 70 17 123-73 127 44 96-50v430H0Z" fill="#B3A398"/>
    <Lajes/><Santuario/><Portico/><Portico espelho/>
    {pedras && [[82,1615,.74],[154,1640,.43],[274,1828,.94],[853,1771,.67],[976,1708,1.04],[1014,1730,.42]].map(([x,y,s])=>
      <Pedra key={x} x={x} y={y} s={s}/>)}
    {hora === "noite" && <rect width={W} height={H} fill="#283657" opacity={.38}/>}
  </Quadro>;

function Alvenaria({x,y,w,h,perto=false}: {x:number; y:number; w:number; h:number; perto?:boolean}) {
  const id=React.useId(), altura=perto ? 57 : 47, largura=perto ? 137 : 107;
  const cores=perto ? ["#625E70","#696374","#605C6D","#726A78"] : ["#716C7B","#79717F","#6C687A","#807783"];
  return <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h}/></clipPath></defs>
    <g clipPath={`url(#${id})`}><rect x={x} y={y} width={w} height={h} fill="#514E62"/>
      {serie(Math.ceil(h/altura)).map(i=>serie(Math.ceil(w/largura)+1).map(j=>{
        const bx=x+(j-i%2*.5)*largura, by=y+i*altura, tom=(i*5+j*7)%4;
        return <g key={i+"-"+j} transform={pos(bx,by)}>
          <path d={`M2 7l6-6h${largura-17}l7 6v${altura-15}l-6 6H8l-7-5Z`} fill={cores[tom]}/>
          {(i+j)%3===0 && <path d={`M9 6l${largura*.49} -1m${largura*.12} 0h9`} stroke="#A3989E" strokeWidth={2.5} opacity={.53}/>}
        </g>;
      }))}
    </g>
  </g>;
}

function Flame({x,y,s=1,fase=0}: {x:number; y:number; s?:number; fase?:number}) {
  const f=useCurrentFrame()+fase, a=Math.sin(f*.29), b=Math.sin(f*.47);
  return <g transform={pos(x,y,s)}>
    <path d={`M-42 0Q-65-32-45-73q-1 30 16 34Q-39-94 ${-6+13*a} ${-148+9*b}Q-10-94 12-83q11-16 14-41Q52-91 35-55q17-7 21-37Q75-35 40-3Q4 21-42 0Z`} fill="#E9703D" stroke="#723F3E" strokeWidth={4}/>
    <path d={`M-30-2q-16-21-6-45l12 18q-4-34 ${18+9*b}-65-4 29 18 42l9-23q14 29 0 50 16-10 20-24Q43 14-4 9Z`} fill="#FFAE4E"/>
    <path d={`M-15 2q-8-17 1-41l7 16 12-36q1 19 13 37 7 21-11 27Z`} fill="#FFF1AB"/>
  </g>;
}

function Tocha({x,y}: {x:number; y:number}) {
  const id=React.useId(), f=useCurrentFrame();
  return <g transform={pos(x,y)}>
    <Halo id={id} x={0} y={-26} r={113+4*Math.sin(f*.32+x)} cor="#FF9E53" op={.78}/>
    <path d="M-4 65l-7-70 18-1-3 71Z" fill="#9F6D56" stroke={CT} strokeWidth={4}/>
    <path d="M-16 30l21 1-1 8-21-2Z M-13 0l25-2-3 12-18 1Z" fill="#514755" stroke={CT} strokeWidth={3}/>
    <Flame x={0} y={0} s={.30} fase={x}/>
  </g>;
}

function CasaNoturna() {
  const luz=React.useId();
  return <g>
    <path d="M0 805V648h79v-47h103v43h113v48h116v-76h80v-43h113v67h74v-89h119v-38h51v53h110v59h122v269Z" fill="#4E536F"/>
    <g fill="#67687C">
      <path d="M71 598l111-3 14 5-13 6H72Z M484 569l122-3 10 7-124 5Z M672 548l129-3 11 7-137 5Z M786 512l67-3 9 7-68 5Z"/>
      <path d="M404 614l87-2v8h-84Z M948 624l134 3v7l-134-2Z"/>
    </g>
    <path d="M98 624h11v19H98Z M120 624h11v19h-11Z M511 594h15v24h-15Z M705 582h11v19h-11Z M811 535h13v17h-13Z" fill="#353D56"/>
    <path d="M540 595h10v17h-10Z M879 603h9v14h-9Z" fill="#C49B78" opacity={.60}/>
    <path d="M302 695q4-58 13-80-2-28 14-56 2 23 13 49 13 28 6 56l10 32Z M365 696q-6-27 4-60 0-31 13-56 1 27 11 53 7 22 4 62Z" fill="#40495F"/>
    <path d="M-12 1249V649l305 27v554Z" fill="#615F74"/>
    <Alvenaria x={0} y={712} w={1080} h={542}/>
    <path d="M0 693l1080 0v28H0Z" fill="#948998" stroke="#494657" strokeWidth={4}/>
    <path d="M0 721h1080v16H0Z" fill="#5D596D"/>
    {/* Portão de duas folhas, com aduelas ao redor do vão. */}
    <g transform="translate(227 1039)">
      <path d="M-133 214V0a133 133 0 0 1 266 0v214Z" fill="#A0959C" stroke="#484554" strokeWidth={5}/>
      <path d="M-103 214V0a103 103 0 0 1 206 0v214Z" fill="#403F51" stroke="#534D59" strokeWidth={5}/>
      {serie(9).map(i=><path key={i} d="M103 0h30" transform={`rotate(${-180*i/8})`} stroke="#625E6B" strokeWidth={3.5}/>)}
      <path d="M-92 212V1a92 92 0 0 1 184 0v211Z" fill="#776466" stroke="#3A3647" strokeWidth={4}/>
      {[-72,-49,-24,0,25,50,73].map(x=><path key={x} d={`M${x} ${-Math.sqrt(91**2-x*x)}V213`} stroke="#524850" strokeWidth={x===0 ? 6 : 3}/>)}
      <path d="M-90 44h78v11h-78Z M12 44h78v11H12Z M-90 142h78v10h-78Z M12 142h78v10H12Z" fill="#4F4853"/>
      {[-15,15].map(x=><circle key={x} cx={x} cy={89} r={7} fill="none" stroke="#C09E7C" strokeWidth={3}/>)}
    </g>
    {/* Galeria alta. O peitoril é o apoio para a figura inserida pelo motor. */}
    <path d="M530 1039V884a170 170 0 0 1 340 0v155Z" fill="#9C8E94" stroke="#534D5A" strokeWidth={5}/>
    <defs><linearGradient id={luz} x2="1" y2=".45"><stop stopColor="#99705F"/><stop offset=".45" stopColor="#D4966A"/><stop offset="1" stopColor="#FACE90"/></linearGradient></defs>
    <path d="M558 1031V884a142 142 0 0 1 284 0v147Z" fill={`url(#${luz})`} stroke="#584A52" strokeWidth={4}/>
    {serie(11).map(i=><path key={i} transform={`rotate(${-180*i/10} 700 884)`} d="M843 884h26" stroke="#6F6471" strokeWidth={3}/>)}
    <path d="M558 1031V884a142 142 0 0 1 229-113q-79-27-147 22-65 46-63 119v119Z" fill="#7E605C"/>
    <path d="M529 1029h342v15H529Z" fill="#B5A193" stroke="#554956" strokeWidth={4}/>
    <path d="M539 1045h322l-10 12H546Z" fill="#5B5364"/>
    <Tocha x={428} y={995}/><Tocha x={999} y={903}/>
    <path d="M-24 658l121 30v559l-121 36Z" fill="#5C586C" stroke={CT} strokeWidth={6}/>
    <path d="M-18 632l124 36v30l-124-31Z" fill="#928496" stroke={CT} strokeWidth={5}/>
    <path d="M-9 753l99 22m-108 91 56 12v-45m7 192 48 11m-111 101 43 8 3-45" fill="none" stroke="#474557" strokeWidth={4}/>
    <Alvenaria x={782} y={1149} w={310} h={114} perto/>
    <path d="M770 1150l24-16h299v16Z" fill="#A49AA3" stroke="#4D475A" strokeWidth={3.5}/>
    <path d="M770 1150h323v16H770Z" fill="#807787" stroke="#4D475A" strokeWidth={3.5}/>
  </g>;
}

function Galo({inicio}: {inicio?:number}) {
  const f=useCurrentFrame(), t=inicio===undefined ? 0 : limitar((f-inicio)/18);
  const canto=t===1 ? 0 : Math.sin(t*Math.PI), asa=canto*(.62+.38*Math.sin(t*Math.PI*5));
  return <g transform={pos(860,1148,.92)} stroke={CT} strokeWidth={3.8}>
    <path d="M-6-30l3 25-12 5m12-5 10 4m9-28 3 25-10 4m10-4 12 4" fill="none" stroke="#B88A52" strokeWidth={5}/>
    <path d="M16-62q8-48 42-46 24 2 30 36-17-20-31-14 25 6 27 41-15-24-34-24 23 14 19 39-13-23-38-25Z" fill="#395860"/>
    <path d="M29-65q16-37 36-32m-30 32q18-22 32-13" stroke="#75918A" fill="none" strokeWidth={3}/>
    <path d="M-43-79q10-17 27 0 19 19 54 5-6 46-39 53-31 8-45-22Z" fill="#BC6946"/>
    <g transform={`rotate(${5*Math.sin(f/36)-15*canto} -35 -60) translate(0 ${-16*canto})`}>
      <path d="M-51-91q-7-18 6-29 17-10 28 5 3 14 0 34l11 30-16-9 0 12-13-13-4 9q-13-12-12-39Z" fill="#DF9956"/>
      <path d="M-51-114q-10-10-1-19l8 6q-3-20 6-20l7 18q7-17 12-12l2 19q6-4 9-2-1 13-14 15Z" fill="#BD4647"/>
      <path d="M-48-96q-5 22-14 13-5-8 5-17Z" fill="#B54749"/>
      <path d="M-49-106l-22 6 22 4Z" fill="#EFBE69"/>
      <path d="M-50-96l-17-3 17 9Z" transform={`rotate(${-29*canto} -49 -97)`} fill="#E4A05D"/>
      <circle cx={-44} cy={-109} r={3.1} fill={CT} stroke="none"/>
    </g>
    <g transform={`rotate(${-67*asa} -17 -62)`}>
      <path d="M-23-62q14-15 34-2l28-9-4 10 13-3-10 12 10-2q-22 30-53 21-18-5-18-27Z" fill="#9D5944"/>
      <path d="M-12-54q10 13 33 4m-27 5q10 8 22 4" fill="none" stroke="#D08956" strokeWidth={3}/>
    </g>
  </g>;
}

function Fogueira() {
  const f=useCurrentFrame(), id=React.useId();
  return <g transform={pos(330,1640)}>
    <g transform="scale(1 .31)"><Halo id={id} x={0} y={0} r={377+7*Math.sin(f*.29)} cor="#FF9E56" op={.88}/></g>
    <Halo id={id+"ar"} x={0} y={-89} r={148} cor="#F59A53" op={.42}/>
    <ellipse cy={1} rx={85} ry={17} fill="#473B43"/>
    <path d="M-68-1l122-28 9 13L-54 12Z M-60-26l124 20-7 18L-70-10Z" fill="#7A5142" stroke={CT} strokeWidth={5}/>
    <path d="M-53-17l69 12m0-11 32-7" stroke="#DA8251" strokeWidth={4}/>
    <Flame x={0} y={-16} s={1.04}/>
    {[[-72,0,.46],[-48,10,.39],[4,14,.43],[50,8,.48],[77,-2,.34]].map(([x,y,s])=><Pedra key={x} x={x} y={y} s={s}/>)}
    {serie(15).map(i=>{
      const t=((f*(.8+i%3*.21)+i*19)%66)/66;
      return <path key={i} transform={pos((i%5-2)*9+Math.sin(t*7+i)*21*t,-77-158*t)} d="M0 0q-5-6 2-12 3 6-2 12Z"
        fill={i%3 ? "#FFC472" : "#FFE4A4"} opacity={Math.sin(t*Math.PI)}/>;
    })}
  </g>;
}

export const PatioSacerdote: React.FC<{galo_t?:number; fogueira?:boolean}> = ({galo_t, fogueira=true}) => {
  const inicio=useQuadroInicial(galo_t);
  return <Quadro>
    <Ceu hora="noite"/>
    <rect y={1184} width={W} height={736} fill="#706673"/>
    <path d="M0 1240l280 2 255 49-304-9-231 22Z M1080 1254l-178-8-306 72 359-33Z" fill="#544F63"/>
    <g opacity={.24}><Reboco x={0} y={1350} w={1080} h={560} n={51} seed={782} claro="#938393" escuro="#554C61"/></g>
    <path d="M-18 1782l127-26 53 4 26-12m702 65 61-24 88-3 49-26 M42 1424l93-11 55 2m489 112 40-8 23 3" stroke="#554F63" strokeWidth={4} fill="none"/>
    <CasaNoturna/><Galo inicio={inicio}/>{fogueira && <Fogueira/>}
  </Quadro>;
};

// calmo é o quadro local de início da bonança (30 fps). Pivô do casco e do elenco: 540,1600.
function forcaDoMar(frame:number, tempestade:boolean, calmo?:number) {
  if (!tempestade) return 0;
  return calmo===undefined ? 1 : 1-suave((frame-calmo)/24);
}
export function balancoBarco(frame:number, tempestade:boolean, calmo?:number):number {
  return 4*Math.sin(frame/10.5)*forcaDoMar(frame,tempestade,calmo);
}

function NuvemTemporal({x,y,s,cor}: {x:number; y:number; s:number; cor:string}) {
  return <g transform={pos(x,y,s)}>
    <path d="M-397 0q29-47 89-40 7-56 65-62 13-42 76-47 35-59 105-40 30-45 86-37 69-7 101 48 49-10 79 26 57-11 92 30 62-5 89 41 46-4 78 22-73 2-133 21-62 17-129 12-65 25-157 20-75 17-133 8-58 14-126 7Z" fill={cor}/>
    <path d="M-325 0q55-20 122-15 41-22 89-17 33-25 79-19 30-26 72-15-26 4-54 23-43 1-81 24-62 0-91 13Z" fill="#C0BEBC" opacity={.18}/>
  </g>;
}

const linhaColinas = "M0 0v-71l66-9 52-27 60 7 79-53 52 12 87 47 49-12 51 22 69-28 42 9 104-73 71 19 39-23 113 57 70-10 76 30V0Z";
function Lago({forca,vento}: {forca:number; vento:boolean}) {
  const f=useCurrentFrame(), id=React.useId(), paz=1-forca;
  const raio=vento && (f%113<3 || (f%113>=7 && f%113<9));
  return <g>
    <defs>
      <linearGradient id={id+"ceu"} x2="0" y2="1"><stop stopColor="#86BBD1"/><stop offset=".76" stopColor="#F5DBAD"/><stop offset="1" stopColor="#FFEDC4"/></linearGradient>
      <linearGradient id={id+"chuva"} x2="0" y2="1"><stop stopColor="#30374E"/><stop offset=".65" stopColor="#666C80"/><stop offset="1" stopColor="#9BA2A5"/></linearGradient>
      <linearGradient id={id+"lago"} x2="0" y2="1"><stop stopColor="#D1DDC5"/><stop offset=".52" stopColor="#8AB9B4"/><stop offset="1" stopColor="#5F9FAD"/></linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}ceu)`}/>
    <Halo id={id+"sol"} x={802} y={553} r={186} cor="#FFF1C5" op={.91}/><circle cx={802} cy={553} r={55} fill="#FFF3CB"/>
    <path d="M-18 335l107-24 131 2 94-18 69 4-108 20-94 1-76 14Z M679 386l176-25 98 3-88 15Z" fill="#FBEBD0" opacity={.65}/>
    <rect width={W} height={1160} fill={`url(#${id}chuva)`} opacity={forca}/>
    {forca>0 && <g opacity={forca}>
      <g transform={pos(-paz*535+23*Math.sin(f/53),0)}>
        <NuvemTemporal x={158} y={324} s={1.52} cor="#4C5269"/>
        <NuvemTemporal x={-55} y={617} s={1.31} cor="#414960"/>
        <NuvemTemporal x={197} y={793} s={.74} cor="#596177"/>
      </g>
      <g transform={pos(paz*565+29*Math.sin(f/47),0)}>
        <NuvemTemporal x={869} y={182} s={1.76} cor="#3C435B"/>
        <NuvemTemporal x={852} y={497} s={1.22} cor="#4E536B"/>
        <NuvemTemporal x={1129} y={698} s={1.31} cor="#42495F"/>
      </g>
    </g>}
    {raio && <g fill="#F3E9D0">
      <rect width={W} height={1190} opacity={.12}/>
      <path d="M834 485l-44 113 35-7-57 111 22-80-30 5Z M799 575l42-38-30 43Z"/>
    </g>}
    <g transform="translate(0 1140)">
      <path d={linhaColinas} fill="#9EADAD"/>
      <path d="M0-38l86-25 56 7 122-68 69 26 88 48 64-15 85 21 170-85 61 17 50-28 137 68 92 6V0H0Z" fill="#79999A"/>
      <path d={linhaColinas} fill="#535F72" opacity={.75*forca}/>
    </g>
    <rect y={1140} width={W} height={780} fill={`url(#${id}lago)`}/>
    <g opacity={paz}>
      <path transform="translate(0 1140) scale(1 -.61)" d={linhaColinas} fill="#94B1AC" opacity={.71}/>
      <path d="M706 1151h182l-91 5 65 4-115 4 37 4-79 2 68-9-90-4Z" fill="#F6E4B7"/>
      {serie(21).map(i=>{
        const y=1177+i*26, x=799+26*Math.sin(i*3.72), largura=16+i*3+21*Math.sin(i*2.35);
        return <path key={i} d={`M${x-largura} ${y}q${largura} -4 ${2*largura} 0l-${largura} 4Z`} fill="#F8E4B5" opacity={.82-i*.021}/>;
      })}
    </g>
    <rect y={1140} width={W} height={780} fill="#4D7685" opacity={forca}/>
  </g>;
}

// A crista curva sobre si mesma. Achatá-la em torno da linha d'água preserva o horizonte.
function Onda({y,s,forca,velocidade,cor,espuma}: {y:number; s:number; forca:number; velocidade:number; cor:string; espuma:string}) {
  const f=useCurrentFrame(), periodo=494*s, deslocamento=(f*velocidade)%(3*periodo);
  const altura=s*(.014+.986*forca);
  return <g transform={`translate(${deslocamento} ${y}) scale(${s} ${altura})`} opacity={forca}>
    <rect x={-3*494} y={0} width={W/s+4*494} height={Math.max(2,(H-y)/altura+2)} fill={cor}/>
    {serie(Math.ceil(W/periodo)+4).map((_,i)=><g key={i} transform={`translate(${(i-3)*494} 0) scale(1 ${[1,.77,.90][i%3]+.13*Math.sin(f/14+i%3*2)})`}>
      <path d="M0 0C85 1 151-20 211-107Q274-202 348-167q29 14 30 43-27-25-54-5-18 15-5 44Q346-20 494 0v3H0Z" fill={cor}/>
      <path d="M158-48q39-44 66-89 61-89 133-32 21 17 21 45-17-17-31-17-23-1-33 18-8 18 3 40-19-14-18-40-18 4-20 25-8-14-4-29-26 4-43 30l6-21q-31 18-46 41Z" fill={espuma}/>
      <path d="M54 4q69-7 124-47 27-21 44-43-48 83-145 98Z M322-61q30 42 116 58-66-2-113-38Z" fill={espuma} opacity={.43}/>
      <path d="M308-183q4-12 18-13-5 9-18 13Z M342-188q13-16 31-11-10 11-31 11Z M368-175q14-6 22 1-16 3-22-1Z" fill={espuma}/>
    </g>)}
  </g>;
}

function Casco({forca}: {forca:number}) {
  const f=useCurrentFrame(), vento=forca*Math.sin(f/7);
  return <g strokeLinejoin="round">
    {/* Mastro lateral e verga inclinada. A vela quadrada larga deixa a popa visível. */}
    <g stroke={CT} strokeWidth={6}>
      <path d="M229 1599l9-997q3-13 13-9l-1 1006Z" fill="#A27650"/>
      <path d="M236 1464l9-825" stroke="#D9A771" strokeWidth={3}/>
      <path d={`M157 679l505-155q-20 80 ${24+14*vento} 162 23 48 ${45+13*vento} 74-28 59-29 112-8 40 3 73Q467 ${957+17*vento} 184 1052q57-127 34-206-16-92-61-167Z`}
        fill={`rgb(${235-28*forca},${215-29*forca},${179-23*forca})`}/>
      <path d="M164 684q58 119 71 202 9 75-30 142l72-26q46-138-39-339Z M556 567q-15 81 16 158 30 77 11 200l50-5q18-107-18-200-26-74-17-165Z" fill="#B39780" opacity={.58} stroke="none"/>
      <path d={`M306 650q53 109 63 190t-15 146 M459 602q3 73 33 146t23 197`} fill="none" stroke="#A38976" strokeWidth={3.2}/>
      <path d="M143 673l528-163 6 11-530 165Z" fill="#A47D58"/>
    </g>
    <g fill="none" stroke="#5E5149" strokeWidth={4}>
      <path d="M146 684Q159 999 110 1532M671 520Q811 1088 963 1537 M188 1050q-7 211-72 474"/>
      {serie(9).map(i=><path key={i} transform={pos(162+i*58,675-i*18)} d="M-3 0q-6 12 1 18l4-2-2-17" stroke="#6D5949"/>)}
    </g>
    <g fill="none" stroke="#9E826B" strokeWidth={2.6}>
      {serie(7).map(i=><path key={i} transform={pos(248+i*60,864-i*17)} d="M-3 0l5 7 2 13m-1-14 5 9"/>)}
      <path d="M211 1020q149-59 256-74m123-20 91-10" stroke="#F3DFC1"/>
    </g>
    {/* Convés horizontal em repouso. As extremidades sobem para formar a proa e a popa. */}
    <g stroke={CT} strokeWidth={7}>
      <path d="M44 1467q58 57 144 81h704q73-22 136-88-7 189-122 283-141 96-405 92-300-5-391-119-44-69-66-249Z" fill="#996345"/>
      <path d="M67 1501q57 49 119 56h710q65-21 111-62l-26 60-48 45H142Z" fill="#CC9D6C"/>
      <path d="M111 1545q26 23 56 31h753l54-28-39 52H142Z" fill="#E1B684" strokeWidth={4}/>
      <path d="M48 1466q48 96 92 134h800q62-56 89-141l7 7q-12 106-87 155H135q-62-57-98-149Z" fill="#D4A371"/>
    </g>
    <path d="M89 1635q64 60 165 68 379 30 595-8 64-12 111-43-73 134-232 153-214 32-418-3-172-33-221-167Z" fill="#80533F"/>
    <g stroke="#573E36" strokeWidth={4} fill="none">
      <path d="M81 1598q48 56 95 62 368 49 715-1 44-6 87-47 M106 1682q80 52 189 61 339 25 537-17 54-13 93-45 M171 1750q91 47 205 53 277 18 448-37"/>
      <path d="M189 1638l119 6m24 2 47 1m195 38 86-3m-461 14 43 12 57 5m443-65 78-6m-334 124 116-1"/>
    </g>
    <g fill="#503E38">{[169,282,413,551,685,823,919].map((x,i)=><g key={x}><circle cx={x} cy={1635+4*Math.sin(i/2)} r={4}/><circle cx={x-6} cy={1680+21*Math.sin(i/2)} r={3.5}/></g>)}</g>
    <g stroke={CT} strokeWidth={4.5}>
      <path d="M743 1574h160v16H743Z M750 1590h12v10h-12Z M885 1590h11v10h-11Z" fill="#845C45"/>
      <path d="M740 1575q8-11 4-27l8-5q26 10 67 4 45-7 68-4l10-5q-4 12 4 25l-3 10q-38-5-75 3-48 7-74-3Z" fill="#AA7270"/>
      <path d="M749 1567q31 8 73 0t68-2" fill="none" stroke="#E0A88A" strokeWidth={3}/>
      <path d="M752 1548l9 8m122-8-9 7" stroke="#785553" strokeWidth={3}/>
    </g>
    <g transform="translate(288 1585)" fill="none" stroke="#836A50" strokeWidth={4}>
      {[0,1,2].map(i=><ellipse key={i} cy={-i*3} rx={29-i*4} ry={7-i} />)}
      <path d="M27-1q35 10 56-2"/>
    </g>
    {forca>0 && <g opacity={forca} fill="#9CC2C2">
      <path d={`M132 1565q47 9 88 6l28 8 73 4-44 7-70-2 23 6-64-6Z M482 1586q52-8 ${85+vento*14}-3l55-6-16 8 33 2-75 9Z`}/>
    </g>}
  </g>;
}

function AguaPorCima({x,y,espelho=false,fase,forca}: {x:number; y:number; espelho?:boolean; fase:number; forca:number}) {
  const f=useCurrentFrame(), t=((f+fase)%53)/53, pulso=Math.sin(Math.PI*t)**2;
  return <g transform={`translate(${x} ${y}) scale(${espelho ? -1 : 1} 1) scale(${.54+.56*pulso} ${.12+1.06*pulso*forca})`} opacity={forca*pulso}>
    <path d="M-96 17q57 8 78-13 17-35-12-78-10-15-28-33 39 5 67 47-4-53-34-90 46 15 67 80 11-29 0-61 32 31 19 79 29-27 25-69 24 35-1 83l33-24q-6 45-58 67Z" fill="#ABCDD0"/>
    <path d="M-59-110q33 2 64 46-14-47-32-85 28 9 42 48-12-8-20-15l13 33-9-5 11 36Z M64-62q22-28 22-57 11 26-2 54Z" fill="#E0E5DA"/>
    {serie(14).map(i=><ellipse key={i} transform={`translate(${(i%5-2)*24+t*(i%3-1)*65} ${-79-(i*37)%102-45*pulso+t*t*41}) rotate(-24)`}
      rx={3+i%3} ry={6+i%4} fill="#D1E1DD"/>)}
  </g>;
}

export const BarcoTempestade: React.FC<{tempestade?:boolean; calmo_t?:number}> = ({tempestade=true, calmo_t}) => {
  const f=useCurrentFrame(), inicio=useQuadroInicial(calmo_t);
  const forca=forcaDoMar(f,tempestade,inicio), vento=tempestade && (inicio===undefined || f<inicio);
  const linhaDagua=React.useId();
  return <Quadro>
    <Lago forca={forca} vento={vento}/>
    {forca>0 && <g>
      <Onda y={1183} s={.57} forca={forca} velocidade={1.9} cor="#587E8C" espuma="#9DB4B7"/>
      <Onda y={1357} s={.98} forca={forca} velocidade={3.6} cor="#426C7B" espuma="#B4CCCC"/>
      <Onda y={1541} s={1.43} forca={forca} velocidade={5.1} cor="#365C70" espuma="#9FC4C7"/>
    </g>}
    <defs><clipPath id={linhaDagua}><rect width={W} height={1806+100*forca}/></clipPath></defs>
    <g clipPath={`url(#${linhaDagua})`}><g transform={`rotate(${balancoBarco(f,tempestade,inicio)} 540 1600)`}>
      <Casco forca={forca}/>
      {forca>0 && <g><AguaPorCima x={102} y={1580} fase={3} forca={forca}/><AguaPorCima x={980} y={1589} espelho fase={29} forca={forca}/></g>}
    </g></g>
    <g opacity={1-forca}>
      <path d="M237 1803q197 6 323 2l259-1q-161 11-291 10-179-3-291-11Z" fill="#587F83"/>
      <path d="M205 1807q114 2 175 8l-111-3Z M581 1818l191-8 77-1-128 8Z M316 1828l131-3 92 3-129 3Z" fill="#C2D6C5"/>
    </g>
    {forca>0 && <Onda y={1931} s={1.12} forca={forca} velocidade={6.7} cor="#32596B" espuma="#B2CED0"/>}
    {vento && <g stroke="#C6D8DD" strokeLinecap="round">
      {serie(119).map(i=>{
        const x=(((i*367-f*(6+i%3))%1220)+1220)%1220-70, y=(i*521+f*(20+i%5))%2020-50;
        return <path key={i} d={`M${x} ${y}l${-8-i%7} ${25+i%19}`} strokeWidth={1.7+i%2} opacity={.27+.07*(i%4)}/>;
      })}
    </g>}
  </Quadro>;
};
