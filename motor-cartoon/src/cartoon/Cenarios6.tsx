// Cenários 2D do roteiro "14 Dias Sem Sol" (Paulo no navio, Atos 27): pulso com corrente (vista de cima), mapa do Mediterrâneo, fogueira em Malta.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { W, H, rnd, Reboco, Halo, CT } from "./Cenarios";
const { fontFamily: ANTON } = loadFont();
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const S: React.CSSProperties = { position: "absolute", inset: 0 };

/* ---------- PULSO DE PAULO COM A CORRENTE (vista de cima, sem rosto) ---------- */
export const PulsoTopo: React.FC = () => {
  const frame = useCurrentFrame();
  const bal = Math.sin(frame / 12) * 10;
  const fl = 0.9 + 0.1 * Math.sin(frame / 5);
  const elos = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const x = 470 + t * 360 + Math.sin(t * 5 + frame / 16) * 16;
    const y = 1000 + t * 300 + Math.cos(t * 4) * 50 + bal * t;
    return <ellipse key={i} cx={x} cy={y} rx={30} ry={15} fill="none" stroke="#8D8D94" strokeWidth={9} transform={`rotate(${i % 2 ? 80 : 20} ${x} ${y})`} />;
  });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#4A2E1B" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={0} y={i * 170} width={W} height={166} fill={i % 2 ? "#5A3822" : "#4E3220"} stroke="#2B1A0E" strokeWidth={5} /><path d={`M0 ${i * 170 + 60} Q540 ${i * 170 + (i % 2 ? 30 : 90)} 1080 ${i * 170 + 70}`} stroke="#3A2414" strokeWidth={4} fill="none" opacity={0.7} /></g>)}
      <Reboco x={0} y={0} w={W} h={H} n={26} seed={141} claro="#6B4529" escuro="#2B1A0E" />
      {/* manga marrom-terra e punho de Paulo */}
      <line x1={-60} y1={620} x2={430} y2={930} stroke={CT} strokeWidth={246} strokeLinecap="round" />
      <line x1={-60} y1={620} x2={430} y2={930} stroke="#7A4E2D" strokeWidth={226} strokeLinecap="round" />
      <line x1={310} y1={850} x2={450} y2={940} stroke={CT} strokeWidth={250} strokeLinecap="butt" />
      <line x1={310} y1={850} x2={450} y2={940} stroke="#C9952F" strokeWidth={232} strokeLinecap="butt" opacity={0.0} />
      <ellipse cx={540} cy={990} rx={120} ry={92} fill="#B07A52" stroke={CT} strokeWidth={8} transform="rotate(32 540 990)" />
      <ellipse cx={640} cy={1050} rx={56} ry={40} fill="#B07A52" stroke={CT} strokeWidth={7} transform="rotate(32 640 1050)" />
      {/* argola de ferro no pulso */}
      <ellipse cx={452} cy={945} rx={34} ry={110} fill="none" stroke="#6E6E76" strokeWidth={22} transform="rotate(32 452 945)" />
      <ellipse cx={452} cy={945} rx={34} ry={110} fill="none" stroke="#B0B0B8" strokeWidth={7} transform="rotate(32 452 945)" />
      {elos}
      <g transform={`translate(840,${1320 + bal})`}><circle r={58} fill="none" stroke="#8D8D94" strokeWidth={10} /><circle r={30} fill="none" stroke="#8D8D94" strokeWidth={10} /></g>
      {/* lanterna de óleo (fonte de luz) */}
      <g transform="translate(900,230)"><rect x={-40} y={-20} width={80} height={110} rx={14} fill="#B07A3A" stroke={CT} strokeWidth={6} /><ellipse cx={0} cy={20} rx={16 * fl} ry={34 * fl} fill="#FFD36B" /></g>
      <Halo x={900} y={260} r={760} cor="#FFB347" id="pt6-hal" op={fl * 0.85} />
    </svg>
  );
};

