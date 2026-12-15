// Cenários 2D do vídeo "O homem que fugiu de Deus" (Jonas 1–3): navio (calmo ou na tempestade), fundo do mar com o grande peixe,
// dentro do peixe, praia (o peixe devolve Jonas à terra seca) e mapa Jope · Nínive · Társis. Mesmo estilo: tinta escura CT + textura.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { W, H, rnd, Reboco, Halo, CT } from "./Cenarios";
import { Ceu, AGUA } from "./Cenarios4";
const { fontFamily: ANTON } = loadFont();
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const S: React.CSSProperties = { position: "absolute", inset: 0 };

/* ---------- GRANDE PEIXE (a Bíblia diz "grande peixe", não baleia) ---------- */
export const GrandePeixe: React.FC<{ x: number; y: number; esc?: number; boca?: number; flip?: boolean }> = ({ x, y, esc = 1, boca = 0.2, flip }) => {
  // boca de verdade: abre a partir de uma "dobradiça" atrás do focinho (0 = fechada, 1 = escancarada)
  const a = Math.max(0, Math.min(1, boca));
  const hx = -200, hy = 40; // dobradiça
  const up = 30 - a * 150, lo = 50 + a * 170; // pontas da boca no focinho
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -esc : esc},${esc})`}>
      {/* cauda e barbatana dorsal */}
      <path d="M390 0 Q480 -60 570 -170 Q545 -40 548 0 Q545 40 570 170 Q480 60 390 0Z" fill="#46607E" stroke={CT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-30 -225 Q70 -340 200 -205Z" fill="#46607E" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
      {/* corpo arredondado */}
      <path d="M-420 30 Q-415 -140 -230 -220 Q40 -290 290 -180 Q420 -100 430 0 Q420 100 290 180 Q40 290 -230 225 Q-410 170 -420 30Z" fill="#5D7FA3" stroke={CT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-330 130 Q0 250 360 95 Q300 205 100 232 Q-190 250 -330 130Z" fill="#A9C1D6" opacity={0.9} />
      {/* barbatana peitoral e guelras */}
      <path d="M40 70 Q120 140 60 210 Q20 150 40 70Z" fill="#46607E" stroke={CT} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-110 + i * 34} -70 q16 64 0 128`} stroke="#3A5170" strokeWidth={6} fill="none" />)}
      {/* boca: interior escuro, língua e dentes */}
      {a > 0.04 ? (
        <g>
          <path d={`M${hx} ${hy} L-430 ${up} Q-450 ${(up + lo) / 2} -430 ${lo}Z`} fill="#4A1520" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M${hx + 10} ${hy + 6} Q-330 ${lo - 10 - a * 30} -425 ${lo - 12}`} fill="none" stroke="#C4566A" strokeWidth={16 + a * 18} strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => { const t = 0.25 + i * 0.2; const ux = hx + (-430 - hx) * t, uy = hy + (up - hy) * t, lx = hx + (-430 - hx) * t, ly = hy + (lo - hy) * t; return <g key={i} fill="#F4F1E6" stroke={CT} strokeWidth={3}><polygon points={`${ux - 12},${uy} ${ux + 12},${uy} ${ux},${uy + 22 * a}`} /><polygon points={`${lx - 12},${ly} ${lx + 12},${ly} ${lx},${ly - 22 * a}`} /></g>; })}
        </g>
      ) : (
        <path d={`M${hx} ${hy} Q-320 ${hy + 30} -428 ${hy - 4}`} fill="none" stroke={CT} strokeWidth={8} strokeLinecap="round" />
      )}
      {/* olho (fica acima da boca) */}
      <circle cx={-260} cy={-110} r={32} fill="#fff" stroke={CT} strokeWidth={6} /><circle cx={-254} cy={-108} r={15} fill={CT} /><circle cx={-249} cy={-114} r={5} fill="#fff" />
    </g>
  );
};

/* ---------- NAVIO: convés visto do lado; tempestade com chuva, raio e ondas altas ---------- */
export const Navio: React.FC<{ hora: string; tempestade?: boolean; respingo?: number }> = ({ hora, tempestade, respingo }) => {
  const frame = useCurrentFrame();
  const h = tempestade ? "noite" : hora;
  const balanco = tempestade ? Math.sin(frame / 9) * 4.5 : Math.sin(frame / 30) * 1.2;
  const raio = tempestade && (frame % 75 > 66);
  const [a1, a2] = tempestade ? ["#2B3B66", "#141C3A"] : AGUA[h] || AGUA.dia;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      {tempestade ? <rect width={W} height={1100} fill={raio ? "#B9C3E8" : "#2A2E4A"} /> : <Ceu hora={h} h={1100} id="nv-ceu" />}
      {tempestade && Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={(i * 190 + frame * 0.8) % 1300 - 100} cy={160 + (i % 3) * 90} rx={260} ry={90} fill={raio ? "#8F9BC8" : "#3A4066"} opacity={0.95} />)}
      {raio && <path d="M760 80 L700 330 L770 320 L690 600" stroke="#FFF8C8" strokeWidth={12} fill="none" strokeLinejoin="round" />}
      <defs><linearGradient id="nv-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a1} /><stop offset="1" stopColor={a2} /></linearGradient></defs>
      <rect y={1000} width={W} height={920} fill="url(#nv-ag)" />
      {/* casco e convés (balança) */}
      <g transform={`rotate(${balanco} 540 1500)`}>
        <rect x={500} y={460} width={26} height={1040} fill="#6B4A2E" stroke={CT} strokeWidth={6} />
        <path d={`M526 520 Q${tempestade ? 820 : 760} 760 526 1060Z`} fill={tempestade ? "#CFC6B0" : "#EFE6CF"} stroke={CT} strokeWidth={6} />
        <path d="M120 1480 L960 1480 L880 1700 L200 1700Z" fill="#8A5A32" stroke={CT} strokeWidth={8} strokeLinejoin="round" />
        <Reboco x={210} y={1490} w={660} h={200} n={10} seed={61} claro="#9C6A3C" escuro="#6B4425" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={200 + i * 40} y1={1530 + i * 40} x2={880 - i * 40} y2={1530 + i * 40} stroke={CT} strokeWidth={4} opacity={0.5} />)}
        <rect x={110} y={1440} width={860} height={44} rx={8} fill="#6B4425" stroke={CT} strokeWidth={6} />
      </g>
      {/* ondas na frente */}
      {Array.from({ length: tempestade ? 9 : 6 }, (_, i) => {
        const amp = tempestade ? 70 : 22, y = 1640 + (i % 3) * 90, x0 = ((i * 260 + frame * (tempestade ? 6 : 2)) % 1500) - 300;
        return <path key={i} d={`M${x0} ${y} q90 ${-amp} 180 0 q90 ${amp} 180 0 q90 ${-amp} 180 0`} stroke="#DCEBFF" strokeWidth={tempestade ? 9 : 6} fill="none" strokeLinecap="round" opacity={0.75} />;
      })}
      {tempestade && <path d={`M-40 1720 Q${200 + Math.sin(frame / 10) * 60} ${1540 + Math.sin(frame / 8) * 30} 520 1760 Q820 1600 1120 1730 L1120 1920 L-40 1920Z`} fill="#22305C" stroke={CT} strokeWidth={6} />}
      {tempestade && Array.from({ length: 70 }, (_, i) => { const r = rnd(i + 3); const x = (r() * 1300 + frame * 9) % 1300 - 110, y = (r() * 1920 + frame * 38) % 1920; return <line key={i} x1={x} y1={y} x2={x - 18} y2={y + 60} stroke="#C9D6FF" strokeWidth={3} opacity={0.6} />; })}
      {respingo != null && respingo >= 0 && <g transform={`translate(330,1700) scale(${interpolate(respingo, [0, 1], [0.3, 1.4], clamp)})`} opacity={interpolate(respingo, [0, 0.4, 1.2], [0, 1, 0], clamp)}>
        {[-1, -0.5, 0, 0.5, 1].map((k, i) => <path key={i} d={`M0 0 Q${k * 80} -180 ${k * 140} -60`} stroke="#E6F2FF" strokeWidth={14} fill="none" strokeLinecap="round" />)}
      </g>}
    </svg>
  );
};

/* ---------- FUNDO DO MAR: Jonas afundando e o grande peixe chegando de boca aberta ---------- */
export const FundoMar: React.FC<{ dur: number; engolir?: boolean }> = ({ dur, engolir = true }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, dur * 30], [0, 1], clamp);
  const px = engolir ? interpolate(t, [0, 0.7], [1020, 620], { ...clamp, easing: Easing.out(Easing.cubic) }) : 760;
  const boca = engolir ? interpolate(t, [0, 0.6, 0.82], [0.75, 1, 0.1], clamp) : 0.25;
  const jY = interpolate(t, [0, 1], [560, 980], clamp), some = engolir && t > 0.78;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs><linearGradient id="fm-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F6BAA" /><stop offset="0.5" stopColor="#163A6E" /><stop offset="1" stopColor="#0A1A38" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#fm-ag)" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 200 - 60} 0 L${i * 200 + 60} 0 L${i * 200 + 200} 1300 L${i * 200 + 40} 1300Z`} fill="#BFE0FF" opacity={0.07} />)}
      {Array.from({ length: 24 }, (_, i) => { const r = rnd(i + 9); const x = r() * W, y = (1900 - ((frame * (1.2 + r() * 2) + r() * 1900) % 1900)); return <circle key={i} cx={x} cy={y} r={6 + r() * 10} fill="none" stroke="#DCEBFF" strokeWidth={3} opacity={0.5} />; })}
      <path d="M0 1720 Q200 1640 420 1720 Q700 1800 1080 1700 L1080 1920 L0 1920Z" fill="#3A3A52" stroke={CT} strokeWidth={6} />
      {[120, 300, 860, 980].map((x, i) => <path key={i} d={`M${x} 1730 q${Math.sin(frame / 20 + i) * 30} -120 0 -240`} stroke="#2E7A5A" strokeWidth={16} fill="none" strokeLinecap="round" />)}
      {!some && <g transform={`translate(520,${jY}) rotate(${Math.sin(frame / 12) * 12})`}>
        <ellipse cx={0} cy={0} rx={34} ry={70} fill="#5E6B3A" stroke={CT} strokeWidth={6} /><circle cx={0} cy={-92} r={32} fill="#B5835A" stroke={CT} strokeWidth={6} />
        <path d="M-30 -110 Q0 -150 30 -110" fill="#4A2E1C" stroke={CT} strokeWidth={5} /><path d="M-30 -10 L-90 -70 M30 -10 L90 -70" stroke="#B5835A" strokeWidth={16} strokeLinecap="round" />
      </g>}
      <GrandePeixe x={px} y={1000} esc={1.05} boca={boca} />
    </svg>
  );
};

