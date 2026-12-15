// Cenários 2D do roteiro "40 dias de medo, uma pedra" (Davi e Golias): ribeiro, vale de Elá, mapa, encosta, acampamento, pasto, tenda.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { W, H, rnd, Reboco, Halo, CT } from "./Cenarios";
const { fontFamily: ANTON } = loadFont();
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const S: React.CSSProperties = { position: "absolute", inset: 0 };

const Seixos: React.FC<{ y0: number; y1: number; n: number; seed: number; claro: string; escuro: string }> = ({ y0, y1, n, seed, claro, escuro }) => {
  const r = rnd(seed);
  return <g>{Array.from({ length: n }, (_, i) => { const x = r() * W, y = y0 + r() * (y1 - y0), rx = 12 + r() * 26; return <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx * 0.6} fill={i % 2 ? claro : escuro} stroke={CT} strokeWidth={3} opacity={0.95} />; })}</g>;
};
const Tufos: React.FC<{ y0: number; y1: number; n: number; seed: number; cor: string }> = ({ y0, y1, n, seed, cor }) => {
  const r = rnd(seed);
  return <g stroke={cor} strokeWidth={6} strokeLinecap="round" fill="none">{Array.from({ length: n }, (_, i) => { const x = r() * W, y = y0 + r() * (y1 - y0); return <path key={i} d={`M${x} ${y} l-10 -34 M${x} ${y} l2 -40 M${x} ${y} l12 -32`} />; })}</g>;
};

/* ---------- RIBEIRO DO VALE DE ELÁ (margem, dia) ---------- */
export const Ribeiro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="rb-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FB0DE" /><stop offset="1" stopColor="#EEF1D2" /></linearGradient>
        <linearGradient id="rb-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4CF" /><stop offset="1" stopColor="#4F9AB0" /></linearGradient>
      </defs>
      <rect width={W} height={1200} fill="url(#rb-ceu)" />
      <circle cx={870} cy={300} r={84} fill="#FFF3C4" /><Halo x={870} y={300} r={300} cor="#FFF3C4" id="rb-sol" op={0.7} />
      {[[200, 400, 1], [620, 560, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y}) scale(${s})`} fill="#fff" opacity={0.9}><ellipse rx={120} ry={40} /><ellipse cx={-50} cy={-20} rx={64} ry={38} /><ellipse cx={46} cy={-26} rx={72} ry={44} /></g>)}
      <path d="M0 1000 Q220 840 480 960 Q760 820 1080 980 L1080 1240 L0 1240Z" fill="#8A9A5B" />
      <path d="M0 1100 Q300 980 600 1090 Q860 1000 1080 1090 L1080 1260 L0 1260Z" fill="#6F8048" />
      {/* ribeiro */}
      <path d="M0 1200 Q300 1160 620 1210 Q860 1240 1080 1190 L1080 1500 Q780 1540 500 1500 Q220 1470 0 1520Z" fill="url(#rb-agua)" stroke={CT} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => { const x = ((frame * 2 + i * 140) % 1300) - 110, y = 1250 + (i % 3) * 80; return <path key={i} d={`M${x} ${y} q30 -16 60 0 q30 16 60 0`} stroke="#E6F6F2" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />; })}
      <Seixos y0={1290} y1={1470} n={14} seed={3} claro="#C9CBC4" escuro="#9FA39C" />
      {/* margem de terra */}
      <path d="M0 1500 Q300 1470 500 1500 Q780 1540 1080 1500 L1080 1920 L0 1920Z" fill="#C79A5B" stroke={CT} strokeWidth={6} />
      <Reboco x={0} y={1500} w={W} h={420} n={22} seed={13} claro="#D8AE70" escuro="#8F6A3C" />
      <Seixos y0={1560} y1={1900} n={16} seed={9} claro="#C9CBC4" escuro="#9FA39C" />
      <Tufos y0={1530} y1={1900} n={10} seed={5} cor="#6F8048" />
    </svg>
  );
};

/* ---------- VALE DE ELÁ (pôr do sol em silhueta, ou dia) ---------- */
export const Vale: React.FC<{ hora: string; poeira?: boolean }> = ({ hora, poeira }) => {
  const frame = useCurrentFrame();
  const por = hora === "por";
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="vl-ceu" x1="0" y1="0" x2="0" y2="1">
          {por ? <><stop offset="0" stopColor="#E58A3A" /><stop offset="1" stopColor="#F4D58A" /></> : <><stop offset="0" stopColor="#6FB0DE" /><stop offset="1" stopColor="#F3E7C0" /></>}
        </linearGradient>
      </defs>
      <rect width={W} height={1200} fill="url(#vl-ceu)" />
      {por ? (<g><circle cx={540} cy={1080} r={130} fill="#FFE6A0" /><Halo x={540} y={1080} r={560} cor="#FFD58A" id="vl-sol" op={0.9} /></g>) : (<g><circle cx={840} cy={280} r={80} fill="#FFF3C4" /><Halo x={840} y={280} r={300} cor="#FFF3C4" id="vl-sol2" op={0.7} /></g>)}
      {/* dois montes simétricos nas bordas */}
      <path d="M-40 1220 L-40 900 Q140 780 360 1020 Q420 1100 520 1220Z" fill={por ? "#3E2A18" : "#B58A55"} stroke={por ? "none" : CT} strokeWidth={6} />
      <path d="M1120 1220 L1120 900 Q940 780 720 1020 Q660 1100 560 1220Z" fill={por ? "#3E2A18" : "#B58A55"} stroke={por ? "none" : CT} strokeWidth={6} />
      <rect y={1200} width={W} height={720} fill={por ? "#6B4A2E" : "#C9A877"} />
      {por ? (
        <g>{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${1240 + i * 80} Q540 ${1220 + i * 80} 1080 ${1245 + i * 80}`} stroke="#4A331F" strokeWidth={6} fill="none" opacity={0.6} />)}</g>
      ) : (
        <g>
          <Reboco x={0} y={1200} w={W} h={720} n={16} seed={23} claro="#D8BC8A" escuro="#A98550" />
          <Seixos y0={1300} y1={1900} n={14} seed={7} claro="#A9A59B" escuro="#8D8A82" />
          <Tufos y0={1300} y1={1900} n={12} seed={11} cor="#8A8F4A" />
          <path d="M0 1330 Q300 1290 560 1340 Q820 1390 1080 1340" stroke="#B8D3DC" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.9} />
        </g>
      )}
      {poeira && Array.from({ length: 22 }, (_, i) => { const r = rnd(i + 3); const x = 140 + r() * 800 + Math.sin(frame / 9 + i) * 24, y = 1250 + r() * 420 - ((frame * (0.6 + r())) % 80); return <ellipse key={i} cx={x} cy={y} rx={34 + r() * 40} ry={14 + r() * 16} fill="#E3C28A" opacity={0.35} />; })}
    </svg>
  );
};

