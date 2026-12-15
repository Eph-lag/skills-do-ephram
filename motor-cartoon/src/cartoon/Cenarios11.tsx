// Gênesis 37–50 — Dotã e o Egito.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const horarios = {
  dia:   { alto: "#79BDCF", baixo: "#F7E6BC", luz: "#FFF2BB", serra: "#ADA591", astroY: 310, velatura: 0 },
  tarde: { alto: "#A0B8C7", baixo: "#F4CC98", luz: "#FFE3A1", serra: "#B39A82", astroY: 505, velatura: 0.06 },
  por:   { alto: "#897B9F", baixo: "#F6B086", luz: "#FFD18B", serra: "#A88383", astroY: 705, velatura: 0.17 },
  noite: { alto: "#252A49", baixo: "#778199", luz: "#DBE4F1", serra: "#666A7E", astroY: 335, velatura: 0.52 },
};
const paleta = (hora: string) => horarios[hora as keyof typeof horarios] ?? horarios.dia;

const Quadro: React.FC<React.PropsWithChildren> = ({ children }) => (
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}
    strokeLinejoin="round" strokeLinecap="round">{children}</svg>
);

const Ceu = ({ hora }: { hora: string }) => {
  const id = React.useId();
  const halo = React.useId();
  const frame = useCurrentFrame();
  const { alto, baixo, luz, astroY } = paleta(hora);
  return <g>
    <defs><linearGradient id={id} x2="0" y2="1">
      <stop stopColor={alto} /><stop offset="1" stopColor={baixo} />
    </linearGradient></defs>
    <rect width={W} height={1180} fill={`url(#${id})`} />
    {hora === "noite" && <Estrelas n={50} seed={37} ymax={880} />}
    <Halo x={260} y={astroY} r={166} cor={luz} id={halo} op={0.7} />
    <circle cx={260} cy={astroY} r={hora === "noite" ? 37 : 52} fill={luz} />
    <g transform={`translate(${12 * Math.sin(frame / 145)} 0)`} fill={baixo} opacity={0.56}>
      <path d="M510 360 Q576 347 598 355 Q630 333 680 346 Q718 337 746 350 L867 361Z" />
      <path d="M-36 603 Q58 577 100 586 Q145 570 195 588 L303 599Z" />
    </g>
  </g>;
};

const Velatura = ({ hora }: { hora: string }) => <rect width={W} height={H}
  fill={hora === "noite" ? "#19203D" : "#9B5B54"} opacity={paleta(hora).velatura} />;

const Terra = ({ cor, n = 22 }: { cor: string; n?: number }) => <g>
  <rect y={1490} width={W} height={430} fill={cor} />
  <g opacity={0.46}><Reboco x={0} y={1550} w={W} h={350} n={n} seed={74} claro="#D6B38A" escuro="#8D6956" /></g>
</g>;

const PoeiraNaLuz = ({ x, y, dx, dy, largura, cor }: { x: number; y: number; dx: number; dy: number; largura: number; cor: string }) => {
  const frame = useCurrentFrame();
  return <g fill={cor}>{Array.from({ length: 17 }, (_, i) => {
    const t = ((frame + i * 57) % 317) / 317;
    const lateral = ((i * 13 % 17) / 16 - 0.5) * largura;
    return <circle key={i} cx={x + dx * t + lateral + 5 * Math.sin(frame / 40 + i)}
      cy={y + dy * t} r={2 + i % 3} opacity={0.6 * Math.sin(Math.PI * t)} />;
  })}</g>;
};

const Oliveira = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={33} cy={3} rx={87} ry={10} fill="#A48767" />
    <path d="M-37 3 Q-15 -16 -18 -62 L-45 -116 L-89 -142 L-127 -149 L-142 -171 L-112 -157 L-93 -158
      L-112 -202 L-82 -164 L-46 -146 L-59 -191 L-91 -221 L-59 -205 L-66 -245 L-44 -198 L-29 -151
      L-8 -129 L3 -166 L-10 -200 L12 -182 L29 -228 L23 -166 L9 -116 L45 -133 L76 -174 L72 -206
      L88 -184 L114 -213 L91 -168 L128 -181 L91 -153 L64 -148 L40 -110 L9 -86 Q34 -54 13 -17 L40 4Z"
      fill="#79614C" stroke={CT} strokeWidth={6} />
    <path d="M-12 -12 Q9 -52 -5 -78 Q-17 -106 -28 -120 M4 -96 L31 -114" fill="none" stroke="#AE8E68" strokeWidth={7} />
    <path d="M-115 -198 q-17 0 -23 -14 q18 -2 23 14 M-66 -242 q7 -17 18 -19 q1 14 -18 19 M108 -207 q17 -9 26 -5 q-8 12 -26 5"
      fill="#79794C" />
  </g>
);

