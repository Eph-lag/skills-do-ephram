// Cenários 2D da Torre de Babel (Gn 11): torre de tijolos em obra no vale de Sinar, com rampa, andaimes, forno de tijolos e casas da cidade.
import React from "react";
import { useCurrentFrame } from "remotion";
import { W, H, rnd, Reboco, Halo, CT, Estrelas } from "./Cenarios";
const S: React.CSSProperties = { position: "absolute", inset: 0 };

const CEU: Record<string, [string, string]> = { dia: ["#6FB0DE", "#F3E7C0"], manha: ["#8FC0E0", "#F7E2B8"], tarde: ["#E9A25A", "#F7DDA0"], por: ["#C9603A", "#F4C27A"], noite: ["#151735", "#3A3466"] };

/* ---------- TORRE DE BABEL (hora dia|tarde|por|noite; luz: raios do céu + nuvem descendo, sem mostrar Deus) ---------- */
export const Torre: React.FC<{ hora: string; luz?: boolean }> = ({ hora, luz }) => {
  const frame = useCurrentFrame();
  const noite = hora === "noite", escuro = noite || hora === "por";
  const [c0, c1] = CEU[hora] || CEU.dia;
  const tij = noite ? "#7A4E44" : "#C8754A", tijE = noite ? "#5A3832" : "#9C5534", junta = noite ? "#4A3030" : "#7E4228";
  // degraus da torre (zigurate): base larga embaixo, topo inacabado
  const nivel = [[1260, 760], [1080, 640], [900, 530], [730, 430], [570, 340], [430, 260]];
  const r = rnd(5);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={S}>
      <defs>
        <linearGradient id="tb-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient>
        <linearGradient id="tb-raio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6D0" stopOpacity={0.85} /><stop offset="1" stopColor="#FFF6D0" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={W} height={1280} fill="url(#tb-ceu)" />
      {noite ? <Estrelas n={60} seed={4} ymax={900} /> : hora === "por" ? <g><circle cx={850} cy={1060} r={110} fill="#FFE2A0" /><Halo x={850} y={1060} r={420} cor="#FFD58A" id="tb-sol" op={0.8} /></g>
        : <g><circle cx={880} cy={250} r={70} fill="#FFF3C4" /><Halo x={880} y={250} r={260} cor="#FFF3C4" id="tb-sol2" op={0.6} /></g>}
      {!noite && [[170, 330, 0.9], [760, 520, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + Math.sin(frame / 90 + i) * 14},${y}) scale(${s})`} fill="#fff" opacity={0.85}><ellipse rx={110} ry={36} /><ellipse cx={-46} cy={-18} rx={58} ry={34} /><ellipse cx={42} cy={-24} rx={66} ry={40} /></g>)}
      {/* montes distantes da planície de Sinar */}
      <path d="M0 1180 Q180 1080 380 1150 Q640 1060 860 1140 Q980 1100 1080 1130 L1080 1290 L0 1290Z" fill={escuro ? "#5A3E3A" : "#C9A877"} opacity={0.75} />
      {/* chão */}
      <rect y={1250} width={W} height={670} fill={escuro ? "#7A5A3E" : "#C9A877"} />
      <Reboco x={0} y={1250} w={W} h={670} n={16} seed={31} claro={escuro ? "#8E6C4C" : "#D8BC8A"} escuro={escuro ? "#5E4330" : "#A98550"} />
      {/* luz descendo do céu sobre a torre (Gn 11:5) */}
      {luz && <g opacity={0.55 + 0.25 * Math.sin(frame / 12)}>
        {[-1, -0.4, 0.2, 0.8].map((k, i) => <polygon key={i} points={`${540 + k * 120},0 ${540 + k * 120 + 90},0 ${540 + k * 260 + 120},1250 ${540 + k * 260 - 60},1250`} fill="url(#tb-raio)" />)}
      </g>}
      {/* torre em degraus de tijolo */}
      {nivel.map(([y, w], i) => {
        const h = i === 0 ? 180 : nivel[i - 1][0] - y;
        const x = 540 - w / 2;
        return <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={i % 2 ? tijE : tij} stroke={CT} strokeWidth={6} />
          {Array.from({ length: Math.floor(h / 36) }, (_, f) => <g key={f}>
            <line x1={x} y1={y - h + (f + 1) * 36} x2={x + w} y2={y - h + (f + 1) * 36} stroke={junta} strokeWidth={3} />
            {Array.from({ length: Math.floor(w / 72) }, (_, b) => <line key={b} x1={x + b * 72 + (f % 2 ? 36 : 0) + 20} y1={y - h + f * 36} x2={x + b * 72 + (f % 2 ? 36 : 0) + 20} y2={y - h + (f + 1) * 36} stroke={junta} strokeWidth={3} />)}
          </g>)}
          {/* portas/arcos escuros na base de cada degrau */}
          {i < 4 && [-0.28, 0, 0.28].map((k, j) => <path key={j} d={`M${540 + k * w - 22} ${y} L${540 + k * w - 22} ${y - 46} Q${540 + k * w} ${y - 70} ${540 + k * w + 22} ${y - 46} L${540 + k * w + 22} ${y}Z`} fill="#2A1A18" />)}
        </g>;
      })}
      {/* rampa diagonal subindo a torre */}
      <path d="M150 1260 L330 1080 L370 1080 L200 1260Z" fill="#B88A5A" stroke={CT} strokeWidth={5} />
      <path d="M760 1080 L640 900 L680 900 L800 1080Z" fill="#B88A5A" stroke={CT} strokeWidth={5} />
      <path d="M370 900 L460 730 L495 730 L410 900Z" fill="#B88A5A" stroke={CT} strokeWidth={5} />
      {/* andaimes e guindaste de madeira no topo inacabado */}
      <g stroke={CT} strokeWidth={9} strokeLinecap="round">
        {[420, 480, 600, 660].map((x, i) => <line key={i} x1={x} y1={430} x2={x} y2={250 + (i % 2) * 30} />)}
        <line x1={410} y1={330} x2={670} y2={330} /><line x1={410} y1={270} x2={670} y2={270} />
      </g>
      <g stroke="#B88A5A" strokeWidth={4} strokeLinecap="round">
        {[420, 480, 600, 660].map((x, i) => <line key={i} x1={x} y1={430} x2={x} y2={250 + (i % 2) * 30} />)}
        <line x1={410} y1={330} x2={670} y2={330} /><line x1={410} y1={270} x2={670} y2={270} />
      </g>
      <g>
        <line x1={540} y1={430} x2={540} y2={160} stroke={CT} strokeWidth={12} /><line x1={500} y1={170} x2={740} y2={170} stroke={CT} strokeWidth={12} />
        <line x1={540} y1={430} x2={540} y2={160} stroke="#9C7448" strokeWidth={6} /><line x1={500} y1={170} x2={740} y2={170} stroke="#9C7448" strokeWidth={6} />
        {(() => { const yb = 300 + Math.sin(frame / 20) * 90; return <g><line x1={720} y1={170} x2={720} y2={yb} stroke={CT} strokeWidth={4} /><rect x={698} y={yb} width={44} height={22} fill={tij} stroke={CT} strokeWidth={4} /></g>; })()}
      </g>
      {/* operários pequenos subindo e descendo as rampas */}
      {[[150, 1260, 330, 1080, 0], [800, 1080, 680, 900, 40], [410, 900, 495, 730, 80], [200, 1260, 370, 1080, 120]].map(([xa, ya, xb, yb, o], i) => {
        const p = ((frame + o) % 160) / 160, q = i % 2 ? 1 - p : p;
        const x = xa + (xb - xa) * q, y = ya + (yb - ya) * q;
        return <g key={i} transform={`translate(${x},${y})`}><rect x={-6} y={-34} width={12} height={26} rx={5} fill={escuro ? "#3A2A28" : "#5B4636"} /><circle cy={-42} r={8} fill={escuro ? "#3A2A28" : "#8A5A3C"} /><line x1={-4} y1={-8} x2={-6 + Math.sin(frame / 3 + i) * 4} y2={0} stroke={CT} strokeWidth={4} /><line x1={4} y1={-8} x2={6 - Math.sin(frame / 3 + i) * 4} y2={0} stroke={CT} strokeWidth={4} /><rect x={-10} y={-56} width={20} height={9} fill={tij} stroke={CT} strokeWidth={2} /></g>;
      })}
      {/* casas da cidade em volta (Gn 11:4 "uma cidade e uma torre") */}
      {[[40, 1290, 120], [170, 1300, 100], [880, 1295, 110], [990, 1290, 100]].map(([x, y, w], i) => <g key={i}>
        <rect x={x - w / 2} y={y - w * 0.7} width={w} height={w * 0.7} fill={escuro ? "#8A6650" : "#D8BC8A"} stroke={CT} strokeWidth={5} />
        <rect x={x - 12} y={y - 40} width={24} height={40} fill="#3A2A20" />
        {noite && <rect x={x + w * 0.2} y={y - w * 0.55} width={16} height={16} fill="#FFD27A" />}
      </g>)}
      {/* forno de tijolos com fumaça (Gn 11:3 "queimemos-os bem") */}
      <g transform="translate(110,1420)">
        <path d="M-80 0 L-80 -90 Q0 -170 80 -90 L80 0Z" fill="#9C5534" stroke={CT} strokeWidth={6} />
        <path d="M-34 0 L-34 -40 Q0 -76 34 -40 L34 0Z" fill="#2A1A18" />
        <path d={`M-22 -4 Q0 ${-50 - Math.sin(frame / 4) * 8} 22 -4Z`} fill="#FF8A2A" /><path d={`M-10 -4 Q0 ${-30 - Math.sin(frame / 3) * 6} 10 -4Z`} fill="#FFE36B" />
        {[0, 1, 2].map((k) => { const ph = ((frame + k * 30) % 90) / 90; return <circle key={k} cx={Math.sin(ph * 6 + k) * 18} cy={-150 - ph * 260} r={24 + ph * 40} fill={noite ? "#4A4458" : "#BDB2A6"} opacity={0.7 * (1 - ph)} />; })}
      </g>
      {/* pilha de tijolos e pote de betume */}
      <g transform="translate(960,1440)">
        {Array.from({ length: 4 }, (_, f) => Array.from({ length: 4 - f }, (_, b) => <rect key={f + "-" + b} x={-90 + b * 48 + f * 24} y={-26 - f * 26} width={46} height={24} fill={(f + b) % 2 ? tij : tijE} stroke={CT} strokeWidth={4} />))}
      </g>
      <g transform="translate(790,1450)">
        <path d="M-40 -50 L40 -50 L32 10 Q0 22 -32 10Z" fill="#5A4636" stroke={CT} strokeWidth={5} />
        <ellipse cx={0} cy={-50} rx={40} ry={12} fill="#141014" stroke={CT} strokeWidth={5} />
        <circle cx={10 + Math.sin(frame / 7) * 6} cy={-54} r={5} fill="#3A3436" />
      </g>
      {Array.from({ length: 10 }, (_, i) => { const x = r() * W, y = 1520 + r() * 360; return <rect key={i} x={x} y={y} width={34} height={16} fill={tijE} stroke={CT} strokeWidth={3} transform={`rotate(${r() * 30 - 15} ${x} ${y})`} />; })}
      {/* nuvem descendo no topo quando o Senhor desce */}
      {luz && <g transform={`translate(540,${120 + Math.sin(frame / 25) * 10})`} fill="#FFFBEA" opacity={0.92}><ellipse rx={230} ry={60} /><ellipse cx={-110} cy={-30} rx={110} ry={60} /><ellipse cx={100} cy={-40} rx={130} ry={70} /><ellipse cx={0} cy={-60} rx={100} ry={56} /></g>}
    </svg>
  );
};