/* ---------- MAPA DO VALE DE ELÁ (escuro, com pontos de luz) ---------- */
export const MapaEla: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (a: number) => interpolate(frame, [a, a + 8, a + 14], [0, 1.25, 1], clamp);
  const pts: [number, number, string, number][] = [[230, 640, "SOCÓ", 20], [470, 560, "AZECA", 40], [240, 1000, "EFES-DAMIM", 70], [850, 1000, "ISRAEL", 100]];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#2B2118" />
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={33} claro="#3A2D20" escuro="#17110B" />
      <rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#B07A3A" strokeWidth={7} />
      <path d="M0 760 Q230 640 360 820 Q420 1100 380 1400 Q200 1500 0 1440Z" fill="#5A4330" stroke="#7A5E42" strokeWidth={5} />
      <path d="M1080 760 Q850 640 720 820 Q660 1100 700 1400 Q880 1500 1080 1440Z" fill="#5A4330" stroke="#7A5E42" strokeWidth={5} />
      <path d="M380 800 Q540 760 700 820 Q660 1100 700 1400 Q540 1450 380 1400 Q420 1100 380 800Z" fill="#7A6045" />
      <path d="M470 900 Q540 1000 520 1200 Q560 1320 540 1420" stroke="#B8D3DC" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="20 22" opacity={0.85} />
      <text x={540} y={1180} textAnchor="middle" fontFamily={ANTON} fontSize={70} fill="#E8DCC0" letterSpacing={6} opacity={interpolate(frame, [120, 140], [0, 1], clamp)}>VALE</text>
      {pts.map(([x, y, nome, a], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${pop(a)})`}>
          <Halo x={0} y={0} r={110} cor="#F2C46D" id={`me-${i}`} op={0.9} />
          <circle r={20} fill="#F2C46D" stroke="#FFF3C4" strokeWidth={5} />
          <text y={-44} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#E8DCC0" letterSpacing={3}>{nome}</text>
        </g>
      ))}
      <line x1={230} y1={640} x2={470} y2={560} stroke="#F2C46D" strokeWidth={4} strokeDasharray="10 12" opacity={interpolate(frame, [48, 60], [0, 1], clamp)} />
      <text x={240} y={1100} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill="#C79A6B" letterSpacing={2} opacity={interpolate(frame, [80, 96], [0, 1], clamp)}>FILISTEUS</text>
      <text x={850} y={1100} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill="#9FB4E0" letterSpacing={2} opacity={interpolate(frame, [110, 126], [0, 1], clamp)}>ISRAEL</text>
    </svg>
  );
};

/* ---------- ENCOSTA DO MONTE FILISTEU (contra-plongée) ---------- */
export const Encosta: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
    <defs><linearGradient id="en-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4F95D2" /><stop offset="1" stopColor="#F1E1B4" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#en-ceu)" />
    <circle cx={190} cy={250} r={86} fill="#FFF3C4" /><Halo x={190} y={250} r={320} cor="#FFF3C4" id="en-sol" op={0.7} />
    <path d="M0 1240 Q260 1020 560 1180 Q820 1040 1080 1220 L1080 1920 L0 1920Z" fill="#B58A5A" stroke={CT} strokeWidth={7} />
    <Reboco x={0} y={1180} w={W} h={740} n={24} seed={43} claro="#CBA070" escuro="#8A6038" />
    <path d="M0 1480 Q300 1420 560 1480 Q840 1540 1080 1470 L1080 1920 L0 1920Z" fill="#A87A4C" opacity={0.8} />
    <Seixos y0={1500} y1={1900} n={14} seed={17} claro="#8D8A82" escuro="#7A7468" />
  </svg>
);

/* ---------- ACAMPAMENTO DE ISRAEL ---------- */
const Tenda: React.FC<{ x: number; y: number; s: number; cor: string; escura?: boolean }> = ({ x, y, s, cor, escura }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="-210,0 0,-250 210,0" fill={cor} stroke={CT} strokeWidth={7} strokeLinejoin="round" />
    <polygon points="-70,0 0,-130 70,0" fill={escura ? "#0E0A14" : "#6B5236"} stroke={CT} strokeWidth={5} strokeLinejoin="round" />
    <line x1={0} y1={-250} x2={0} y2={-310} stroke={CT} strokeWidth={7} />
  </g>
);
export const Acampamento: React.FC<{ hora: string; fogueira?: boolean }> = ({ hora, fogueira }) => {
  const frame = useCurrentFrame();
  const mad = hora === "madrugada";
  const fl = 0.9 + 0.1 * Math.sin(frame / 4);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="ac-ceu" x1="0" y1="0" x2="0" y2="1">
          {mad ? <><stop offset="0" stopColor="#0B1236" /><stop offset="0.7" stopColor="#2A3478" /><stop offset="1" stopColor="#F2A65A" /></> : <><stop offset="0" stopColor="#5FA8E0" /><stop offset="1" stopColor="#F1E4BC" /></>}
        </linearGradient>
      </defs>
      <rect width={W} height={1180} fill="url(#ac-ceu)" />
      {mad && <Halo x={540} y={1160} r={640} cor="#F2A65A" id="ac-alvorada" op={0.7} />}
      <path d="M0 1120 Q260 1000 540 1100 Q820 1000 1080 1110 L1080 1240 L0 1240Z" fill={mad ? "#2C3A55" : "#8A9A6B"} />
      <rect y={1200} width={W} height={720} fill={mad ? "#6B5A44" : "#C9B48A"} />
      <Reboco x={0} y={1200} w={W} h={720} n={18} seed={53} claro={mad ? "#7C6A52" : "#D8C79E"} escuro={mad ? "#3E3224" : "#9C8760"} />
      <Seixos y0={1300} y1={1900} n={12} seed={19} claro={mad ? "#6E6A74" : "#B8B5AD"} escuro={mad ? "#4A4654" : "#8D8A82"} />
      <Tenda x={230} y={1260} s={0.95} cor={mad ? "#8A7A5C" : "#D8C39A"} escura />
      <Tenda x={850} y={1260} s={0.95} cor={mad ? "#8A7A5C" : "#D8C39A"} escura />
      {fogueira ? (
        <g><ellipse cx={540} cy={1560} rx={120} ry={34} fill="#3A3633" stroke={CT} strokeWidth={5} />{[[-50, 0], [20, -4], [60, 4]].map(([dx, dy], i) => <ellipse key={i} cx={540 + dx} cy={1556 + dy} rx={40} ry={12} fill="#55504B" />)}</g>
      ) : null}
      {mad && <g><ellipse cx={120} cy={1560} rx={22 * fl} ry={46 * fl} fill="#FFB347" stroke={CT} strokeWidth={4} /><Halo x={120} y={1560} r={360} cor="#FFB347" id="ac-fogo" op={fl * 0.8} /></g>}
    </svg>
  );
};

/* ---------- PASTO DE BELÉM (entardecer) ---------- */
export const Ovelha: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-40, -14, 20, 46].map((dx) => <line key={dx} x1={dx} y1={20} x2={dx} y2={64} stroke={CT} strokeWidth={9} strokeLinecap="round" />)}
    <ellipse cx={0} cy={0} rx={70} ry={46} fill="#F1ECDD" stroke={CT} strokeWidth={6} />
    {[-40, -10, 24].map((dx, i) => <circle key={i} cx={dx} cy={-34 + (i % 2) * 6} r={22} fill="#F1ECDD" stroke={CT} strokeWidth={5} />)}
    <ellipse cx={80} cy={-8} rx={26} ry={22} fill="#3A2F2A" stroke={CT} strokeWidth={5} />
    <circle cx={90} cy={-14} r={4} fill="#fff" />
  </g>
);
export const Pasto: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
    <defs><linearGradient id="ps-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E5A8A" /><stop offset="0.5" stopColor="#D98A6A" /><stop offset="1" stopColor="#F5C67A" /></linearGradient></defs>
    <rect width={W} height={1200} fill="url(#ps-ceu)" />
    <circle cx={220} cy={1030} r={110} fill="#FFE2A0" /><Halo x={220} y={1030} r={520} cor="#FFC774" id="ps-sol" op={0.9} />
    <path d="M0 1080 Q300 940 600 1060 Q860 950 1080 1050 L1080 1260 L0 1260Z" fill="#8A9A5B" />
    <path d="M0 1160 Q260 1060 560 1150 Q860 1070 1080 1150 L1080 1300 L0 1300Z" fill="#C9A96B" />
    <rect y={1260} width={W} height={660} fill="#8A9A5B" />
    <Reboco x={0} y={1260} w={W} h={660} n={22} seed={63} claro="#9FAE6E" escuro="#5F6F3E" />
    <Seixos y0={1320} y1={1880} n={9} seed={29} claro="#A9A59B" escuro="#8D8A82" />
    <Tufos y0={1320} y1={1880} n={10} seed={31} cor="#6F7F44" />
    <Ovelha x={760} y={1380} s={0.8} /><Ovelha x={930} y={1470} s={0.7} /><Ovelha x={160} y={1420} s={0.9} /><Ovelha x={520} y={1330} s={0.55} />
    {/* cesto de vime entre Jessé e Davi */}
    <g transform="translate(540,1590)"><path d="M-70 0 Q0 64 70 0Z" fill="#B98B4E" stroke={CT} strokeWidth={6} /><path d="M-60 -8 Q0 -90 60 -8" fill="none" stroke={CT} strokeWidth={14} /><path d="M-60 -8 Q0 -90 60 -8" fill="none" stroke="#B98B4E" strokeWidth={7} /><ellipse cx={-20} cy={-6} rx={22} ry={14} fill="#E3C27A" stroke={CT} strokeWidth={4} /><ellipse cx={22} cy={-8} rx={22} ry={14} fill="#EEDDA8" stroke={CT} strokeWidth={4} /></g>
  </svg>
);

/* ---------- INTERIOR DA TENDA DE SAUL ---------- */
export const TendaSaul: React.FC<{ variante: string }> = ({ variante }) => {
  const frame = useCurrentFrame();
  const azul = variante === "azul";
  const fl = 0.9 + 0.1 * Math.sin(frame / 5) * Math.cos(frame / 8);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={1380} fill={azul ? "#1F2E5A" : "#CDB88F"} />
      <Reboco x={0} y={0} w={W} h={1380} n={20} seed={73} claro={azul ? "#2B3E78" : "#DCC9A2"} escuro={azul ? "#121C3A" : "#A89268"} />
      {[180, 360, 540, 720, 900].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={1380} stroke={azul ? "#121C3A" : "#A89268"} strokeWidth={5} opacity={0.7} />)}
      {/* abertura da tenda ao fundo, com céu */}
      <path d="M390 1380 L430 300 L650 300 L690 1380Z" fill={azul ? "#E98A5A" : "#F3E4B8"} stroke={CT} strokeWidth={7} opacity={azul ? 0.0 : 1} />
      <path d="M390 1380 L300 200 L0 200 L0 1380Z" fill={azul ? "#16224A" : "#BFA97A"} stroke={CT} strokeWidth={7} />
      <path d="M690 1380 L780 200 L1080 200 L1080 1380Z" fill={azul ? "#16224A" : "#BFA97A"} stroke={CT} strokeWidth={7} />
      <rect y={1380} width={W} height={540} fill={azul ? "#6E7891" : "#8A6A47"} />
      <polygon points="150,1500 930,1500 1060,1860 20,1860" fill={azul ? "#5A6580" : "#9C7A52"} stroke={CT} strokeWidth={6} />
      <polygon points="200,1530 880,1530 990,1830 90,1830" fill="none" stroke={azul ? "#B07A3A" : "#D8C39A"} strokeWidth={10} />
      {azul ? (
        <g>
          {/* mesa baixa, jarro e lamparina de bronze (fonte de luz) */}
          <rect x={90} y={1360} width={250} height={28} rx={8} fill="#5A3B22" stroke={CT} strokeWidth={5} />
          <rect x={112} y={1388} width={22} height={140} fill="#3E2816" stroke={CT} strokeWidth={4} /><rect x={296} y={1388} width={22} height={140} fill="#3E2816" stroke={CT} strokeWidth={4} />
          <path d="M120 1360 Q124 1296 168 1296 Q212 1296 216 1360Z" fill="#B8602F" stroke={CT} strokeWidth={5} />
          <rect x={250} y={1330} width={56} height={30} rx={8} fill="#B07A3A" stroke={CT} strokeWidth={4} />
          <ellipse cx={278} cy={1304} rx={9 * fl} ry={24 * fl} fill="#FFD36B" />
          <Halo x={278} y={1306} r={520} cor="#FFB347" id="ts-hal" op={fl} />
        </g>
      ) : (
        <g>
          {/* suporte de armadura: capacete e couraça de bronze */}
          <rect x={880} y={1000} width={20} height={400} fill="#3E2816" stroke={CT} strokeWidth={4} />
          <rect x={800} y={1380} width={180} height={26} rx={8} fill="#3E2816" stroke={CT} strokeWidth={4} />
          <path d="M810 1060 Q790 940 890 930 Q990 940 970 1060Z" fill="#B07A3A" stroke={CT} strokeWidth={6} />
          <path d="M820 1100 L960 1100 L950 1300 L830 1300Z" fill="#9C6A30" stroke={CT} strokeWidth={6} />
          {[0, 1, 2].map((i) => <line key={i} x1={836} y1={1140 + i * 54} x2={944} y2={1140 + i * 54} stroke="#7A4F22" strokeWidth={5} />)}
          <rect x={80} y={1320} width={300} height={26} rx={8} fill="#3E2816" stroke={CT} strokeWidth={4} /><ellipse cx={240} cy={1290} rx={26 * fl} ry={30 * fl} fill="#FFD36B" opacity={0} />
          <rect x={150} y={1260} width={56} height={60} rx={9} fill="#B07A3A" stroke={CT} strokeWidth={4} /><ellipse cx={178} cy={1232} rx={9 * fl} ry={24 * fl} fill="#FFD36B" />
          <Halo x={178} y={1236} r={420} cor="#FFB347" id="ts-hal2" op={fl * 0.8} />
        </g>
      )}
    </svg>
  );
};
