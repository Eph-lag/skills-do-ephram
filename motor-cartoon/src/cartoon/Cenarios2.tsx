// Cenários 2D extras (roteiro "A Janela Aberta"): sala da lamparina, trono, escada, mapas, organograma, cova, pedra selada, entrada da cova, sala do escriba.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { W, H, rnd, Reboco, Halo, Estrelas, Palmeira, CT } from "./Cenarios";
const { fontFamily: ANTON } = loadFont();
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const S: React.CSSProperties = { position: "absolute", inset: 0 };

/* ---------- SALA DA LAMPARINA (gancho e callback): mesma composição nas cenas 1 e 16 ---------- */
export const SalaLamp: React.FC<{ janela?: boolean }> = ({ janela }) => {
  const frame = useCurrentFrame();
  const fl = 0.9 + 0.1 * Math.sin(frame / 5) * Math.cos(frame / 9);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="sl-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9803F" /><stop offset="1" stopColor="#D9A25E" /></linearGradient>
        <linearGradient id="sl-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2A5E" /><stop offset="0.6" stopColor="#4D63A8" /><stop offset="1" stopColor="#9AA8D8" /></linearGradient>
        <clipPath id="sl-jan"><path d="M90 1000 L90 640 Q90 500 210 500 Q330 500 330 640 L330 1000Z" /></clipPath>
      </defs>
      <rect width={W} height={1400} fill="url(#sl-par)" />
      <Reboco x={0} y={0} w={W} h={1400} n={28} seed={51} claro="#E5B87E" escuro="#8A5A2C" />
      {janela ? (
        <g>
          <path d="M80 1010 L80 640 Q80 490 210 490 Q340 490 340 640 L340 1010Z" fill="#6B4A32" stroke={CT} strokeWidth={8} />
          <g clipPath="url(#sl-jan)"><rect x={90} y={500} width={240} height={500} fill="url(#sl-ceu)" /><Estrelas n={8} seed={3} ymax={900} /></g>
          <rect x={60} y={1000} width={300} height={34} rx={10} fill="#A9805A" stroke={CT} strokeWidth={6} />
          <path d="M90 640 L36 670 L36 990 L90 1010Z" fill="#6B3F2A" stroke={CT} strokeWidth={5} />
        </g>
      ) : (
        <g>
          <rect x={90} y={500} width={240} height={560} rx={8} fill="#8E2F3A" stroke={CT} strokeWidth={8} />
          {[0, 1, 2, 3].map((i) => <polygon key={i} points={`${210},${600 + i * 110} ${250},${650 + i * 110} ${210},${700 + i * 110} ${170},${650 + i * 110}`} fill="#F0C45A" opacity={0.85} />)}
        </g>
      )}
      <rect x={0} y={1350} width={W} height={50} fill="#6A3F2A" />
      <rect y={1400} width={W} height={520} fill="#7C675B" />
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1={0} x2={W} y1={1400 + i * i * 14 + i * 40} y2={1400 + i * i * 14 + i * 40} stroke="#54433A" strokeWidth={4} />)}
      {/* esteira de junco */}
      <polygon points="230,1560 850,1560 1000,1830 80,1830" fill="#C9A85F" stroke={CT} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={300 + i * 56} y1={1580} x2={190 + i * 84} y2={1810} stroke="#A98A44" strokeWidth={4} />)}
      {/* mesa baixa com a lamparina (fonte de luz) */}
      <rect x={690} y={1230} width={310} height={34} rx={8} fill="#6B3F2A" stroke={CT} strokeWidth={6} />
      <rect x={714} y={1264} width={26} height={170} fill="#4B2E1F" stroke={CT} strokeWidth={4} /><rect x={950} y={1264} width={26} height={170} fill="#4B2E1F" stroke={CT} strokeWidth={4} />
      <path d="M770 1230 Q776 1176 830 1176 Q884 1176 890 1230Z" fill="#B8602F" stroke={CT} strokeWidth={5} />
      <path d="M866 1196 Q890 1170 900 1180" stroke={CT} strokeWidth={5} fill="none" />
      <ellipse cx={822} cy={1148} rx={11 * fl} ry={28 * fl} fill="#FFD36B" />
      <Halo x={822} y={1150} r={520} cor="#FFB347" id="sl-hal" op={fl} />
      <rect x={920} y={1160} width={46} height={70} rx={8} fill="#F1E3BD" stroke={CT} strokeWidth={4} />
    </svg>
  );
};