/* ---------- MAPA DO MEDITERRÂNEO: Cesareia, Malta, Roma ---------- */
export const MapaPaulo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [24, 100], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  const pop = (a: number) => interpolate(frame, [a, a + 8, a + 14], [0, 1.25, 1], clamp);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <rect width={W} height={H} fill="#14213D" />
      <Reboco x={0} y={0} w={W} h={H} n={24} seed={151} claro="#1C2E52" escuro="#0A1226" />
      <rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#8C6D3F" strokeWidth={7} />
      {/* Europa (norte) */}
      <path d="M40 260 L1040 260 L1040 560 Q980 600 940 560 Q900 640 860 600 Q820 520 760 560 Q720 640 690 600 Q660 540 600 520 Q560 500 520 520 Q480 480 430 470 Q380 450 330 470 Q260 500 200 470 Q120 440 40 480Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      {/* Itália (bota) e Sicília */}
      <path d="M300 470 Q330 560 380 640 Q430 720 470 780 Q500 820 480 850 Q450 860 430 820 Q440 800 420 790 Q380 760 350 700 Q320 640 300 600 Q285 540 270 480Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      <path d="M380 880 Q430 860 470 880 Q450 920 400 920 Q370 905 380 880Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      {/* Grécia e Creta */}
      <path d="M600 520 Q640 600 620 680 Q650 720 610 760 Q580 720 590 660 Q560 600 600 520Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      <path d="M600 880 Q660 865 720 880 Q690 900 620 900Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      {/* África (sul) */}
      <path d="M40 1260 Q200 1200 360 1240 Q480 1300 620 1250 Q800 1200 1040 1240 L1040 1860 L40 1860Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      {/* Levante (leste) */}
      <path d="M940 560 Q980 700 960 860 Q950 1020 990 1240 L1040 1240 L1040 560Z" fill="#8C6D3F" stroke="#B8935A" strokeWidth={5} />
      {/* Malta */}
      <circle cx={420} cy={960} r={10} fill="#8C6D3F" stroke="#B8935A" strokeWidth={4} />
      <text x={640} y={1130} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill="#3A5A8A" letterSpacing={8}>MAR MEDITERRÂNEO</text>
      {/* rota: Cesareia → Malta → Roma */}
      <path d="M880 900 Q700 1100 520 1120 Q420 1130 340 1100 Q300 900 330 700" fill="none" stroke="#F2C46D" strokeWidth={12} strokeDasharray="26 20" strokeLinecap="round" pathLength={1} style={{ clipPath: `inset(0 0 ${Math.max(0, (1 - t) * 100)}% 0)` }} opacity={0.0} />
      <path d="M950 960 Q800 1040 660 960 Q540 900 420 960" fill="none" stroke="#F2C46D" strokeWidth={12} strokeDasharray="26 20" strokeLinecap="round" opacity={Math.min(1, t * 2)} style={{ clipPath: `inset(0 ${(1 - Math.min(1, t * 1.4)) * 100}% 0 0)` }} />
      <path d="M420 960 Q330 760 320 520" fill="none" stroke="#F2C46D" strokeWidth={12} strokeDasharray="26 20" strokeLinecap="round" opacity={t > 0.7 ? 1 : 0} />
      {([[950, 960, "CESAREIA", 6], [420, 960, "MALTA", 40], [320, 520, "ROMA", 74]] as [number, number, string, number][]).map(([x, y, nome, a], i) => (
        <g key={i} transform={`translate(${x},${y}) scale(${pop(a)})`}>
          <Halo x={0} y={0} r={120} cor="#F2C46D" id={`mp-${i}`} op={0.9} />
          <circle r={22} fill="#F2C46D" stroke="#FFF3C4" strokeWidth={6} />
          <text y={-50} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill="#EBDDB8" letterSpacing={3}>{nome}</text>
        </g>
      ))}
      {/* navio pequeno percorrendo a rota */}
      <g transform={`translate(${950 + (420 - 950) * Math.min(1, t * 1.2)},${960 - Math.sin(Math.min(1, t * 1.2) * Math.PI) * 60})`} opacity={t > 0 && t < 0.95 ? 1 : 0}>
        <path d="M-30 0 Q0 28 30 0Z" fill="#7A4E2D" stroke={CT} strokeWidth={5} /><line x1={0} y1={0} x2={0} y2={-44} stroke={CT} strokeWidth={5} /><path d="M2 -42 L26 -8 L2 -8Z" fill="#EBDDB8" stroke={CT} strokeWidth={4} />
      </g>
    </svg>
  );
};