// Uma pedra por setor: os arcos das fiadas acompanham a perspectiva da abertura.
const Fiada = ({ rx, ry, largura, altura, n, giro, cores }: {
  rx: number; ry: number; largura: number; altura: number; n: number; giro: number; cores: string[];
}) => <g stroke={CT} strokeWidth={5}>{Array.from({ length: n }, (_, i) => {
  const a = giro + 2 * Math.PI * i / n;
  const b = giro + 2 * Math.PI * (i + 1) / n;
  const ex = rx + largura, ey = ry + altura;
  const ponto = (x: number, y: number, angulo: number) => `${x * Math.cos(angulo)} ${y * Math.sin(angulo)}`;
  return <path key={i} fill={cores[i % cores.length]} d={`M${ponto(rx, ry, a)} A${rx} ${ry} 0 0 1 ${ponto(rx, ry, b)}
    L${ponto(ex, ey, b)} A${ex} ${ey} 0 0 0 ${ponto(ex, ey, a)}Z`} />;
})}</g>;

const DentroDoPoco = ({ hora }: { hora: string }) => {
  const { alto, luz } = paleta(hora);
  const clip = React.useId();
  return <Quadro>
    <rect width={W} height={H} fill="#413741" />
    <g transform="translate(565 320)">
      {[[158, 142, 70, 85], [228, 227, 108, 146], [336, 373, 172, 247],
        [508, 620, 250, 354], [758, 974, 300, 410]].map(([rx, ry, largura, altura], i) =>
        <Fiada key={rx} rx={rx} ry={ry} largura={largura} altura={altura} n={13} giro={i * 0.25}
          cores={i < 2 ? ["#AA8F73", "#8C786C", "#A38A74"] : i === 2 ? ["#79675D", "#786963", "#847065"] : ["#52454C", "#5E5053", "#51464B"]} />)}
      <ellipse rx={158} ry={142} fill={alto} stroke={CT} strokeWidth={6} />
      <defs><clipPath id={clip}><ellipse rx={154} ry={138} /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <circle cx={-65} cy={-38 + paleta(hora).astroY / 10} r={32} fill={luz} />
        <path d="M12 66 Q57 49 78 55 Q100 38 130 53 L181 62Z" fill={luz} opacity={0.45} />
      </g>
    </g>
    <path d="M0 1568 Q260 1487 532 1530 T1080 1495 V1920 H0Z" fill="#57484A" stroke={CT} strokeWidth={7} />
    <g opacity={0.37}><Reboco x={0} y={1590} w={W} h={320} n={21} seed={37} claro="#887368" escuro="#403740" /></g>
    <Velatura hora={hora} />
    <path d="M470 424 Q548 485 643 437 L550 1710 Q355 1770 177 1683Z" fill={luz} opacity={0.11} />
    <ellipse cx={363} cy={1694} rx={190} ry={28} fill={luz} opacity={0.13} />
    <PoeiraNaLuz x={548} y={467} dx={-177} dy={1190} largura={116} cor={luz} />
  </Quadro>;
};

export const Poco: React.FC<{ hora: string; dentro?: boolean }> = ({ hora, dentro }) => {
  if (dentro) return <DentroDoPoco hora={hora} />;
  return <Quadro>
    <Ceu hora={hora} />
    <path d="M0 975 Q181 915 344 821 L448 863 L539 828 Q717 891 793 929 L963 849 L1080 894 V1500 H0Z" fill={paleta(hora).serra} />
    <path d="M0 1070 Q149 972 307 998 Q479 1039 639 970 Q848 876 1080 1004 V1510 H0Z" fill="#BA9B73" />
    <path d="M0 1184 Q237 1063 487 1124 T899 1079 L1080 1028 V1510 H0Z" fill="#CEB182" />
    <path d="M0 1347 Q206 1238 457 1260 Q747 1295 1080 1166 V1520 H0Z" fill="#DFBF90" />
    <Oliveira x={900} y={1220} s={0.55} /><Oliveira x={172} y={1378} s={1.04} />
    <path d="M0 1484 Q330 1406 640 1439 T1080 1384 V1560 H0Z" fill="#D3AB79" />
    <Terra cor="#D3AB79" />
    <g transform="translate(563 1461)">
      <ellipse cx={46} cy={111} rx={279} ry={39} fill="#AD8964" />
      <path d="M-264 0 A264 88 0 0 1 264 0 L257 66 Q245 145 0 148 Q-241 143 -258 72Z" fill="#927562" stroke={CT} strokeWidth={8} />
      <path d="M-216 57 l5 51 M-95 82 l-3 58 M49 85 l3 60 M182 66 l1 48" fill="none" stroke={CT} strokeWidth={6} />
      <ellipse rx={201} ry={61} fill="#302931" stroke={CT} strokeWidth={8} />
      <path d="M-199 1 A200 60 0 0 1 200 0 L188 18 Q0 -45 -188 18Z" fill="#64534F" />
      <Fiada rx={199} ry={59} largura={65} altura={29} n={13} giro={0.09} cores={["#CDB496", "#BAA086", "#D7BD9C", "#BEA78F"]} />
    </g>
    <Velatura hora={hora} />
  </Quadro>;
};