/* ---------- TRONO (noite com tochas) ou sala do trono ao pôr do sol ---------- */
export const Trono: React.FC<{ hora: string }> = ({ hora }) => {
  const frame = useCurrentFrame();
  const por = hora === "por";
  const fl = 0.9 + 0.1 * Math.sin(frame / 4) * Math.cos(frame / 7);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="tr-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={por ? "#3A3158" : "#16224A"} /><stop offset="1" stopColor={por ? "#5B4670" : "#2A3A72"} /></linearGradient>
        <linearGradient id="tr-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A5C8A" /><stop offset="0.6" stopColor="#F07F4B" /><stop offset="1" stopColor="#FFC774" /></linearGradient>
      </defs>
      <rect width={W} height={1380} fill="url(#tr-par)" />
      <Reboco x={0} y={0} w={W} h={1380} n={18} seed={61} claro={por ? "#6B5486" : "#2E4287"} escuro={por ? "#241C3A" : "#0C1330"} />
      {por && (
        <g>
          <path d="M770 1020 L770 520 Q770 360 900 360 Q1030 360 1030 520 L1030 1020Z" fill="url(#tr-ceu)" stroke={CT} strokeWidth={8} />
          <circle cx={900} cy={880} r={90} fill="#FFE3A0" /><Halo x={900} y={900} r={320} cor="#FFB347" id="tr-sol" op={0.8} />
          <polygon points="770,1040 1030,1040 860,1500 480,1500" fill="#FFC774" opacity={0.3} />
        </g>
      )}
      {[130, 950].map((x, i) => (
        <g key={x}>
          <rect x={x - 54} y={150} width={108} height={1260} fill="#C9B99A" stroke={CT} strokeWidth={7} />
          <rect x={x - 70} y={128} width={140} height={44} fill="#D9C7A3" stroke={CT} strokeWidth={6} /><rect x={x - 70} y={1376} width={140} height={44} fill="#D9C7A3" stroke={CT} strokeWidth={6} />
          {!por && (
            <g>
              <rect x={x - 10} y={640} width={20} height={90} fill="#4B2E1F" stroke={CT} strokeWidth={4} />
              <ellipse cx={x} cy={618} rx={22 * fl} ry={46 * fl} fill="#FFB347" stroke={CT} strokeWidth={4} />
              <Halo x={x} y={620} r={360} cor="#FFB347" id={`tr-t${i}`} op={fl * 0.85} />
            </g>
          )}
        </g>
      ))}
      <rect y={1380} width={W} height={540} fill={por ? "#8A7C7E" : "#4B4A6B"} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} x2={W} y1={1380 + i * i * 14 + i * 40} y2={1380 + i * i * 14 + i * 40} stroke={por ? "#6B5E60" : "#2F2F4B"} strokeWidth={4} />)}
      {/* estrado e trono */}
      {[0, 1, 2].map((i) => <rect key={i} x={250 - i * 50} y={1330 + i * 54} width={580 + i * 100} height={56} fill={i % 2 ? "#A9A3A3" : "#BFB9B9"} stroke={CT} strokeWidth={5} />)}
      <rect x={380} y={560} width={320} height={760} rx={16} fill="#3A2416" stroke={CT} strokeWidth={8} />
      <rect x={414} y={600} width={252} height={600} rx={10} fill="#E0B23A" stroke={CT} strokeWidth={5} />
      <rect x={350} y={1240} width={380} height={90} rx={12} fill="#4B2E1F" stroke={CT} strokeWidth={7} />
      <rect x={420} y={1196} width={240} height={52} rx={14} fill="#B8322A" stroke={CT} strokeWidth={5} />
      <rect x={340} y={1120} width={56} height={150} rx={12} fill="#4B2E1F" stroke={CT} strokeWidth={6} /><rect x={684} y={1120} width={56} height={150} rx={12} fill="#4B2E1F" stroke={CT} strokeWidth={6} />
      {/* tapete carmim */}
      <polygon points="430,1560 650,1560 920,1920 160,1920" fill="#9E1B2F" stroke={CT} strokeWidth={6} />
    </svg>
  );
};

