// Mateus 26 — Jerusalém e o monte das Oliveiras.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const Quadro = ({ children }: React.PropsWithChildren) => (
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}
    strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const Jerusalem = () => <g>
  <path d="M0 0 V-38 H53 V-56 H99 V-31 H142 V-68 H180 V-53 H225 V-32 H266 V-58 H310
    V-42 H352 V-80 H388 V-60 H431 V-45 H475 V-73 H520 V-48 H562 V-27 H610 V0Z" fill="#696981" />
  <path d="M236 -45 V-84 H253 V-117 H350 V-84 H366 V-45Z" fill="#9290A0" />
  <path d="M248 -118 H355 V-109 H248Z M269 -101 H277 V-84 H269Z M290 -101 H298 V-84 H290Z M311 -101 H319 V-84 H311Z" fill="#525672" />
  <path d="M-5 1 V-35 H50 V-48 H82 V-29 H197 V-47 H227 V-30 H396 V-52 H429 V-32 H538 V-47 H568 V-30 H616 V3Z" fill="#414964" />
  <path d="M308 0 v-13 q9 -23 18 0 V0Z" fill="#282E48" />
  <path d="M61 -39 h5 m143 1 h5 m192 -5 h6 m144 3 h5" stroke="#E0B479" strokeWidth={4} />
</g>;