// Três motivos pintados nas pilastras: junco, ave e água.
const Glifos = ({ x, y, s = 1, cor }: { x: number; y: number; s?: number; cor: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={cor} strokeWidth={5} fill="none">
    <path d="M-22 19 H23 M0 18 V-17 M0 -3 Q-19 -5 -19 -23 Q-4 -21 0 -3 Q3 -25 18 -29 Q20 -10 0 -3Z" />
    <path d="M-23 72 L-7 56 Q-1 48 8 54 L14 44 Q20 36 26 44 L33 47 L23 49 Q18 72 -1 70 L-14 70Z M-1 71 l-4 10 m16 -12 -1 12" />
    <path d="M-24 105 l10 -6 10 6 10 -6 10 6 10 -6 M-24 118 l10 -6 10 6 10 -6 10 6 10 -6" />
  </g>
);

export const PrisaoEgito: React.FC<{ hora: string }> = ({ hora }) => {
  const id = React.useId();
  const { luz } = paleta(hora);
  return <Quadro>
    <defs><pattern id={id} width={308} height={216} patternUnits="userSpaceOnUse">
      <rect width={308} height={216} fill="#736459" />
      <path d="M0 0 H308 V104 L155 109 L0 104Z" fill="#807165" />
      <path d="M0 2 H308 M0 104 L155 109 L308 104 M132 0 l-3 56 5 50 M271 106 l4 52 -5 58" fill="none" stroke="#493E3E" strokeWidth={6} />
      <path d="M13 12 H99 M145 13 l87 -1 M14 116 l74 2" fill="none" stroke="#AA9580" strokeWidth={4} />
    </pattern></defs>
    <rect width={W} height={1500} fill={`url(#${id})`} />
    <Terra cor="#977B61" />
    <path d="M0 1488 H1080" fill="none" stroke={CT} strokeWidth={8} />
    {[68, 1018].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-57 -10 H58 L64 1461 H-65Z" fill="#857264" stroke={CT} strokeWidth={8} />
      <path d="M28 0 H53 L58 1455 H31Z" fill="#68574F" />
      <path d="M-75 1445 H74 L83 1507 H-84Z" fill="#99816C" stroke={CT} strokeWidth={7} />
      {[192, 434, 676, 918].map(y => <Glifos key={y} x={-3} y={y} s={0.84} cor="#5C4F48" />)}
    </g>)}
    <g transform="translate(744 1485)" stroke={CT} strokeWidth={8}>
      <path d="M-167 0 V-656 Q-166 -710 -111 -714 H112 Q166 -711 167 -656 V0Z" fill="#463B39" />
      <path d="M-142 0 V-647 Q-142 -686 -106 -686 H106 Q142 -685 142 -647 V0Z" fill="#80593F" />
      <path d="M-89 -678 V-8 M-33 -683 V-7 M24 -683 V-10 M84 -679 V-9" fill="none" stroke="#523C32" strokeWidth={6} />
      <path d="M-127 -597 l4 96 -5 39 M-62 -345 q-10 48 -1 77 t1 53 M54 -635 l4 78 -3 77" fill="none" stroke="#B08259" strokeWidth={4} />
      {[-538, -131].map(y => <g key={y}>
        <rect x={-144} y={y} width={288} height={30} rx={3} fill="#614736" />
        {[-122, 119].map(x => <circle key={x} cx={x} cy={y + 15} r={4} fill="#B49A73" stroke="none" />)}
      </g>)}
      <rect x={62} y={-376} width={105} height={32} rx={5} fill="#918779" />
      <path d="M84 -385 v50 m62 -50 v50 M101 -360 v23" strokeWidth={9} />
    </g>
    <path d="M189 346 L438 325 L438 572 L190 593Z" fill="#A1927B" stroke={CT} strokeWidth={10} />
    <path d="M216 368 L415 352 V547 L216 564Z" fill="#40383C" stroke={CT} strokeWidth={6} />
    <Velatura hora={hora} />
    <path d="M229 378 L411 363 V538 L229 554Z" fill={luz} />
    <path d="M229 554 L411 538 L837 1578 L502 1642Z" fill={luz} opacity={0.18} />
    {[277, 345].map(x => <g key={x}>
      <path d={`M${x} 368 v179`} stroke={CT} strokeWidth={12} />
      <path d={`M${x} 550 l${x + 43} 1050`} stroke="#4F4546" strokeWidth={8} opacity={0.26} />
    </g>)}
    <PoeiraNaLuz x={318} y={571} dx={343} dy={997} largura={129} cor={luz} />
  </Quadro>;
};