/* ---------- DENTRO DO PEIXE: escuro, costelas, um feixe pequeno de luz (lugar da oração) ---------- */
export const VentrePeixe: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#2A0F18" />
      <ellipse cx={540} cy={1000} rx={640} ry={900} fill="#5A1E2C" stroke={CT} strokeWidth={10} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-40} ${300 + i * 210} Q540 ${180 + i * 210 + Math.sin(frame / 25 + i) * 10} 1120 ${300 + i * 210}`} stroke="#8A3446" strokeWidth={34} fill="none" opacity={0.85} />)}
      <path d="M0 1560 Q540 1440 1080 1560 L1080 1920 L0 1920Z" fill="#3A1420" stroke={CT} strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => { const r = rnd(i + 21); return <ellipse key={i} cx={r() * W} cy={1600 + r() * 260} rx={40 + r() * 50} ry={14} fill="#6A2434" opacity={0.7} />; })}
      <path d="M520 0 L600 0 L700 1560 L420 1560Z" fill="#FFE9B0" opacity={0.18 + Math.sin(frame / 20) * 0.04} />
      <Halo x={560} y={1400} r={420} cor="#FFE3A0" id="vp-luz" op={0.45} />
    </svg>
  );
};

/* ---------- PRAIA: areia clara, mar calmo; o peixe devolve Jonas à terra seca (opcional) ---------- */
export const Praia: React.FC<{ hora: string; peixe?: boolean; dur?: number }> = ({ hora, peixe, dur = 4 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, dur * 30], [0, 1], clamp);
  const [a1, a2] = AGUA[hora] || AGUA.dia;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <Ceu hora={hora} h={980} id="pr-ceu" />
      <defs><linearGradient id="pr-ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a1} /><stop offset="1" stopColor={a2} /></linearGradient></defs>
      <rect y={960} width={W} height={420} fill="url(#pr-ag)" />
      {Array.from({ length: 10 }, (_, i) => { const r = rnd(i + 41); const x = ((r() * 1300 + frame * 1.2) % 1300) - 110, y = 990 + (i / 10) * 360; return <path key={i} d={`M${x} ${y} q30 -12 60 0 q30 12 60 0`} stroke="#E6F2FF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />; })}
      {peixe && <g opacity={interpolate(t, [0.55, 0.85], [1, 0.25], clamp)}><GrandePeixe x={interpolate(t, [0, 0.5, 1], [760, 700, 980], clamp)} y={1150} esc={0.62} boca={interpolate(t, [0.05, 0.25, 0.5], [0.1, 1, 0.3], clamp)} /></g>}
      <path d="M0 1330 Q300 1280 600 1335 Q860 1380 1080 1320 L1080 1920 L0 1920Z" fill="#F0D9A2" stroke={CT} strokeWidth={6} />
      <Reboco x={0} y={1340} w={W} h={580} n={20} seed={77} claro="#F6E3B4" escuro="#D9BB7E" />
      <path d="M0 1332 Q300 1282 600 1337 Q860 1382 1080 1322" stroke="#fff" strokeWidth={14} fill="none" opacity={0.75} strokeLinecap="round" strokeDasharray="60 36" />
      {[150, 930].map((x, i) => <g key={i} transform={`translate(${x},1420)`}><path d="M0 0 Q-20 -200 10 -420" stroke="#7A5532" strokeWidth={22} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M10 -420 q${-110 + k * 55} ${-60 + Math.abs(k - 2) * 30} ${-170 + k * 85} ${40 + Math.abs(k - 2) * 20}`} stroke="#2F7A44" strokeWidth={20} fill="none" strokeLinecap="round" />)}</g>)}
    </svg>
  );
};

