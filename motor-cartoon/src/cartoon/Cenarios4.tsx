// Cenários 2D do vídeo "Entre o exército e o mar" (Êxodo 14): margem do Mar Vermelho (ou deserto), mar aberto com muros de água, mapa do Êxodo.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { W, H, rnd, Reboco, Halo, CT, Estrelas } from "./Cenarios";
const { fontFamily: ANTON } = loadFont();
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const S: React.CSSProperties = { position: "absolute", inset: 0 };

const CEUS: Record<string, [string, string, string]> = {
  tarde: ["#7A5C8A", "#E98A5A", "#F7C26B"],
  noite: ["#101640", "#1F2A66", "#3A4A8C"],
  dia: ["#5FA8DE", "#A9D4EE", "#F3E7C0"],
  manha: ["#E39A6B", "#F7C48A", "#FFE9B8"],
};
export const Ceu: React.FC<{ hora: string; h: number; id: string }> = ({ hora, h, id }) => {
  const [a, b, c] = CEUS[hora] || CEUS.dia;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.55" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect width={W} height={h} fill={`url(#${id})`} />
      {hora === "noite" && <><Estrelas n={60} seed={4} ymax={h - 200} /><circle cx={840} cy={240} r={74} fill="#F4EBC8" /><Halo x={840} y={240} r={300} cor="#CFD8FF" id={id + "-lua"} op={0.6} /></>}
      {hora === "tarde" && <><circle cx={300} cy={h - 120} r={120} fill="#FFE6A0" /><Halo x={300} y={h - 120} r={520} cor="#FFD58A" id={id + "-sol"} op={0.85} /></>}
      {hora === "manha" && <><circle cx={780} cy={h - 100} r={110} fill="#FFF1C0" /><Halo x={780} y={h - 100} r={500} cor="#FFE3A0" id={id + "-sol"} op={0.85} /></>}
      {hora === "dia" && <><circle cx={860} cy={260} r={80} fill="#FFF3C4" /><Halo x={860} y={260} r={300} cor="#FFF3C4" id={id + "-sol"} op={0.7} /></>}
    </g>
  );
};
export const AGUA: Record<string, [string, string]> = { tarde: ["#4A6FB0", "#2E4A8A"], noite: ["#1B2A66", "#0F1840"], dia: ["#4F8FC9", "#2F6BAA"], manha: ["#5A82B8", "#37609A"] };