const ColunaPapiro = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={CT} strokeWidth={7}>
    <path d="M-54 -1056 H54 L68 -51 Q0 -32 -68 -51Z" fill="#C9A262" />
    <path d="M23 -1051 H49 L63 -56 L29 -49Z" fill="#A6814F" stroke="none" />
    <path d="M-38 -1018 L-49 -111 M-19 -1004 L-23 -118" fill="none" stroke="#E3C487" strokeWidth={5} />
    <path d="M-54 -1044 Q-70 -1092 -109 -1175 Q0 -1150 109 -1175 Q70 -1094 54 -1044Z" fill="#4C8976" />
    <path d="M-48 -1050 Q-82 -1142 -85 -1165 Q-48 -1141 -18 -1050 M-10 -1050 Q-40 -1120 -27 -1160 Q-2 -1124 4 -1050 M18 -1050 Q32 -1138 81 -1165 Q77 -1141 46 -1050"
      fill="#89AD72" stroke="#3B685B" strokeWidth={4} />
    <path d="M-111 -1200 H111 V-1175 Q0 -1155 -111 -1175Z M-59 -1050 Q0 -1038 59 -1050 V-1021 Q0 -1008 -59 -1021Z" fill="#DCB25D" />
    <path d="M-67 -99 Q0 -84 67 -99 V-69 Q0 -51 -67 -69Z" fill="#447E78" />
    <path d="M-75 -58 Q0 -44 75 -58 L91 -18 V0 Q0 15 -91 0 V-18Z" fill="#C6A372" />
  </g>
);

const Tocha = ({ x, y }: { x: number; y: number }) => {
  const frame = useCurrentFrame();
  const id = React.useId();
  const chama = Math.sin(frame / 4.9 + x);
  return <g transform={`translate(${x} ${y})`}>
    <Halo x={0} y={-42} r={162} cor="#FFC363" op={0.63 + 0.04 * chama} id={id} />
    <g stroke={CT} strokeWidth={5}>
      <path d="M-9 57 H9 V7 H-9Z M-27 0 H27 L16 27 H-16Z" fill="#966638" />
      <path d={`M-18 -2 Q-34 -23 -17 -55 L-10 -38 Q9 -58 ${2 + 6 * chama} -86 Q34 -55 22 -33 Q34 -39 32 -49 Q42 -16 16 -2Z`} fill="#EE8D41" />
      <path d="M-9 -3 Q-17 -20 -4 -35 L0 -25 L10 -51 Q23 -22 9 -3Z" fill="#FFE8A1" stroke="none" />
    </g>
  </g>;
};