/* ---------- ESCADA ---------- */
export const Escada: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
    <defs>
      <linearGradient id="es-feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0B8" stopOpacity={0.7} /><stop offset="1" stopColor="#FFF0B8" stopOpacity={0} /></linearGradient>
      <radialGradient id="es-luz"><stop offset="0" stopColor="#FFFBE0" /><stop offset="1" stopColor="#FFE9A0" /></radialGradient>
    </defs>
    <rect width={W} height={H} fill="#C9915A" />
    <Reboco x={0} y={0} w={W} h={H} n={34} seed={71} claro="#E3B07A" escuro="#7A4A2A" />
    {/* paredes laterais em perspectiva */}
    <polygon points="0,0 390,640 390,1100 0,1920" fill="#A96F3F" stroke={CT} strokeWidth={6} />
    <polygon points="1080,0 690,640 690,1100 1080,1920" fill="#B77B48" stroke={CT} strokeWidth={6} />
    {/* porta do quarto de cima, com a janela ao fundo */}
    <rect x={400} y={560} width={280} height={560} fill="url(#es-luz)" stroke={CT} strokeWidth={8} />
    <path d="M440 1100 L440 760 Q440 680 540 680 Q640 680 640 760 L640 1100Z" fill="#9DB7E8" stroke={CT} strokeWidth={6} />
    <rect x={380} y={540} width={320} height={34} fill="#6B3F2A" stroke={CT} strokeWidth={5} />
    <polygon points="400,700 690,700 1000,1600 100,1450" fill="url(#es-feixe)" />
    {/* degraus de pedra */}
    {Array.from({ length: 11 }, (_, i) => {
      const y = 1830 - i * 112, w = 820 - i * 44, x = 540 - w / 2, h = 118 - i * 3;
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={i % 2 ? "#BDB7A8" : "#CFC9BA"} stroke={CT} strokeWidth={5} />
          <rect x={x} y={y} width={w} height={16} fill="#E4DFD0" opacity={0.8} />
        </g>
      );
    })}
  </svg>
);