const Lamparina = ({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) => {
  const halo = React.useId();
  const frame = useCurrentFrame();
  const chama = Math.sin(frame / 5 + x) + 0.4 * Math.sin(frame / 3 + y);
  return <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <Halo x={32} y={-47} r={155} id={halo} cor="#FFC470" op={0.53 + chama * 0.035} />
    <ellipse cx={4} cy={2} rx={45} ry={7} fill="#694337" opacity={0.62} />
    <g stroke={CT} strokeWidth={4.5}>
      <path d="M-27 -26 C-56 -46 -58 -6 -27 -10 L-26 -18 Q-46 -17 -43 -25 Q-42 -31 -29 -19Z" fill="#AF6341" />
      <path d="M-34 -23 Q-26 -37 -6 -34 Q9 -32 20 -29 L44 -38 L40 -23 Q33 -17 24 -15 Q17 5 -11 1 Q-34 -2 -34 -23Z" fill="#CB7D50" />
      <ellipse cx={-6} cy={-26} rx={17} ry={6} fill="#5A3833" />
      <path d="M30 -30 l5 -14" strokeWidth={5} />
    </g>
    <path d={`M34 -38 Q19 -45 29 -63 Q31 -53 35 -56 Q42 -66 ${37 + chama * 4} -82 Q57 -59 42 -42Z`} fill="#FFAF42" />
    <path d="M34 -40 Q29 -47 37 -59 Q43 -48 38 -40Z" fill="#FFF5C7" />
  </g>;
};

const abertura = "M-119 0 V-286 C-119 -432 119 -432 119 -286 V0Z";
const JanelaCeia = ({ x, direita }: { x: number; direita?: boolean }) => {
  const recorte = React.useId();
  return <g transform={`translate(${x} 888)`}>
    <defs><clipPath id={recorte}><path d={abertura} /></clipPath></defs>
    <path d={abertura} fill="#2D324E" stroke={CT} strokeWidth={38} />
    <path d={abertura} fill="none" stroke="#BC997D" strokeWidth={26} />
    <g clipPath={`url(#${recorte})`}>
      <g transform={`translate(${direita ? -550 : -180} -405)`}><Estrelas n={140} seed={26} ymax={400} /></g>
      {direita && <circle cx={49} cy={-282} r={23} fill="#F4E5C7" />}
      <path d="M-126 -93 Q-61 -144 3 -120 T127 -151 V5 H-126Z" fill="#595C76" />
      <g transform={`translate(${direita ? -350 : -160} 4) scale(.88)`}><Jerusalem /></g>
    </g>
    <path d="M-143 -1 H143 L150 16 L141 32 H-141 L-150 16Z" fill="#BF9876" stroke={CT} strokeWidth={6} />
  </g>;
};

export const Ceia: React.FC<{ hora: string }> = () => {
  const luzEsquerda = React.useId();
  const luzDireita = React.useId();
  return <Quadro>
    <rect width={W} height={H} fill="#977869" />
    <g opacity={0.47}><Reboco x={0} y={200} w={W} h={1275} n={58} seed={26} claro="#B9987D" escuro="#765D59" /></g>
    <path d="M0 0 H1080 V100 L939 240 H136 L0 122Z" fill="#594744" stroke={CT} strokeWidth={8} />
    {[117, 381, 647, 917].map(x => <path key={x} d={`M${x} -8 h50 L${205 + x * 0.64} 237 h-31Z`} fill="#765B4E" stroke={CT} strokeWidth={6} />)}
    <path d="M0 102 L138 218 H941 L1080 86 V140 L947 267 H129 L0 155Z" fill="#62483F" stroke={CT} strokeWidth={8} />
    <path d="M0 157 L132 269 V1457 L0 1539Z M1080 140 L948 268 V1456 L1080 1538Z" fill="#745E5B" />
    <JanelaCeia x={321} /><JanelaCeia x={759} direita />
    <path d="M0 1540 L132 1457 H948 L1080 1540 V1920 H0Z" fill="#A77F66" stroke={CT} strokeWidth={7} />
    <Halo x={189} y={1470} r={410} id={luzEsquerda} cor="#F3B16C" op={0.5} />
    <Halo x={880} y={1470} r={380} id={luzDireita} cor="#F3B16C" op={0.47} />
    <path d="M85 1574 L992 1574 L1141 1817 H-75Z" fill="#B89869" stroke="#62483D" strokeWidth={6} />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${22 - i * 7} ${1772 + i * 10} h${1036 + i * 14}`} stroke="#80634E" strokeWidth={4} />)}
    {[[100, 1577, -13], [344, 1548, 3], [657, 1552, -4], [973, 1582, 13]].map(([x, y, giro], i) =>
      <g key={x} transform={`translate(${x} ${y}) rotate(${giro})`}>
        <path d="M-99 -24 Q-50 -48 3 -34 Q60 -44 95 -24 L103 9 Q62 34 1 26 Q-57 34 -101 12Z"
          fill={i % 2 ? "#AD6456" : "#617C77"} stroke={CT} strokeWidth={6} />
        <path d="M-95 4 Q-50 21 0 16 T96 3" fill="none" stroke="#D7B28B" strokeWidth={4} />
      </g>)}
  </Quadro>;
};

const Pao = ({ x, y, giro }: { x: number; y: number; giro: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <path d="M-61 0 Q-57 -13 -32 -15 Q-13 -23 10 -16 Q38 -19 55 -8 Q69 3 47 11 Q21 20 -6 15 Q-36 20 -54 10Z"
      fill="#E9BD7E" stroke={CT} strokeWidth={4} />
    <path d="M-39 -3 l9 -2 m16 12 8 -2 m3 -12 10 -1 m14 8 9 -3" fill="none" stroke="#AE774A" strokeWidth={4} />
  </g>
);

const Tigela = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`} stroke={CT} strokeWidth={4}>
  <path d="M-43 -12 Q-36 17 -9 20 H10 Q36 16 43 -12Z" fill="#709395" />
  <ellipse cy={-12} rx={43} ry={11} fill="#C7B084" />
  <ellipse cy={-10} rx={34} ry={6} fill="#7D6540" stroke="none" />
</g>;

// Grupo SVG transparente, nas mesmas coordenadas do cenário e da câmera.
export const CeiaFrente: React.FC<{}> = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <g stroke={CT} strokeWidth={7}>
      <path d="M93 1623 h69 l-12 130 -55 3Z M922 1623 h65 l-1 129 -52 -3Z" fill="#724C3F" />
      <path d="M113 1498 H967 L1041 1595 V1640 L41 1640 V1595Z" fill="#80503C" />
      <path d="M113 1498 H967 L1041 1595 H41Z" fill="#C59058" />
      <path d="M80 1550 H1003 M122 1511 l94 1 m492 59 103 -3 m-719 45 172 2 m496 5 180 -2" fill="none" stroke="#986A48" strokeWidth={4} />
      <path d="M362 1499 H631 L644 1594 V1656 Q494 1662 343 1655 V1594Z" fill="#DDC5A0" strokeWidth={4} />
      <path d="M345 1635 Q489 1641 642 1635 m-297 10 q147 6 296 0" fill="none" stroke="#9D5E4F" strokeWidth={4} />
    </g>
    <Lamparina x={166} y={1529} escala={0.87} /><Lamparina x={854} y={1536} />
    <Tigela x={312} y={1533} /><Tigela x={745} y={1550} />
    <Pao x={208} y={1572} giro={-4} /><Pao x={460} y={1552} giro={4} /><Pao x={437} y={1564} giro={-8} />
    <g transform="translate(583 1555)" stroke={CT} strokeWidth={4.5}>
      <ellipse rx={28} ry={7} fill="#B1804A" />
      <path d="M-6 -36 H6 V-10 L20 -3 H-20 L-6 -10Z M-35 -73 Q-34 -38 0 -30 Q34 -38 35 -73Z" fill="#CB9A59" />
      <ellipse cy={-73} rx={35} ry={10} fill="#F2C888" />
      <ellipse cy={-71} rx={28} ry={6} fill="#772E45" stroke="none" />
    </g>
  </g>
);