/* ---------- MAPA: Jope (porto), Nínive (leste) e Társis (oeste, lado oposto) ---------- */
export const MapaJonas: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (a: number) => interpolate(frame, [a, a + 10, a + 16], [0, 1.15, 1], clamp);
  const t = interpolate(frame, [30, 100], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#EBDDB8" />
      <Reboco x={0} y={0} w={W} h={H} n={30} seed={93} claro="#F5EBCF" escuro="#CDB783" />
      <rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#8A6A40" strokeWidth={8} />
      <path d="M40 700 Q300 640 520 760 Q600 900 470 1060 Q300 1200 40 1180Z" fill="#4F8FC9" stroke={CT} strokeWidth={6} />
      <text x={230} y={930} textAnchor="middle" fontFamily={ANTON} fontSize={40} fill="#fff" stroke={CT} strokeWidth={3} paintOrder="stroke">MAR GRANDE</text>
      <g transform={`translate(560,1000) scale(${pop(6)})`}><circle r={22} fill="#B8322A" stroke={CT} strokeWidth={6} /><text y={70} textAnchor="middle" fontFamily={ANTON} fontSize={52} fill={CT}>JOPE</text></g>
      <g transform={`translate(900,640) scale(${pop(16)})`}><rect x={-40} y={-50} width={80} height={70} fill="#C9A66A" stroke={CT} strokeWidth={6} /><text y={80} textAnchor="middle" fontFamily={ANTON} fontSize={52} fill={CT}>NÍNIVE</text></g>
      <g transform={`translate(110,560) scale(${pop(26)})`}><circle r={22} fill="#2A5DA8" stroke={CT} strokeWidth={6} /><text x={30} y={-36} fontFamily={ANTON} fontSize={52} fill={CT}>TÁRSIS</text></g>
      <path d="M600 980 Q760 820 870 680" stroke="#2F7A44" strokeWidth={12} fill="none" strokeDasharray="26 20" opacity={pop(20)} />
      <text x={790} y={900} fontFamily={ANTON} fontSize={34} fill="#2F7A44">DEUS MANDOU</text>
      <path d="M540 990 Q330 820 140 600" stroke="#B8322A" strokeWidth={14} fill="none" strokeDasharray="32 24" strokeLinecap="round" style={{ clipPath: `inset(0 0 0 ${(1 - t) * 100}%)` }} />
      <text x={250} y={1300} fontFamily={ANTON} fontSize={38} fill="#B8322A" opacity={t}>JONAS FUGIU</text>
      <text x={540} y={420} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#8A6A40" letterSpacing={8}>MAPA</text>
    </svg>
  );
};