/* ---------- MAPA BABILÔNIA → JERUSALÉM (infográfico) ---------- */
export const MapaBabilonia: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [30, 100], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  const brilho = interpolate(frame, [96, 112], [0, 1], clamp);
  const pop = (a: number) => interpolate(frame, [a, a + 10, a + 16], [0, 1.15, 1], clamp);
  const r = rnd(5);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#EBDDB8" />
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={81} claro="#F5EBCF" escuro="#CDB783" />
      <rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#8A6A40" strokeWidth={8} />
      {/* rio Eufrates */}
      <path d="M1010 560 Q890 760 960 980 Q1020 1180 880 1400 Q800 1520 860 1740" stroke="#4F8FC9" strokeWidth={64} fill="none" strokeLinecap="round" opacity={0.95} />
      <path d="M1010 560 Q890 760 960 980 Q1020 1180 880 1400 Q800 1520 860 1740" stroke="#8CC1EA" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 40" />
      {/* dunas do deserto */}
      {Array.from({ length: 16 }, (_, i) => { const x = 160 + r() * 560, y = 700 + r() * 800; return <path key={i} d={`M${x} ${y} q40 -34 80 0 q40 -34 80 0`} stroke="#B9955A" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      {/* seta tracejada de Babilônia para Jerusalém (oeste, à esquerda) */}
      <path d="M740 1060 Q500 960 290 1010" stroke="#B8322A" strokeWidth={14} fill="none" strokeDasharray="32 26" strokeLinecap="round" pathLength={1} strokeDashoffset={0} style={{ clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` }} />
      <path d="M312 972 L262 1010 L316 1050" stroke="#B8322A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={t > 0.95 ? 1 : 0} />
      {/* Babilônia: muralha com torres */}
      <g transform={`translate(790,1040) scale(${pop(8)})`}>
        <rect x={-130} y={-60} width={260} height={110} fill="#B2753F" stroke={CT} strokeWidth={7} />
        {[-130, -60, 10, 80].map((x) => <rect key={x} x={x} y={-92} width={50} height={36} fill="#B2753F" stroke={CT} strokeWidth={6} />)}
        <path d="M-34 50 L-34 -8 Q-34 -34 0 -34 Q34 -34 34 -8 L34 50Z" fill="#3A2416" stroke={CT} strokeWidth={5} />
        <rect x={-30} y={-140} width={60} height={50} fill="#2A5DA8" stroke={CT} strokeWidth={6} />
      </g>
      <text x={790} y={1180} textAnchor="middle" fontFamily={ANTON} fontSize={58} fill={CT} letterSpacing={2}>BABILÔNIA</text>
      {/* Jerusalém: templo com colunas, brilho dourado ao ser alcançado */}
      <g transform={`translate(250,1000) scale(${pop(20)})`}>
        <circle r={150} fill="#F7C948" opacity={0.55 * brilho} />
        <polygon points="-110,-30 0,-110 110,-30" fill="#E8DCC0" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        {[-80, -27, 27, 80].map((x) => <rect key={x} x={x - 13} y={-30} width={26} height={90} fill="#F1E8D0" stroke={CT} strokeWidth={5} />)}
        <rect x={-120} y={60} width={240} height={26} fill="#C9B99A" stroke={CT} strokeWidth={6} />
      </g>
      <text x={250} y={1170} textAnchor="middle" fontFamily={ANTON} fontSize={58} fill={CT} letterSpacing={2}>JERUSALÉM</text>
      {/* ícone de janela sobre Babilônia */}
      <g transform={`translate(790,820) scale(${pop(14)})`}>
        <circle r={78} fill="#FFF8E6" stroke={CT} strokeWidth={7} />
        <path d="M-32 36 L-32 -12 Q-32 -44 0 -44 Q32 -44 32 -12 L32 36Z" fill="#FFD27A" stroke={CT} strokeWidth={6} />
        <line x1={0} y1={-44} x2={0} y2={36} stroke={CT} strokeWidth={4} /><line x1={-32} y1={-2} x2={32} y2={-2} stroke={CT} strokeWidth={4} />
      </g>
      <text x={540} y={420} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#8A6A40" letterSpacing={8}>MAPA</text>
    </svg>
  );
};

/* ---------- ORGANOGRAMA: 120 sátrapas, 3 presidentes, Daniel ---------- */
export const Organograma: React.FC = () => {
  const frame = useCurrentFrame();
  const n120 = Math.floor(interpolate(frame, [6, 60], [0, 120], clamp));
  const pres = interpolate(frame, [58, 74], [0, 1], clamp);
  const halo = interpolate(frame, [80, 100], [0, 1], clamp);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#16304A" />
      <Reboco x={0} y={0} w={W} h={H} n={26} seed={91} claro="#1F4262" escuro="#0C1D30" />
      {Array.from({ length: 120 }, (_, i) => {
        const row = Math.floor(i / 12), col = i % 12, x = 110 + col * 78, y = 1010 + row * 70;
        return i < n120 ? <g key={i}><circle cx={x} cy={y} r={20} fill="#3B2A4A" stroke="#9B86B8" strokeWidth={3} /><path d={`M${x - 18} ${y - 14} L${x} ${y - 40} L${x + 18} ${y - 14}Z`} fill="#3B2A4A" stroke="#9B86B8" strokeWidth={2.5} /></g> : null;
      })}
      {[340, 540, 740].map((x, i) => (
        <g key={i} opacity={pres}>
          <line x1={x} y1={800} x2={540 + (i - 1) * 120} y2={880} stroke="#EBDDB8" strokeWidth={4} />
          {i === 1 && <circle cx={x} cy={700} r={110 * halo} fill="#F7C948" opacity={0.45} />}
          <circle cx={x} cy={700} r={64} fill={i === 1 ? "#2E3A6E" : "#6A4C86"} stroke={i === 1 ? "#EBDDB8" : "#9B86B8"} strokeWidth={5} />
          {i === 1 ? <g><circle cx={x} cy={688} r={30} fill="#A8754F" /><path d={`M${x - 32} 676 Q${x} 632 ${x + 32} 676 Q${x} 658 ${x - 32} 676Z`} fill="#EDEDED" /><path d={`M${x - 52} 740 Q${x} 700 ${x + 52} 740 L${x + 40} 750 L${x - 40} 750Z`} fill="#D9C7A3" /></g> : <path d={`M${x - 24} 680 L${x} 640 L${x + 24} 680Z`} fill="#3B2A4A" />}
        </g>
      ))}
      {/* setas vermelhas da inveja */}
      <g opacity={halo} stroke="#FF5A5A" strokeWidth={9} strokeLinecap="round" fill="none">
        <path d="M285 600 Q310 540 470 640" /><path d="M795 600 Q770 540 610 640" />
        <path d="M455 610 L476 644 L440 652" /><path d="M625 610 L604 644 L640 652" />
      </g>
      <text x={540} y={500} textAnchor="middle" fontFamily={ANTON} fontSize={60} fill="#EBDDB8" letterSpacing={4} opacity={pres}>3 PRESIDENTES</text>
      <text x={540} y={930} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill="#9B86B8" letterSpacing={4}>120 SÁTRAPAS</text>
    </svg>
  );
};

/* ---------- COVA VISTA DE CIMA: Daniel é descido ---------- */
export const Leao: React.FC<{ x: number; y: number; s: number; cor?: string; virado?: boolean }> = ({ x, y, s, cor = "#3B2A4A", virado }) => (
  <g transform={`translate(${x},${y}) scale(${virado ? -s : s},${s})`} fill={cor}>
    <ellipse cx={0} cy={0} rx={150} ry={58} />
    <path d="M140 -10 Q230 -60 250 20" stroke={cor} strokeWidth={18} fill="none" strokeLinecap="round" />
    <circle cx={-150} cy={-24} r={76} /><circle cx={-150} cy={-24} r={52} fill="#241A33" opacity={0.35} />
    <circle cx={-180} cy={-64} r={20} /><circle cx={-122} cy={-70} r={20} />
    <rect x={-110} y={30} width={26} height={60} rx={12} /><rect x={90} y={30} width={26} height={60} rx={12} />
  </g>
);
export const CovaTopo: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [20, dur * 0.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  const fl = 0.9 + 0.1 * Math.sin(frame / 4);
  const dy = 470 + t * 520, esc = 1 - t * 0.35;
  const sumir = interpolate(frame, [dur * 0.8, dur - 4], [1, 0.15], clamp);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs><radialGradient id="ct-poco"><stop offset="0.5" stopColor="#6B4F2E" /><stop offset="1" stopColor="#1A120C" /></radialGradient></defs>
      <rect width={W} height={H} fill="#2B2118" />
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={101} claro="#3A2D20" escuro="#14100A" />
      <circle cx={540} cy={1000} r={540} fill="#8A7B66" stroke={CT} strokeWidth={10} />
      <circle cx={540} cy={1000} r={430} fill="#5A4630" stroke={CT} strokeWidth={8} />
      <circle cx={540} cy={1000} r={360} fill="url(#ct-poco)" stroke={CT} strokeWidth={6} />
      {[[420, 1220], [640, 1260], [500, 1100]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={26} ry={8} fill="#E8E0CC" transform={`rotate(${i * 40} ${x} ${y})`} />)}
      <Leao x={430} y={1180} s={0.62} cor="#5B4478" /><Leao x={650} y={1260} s={0.55} virado cor="#5B4478" /><Leao x={560} y={1370} s={0.5} cor="#5B4478" />
      {/* guardas em silhueta, de costas, na borda, com a tocha */}
      {[[250, 420], [830, 430]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={46} fill="#3B2A4A" /><path d={`M${x - 70} ${y + 90} Q${x - 60} ${y + 30} ${x} ${y + 30} Q${x + 60} ${y + 30} ${x + 70} ${y + 90}Z`} fill="#3B2A4A" /></g>)}
      <g>
        <rect x={880} y={350} width={18} height={110} fill="#6B3F2A" stroke={CT} strokeWidth={4} transform="rotate(14 889 405)" />
        <ellipse cx={908} cy={338} rx={22 * fl} ry={46 * fl} fill="#F28C28" stroke={CT} strokeWidth={4} />
        <Halo x={908} y={340} r={560} cor="#FFB347" id="ct-tocha" op={0.55 * fl} />
      </g>
      {/* corda e Daniel (visto de cima: túnica índigo, manto bege, cabelo branco) */}
      <line x1={540} y1={360} x2={540} y2={dy} stroke={CT} strokeWidth={22} strokeLinecap="round" />
      <line x1={540} y1={360} x2={540} y2={dy} stroke="#C9B48A" strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(540,${dy}) scale(${esc})`} opacity={sumir}>
        <ellipse cx={0} cy={0} rx={96} ry={70} fill="#2E3A6E" stroke={CT} strokeWidth={7} />
        <ellipse cx={0} cy={-12} rx={78} ry={30} fill="#D9C7A3" stroke={CT} strokeWidth={5} />
        <circle cx={0} cy={-14} r={42} fill="#EDEDED" stroke={CT} strokeWidth={6} />
        <circle cx={0} cy={44} r={14} fill="#A8754F" stroke={CT} strokeWidth={4} />
      </g>
    </svg>
  );
};

/* ---------- PEDRA SELADA (vista de cima) ---------- */
export const PedraTopo: React.FC<{ seloT: number }> = ({ seloT }) => {
  const frame = useCurrentFrame();
  const desliza = interpolate(frame, [4, 36], [-420, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const mao = interpolate(frame, [4, 30, 44, 60], [-300, -40, -40, -420], clamp);
  const lacre = interpolate(frame, [seloT, seloT + 5, seloT + 9], [0, 1.2, 1], clamp);
  const anel = interpolate(frame, [seloT + 10, seloT + 16, seloT + 22], [0, 1.2, 1], clamp);
  const fl = 0.9 + 0.1 * Math.sin(frame / 4);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#3A2B1E" />
      <Reboco x={0} y={0} w={W} h={H} n={34} seed={111} claro="#4B3A2A" escuro="#1E150E" />
      <circle cx={540} cy={1010} r={470} fill="#1A120C" opacity={0.7} />
      <g transform={`translate(0,${desliza})`}>
        <circle cx={540} cy={1000} r={420} fill="#8C8C8C" stroke={CT} strokeWidth={10} />
        <circle cx={540} cy={1000} r={350} fill="#9B9B9B" stroke="#6E6E6E" strokeWidth={6} />
        <Reboco x={200} y={660} w={680} h={680} n={9} seed={7} claro="#B0B0B0" escuro="#6E6E6E" />
        {/* junção da pedra e lacre de barro vermelho com marcas em relevo */}
        <line x1={540} y1={600} x2={540} y2={1400} stroke="#555" strokeWidth={8} opacity={0.6} />
        <g transform={`translate(540,1000) scale(${lacre})`} opacity={lacre > 0 ? 1 : 0}>
          <circle r={120} fill="#A33A2A" stroke={CT} strokeWidth={8} /><circle r={84} fill="none" stroke="#7D2518" strokeWidth={8} />
          <path d="M-34 14 l20 -40 l20 40 l20 -40 l20 40" stroke="#7D2518" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* anel dourado do rei, depois o anel dos nobres */}
        <g transform={`translate(640,1130) scale(${anel})`} opacity={anel > 0 ? 1 : 0}><circle r={44} fill="none" stroke="#E0B23A" strokeWidth={16} /><circle r={44} fill="none" stroke={CT} strokeWidth={3} /></g>
      </g>
      {/* mão em silhueta (forma plana, sem dedos) */}
      <g transform={`translate(540,${mao})`} fill="#3B2A4A">
        <rect x={-70} y={-360} width={140} height={360} rx={44} /><ellipse cx={0} cy={20} rx={92} ry={78} />
      </g>
      <Halo x={1040} y={1000} r={700} cor="#FFB347" id="pt-tocha" op={0.55 * fl} />
    </svg>
  );
};

/* ---------- ENTRADA DA COVA (amanhecer) ---------- */
export const EntradaCova: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
    <defs><linearGradient id="ec-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A5C8A" /><stop offset="0.45" stopColor="#E98A5A" /><stop offset="0.8" stopColor="#F7A13B" /><stop offset="1" stopColor="#FFD58A" /></linearGradient></defs>
    <rect width={W} height={1320} fill="url(#ec-ceu)" />
    <circle cx={540} cy={1080} r={150} fill="#FFE9A8" /><Halo x={540} y={1090} r={620} cor="#FFD58A" id="ec-sol" op={0.9} />
    <path d="M0 1180 Q200 1060 420 1170 Q620 1060 820 1170 Q960 1100 1080 1160 L1080 1340 L0 1340Z" fill="#7A5C8A" />
    <path d="M0 1240 Q260 1150 520 1240 Q800 1150 1080 1240 L1080 1400 L0 1400Z" fill="#6A4C7A" />
    <rect y={1300} width={W} height={620} fill="#B58A55" />
    <Reboco x={0} y={1300} w={W} h={620} n={20} seed={121} claro="#C89B63" escuro="#8F6A3C" />
    <rect x={560} y={1220} width={520} height={110} fill="#D8C9A8" stroke={CT} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={640 + i * 120} y1={1220} x2={640 + i * 120} y2={1330} stroke={CT} strokeWidth={4} opacity={0.5} />)}
    <circle cx={800} cy={1480} r={230} fill="#8C8C8C" stroke={CT} strokeWidth={9} />
    <circle cx={800} cy={1480} r={180} fill="#9B9B9B" stroke="#6E6E6E" strokeWidth={5} />
    <circle cx={800} cy={1480} r={52} fill="#A33A2A" stroke={CT} strokeWidth={6} />
    <path d="M776 1486 l12 -22 l12 22 l12 -22 l12 22" stroke="#7D2518" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Palmeira x={120} y={1330} s={1.3} cor="#4B3A4A" />
  </svg>
);