/* ---------- MARGEM DO MAR VERMELHO (ou deserto, com mar={false}); poeira do exército e coluna de nuvem opcionais ---------- */
export const MargemMar: React.FC<{ hora: string; mar?: boolean; poeira?: boolean; nuvem?: boolean }> = ({ hora, mar = true, poeira, nuvem }) => {
  const frame = useCurrentFrame();
  const [a1, a2] = AGUA[hora] || AGUA.dia;
  const areia = hora === "noite" ? ["#6A6A8C", "#4A4A70"] : ["#D9B777", "#B08A4A"];
  const hz = mar ? 1000 : 1080; // linha do horizonte
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <Ceu hora={hora} h={hz} id="mm-ceu" />
      {mar ? (
        <g>
          <defs><linearGradient id="mm-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a1} /><stop offset="1" stopColor={a2} /></linearGradient></defs>
          <rect y={hz} width={W} height={400} fill="url(#mm-ag)" />
          {Array.from({ length: 16 }, (_, i) => { const r = rnd(i + 11); const x = ((r() * 1300 + frame * (1 + (i % 3) * 0.6)) % 1300) - 110, y = hz + 30 + (i / 16) * 330; return <path key={i} d={`M${x} ${y} q30 -16 60 0 q30 16 60 0`} stroke="#E6F2FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />; })}
        </g>
      ) : (
        <g>
          <path d={`M0 ${hz} Q260 ${hz - 120} 540 ${hz - 20} Q820 ${hz - 130} 1080 ${hz - 10} L1080 ${hz + 120} L0 ${hz + 120}Z`} fill={hora === "noite" ? "#4A4A70" : "#C99B55"} />
          <path d={`M0 ${hz + 60} Q300 ${hz - 40} 640 ${hz + 50} Q880 ${hz - 20} 1080 ${hz + 40} L1080 ${hz + 200} L0 ${hz + 200}Z`} fill={hora === "noite" ? "#55557A" : "#D6AC66"} />
        </g>
      )}
      {/* areia */}
      <path d={`M0 ${mar ? 1330 : 1180} Q260 ${mar ? 1290 : 1140} 560 ${mar ? 1340 : 1190} Q840 ${mar ? 1390 : 1240} 1080 ${mar ? 1330 : 1180} L1080 1920 L0 1920Z`} fill={areia[0]} stroke={CT} strokeWidth={6} />
      <Reboco x={0} y={mar ? 1340 : 1190} w={W} h={mar ? 580 : 730} n={22} seed={31} claro={areia[0]} escuro={areia[1]} />
      {mar && <path d="M0 1332 Q260 1292 560 1342 Q840 1392 1080 1332" stroke="#fff" strokeWidth={14} fill="none" opacity={0.7} strokeLinecap="round" strokeDasharray="60 36" />}
      {Array.from({ length: 12 }, (_, i) => { const r = rnd(i + 51); const x = r() * W, y = 1420 + r() * 460, rx = 14 + r() * 24; return <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx * 0.55} fill="#C9BFA5" stroke={CT} strokeWidth={3} opacity={0.9} />; })}
      {/* coluna de nuvem entre o povo e o exército */}
      {nuvem && (
        <g>
          <rect x={150} y={420} width={190} height={960} rx={90} fill="#F7F1DE" stroke={CT} strokeWidth={6} opacity={0.95} />
          <Halo x={245} y={900} r={420} cor="#FFE9A8" id="mm-col" op={0.8} />
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={245 + Math.sin(frame / 14 + i) * 18} cy={520 + i * 230} rx={90} ry={50} fill="#fff" opacity={0.6} />)}
        </g>
      )}
      {/* poeira do exército que se aproxima (cresce com o tempo) */}
      {poeira && Array.from({ length: 26 }, (_, i) => {
        const r = rnd(i + 71); const cresce = interpolate(frame, [0, 120], [0.6, 1.25], clamp);
        const x = (680 + r() * 460 + Math.sin(frame / 12 + i) * 16), y = hz - 60 + r() * 220 - ((frame * (0.5 + r())) % 60);
        return <ellipse key={i} cx={x} cy={y} rx={(40 + r() * 70) * cresce} ry={(20 + r() * 34) * cresce} fill="#C9A06B" opacity={0.5} />;
      })}
    </svg>
  );
};

/* ---------- MAR ABERTO: dois muros de água em perspectiva, corredor de areia; fecha com o tempo; carros presos ---------- */
// Vento de leste (direita para esquerda). A espuma da crista acompanha o mesmo
// Bézier que desenha cada muro; o spray se dissipa antes de chegar ao mar antigo.
const VentoLeste = ({ frame, forca }: { frame: number; forca: number }) => <g opacity={forca}>
  {Array.from({ length: 19 }, (_, i) => {
    const u = ((frame * (3.3 + i % 4) + i * 167) % 1420) / 1420;
    const x = 1250 - u * 1420, y = 560 + i * 59 + 16 * Math.sin(u * 5 + i);
    const rajada = i%5===0 ? "q-46 15 -99 1 c-54 -16 -61 -44 -40 -42 c24 2 21 38 -35 35 l-44 -4" : "q-46 10 -91 1 t-54 -3 m-14 1 -24 3";
    return <path key={i} d={`M${x} ${y} ${rajada}`}
      fill="none" stroke="#F0F5E8" strokeWidth={3.1 + i%3} strokeLinecap="round" opacity={.78 * Math.sin(Math.PI * u)}/>;
  })}
</g>;