export const PalacioEgito: React.FC<{ hora: string }> = ({ hora }) => (
  <Quadro>
    <rect width={W} height={H} fill="#D4AC70" />
    <g opacity={0.47}><Reboco x={0} y={0} w={W} h={1450} n={72} seed={41} claro="#E7C68F" escuro="#BD935F" /></g>
    {[220, 666, 1264].map(y => <g key={y} transform={`translate(0 ${y})`}>
      <path d="M0 0 H1080 V34 H0Z" fill="#356786" stroke={CT} strokeWidth={6} />
      <path d="M0 47 H1080" fill="none" stroke="#A66D43" strokeWidth={7} />
    </g>)}
    {Array.from({ length: 10 }, (_, i) => <Glifos key={i} x={31 + i * 113} y={361} s={1.25} cor="#976B49" />)}
    <path d="M0 1423 H1080 V1920 H0Z" fill="#BA976D" stroke={CT} strokeWidth={7} />
    <path d="M0 1565 H1080 M0 1797 H1080 M217 1426 L-85 1920 M573 1426 L625 1920 M852 1426 L1151 1920"
      fill="none" stroke="#937459" strokeWidth={5} />
    <ColunaPapiro x={258} y={1430} s={0.69} /><ColunaPapiro x={921} y={1430} s={0.69} />
    <g transform="translate(760 1501)" stroke={CT} strokeWidth={7}>
      <path d="M-152 -15 H149 L221 56 V92 H-223 V56Z" fill="#A87543" />
      <path d="M-152 -15 H149 L221 56 H-223Z" fill="#D6AF73" />
      <path d="M-131 -39 H130 L162 -6 V19 H-164 V-6Z" fill="#BD8B50" />
      <path d="M-112 0 V-361 Q-63 -351 0 -402 Q70 -351 112 -361 V0Z" fill="#D9AB48" />
      <path d="M-87 -109 V-331 Q-41 -329 0 -360 Q38 -329 87 -331 V-109Z" fill="#366C82" />
      <path d="M0 -322 l23 39 -23 34 -23 -34Z" fill="#E9BE58" />
      <path d="M-114 -101 H115 L128 -71 V-51 H-128 V-71Z" fill="#AE4D42" />
      {[-108, 108].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M-12 -158 H12 V-1 H-12Z" fill="#D3A03B" />
        <ellipse cy={-161} rx={19} ry={12} fill="#F5CE69" />
      </g>)}
      <path d="M-103 -23 H103" stroke="#F2CA68" strokeWidth={11} />
    </g>
    <ColunaPapiro x={44} y={1590} s={1.22} /><ColunaPapiro x={1092} y={1590} s={1.22} />
    <Velatura hora={hora} />
    <Tocha x={405} y={885} /><Tocha x={839} y={885} />
  </Quadro>
);

const Silo = ({ x, y, s, vazio }: { x: number; y: number; s: number; vazio: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={28} cy={2} rx={153} ry={26} fill="#A18260" />
    <g stroke={CT} strokeWidth={7}>
      <path d="M-143 -20 Q-147 -201 -133 -322 Q-124 -416 -54 -464 Q0 -480 54 -464 Q127 -415 136 -322
        Q149 -175 143 -20 Q127 16 0 19 Q-118 20 -143 -20Z" fill="#BF865D" />
      <path d="M57 -458 Q126 -389 111 -248 L108 -40 Q75 -8 23 12 Q119 10 139 -21 Q145 -177 132 -319 Q123 -412 57 -458Z"
        fill="#A16D50" stroke="none" />
      <path d="M-137 -302 Q0 -268 136 -302 M-141 -235 Q-76 -218 -36 -220 M61 -158 q40 2 79 -11"
        fill="none" stroke="#93674D" strokeWidth={5} />
      <path d="M-111 -325 Q-110 -365 -83 -398 M-120 -204 l-2 83" fill="none" stroke="#D9A77C" strokeWidth={9} />
      <ellipse cy={-464} rx={55} ry={17} fill={vazio ? "#4E3F39" : "#C3986D"} />
      {vazio ? <g>
        <path d="M-50 0 V-100 Q-50 -136 -15 -140 H12 Q48 -139 50 -99 V0Z" fill="#493C36" />
        <path d="M-46 -9 Q-2 -35 46 -10 V0 Q0 7 -46 0Z" fill="#96734F" stroke="none" />
        <path d="M60 -6 l17 -113 66 13 -15 109Z" fill="#947151" />
        <path d="M93 -107 L79 -5 M120 -102 L107 -2" fill="none" stroke="#684F3E" strokeWidth={4} />
      </g> : <g>
        <path d="M-63 -466 Q-56 -492 -19 -493 H20 Q54 -489 63 -466 Q6 -447 -63 -466Z" fill="#D4AB78" />
        <path d="M-51 -3 V-111 Q0 -126 51 -111 V-3Z" fill="#946748" />
        <path d="M-40 -83 H40 M-40 -29 H40" fill="none" stroke="#624C3F" strokeWidth={9} />
      </g>}
    </g>
  </g>
);

const MonteDeTrigo = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-161 0 Q-132 -22 -98 -55 Q-33 -124 -13 -122 Q9 -131 38 -96 Q93 -34 164 0 Q16 26 -161 0Z"
      fill="#E0AF4E" stroke={CT} strokeWidth={6} />
    <path d="M-13 -118 Q2 -122 36 -92 Q92 -30 153 -1 Q73 3 37 -30 Q3 -59 -13 -118Z" fill="#C29542" />
    {Array.from({ length: 32 }, (_, i) => {
      const y = -96 + (i * 23 % 100);
      const x = (((i * 19) % 33) / 16 - 1) * (112 + y);
      return <path key={i} d={`M${x} ${y} l6 -3`} fill="none" stroke={i % 3 ? "#A77A39" : "#F4D581"} strokeWidth={3} />;
    })}
  </g>
);

