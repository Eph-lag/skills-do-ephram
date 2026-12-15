// Cenários 2D de Daniel 3 (três jovens na fornalha): campo de Dura com a estátua de ouro e a fornalha ardente.
import React from "react";
import { useCurrentFrame } from "remotion";
import { W, H, rnd, Reboco, Halo, CT, Estrelas } from "./Cenarios";
const S: React.CSSProperties = { position: "absolute", inset: 0 };

/* ---------- ESTÁTUA DE OURO (peça reaproveitável) ---------- */
export const EstatuaOuro: React.FC<{ x: number; base: number; alt: number }> = ({ x, base, alt }) => {
  const s = alt / 1000;
  const g = "#E8B83A", g2 = "#B8861E", g3 = "#FFE08A";
  return (
    <g transform={`translate(${x},${base}) scale(${s})`} strokeLinejoin="round">
      <rect x={-170} y={-120} width={340} height={120} fill="#8A6A3A" stroke={CT} strokeWidth={10} />
      <rect x={-130} y={-190} width={260} height={70} fill="#A07E46" stroke={CT} strokeWidth={10} />
      <path d="M-95 -190 L-70 -720 Q0 -760 70 -720 L95 -190Z" fill={g} stroke={CT} strokeWidth={12} />
      <path d="M-20 -730 L-30 -190 M25 -730 L35 -190" stroke={g2} strokeWidth={12} fill="none" />
      <path d="M-78 -700 Q-40 -600 50 -610" stroke={CT} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M-78 -700 Q-40 -600 50 -610" stroke={g} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M78 -700 Q40 -580 -50 -590" stroke={CT} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M78 -700 Q40 -580 -50 -590" stroke={g} strokeWidth={30} fill="none" strokeLinecap="round" />
      <rect x={-26} y={-790} width={52} height={50} fill={g2} stroke={CT} strokeWidth={9} />
      <circle cx={0} cy={-850} r={68} fill={g} stroke={CT} strokeWidth={12} />
      <path d="M-55 -830 Q0 -730 55 -830 L50 -800 Q0 -740 -50 -800Z" fill={g2} stroke={CT} strokeWidth={9} />
      <path d="M-62 -890 L-62 -960 L-30 -925 L0 -975 L30 -925 L62 -960 L62 -890Z" fill={g} stroke={CT} strokeWidth={10} />
      <circle cx={-22} cy={-860} r={8} fill={CT} /><circle cx={22} cy={-860} r={8} fill={CT} />
      <path d="M-50 -680 L-40 -260" stroke={g3} strokeWidth={14} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/* ---------- CAMPO DE DURA COM A ESTÁTUA ---------- */
export const CampoEstatua: React.FC<{ hora: string; curvados?: boolean; multidao?: boolean }> = ({ hora, curvados, multidao = true }) => {
  const frame = useCurrentFrame();
  const tarde = hora === "tarde" || hora === "por";
  const ceu1 = tarde ? "#E07A3A" : "#F2B44A", ceu2 = tarde ? "#F6C66A" : "#FBE3A0";
  const r = rnd(33);
  const pessoas = multidao ? Array.from({ length: 34 }, (_, i) => {
    const fila = Math.floor(i / 12), col = i % 12;
    const x = 40 + col * 92 + (fila % 2) * 46 + (r() - 0.5) * 20;
    const y = 1330 + fila * 70;
    const sc = 0.8 + fila * 0.12;
    const bob = curvados ? 0 : Math.sin(frame / 20 + i) * 2;
    return curvados
      ? <g key={i} transform={`translate(${x},${y}) scale(${sc})`}><ellipse cx={0} cy={0} rx={40} ry={26} fill="#4A2E4E" stroke={CT} strokeWidth={4} /><circle cx={34} cy={8} r={15} fill="#4A2E4E" stroke={CT} strokeWidth={4} /></g>
      : <g key={i} transform={`translate(${x},${y + bob}) scale(${sc})`}><rect x={-20} y={-60} width={40} height={60} rx={12} fill="#4A2E4E" stroke={CT} strokeWidth={4} /><circle cx={0} cy={-76} r={18} fill="#4A2E4E" stroke={CT} strokeWidth={4} /></g>;
  }) : null;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs><linearGradient id="ce7-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ceu1} /><stop offset="1" stopColor={ceu2} /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ce7-ceu)" />
      <circle cx={tarde ? 860 : 820} cy={tarde ? 620 : 300} r={90} fill="#FFF2C0" opacity={0.95} />
      <Halo x={540} y={650} r={700} cor="#FFE08A" id="ce7-hal" op={0.7} />
      <path d={`M0 1060 Q200 990 420 1050 Q700 980 1080 1040 L1080 ${H} L0 ${H}Z`} fill="#C9A25E" stroke={CT} strokeWidth={6} />
      <path d={`M0 1180 Q300 1130 600 1170 Q850 1200 1080 1160 L1080 ${H} L0 ${H}Z`} fill="#D9B46A" />
      <Reboco x={0} y={1100} w={W} h={820} n={22} seed={71} claro="#E6C484" escuro="#A9824A" />
      <EstatuaOuro x={540} base={1240} alt={1080} />
      {pessoas}
    </svg>
  );
};

/* ---------- FORNALHA ARDENTE ---------- */
// dentro: 0 = só fogo; 3 = três jovens andando no fogo; 4 = três jovens + o quarto homem de luz.
export const Fornalha: React.FC<{ hora: string; dentro?: number }> = ({ hora, dentro = 0 }) => {
  const frame = useCurrentFrame();
  const noite = hora === "noite";
  const fl = 0.85 + 0.15 * Math.sin(frame / 4) + 0.05 * Math.sin(frame / 1.7);
  const bx = 540, by = 1180, bw = 640, bh = 620;
  const contorno = `M${bx - bw / 2} ${by + bh / 2} L${bx - bw / 2} ${by - bh / 4} Q${bx} ${by - bh * 0.75} ${bx + bw / 2} ${by - bh / 4} L${bx + bw / 2} ${by + bh / 2}Z`;
  const chamas = (cor: string, k: number, amp: number, base: number) => {
    const pts: string[] = [];
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const x = bx - bw / 2 + 30 + (i / n) * (bw - 60);
      const ponta = base - amp * (0.6 + 0.4 * Math.abs(Math.sin(i * 1.7 + frame / (5 + k))));
      pts.push(`${x - 35},${base}`, `${x},${ponta}`, `${x + 35},${base}`);
    }
    return <polygon points={pts.join(" ")} fill={cor} />;
  };
  const andar = (i: number) => Math.sin(frame / 14 + i * 1.3) * 14;
  const figs = dentro >= 3 ? [-210, -90, 30].map((dx, i) => (
    <g key={i} transform={`translate(${bx + dx + andar(i)},${by + 150})`}>
      <rect x={-26} y={-150} width={52} height={130} rx={18} fill="#3A1A10" />
      <circle cx={0} cy={-178} r={32} fill="#3A1A10" />
      <line x1={-12} y1={-20} x2={-16 + andar(i) * 0.4} y2={40} stroke="#3A1A10" strokeWidth={14} strokeLinecap="round" />
      <line x1={12} y1={-20} x2={16 - andar(i) * 0.4} y2={40} stroke="#3A1A10" strokeWidth={14} strokeLinecap="round" />
    </g>)) : null;
  const luz = dentro >= 4 ? (
    <g transform={`translate(${bx + 160 + andar(3)},${by + 150})`}>
      <Halo x={0} y={-100} r={210} cor="#FFFBE0" id="fn7-luz" op={0.95} />
      <path d="M-34 -150 Q0 -170 34 -150 L46 30 L-46 30Z" fill="#FFF8D6" />
      <circle cx={0} cy={-185} r={36} fill="#FFFDF0" />
    </g>) : null;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs><clipPath id="fn7-clip"><path d={contorno} /></clipPath></defs>
      <rect width={W} height={H} fill={noite ? "#2A1830" : "#6E3A2A"} />
      {noite && <Estrelas n={40} seed={9} ymax={500} />}
      <path d={`M60 ${H} L60 520 Q540 330 1020 520 L1020 ${H}Z`} fill="#8A4A32" stroke={CT} strokeWidth={10} />
      {Array.from({ length: 17 }, (_, row) => Array.from({ length: 8 }, (_, c) => {
        const y = 560 + row * 62; const x = 60 + c * 120 + (row % 2) * 60;
        return x < 960 ? <rect key={row * 10 + c} x={x} y={y} width={116} height={58} fill="none" stroke="#5E2E1E" strokeWidth={4} opacity={0.6} /> : null;
      }))}
      <Reboco x={60} y={520} w={960} h={1040} n={18} seed={57} claro="#A15A3C" escuro="#5E2E1E" />
      <path d={contorno} fill="#FF7A1A" stroke={CT} strokeWidth={14} />
      <g clipPath="url(#fn7-clip)">
        <rect x={bx - bw / 2} y={by - bh} width={bw} height={bh * 2} fill="#FFB02E" />
        {chamas("#FF6A1A", 0, 520 * fl, by + bh / 2)}
        {chamas("#FFB02E", 2, 380 * fl, by + bh / 2)}
        {figs}
        {luz}
        {chamas("#FFE36B", 4, 170 * fl, by + bh / 2)}
      </g>
      <path d={contorno} fill="none" stroke={CT} strokeWidth={14} />
      <Halo x={bx} y={by} r={760} cor="#FF9A3A" id="fn7-hal" op={0.6 * fl} />
      <rect x={0} y={1560} width={W} height={H - 1560} fill="#5A3324" stroke={CT} strokeWidth={8} />
      <Reboco x={0} y={1560} w={W} h={360} n={10} seed={91} claro="#6E4230" escuro="#3E2218" />
      {Array.from({ length: 16 }, (_, i) => {
        const t = ((frame * 1.6 + i * 37) % 260) / 260;
        return <circle key={i} cx={bx - 250 + ((i * 97) % 500) + Math.sin(frame / 9 + i) * 20} cy={by - 120 - t * 520} r={5 * (1 - t) + 1} fill="#FFE36B" opacity={1 - t} />;
      })}
    </svg>
  );
};