/** abre_t0/abre_t1 em frações da cena. Informar um limite ativa a abertura,
 * o outro assume 0 ou 1. Com fecha, o fechamento espera o fim da abertura. */
export const MarAberto: React.FC<{ hora: string; dur: number; fecha?: boolean; carros?: boolean; abre_t0?: number; abre_t1?: number }> = ({ hora, dur, fecha, carros, abre_t0, abre_t1 }) => {
  const frame = useCurrentFrame();
  const animar = abre_t0 !== undefined || abre_t1 !== undefined;
  const inicio = (abre_t0 ?? 0) * Math.max(1,dur-1), fim = (abre_t1 ?? 1) * Math.max(1,dur-1);
  const linear = !animar ? 1 : fim <= inicio ? Number(frame >= inicio) : Math.min(1, Math.max(0, (frame-inicio)/(fim-inicio)));
  const aberto = linear*linear*(3-2*linear);
  const fechaInicio = animar ? Math.max(fim, dur*.25) : dur*.25;
  const fechaFim = animar ? Math.min(dur-1, Math.max(dur*.85, fechaInicio+dur*.28)) : dur*.85;
  const t = fecha && fechaFim>fechaInicio ? interpolate(frame, [fechaInicio, fechaFim], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) : 0;
  const [a1, a2] = AGUA[hora] || AGUA.dia;
  const topI = aberto===1 ? 430 + 110*t : 540-110*aberto;
  const botI = aberto===1 ? 80 + 460*t : 540-460*aberto;
  const topD = 1080 - topI, botD = 1080 - botI;
  const wob = (k: number) => Math.sin(frame / 10 + k) * 10;
  const nivel = (y: number, k: number) => aberto===1 ? y+wob(k) : 1000+(y-1000)*aberto+wob(k)*(.55+.45*aberto);
  const crista = (dir: boolean) => dir
    ? `M1080 ${nivel(380,5)} Q960 ${nivel(340,6)} 840 ${nivel(420,7)} Q720 ${nivel(340,8)} ${topD-20*aberto} ${nivel(600,9)}`
    : `M0 ${nivel(380,0)} Q120 ${nivel(340,1)} 240 ${nivel(420,2)} Q360 ${nivel(340,3)} ${topI+20*aberto} ${nivel(600,4)}`;
  const vento = Math.sin(Math.PI*linear);
  const espuma = (lado: number) => Array.from({ length: 7 }, (_, i) => {
    const f = 0.12 + i * 0.13; const yy = 760 + f * 1160; const xx = lado < 0 ? topI + (botI - topI) * ((yy - 1000) / 920) : topD + (botD - topD) * ((yy - 1000) / 920);
    return <path key={i} d={`M${xx - 70 * lado} ${yy} q${28 * lado} -18 ${60 * lado} 0 q${28 * lado} 18 ${60 * lado} 0`} stroke="#EAF6FF" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} />;
  });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <Ceu hora={hora} h={1000} id="ma-ceu" />
      <defs>
        <linearGradient id="ma-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a1} /><stop offset="1" stopColor={a2} /></linearGradient>
      </defs>
      {/* corredor de areia com perspectiva */}
      <rect y={1000} width={W} height={920} fill={hora === "noite" ? "#4A4A70" : "#C9A66A"} />
      <polygon points={`${topI},1000 ${topD},1000 ${botD},1920 ${botI},1920`} fill={hora === "noite" ? "#6A6A8C" : "#E2C384"} stroke={CT} strokeWidth={6} />
      {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${topI + (botI - topI) * f + 40} ${1000 + f * 920} q60 -14 120 0`} stroke="#B08A4A" strokeWidth={5} fill="none" opacity={0.7} />)}
      {/* muros de água (esquerdo e direito) */}
      <path d={`${crista(false)} L${topI} 1000 L${botI} 1920 L0 1920Z`} fill="url(#ma-agua)" stroke={CT} strokeWidth={7} />
      <path d={`${crista(true)} L${topD} 1000 L${botD} 1920 L1080 1920Z`} fill="url(#ma-agua)" stroke={CT} strokeWidth={7} />
      {aberto<1 && <g>
        {/* No início a superfície é contínua, inclusive onde os dois muros se encontram. */}
        <g opacity={Math.max(0,1-linear/.16)}>
          <path d={`M-5 ${998+wob(0)} q114 -13 232 -2 t232 0 t232 0 t232 0 t232 0 V1926 H-5Z`} fill="url(#ma-agua)" stroke={a1} strokeWidth={10}/>
        </g>
        {[-1,1].map(lado => <g key={lado}>
          <defs><clipPath id={`ma-face${lado}`}><path d={`${crista(lado===1)} L${lado===1?topD:topI} 1000 L${lado===1?botD:botI} 1920 H${lado===1?1080:0}Z`}/></clipPath></defs>
          <g clipPath={`url(#ma-face${lado})`}>
            <g opacity={vento} transform={lado===1 ? "translate(1080 0) scale(-1 1)" : undefined}>
              {/* As lâminas de água curvam para cima junto à borda do corredor. */}
              <path d={`M${topI-34} ${nivel(571,4)} Q${topI+9} 960 ${topI-47} 1119 Q${botI+69} 1590 ${botI-19} 1922 H${botI+18} L${topI+9} 1000 L${topI+34} ${nivel(588,4)}Z`}
                fill={hora==="noite"?"#5684A9":"#76BDCC"}/>
              {Array.from({length:5},(_,i)=>{
                const y=1150+i*184+12*Math.sin(frame/12+i);
                const x=topI+(botI-topI)*((y-1000)/920);
                return <g key={i} transform={`translate(${x} ${y})`}>
                  <path d="M-350 28 Q-271 45 -218 25 Q-161 0 -123 8 Q-64 17 -36 -32 Q-36 5 -81 24 Q-108 37 -157 27 Q-210 18 -239 37 Q-284 54 -350 46Z" fill="#8AC6D3" opacity=".47"/>
                  <path d="M-183 16 q29 -7 55 -1 m15 0 q52 2 69 -28 M-65 70 q40 -32 42 -75" fill="none" stroke="#C6E7E6" strokeWidth={4} opacity=".76"/>
                </g>;
              })}
            </g>
          <g opacity={1-aberto}>
            {Array.from({length:14},(_,i)=>{
              const x = ((i*253+frame*(1.4+i%3))%760)-106+(lado===1?480:0);
              const y = 1024+i*65 - 420*aberto + 9*Math.sin(frame/14+i);
              return <path key={i} d={`M${x} ${y} q32 -12 66 -3 t54 -2 m17 0 24 -3`} stroke="#AED8E4" strokeWidth={4+i%3} fill="none" strokeLinecap="round"/>;
            })}
          </g></g>
          <path d={crista(lado===1)} stroke="#D5ECEC" fill="none" strokeWidth={9} opacity={vento}/>
          {[.24,.63,.89].map((u,i)=>{
            const v=1-u, meio=lado===1?8:3, ponta=lado===1?9:4;
            const y=v*v*nivel(420,meio-1)+2*u*v*nivel(340,meio)+u*u*nivel(600,ponta);
            const x=v*v*240+2*u*v*360+u*u*(topI+20*aberto);
            const s=(.55+i*.21)*vento;
            return <g key={i} opacity={vento} transform={`translate(${lado===1?1080-x:x} ${y}) scale(${lado===1?-s:s} ${s})`}>
              <path d="M-45 -3 Q-29 -7 -17 -22 Q-5 -41 10 -36 Q25 -33 19 -20 Q13 -27 8 -21 Q0 -10 14 -7 Q26 -12 36 3 Q14 -2 4 4 Q-7 10 -16 1 Q-25 -6 -45 -3Z" fill="#D9F1EF"/>
              <path d="M-17 7 q11 -5 22 0 t18 1" fill="none" stroke="#99CEDD" strokeWidth={4}/>
            </g>;
          })}
          {Array.from({length:9},(_,i)=>{
            const u=((frame+i*13)%43)/43, x=lado===1?topD:topI;
            return <ellipse key={i} cx={x+lado*(22+i*17)-45*u} cy={nivel(590-i*15,lado===1?9:4)-Math.sin(Math.PI*u)*(20+i*4)}
              rx={4+3*u} ry={2+i%3} fill="#EAF6FF" opacity={vento*(1-u)}/>;
          })}
        </g>)}
      </g>}
      <g opacity={aberto**3}>{espuma(-1)}{espuma(1)}</g>
      {/* peixes nos muros */}
      {[[120, 900], [180, 1300], [960, 1050], [900, 1500]].map(([x, y], i) => <g key={i} transform={`translate(${x+(1-aberto)*(i%2?33:-30)},${y+(1-aberto)*(190+i*23)}) rotate(${7*vento*Math.sin(frame/11+i)})`} opacity={aberto===1 ? .8 : Math.min(.8,aberto*1.5)}>
        <ellipse rx={34} ry={14} fill="#F2B04A" stroke={CT} strokeWidth={3}/><polygon points="30,0 52,-12 52,12" fill="#F2B04A" stroke={CT} strokeWidth={3}/>
        {aberto<1 && <g opacity={vento} stroke={CT} strokeWidth={2}>
          <path d="M-7 -13 l14 -9 6 10 M-2 3 l12 8 2 -7" fill="#CE863E"/><circle cx={-20} cy={-3} r={2.3} fill={CT}/>
          <path d="M-11 -7 q5 7 0 13" fill="none"/>
        </g>}
      </g>)}
      {vento>0 && aberto<1 && <VentoLeste frame={frame} forca={vento}/>}
      {/* respingos quando os muros se fecham */}
      {fecha && t > 0.4 && Array.from({ length: 14 }, (_, i) => { const r = rnd(i + 91); return <circle key={i} cx={540 + (r() - 0.5) * 360 * (1 - t * 0.4)} cy={1000 + r() * 800 - (frame * (1 + r())) % 120} r={10 + r() * 16} fill="#EAF6FF" opacity={0.7 * t} />; })}
      {/* carros de guerra com as rodas presas */}
      {carros && [[470, 1200, 0.8, -8], [640, 1380, 1.05, 6], [430, 1600, 1.3, -5]].map(([x, y, s, rot], i) => (
        <g key={i} opacity={aberto===1 ? 1 : Math.max(0,(aberto-.85)/.15)} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
          <rect x={-70} y={-70} width={140} height={60} rx={10} fill="#8A5A2E" stroke={CT} strokeWidth={6} />
          <rect x={-70} y={-70} width={140} height={14} rx={6} fill="#C8962E" stroke={CT} strokeWidth={4} />
          <line x1={70} y1={-40} x2={150} y2={-20} stroke={CT} strokeWidth={8} strokeLinecap="round" />
          <g transform="translate(215,-24) scale(-0.9,0.9)">
            <path d="M-44 -4 Q-44 -26 -10 -26 L30 -26 Q50 -24 50 -2 Q50 16 30 18 L-14 18 Q-44 18 -44 -4Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-30 -20 L-50 -62 L-32 -70 L-6 -22Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-50 -62 Q-82 -70 -90 -50 Q-86 -38 -66 -42 L-38 -50Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
            <polygon points="-48,-66 -44,-86 -34,-68" fill="#B07A3A" stroke={CT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-46 -68 Q-28 -62 -12 -26" fill="none" stroke="#3A2416" strokeWidth={9} strokeLinecap="round" />
            <circle cx={-72} cy={-54} r={3.5} fill={CT} />
            {[[-30, -34], [-14, -12], [24, 28], [40, 46]].map(([x, xf], i) => <g key={i}><line x1={x} y1={14} x2={xf} y2={58} stroke={CT} strokeWidth={9} strokeLinecap="round" /><line x1={x} y1={14} x2={xf} y2={58} stroke="#B07A3A" strokeWidth={4} strokeLinecap="round" /></g>)}
            <path d="M50 -10 Q76 -4 70 32" fill="none" stroke="#3A2416" strokeWidth={9} strokeLinecap="round" />
          </g>
          <circle cx={-6} cy={-6} r={44} fill="#6B3F2A" stroke={CT} strokeWidth={7} />
          <circle cx={-6} cy={-6} r={36} fill="none" stroke="#C8962E" strokeWidth={4} />
          {[0, 45, 90, 135].map((g) => <line key={g} x1={-6 - 36 * Math.cos(g * Math.PI / 180)} y1={-6 - 36 * Math.sin(g * Math.PI / 180)} x2={-6 + 36 * Math.cos(g * Math.PI / 180)} y2={-6 + 36 * Math.sin(g * Math.PI / 180)} stroke={CT} strokeWidth={4} />)}
          <rect x={-60} y={22} width={110} height={14} rx={7} fill="#7A6A4A" opacity={0.6} />
        </g>
      ))}
    </svg>
  );
};