/* ---------- DENTRO DA COVA (de baixo para cima) ---------- */
export const CovaDentro: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const corda = interpolate(frame, [dur * 0.45, dur * 0.7], [0, 1], clamp);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="cd-feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFBE0" stopOpacity={0.85} /><stop offset="1" stopColor="#FFF0B8" stopOpacity={0.15} /></linearGradient>
        <radialGradient id="cd-ab"><stop offset="0" stopColor="#FFFDF0" /><stop offset="1" stopColor="#FFE9A0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="#4A3A2C" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={540} cy={1000} rx={760 - i * 90} ry={1100 - i * 110} fill={["#2E241B", "#3B2E22", "#4A3A2C", "#5A4636", "#6B5440"][i]} />)}
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={131} claro="#6B5440" escuro="#1E150E" />
      <ellipse cx={540} cy={150} rx={270} ry={110} fill="url(#cd-ab)" stroke={CT} strokeWidth={8} />
      <polygon points="300,180 780,180 1000,1650 80,1650" fill="url(#cd-feixe)" />
      <ellipse cx={540} cy={1700} rx={520} ry={170} fill="#6B4F2E" stroke={CT} strokeWidth={6} />
      {[[250, 1720], [820, 1690], [640, 1780]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l60 -14 M${x + 14} ${y + 10} l60 -20`} stroke="#E8C75A" strokeWidth={6} strokeLinecap="round" />)}
      {/* três leões em silhueta, deitados ao fundo */}
      <Leao x={260} y={1560} s={0.9} cor="#4E3A66" /><Leao x={820} y={1590} s={0.85} virado cor="#4E3A66" /><Leao x={560} y={1500} s={0.6} cor="#4E3A66" />
      {/* corda que o ergue */}
      <g opacity={corda}><line x1={540} y1={250} x2={540} y2={1200 - corda * 150} stroke={CT} strokeWidth={22} strokeLinecap="round" /><line x1={540} y1={250} x2={540} y2={1200 - corda * 150} stroke="#C9B48A" strokeWidth={12} strokeLinecap="round" /></g>
    </svg>
  );
};

/* ---------- SALA DO REI PELA MANHÃ, COM O ESCRIBA ---------- */
export const SalaDia: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
    <defs><linearGradient id="sd-feixe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3B8" stopOpacity={0.7} /><stop offset="1" stopColor="#FFF3B8" stopOpacity={0} /></linearGradient></defs>
    <rect width={W} height={1380} fill="#DCC7A0" />
    <Reboco x={0} y={0} w={W} h={1380} n={26} seed={141} claro="#EBD9B6" escuro="#B79A6C" />
    <path d="M70 800 L70 420 Q70 250 190 250 Q310 250 310 420 L310 800Z" fill="#FFE9A8" stroke={CT} strokeWidth={8} />
    <line x1={190} y1={250} x2={190} y2={800} stroke={CT} strokeWidth={5} />
    <polygon points="70,800 310,800 1000,1500 480,1500" fill="url(#sd-feixe)" />
    {/* cortina carmim ao fundo */}
    <path d="M520 200 L1000 200 Q960 700 1000 1330 L520 1330 Q560 700 520 200Z" fill="#9E1B2F" stroke={CT} strokeWidth={7} />
    {[600, 700, 800, 900].map((x) => <line key={x} x1={x} y1={210} x2={x + 14} y2={1320} stroke="#7A1424" strokeWidth={7} opacity={0.7} />)}
    <rect x={500} y={180} width={520} height={34} rx={12} fill="#E0B23A" stroke={CT} strokeWidth={5} />
    <rect y={1380} width={W} height={540} fill="#9C8A78" />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={0} x2={W} y1={1380 + i * i * 14 + i * 40} y2={1380 + i * i * 14 + i * 40} stroke="#7A6A5A" strokeWidth={4} />)}
    {/* mesa baixa com rolo, tinteiro e pote com lacre */}
    <rect x={560} y={1380} width={440} height={34} rx={8} fill="#6B3F2A" stroke={CT} strokeWidth={6} />
    <rect x={590} y={1414} width={26} height={160} fill="#4B2E1F" stroke={CT} strokeWidth={4} /><rect x={950} y={1414} width={26} height={160} fill="#4B2E1F" stroke={CT} strokeWidth={4} />
    <rect x={620} y={1348} width={220} height={34} rx={6} fill="#F1E3BD" stroke={CT} strokeWidth={5} />
    <circle cx={900} cy={1356} r={22} fill="#1E1426" stroke={CT} strokeWidth={4} />
    <path d="M920 1380 Q930 1320 970 1320 Q990 1320 990 1380Z" fill="#B8602F" stroke={CT} strokeWidth={4} /><circle cx={960} cy={1334} r={10} fill="#A33A2A" />
    <polygon points="200,1560 880,1560 1030,1840 50,1840" fill="#8E2F3A" stroke={CT} strokeWidth={6} opacity={0.0} />
  </svg>
);

/* ---------- MAPA DO IMPÉRIO (pontos de luz) ---------- */
export const MapaImperio: React.FC = () => {
  const frame = useCurrentFrame();
  const pontos = [[250, 520], [860, 470], [160, 960], [930, 900], [300, 1380], [800, 1330], [540, 1620], [140, 1700], [950, 1700]];
  const pop = (i: number) => interpolate(frame, [30 + i * 9, 40 + i * 9, 46 + i * 9], [0, 1.3, 1], clamp);
  const sc = interpolate(frame, [0, 120], [1.0, 0.94], clamp);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#14213D" />
      <g transform={`translate(540,960) scale(${sc}) translate(-540,-960)`}>
        <path d="M60 420 Q200 300 420 360 Q520 400 600 330 Q820 260 1000 380 Q1040 600 960 760 Q1030 960 940 1100 Q1020 1280 900 1420 Q820 1600 640 1560 Q520 1700 340 1620 Q160 1720 80 1560 Q20 1300 100 1120 Q20 860 90 700 Q40 540 60 420Z" fill="#2E4A6B" stroke="#4F7099" strokeWidth={6} />
        <path d="M300 760 Q460 700 620 780 Q700 900 600 1000 Q420 1080 300 980 Q240 860 300 760Z" fill="#3A5A80" opacity={0.8} />
        <path d="M520 1200 Q700 1160 800 1260 Q780 1400 620 1420 Q480 1360 520 1200Z" fill="#3A5A80" opacity={0.8} />
        {pontos.map(([x, y], i) => <line key={i} x1={540} y1={980} x2={x} y2={y} stroke="#E0B23A" strokeWidth={4} opacity={Math.min(1, pop(i))} />)}
        {pontos.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${pop(i)})`}>
            <Halo x={0} y={0} r={90} cor="#FFD36B" id={`mi-${i}`} op={0.8} />
            <circle r={16} fill="#E0B23A" stroke="#FFF3C4" strokeWidth={4} />
          </g>
        ))}
        {/* palácio: ponto de luz central, de onde nasce o decreto */}
        <Halo x={540} y={980} r={220} cor="#FFD36B" id="mi-c" op={0.9} />
        <circle cx={540} cy={980} r={30} fill="#FFE9A0" stroke="#fff" strokeWidth={6} />
        {/* rolo de papiro percorrendo uma linha */}
        {(() => { const t = interpolate(frame, [20, 110], [0, 1], clamp); const [x, y] = pontos[1]; return <g transform={`translate(${540 + (x - 540) * t},${980 + (y - 980) * t})`} opacity={t > 0 && t < 1 ? 1 : 0}><rect x={-24} y={-34} width={48} height={68} rx={10} fill="#EBDDB8" stroke={CT} strokeWidth={5} /><line x1={-12} x2={12} y1={-12} y2={-12} stroke="#6E5230" strokeWidth={4} /><line x1={-12} x2={12} y1={4} y2={4} stroke="#6E5230" strokeWidth={4} /></g>; })()}
      </g>
    </svg>
  );
};