/* ---------- FOGUEIRA EM MALTA (noite, chuva) ---------- */
export const Fogueira: React.FC<{ dur: number; vibora?: { t0: number; t1: number } }> = ({ dur, vibora }) => {
  const frame = useCurrentFrame();
  const fl = 0.88 + 0.12 * Math.sin(frame / 3) * Math.cos(frame / 5);
  const r = rnd(7);
  const f = frame / dur;
  const tv = vibora ? Math.min(1, Math.max(0, (f - vibora.t0) / (vibora.t1 - vibora.t0))) : 0;
  const vx = 700 + (560 - 700) * tv, vy = 1300 + (1500 - 1300) * tv - Math.sin(tv * Math.PI) * 120;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs><linearGradient id="fg-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090C26" /><stop offset="1" stopColor="#2A2A55" /></linearGradient></defs>
      <rect width={W} height={1240} fill="url(#fg-ceu)" />
      <path d="M0 1180 Q300 1120 560 1190 Q840 1130 1080 1180 L1080 1300 L0 1300Z" fill="#1B1B3A" />
      <rect y={1260} width={W} height={660} fill="#6B5A48" />
      <Reboco x={0} y={1260} w={W} h={660} n={20} seed={161} claro="#7C6A55" escuro="#3E3224" />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={r() * W} cy={1330 + r() * 540} rx={20 + r() * 30} ry={12 + r() * 14} fill={i % 2 ? "#8A8A92" : "#6A6A74"} stroke={CT} strokeWidth={3} />)}
      {/* pilha de gravetos */}
      <g stroke={CT} strokeWidth={4}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={120 + i * 22} y={1560 - i * 10} width={230} height={16} rx={8} fill="#6B3F2A" transform={`rotate(${-8 + i * 6} ${240 + i * 22} ${1560 - i * 10})`} />)}</g>
      {/* fogueira */}
      <ellipse cx={540} cy={1560} rx={190} ry={44} fill="#3A3633" stroke={CT} strokeWidth={6} />
      {[-110, -40, 40, 110].map((dx, i) => <rect key={i} x={540 + dx - 70} y={1530 + (i % 2) * 8} width={150} height={22} rx={10} fill="#4B2E1F" stroke={CT} strokeWidth={4} transform={`rotate(${(i - 1.5) * 14} ${540 + dx} 1540)`} />)}
      {[[-70, 0.72, "#E0662A", 1.3], [60, 0.78, "#E0662A", 2.1], [-30, 1.0, "#F28C28", 0.7], [30, 0.92, "#F28C28", 1.7], [0, 0.62, "#FFD36B", 2.6]].map(([dx, h, cor, ph], i) => {
        const hh = (h as number) * (260 + 26 * Math.sin(frame / 3 + (ph as number)) + 14 * Math.sin(frame / 7 + (ph as number) * 2));
        const sway = 16 * Math.sin(frame / 5 + (ph as number));
        const x0 = 540 + (dx as number);
        return <path key={i} d={`M${x0 - 62} 1545 Q${x0 - 70} ${1545 - hh * 0.45} ${x0 + sway} ${1545 - hh} Q${x0 + 70} ${1545 - hh * 0.45} ${x0 + 62} 1545Z`} fill={cor as string} stroke={i < 2 ? CT : "none"} strokeWidth={4} strokeLinejoin="round" opacity={0.96} />;
      })}
      {Array.from({ length: 8 }, (_, i) => { const t = ((frame * 2 + i * 37) % 140) / 140; return <circle key={i} cx={540 + Math.sin(i * 2.3 + frame / 9) * 60 * t} cy={1460 - t * 380} r={5 * (1 - t) + 2} fill="#FFD36B" opacity={1 - t} />; })}
      <Halo x={540} y={1450} r={760} cor="#FFB347" id="fg-hal" op={fl} />
      {/* víbora caindo no fogo */}
      {vibora && tv > 0 && tv < 1 && (
        <g transform={`translate(${vx},${vy}) rotate(${-30 + tv * 90})`}>
          <path d="M-70 0 Q-46 -30 -22 0 Q2 30 26 0 Q50 -30 72 0" fill="none" stroke={CT} strokeWidth={22} strokeLinecap="round" />
          <path d="M-70 0 Q-46 -30 -22 0 Q2 30 26 0 Q50 -30 72 0" fill="none" stroke="#6E8A6B" strokeWidth={13} strokeLinecap="round" />
          <circle cx={76} cy={0} r={14} fill="#6E8A6B" stroke={CT} strokeWidth={5} />
        </g>
      )}
      {/* chuva */}
      {Array.from({ length: 34 }, (_, i) => { const x = (i * 97 + frame * 5) % 1180 - 60, y = ((i * 211 + frame * 28) % 1500) - 80; return <line key={i} x1={x} y1={y} x2={x - 22} y2={y + 70} stroke="#9FB4E0" strokeWidth={4} opacity={0.5} strokeLinecap="round" />; })}
    </svg>
  );
};