/* ---------- MAPA DO ÊXODO: Egito, deserto e Mar Vermelho ---------- */
export const MapaExodo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [26, 96], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  const pop = (a: number) => interpolate(frame, [a, a + 10, a + 16], [0, 1.15, 1], clamp);
  const r = rnd(7);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#EBDDB8" />
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={83} claro="#F5EBCF" escuro="#CDB783" />
      <rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#8A6A40" strokeWidth={8} />
      {/* Mar Vermelho (direita) e rio Nilo (esquerda) */}
      <path d="M760 520 Q900 620 880 820 Q860 1000 960 1180 Q1040 1320 980 1560 L1050 1560 L1050 520Z" fill="#4F8FC9" stroke={CT} strokeWidth={6} opacity={pop(10)} />
      <path d="M200 520 Q260 760 180 980 Q120 1180 200 1420" stroke="#4F8FC9" strokeWidth={46} fill="none" strokeLinecap="round" />
      {Array.from({ length: 14 }, (_, i) => { const x = 330 + r() * 360, y = 760 + r() * 760; return <path key={i} d={`M${x} ${y} q40 -34 80 0 q40 -34 80 0`} stroke="#B9955A" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      {/* trajeto tracejado: Egito -> deserto -> Mar Vermelho */}
      <path d="M270 1380 Q420 1200 520 1060 Q640 900 800 860" stroke="#B8322A" strokeWidth={14} fill="none" strokeDasharray="32 26" strokeLinecap="round" style={{ clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` }} />
      {/* Egito: pirâmide */}
      <g transform={`translate(250,1380) scale(${pop(8)})`}>
        <polygon points="-120,60 0,-110 120,60" fill="#E2C384" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        <polygon points="0,-110 120,60 40,60" fill="#C9A66A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
        <polygon points="130,60 190,-30 250,60" fill="#E2C384" stroke={CT} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <text x={290} y={1500} textAnchor="middle" fontFamily={ANTON} fontSize={60} fill={CT} letterSpacing={2}>EGITO</text>
      <text x={540} y={1040} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill="#8A6A40" letterSpacing={6}>DESERTO</text>
      <text x={880} y={780} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill="#fff" stroke={CT} strokeWidth={3} paintOrder="stroke" letterSpacing={2}>MAR</text>
      <text x={880} y={836} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill="#fff" stroke={CT} strokeWidth={3} paintOrder="stroke" letterSpacing={2}>VERMELHO</text>
      {/* povo caminhando */}
      <g transform={`translate(${270 + (800 - 270) * t * 0.9},${1380 - 520 * t})`} opacity={t > 0.02 ? 1 : 0}>
        {[0, 1, 2].map((i) => <circle key={i} cx={i * 22} cy={-i * 8} r={10} fill="#3B2A4A" stroke={CT} strokeWidth={3} />)}
      </g>
      <text x={540} y={420} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#8A6A40" letterSpacing={8}>MAPA</text>
    </svg>
  );
};