// A copa é aberta no meio para que se leia a torção dos galhos contra o céu.
const Oliveira = ({ x, y, escala, espelhar = false }: { x: number; y: number; escala: number; espelhar?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${espelhar ? -escala : escala} ${escala})`}>
    <ellipse cx={10} cy={2} rx={122} ry={17} fill="#383746" opacity={0.55} />
    <g stroke={CT} strokeWidth={7}>
      <path d="M-101 3 Q-29 -17 -36 -79 C-39 -119 -85 -143 -51 -220 Q-36 -249 -59 -282
        L-125 -341 -164 -350 -194 -390 -157 -364 -115 -355 -139 -409 -95 -351 -47 -326
        Q-64 -370 -42 -410 L-37 -452 -22 -410 -34 -358 Q-32 -321 -9 -298 Q25 -336 38 -383
        L29 -422 52 -405 79 -457 66 -391 51 -349 104 -375 154 -438 132 -386 191 -409
        148 -372 100 -352 75 -317 Q23 -296 10 -254 C-11 -213 27 -183 29 -157
        Q38 -119 8 -82 Q-14 -41 26 -19 L82 4 25 1 -5 -8 -27 3 -45 1Z" fill="#70665F" />
      <path d="M-57 -14 Q-12 -41 -20 -81 Q-31 -118 -8 -149 Q1 -165 -14 -194
        M-41 -194 Q-58 -158 -36 -129 M-32 -262 Q-17 -286 -14 -313 M22 -298 Q54 -327 65 -351"
        fill="none" stroke="#A29583" strokeWidth={8} />
      <path d="M-28 -113 C-52 -156 -22 -183 -20 -160 Q-12 -135 -28 -113Z" fill="#3C3741" strokeWidth={4} />
    </g>
    {[[-139, -391, -12, 0.95], [-51, -438, -22, 0.86], [58, -449, -9, 0.83], [154, -432, -17, 1]].map(([cx, cy, giro, s]) =>
      <g key={cx} transform={`translate(${cx} ${cy}) rotate(${giro}) scale(${s})`}>
        <path d="M-90 12 Q-108 -7 -78 -22 Q-80 -43 -48 -43 Q-37 -63 -8 -54 Q19 -70 39 -48
          Q73 -56 78 -33 Q112 -29 100 -7 Q111 12 74 18 Q60 36 31 27 Q0 42 -25 26 Q-64 37 -90 12Z"
          fill="#455958" stroke={CT} strokeWidth={6} />
        <path d="M-82 -15 Q-69 -34 -47 -30 Q-35 -51 -9 -44 Q12 -62 39 -42 L54 -39
          Q23 -41 9 -26 Q-14 -32 -34 -19 Q-57 -25 -82 -15Z" fill="#708273" />
        <path d="M-60 5 q9 -12 24 -12 q-9 13 -24 12 M7 -4 q12 -14 26 -13 q-9 13 -26 13 M51 9 q8 -11 20 -12 q-6 12 -20 12"
          fill="#96A48B" />
      </g>)}
  </g>
);

const GuardaComTocha = ({ x, y, escala, fase, passo }: {
  x: number; y: number; escala: number; fase: number; passo: number;
}) => {
  const halo = React.useId();
  const frame = useCurrentFrame();
  const chama = Math.sin(frame / 4 + fase);
  return <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <ellipse rx={21} ry={4} fill="#38394A" />
    <path d={`M-7 -21 l${-5 - passo * 7} 20 m16 -20 l${6 + passo * 7} 20`} stroke={CT} strokeWidth={7} />
    <g transform={`translate(0 ${-Math.abs(passo) * 2})`} fill={CT} stroke={CT} strokeWidth={4}>
      <circle cx={-2} cy={-60} r={10} />
      <path d="M-10 -48 Q-2 -54 7 -48 L16 -19 Q5 -13 -15 -18Z M-10 -44 l-12 9 -6 -7 m34 0 14 10 7 -5" />
      {fase % 2 === 0
        ? <path d="M21 -27 l17 -43 2 -11 -6 7 -17 44Z M14 -38 l15 6" />
        : <path d="M23 -33 l15 -33 q4 -8 -1 -11 q-6 -3 -9 6 l-9 36Z" />}
      <path d="M-27 -38 l-7 -34" stroke="#543D39" strokeWidth={6} />
      <g stroke="none"><Halo x={-35} y={-83} r={44} cor="#FFAB4E" id={halo} op={0.64 + 0.07 * chama} /></g>
      <path d={`M-37 -68 Q-47 -74 -39 -88 L-38 -83 Q-31 -90 ${-34 + chama * 4} -101 Q-19 -81 -32 -68Z`}
        fill="#FFA142" stroke="none" />
      <path d="M-36 -70 Q-41 -75 -34 -85 Q-29 -78 -33 -70Z" fill="#FFF0B0" stroke="none" />
    </g>
  </g>;
};

const Cortejo = () => {
  const frame = useCurrentFrame();
  const progresso = Math.min(1, Math.max(0, frame / 210));
  const chegada = 1 - (1 - progresso) ** 2;
  return <g>{Array.from({ length: 8 }, (_, i) => {
    const t = i * 0.075 + chegada * 0.45;
    const passo = Math.sin(frame / 5 + i * 2) * (1 - progresso);
    return <GuardaComTocha key={i} fase={i} x={1005 - 700 * t} y={986 + 217 * t + 32 * t * t}
      escala={0.48 + 0.56 * t} passo={passo} />;
  })}</g>;
};

export const Getsemani: React.FC<{ hora: string; tochas?: boolean }> = ({ tochas = false }) => {
  const ceu = React.useId();
  const luar = React.useId();
  const pedras = React.useId();
  return <Quadro>
    <defs>
      <linearGradient id={ceu} x2="0%" y2="100%">
        <stop stopColor="#222640" /><stop offset="1" stopColor="#83859C" />
      </linearGradient>
      <pattern id={pedras} patternUnits="userSpaceOnUse" width={223} height={89}>
        <rect width={223} height={89} fill="#656877" />
        <path d="M0 2 H223 M0 44 Q66 40 118 45 T223 43 M63 0 l-3 41 M168 45 l4 45"
          fill="none" stroke="#403F4C" strokeWidth={5} />
        <path d="M7 8 l40 -1 m27 0 h73 M78 50 l50 1" fill="none" stroke="#8C8A8C" strokeWidth={4} />
      </pattern>
    </defs>
    <rect width={W} height={H} fill="#656568" />
    <rect width={W} height={1040} fill={`url(#${ceu})`} />
    <Estrelas n={68} seed={26} ymax={756} />
    <Halo id={luar} x={636} y={354} r={188} cor="#ECE6D0" op={0.42} />
    <circle cx={636} cy={354} r={46} fill="#F3EAD3" />
    <path d="M609 339 q13 -23 32 -17 M650 377 q9 -3 14 -15" fill="none" stroke="#DBD5C6" strokeWidth={6} />
    <path d="M0 815 Q149 769 237 781 Q388 725 540 771 T804 788 Q947 741 1080 749 V1120 H0Z" fill="#696D82" />
    <g transform="translate(178 863) scale(.9)"><Jerusalem /></g>
    <path d="M0 953 Q117 879 254 873 Q438 842 577 858 Q754 872 917 819 L1080 793 V1300 H0Z" fill="#4D566C" />
    <path d="M0 1094 Q277 1030 454 1084 Q698 1093 887 968 Q985 922 1080 915 V1450 H0Z" fill="#596564" />
    <path d="M1080 950 Q828 1027 652 1094 T282 1214 L207 1313 Q402 1243 678 1127 Q857 1053 1080 985Z" fill="#89847D" />
    <Oliveira x={85} y={1149} escala={0.67} />
    {tochas && <Cortejo />}
    <path d="M0 1322 Q189 1284 347 1297 T693 1302 Q888 1269 1080 1279 V1483 H0Z" fill={`url(#${pedras})`} stroke={CT} strokeWidth={6} />
    <path d="M0 1317 Q189 1279 347 1292 T693 1297 Q888 1264 1080 1274" fill="none" stroke="#969495" strokeWidth={9} />
    <path d="M0 1431 Q236 1390 465 1439 T805 1444 Q962 1422 1080 1406 V1920 H0Z" fill="#686969" />
    <path d="M0 1507 Q216 1449 398 1495 L541 1526 Q274 1495 0 1571Z M1080 1499 Q909 1565 713 1554 Q873 1538 1080 1462Z
      M242 1920 Q440 1700 758 1601 Q496 1722 364 1920Z" fill="#827F76" />
    <g opacity={0.4}><Reboco x={0} y={1500} w={W} h={412} n={44} seed={126} claro="#A29B88" escuro="#494955" /></g>
    <Oliveira x={89} y={1526} escala={1.52} /><Oliveira x={1035} y={1492} escala={1.27} espelhar />
  </Quadro>;
};

const Coluna = ({ x }: { x: number }) => <g transform={`translate(${x} 0)`} stroke={CT} strokeWidth={7}>
  <path d="M-58 333 H58 L69 1445 H-69Z" fill="#D5C1A5" />
  <path d="M24 335 H54 L64 1444 H33Z" fill="#AF9884" stroke="none" />
  <path d="M-35 362 l-7 1047 M-14 362 l-3 1047" fill="none" stroke="#EFDEC0" strokeWidth={7} />
  <path d="M-86 256 H86 V283 Q57 300 54 331 H-54 Q-59 300 -86 283Z" fill="#C7B197" />
  <path d="M-92 240 H92 V263 H-92Z M-63 324 H63 V348 H-63Z M-74 1426 H74 V1451 H-74Z
    M-78 1451 H78 L88 1491 H-88Z" fill="#E7D2B3" />
  <path d="M-45 280 q12 8 18 26 m27 -26 v25 m43 -26 q-12 8 -18 26" fill="none" stroke="#927F72" strokeWidth={5} />
</g>;

const Pergaminho = ({ x, y, giro }: { x: number; y: number; giro: number }) =>
  <g transform={`translate(${x} ${y}) rotate(${giro})`} stroke={CT} strokeWidth={3.5}>
    <path d="M-72 -22 H61 Q52 -8 70 20 H-61 Q-81 2 -72 -22Z" fill="#E7CD9C" />
    <path d="M-71 -25 Q-62 -27 -60 -21 Q-65 -3 -47 18 Q-56 25 -63 21 Q-84 -5 -71 -25Z
      M56 -25 Q63 -29 69 -24 Q65 -7 82 15 Q77 24 67 21 Q49 -2 56 -25Z" fill="#F4DFB7" />
    <path d="M-44 -12 h76 m-72 8 h28 m12 0 h37 m-74 8 h51" fill="none" stroke="#8C725C" strokeWidth={3} />
  </g>;

// As pilhas de trás são desenhadas primeiro. Cada disco tem espessura e uma face cunhada.
const Prata = () => {
  const frame = useCurrentFrame();
  const pilhas = [
    { x: 0, y: -9, n: 9 }, { x: 35, y: -5, n: 7 },
    { x: -24, y: 5, n: 6 }, { x: 13, y: 12, n: 5 }, { x: 52, y: 10, n: 3 },
  ];
  return <g transform="translate(708 1202)">
    <ellipse cx={13} cy={8} rx={73} ry={14} fill="#584247" opacity={0.55} />
    {pilhas.map(({ x, y, n }, p) => <g key={x} transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i * 7 + p) % 5 - 2} ${-i * 5})`}
        stroke={CT} strokeWidth={1.8}>
        <path d="M-17 -3 A17 6 0 0 1 17 -3 V1 A17 6 0 0 1 -17 1Z" fill="#8992A1" />
        <ellipse cy={-3} rx={17} ry={6} fill="#D5DCE2" />
        <path d="M-8 -3 q6 -5 14 -1 l-4 2Z" stroke="none" fill="#A1ABB8" />
      </g>)}
      <path transform={`translate(-10 ${-n * 5})`} d="M0 -11 L2 -2 9 0 2 2 0 11 -2 2 -9 0 -2 -2Z"
        fill="#FFFBE3" opacity={Math.max(0, Math.cos(frame / 12 + p * 2.4)) ** 6} />
    </g>)}
  </g>;
};

export const SalaSacerdotes: React.FC<{ hora: string; moedas?: boolean }> = ({ hora, moedas = false }) => {
  const alvenaria = React.useId();
  const luz = React.useId();
  return <Quadro>
    <defs>
      <pattern id={alvenaria} patternUnits="userSpaceOnUse" width={358} height={204}>
        <rect width={358} height={204} fill="#D7C8AF" />
        <path d="M0 2 H358 M0 103 L135 101 L358 104 M94 2 l-2 100 M264 104 l-2 100"
          fill="none" stroke="#A7988B" strokeWidth={5} />
        <path d="M9 9 l66 -1 m28 0 h128 M144 110 l85 1 M27 153 l22 -2 9 2" fill="none" stroke="#E9DDC5" strokeWidth={4} />
      </pattern>
    </defs>
    <rect width={W} height={H} fill={`url(#${alvenaria})`} />
    <path d="M0 0 H1080 V118 H0Z" fill="#AB998D" />
    <path d="M0 119 H1080 V223 H0Z" fill="#738886" stroke={CT} strokeWidth={7} />
    <g stroke="#D9C49D" strokeWidth={5} fill="none">
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${i * 82 - 34} 171)`}
        d="M0 0 l41 -25 41 25 -41 25Z M30 0 l11 -7 11 7 -11 7Z" />)}
    </g>
    <path d="M0 215 H1080 V243 H0Z" stroke={CT} strokeWidth={6} fill="#E6D4B7" />
    <path d="M298 1460 V644 A239 239 0 0 1 776 644 V1460Z" fill="#AC9788" stroke={CT} strokeWidth={7} />
    <path d="M331 1458 V649 A206 206 0 0 1 743 649 V1458Z" fill="#655D61" stroke={CT} strokeWidth={6} />
    <path d="M350 653 Q368 595 429 595 H642 Q687 593 723 652 V1458 H350Z" fill="#7E484D" />
    <path d="M369 655 Q461 616 520 651 Q605 679 702 647 M384 653 Q411 823 371 1038 M689 659 Q657 820 704 1031"
      fill="none" stroke="#A26966" strokeWidth={9} />
    <path d="M0 1453 H1080 V1920 H0Z" fill="#B7A596" stroke={CT} strokeWidth={7} />
    <path d="M0 1572 H1080 M0 1798 H1080 M342 1457 L33 1920 M736 1457 L1050 1920"
      stroke="#998A80" strokeWidth={5} fill="none" />
    <Coluna x={86} /><Coluna x={997} />
    {hora === "noite" && <rect width={W} height={H} fill="#302D49" opacity={0.19} />}
    <Halo id={luz} x={853} y={1150} r={352} cor="#FFC579" op={0.5} />
    <ellipse cx={673} cy={1474} rx={305} ry={25} fill="#7E6D68" opacity={0.49} />
    <g stroke={CT} strokeWidth={7}>
      <path d="M405 1251 h64 l-9 215 h-46Z M855 1251 h65 l-9 215 h-48Z" fill="#755242" />
      <path d="M402 1167 H889 L955 1229 V1271 H354 V1229Z" fill="#835843" />
      <path d="M402 1167 H889 L955 1229 H354Z" fill="#BC8B61" />
      <path d="M379 1243 H929 M427 1253 H548 M796 1253 H902" stroke="#B1835D" strokeWidth={4} />
    </g>
    <Lamparina x={440} y={1178} escala={0.76} /><Lamparina x={843} y={1188} escala={0.97} />
    <Pergaminho x={554} y={1192} giro={-6} /><Pergaminho x={493} y={1209} giro={3} />
    {moedas && <Prata />}
  </Quadro>;
};