const Saco = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={CT} strokeWidth={5}>
    <path d="M-16 -104 L-26 -124 L-7 -121 L4 -129 L23 -123 L15 -103 Q21 -83 37 -61 Q57 -26 36 -7
      Q22 7 -15 3 Q-57 2 -50 -36 Q-47 -61 -28 -83Z" fill="#D4B68A" />
    <path d="M-16 -103 L16 -100 M-16 -97 L15 -95" stroke="#715642" strokeWidth={4} />
    <path d="M-17 -83 Q-36 -59 -34 -44 M16 -24 Q32 -31 34 -46" fill="none" stroke="#A48866" strokeWidth={4} />
  </g>
);

export const Celeiros: React.FC<{ hora: string; vazio?: boolean }> = ({ hora, vazio = false }) => {
  const frame = useCurrentFrame();
  return <Quadro>
    <Ceu hora={hora} />
    <path d="M0 955 L108 918 L191 933 L331 872 L429 922 L575 883 L692 916 L886 842 L1080 926 V1140 H0Z" fill={paleta(hora).serra} />
    <path d="M502 975 L768 641 L1015 974Z" fill="#D9B883" stroke="#897862" strokeWidth={5} />
    <path d="M768 641 L1015 974 L819 971Z" fill="#B89A73" />
    <path d="M590 875 h76 m77 -71 h45 m-156 134 h73" fill="none" stroke="#B89A73" strokeWidth={4} />
    <path d="M0 995 Q189 950 438 974 T840 961 Q982 938 1080 970 V1180 H0Z" fill="#A5A078" />
    <path d="M0 1024 Q234 984 454 1010 T816 992 Q964 974 1080 993 V1171 H0Z" fill={vazio ? "#829DA2" : "#75A7AA"} />
    <g transform={`translate(${8 * Math.sin(frame / 36)} 0)`} fill="none" stroke="#C4D2C0" strokeWidth={5}>
      <path d="M50 1046 h94 m82 27 h121 m235 -50 h102 m100 14 h83 m72 -25 h80 M848 1074 h123" />
    </g>
    <path d="M0 1119 Q206 1074 462 1102 Q730 1131 1080 1055 V1520 H0Z" fill={vazio ? "#BAA17A" : "#ACAA73"} />
    <path d="M0 1302 Q294 1179 598 1222 Q829 1259 1080 1184 V1520 H0Z" fill="#CDA978" />
    <path d="M0 1440 Q405 1337 686 1385 Q937 1422 1080 1364 V1540 H0Z" fill={vazio ? "#BE9872" : "#D3AF7C"} />
    <Terra cor={vazio ? "#BE9872" : "#D3AF7C"} />
    {[[962, 1340, 0.49], [768, 1381, 0.68], [494, 1429, 0.88], [149, 1490, 1.15]].map(([x, y, s]) =>
      <Silo key={x} x={x} y={y} s={s} vazio={vazio} />)}
    {vazio ? <g fill="none" stroke="#81634F" strokeWidth={6}>
      <path d="M0 1576 l76 13 55 -30 83 4 56 -25 m-139 21 10 38 63 17 M1080 1483 l-89 25 -58 -12 -37 28 m95 -16 11 25" />
      <path d="M0 1824 l108 -45 80 14 52 -43 93 -12 m-145 55 28 52 59 26 M1080 1688 l-76 29 -55 -9 -70 37 m125 -28 14 37 62 25" />
    </g> : <>
      <MonteDeTrigo x={431} y={1485} s={0.92} /><MonteDeTrigo x={281} y={1525} s={1.17} />
      <MonteDeTrigo x={872} y={1416} s={0.64} />
      <Saco x={675} y={1504} s={0.83} /><Saco x={735} y={1523} s={0.94} /><Saco x={651} y={1542} s={0.72} />
    </>}
    <Velatura hora={hora} />
  </Quadro>;
};
