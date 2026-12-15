// Infográfico: ícones planos em círculos sobre fundo bege, setas simples, uma palavra por ícone.
import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { FundoInfo, W } from "./Cenarios";
const { fontFamily: ANTON } = loadFont();
const CT = "#1D1626";

const Icone: React.FC<{ tipo: string; texto?: string; ink?: string }> = ({ tipo, texto, ink }) => {
  switch (tipo) {
    case "pergaminho":
      return (<g>
        <rect x={-60} y={-80} width={120} height={160} rx={8} fill="#F1E3BD" stroke={CT} strokeWidth={7} />
        <rect x={-72} y={-92} width={144} height={22} rx={11} fill="#D9B97A" stroke={CT} strokeWidth={6} />
        <rect x={-72} y={70} width={144} height={22} rx={11} fill="#D9B97A" stroke={CT} strokeWidth={6} />
        {[-40, -14, 12, 38].map((y) => <line key={y} x1={-36} x2={36} y1={y} y2={y} stroke="#6E5230" strokeWidth={6} strokeLinecap="round" />)}
        <circle cx={34} cy={60} r={16} fill="#B8322A" stroke={CT} strokeWidth={5} />
      </g>);
    case "orar":
      return (<g>
        <path d="M-52 90 Q-62 10 -30 -6 Q0 -16 30 -6 Q62 10 52 90Z" fill="#2F4B8F" stroke={CT} strokeWidth={7} />
        <circle cx={0} cy={-52} r={38} fill="#C98F5E" stroke={CT} strokeWidth={7} />
        <path d="M-38 -58 Q-38 -92 0 -92 Q38 -92 38 -58 Q20 -76 0 -76 Q-20 -76 -38 -58Z" fill="#8C8794" stroke={CT} strokeWidth={5} />
        <circle cx={0} cy={30} r={14} fill="#C98F5E" stroke={CT} strokeWidth={5} />
      </g>);
    case "leao":
      return (<g>
        <circle r={86} fill="#D9822B" stroke={CT} strokeWidth={7} />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos((i / 12) * 6.283) * 78} cy={Math.sin((i / 12) * 6.283) * 78} r={22} fill="#C26E1F" stroke={CT} strokeWidth={5} />)}
        <circle r={56} fill="#F2B85E" stroke={CT} strokeWidth={6} />
        <circle cx={-44} cy={-48} r={16} fill="#F2B85E" stroke={CT} strokeWidth={5} /><circle cx={44} cy={-48} r={16} fill="#F2B85E" stroke={CT} strokeWidth={5} />
        <circle cx={-20} cy={-8} r={9} fill="#fff" stroke={CT} strokeWidth={4} /><circle cx={20} cy={-8} r={9} fill="#fff" stroke={CT} strokeWidth={4} />
        <circle cx={-20} cy={-7} r={4} fill={CT} /><circle cx={20} cy={-7} r={4} fill={CT} />
        <path d="M-14 14 L14 14 L0 30Z" fill="#7A3A2A" stroke={CT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M0 30 Q-14 48 -30 38 M0 30 Q14 48 30 38" stroke={CT} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>);
    case "sol":
      return (<g>
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return <line key={i} x1={Math.cos(a) * 62} y1={Math.sin(a) * 62} x2={Math.cos(a) * 96} y2={Math.sin(a) * 96} stroke="#E0A33A" strokeWidth={12} strokeLinecap="round" />; })}
        <circle r={52} fill="#F7C948" stroke={CT} strokeWidth={7} />
      </g>);
    case "calendario":
      return (<g>
        <rect x={-80} y={-76} width={160} height={150} rx={14} fill="#fff" stroke={CT} strokeWidth={7} />
        <rect x={-80} y={-76} width={160} height={44} rx={14} fill="#B8322A" stroke={CT} strokeWidth={7} />
        <text x={0} y={46} textAnchor="middle" fontFamily={ANTON} fontSize={92} fill={CT}>{texto || "30"}</text>
        <rect x={-46} y={-92} width={16} height={34} rx={8} fill="#6E5230" stroke={CT} strokeWidth={4} /><rect x={30} y={-92} width={16} height={34} rx={8} fill="#6E5230" stroke={CT} strokeWidth={4} />
      </g>);
    case "coura":
      return (<g>
        <path d="M-70 -80 Q0 -104 70 -80 L84 40 Q0 96 -84 40Z" fill="#9C6A30" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        {[-48, 0, 48].map((x) => [-40, 4, 48].map((y) => <polygon key={x + "_" + y} points={`${x},${y - 18} ${x + 20},${y} ${x},${y + 18} ${x - 20},${y}`} fill="#B07A3A" stroke={CT} strokeWidth={4} />))}
      </g>);
    case "lanca":
      return (<g transform="rotate(-35)">
        <line x1={0} y1={110} x2={0} y2={-30} stroke={CT} strokeWidth={22} strokeLinecap="round" /><line x1={0} y1={110} x2={0} y2={-30} stroke="#5A3B22" strokeWidth={13} strokeLinecap="round" />
        <polygon points="0,-120 -26,-24 26,-24" fill="#5C5F63" stroke={CT} strokeWidth={6} strokeLinejoin="round" />
      </g>);
    case "bau":
      return (<g>
        <rect x={-80} y={-20} width={160} height={90} rx={10} fill="#7A4B2A" stroke={CT} strokeWidth={7} />
        <path d="M-80 -20 Q-80 -76 0 -76 Q80 -76 80 -20Z" fill="#8A5A34" stroke={CT} strokeWidth={7} />
        {[-44, -14, 18, 46].map((x, i) => <circle key={x} cx={x} cy={-30 - (i % 2) * 8} r={15} fill="#D9A82B" stroke={CT} strokeWidth={4} />)}
        <rect x={-14} y={0} width={28} height={36} rx={6} fill="#D9A82B" stroke={CT} strokeWidth={5} />
      </g>);
    case "princesa":
      return (<g>
        <path d="M-56 90 Q-64 10 -30 -6 Q0 -16 30 -6 Q64 10 56 90Z" fill="#1F2E5A" stroke={CT} strokeWidth={7} />
        <circle cx={0} cy={-52} r={38} fill="#2B1F3D" stroke={CT} strokeWidth={6} />
        <path d="M-30 -84 L-24 -112 L-10 -92 L0 -118 L10 -92 L24 -112 L30 -84Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
      </g>);
    case "casa":
      return (<g>
        <rect x={-76} y={-24} width={152} height={100} fill="#C79A6B" stroke={CT} strokeWidth={7} />
        <polygon points="-96,-24 0,-96 96,-24" fill="#9C6A30" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-24 76 L-24 20 Q-24 -2 0 -2 Q24 -2 24 20 L24 76Z" fill="#3A2416" stroke={CT} strokeWidth={5} />
        <path d="M60 -80 L60 -130 L100 -112 L60 -96" fill="#B8322A" stroke={CT} strokeWidth={4} strokeLinejoin="round" />
      </g>);
    case "armadura_x":
      return (<g>
        <path d="M-62 -70 Q0 -92 62 -70 L74 36 Q0 84 -74 36Z" fill="#9C6A30" stroke={CT} strokeWidth={7} />
        <path d="M-40 -96 Q-44 -150 0 -152 Q44 -150 40 -96Z" fill="#B07A3A" stroke={CT} strokeWidth={6} />
        <line x1={-84} y1={-110} x2={84} y2={84} stroke="#B8322A" strokeWidth={18} strokeLinecap="round" /><line x1={84} y1={-110} x2={-84} y2={84} stroke="#B8322A" strokeWidth={18} strokeLinecap="round" />
      </g>);
    case "cajado_funda":
      return (<g>
        <line x1={-50} y1={100} x2={-30} y2={-100} stroke={CT} strokeWidth={20} strokeLinecap="round" /><line x1={-50} y1={100} x2={-30} y2={-100} stroke="#6B3F2A" strokeWidth={11} strokeLinecap="round" />
        <path d="M30 -70 Q90 -90 96 -30 Q92 20 40 40" fill="none" stroke={CT} strokeWidth={14} strokeLinecap="round" /><path d="M30 -70 Q90 -90 96 -30 Q92 20 40 40" fill="none" stroke="#C9B48A" strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={40} cy={-6} rx={26} ry={18} fill="#8D6E3F" stroke={CT} strokeWidth={5} />
      </g>);
    case "pedras":
      return (<g>
        {[[-56, -30, 34], [30, -50, 30], [64, 20, 32], [-20, 30, 36], [-76, 44, 26]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.74} fill="#A9A59B" stroke={CT} strokeWidth={6} transform={`rotate(${i * 25} ${x} ${y})`} />)}
      </g>);
    case "carruagem":
      // carruagem de guerra antiga: carroça pequena de duas rodas puxada por um cavalo (não é "carro" moderno)
      return (<g>
        <rect x={-30} y={-26} width={86} height={46} rx={8} fill="#8A5A2E" stroke={CT} strokeWidth={6} />
        <rect x={-30} y={-26} width={86} height={12} rx={5} fill="#C8962E" stroke={CT} strokeWidth={4} />
        <circle cx={10} cy={26} r={34} fill="#6B3F2A" stroke={CT} strokeWidth={6} /><circle cx={10} cy={26} r={26} fill="none" stroke="#C8962E" strokeWidth={4} />
        {[0, 60, 120].map((g) => <line key={g} x1={10 - 26 * Math.cos(g * Math.PI / 180)} y1={26 - 26 * Math.sin(g * Math.PI / 180)} x2={10 + 26 * Math.cos(g * Math.PI / 180)} y2={26 + 26 * Math.sin(g * Math.PI / 180)} stroke={CT} strokeWidth={4} />)}
        <line x1={-30} y1={-4} x2={-96} y2={-2} stroke={CT} strokeWidth={7} strokeLinecap="round" />
        {/* cavalo (de lado, olhando para a esquerda) */}
        <g transform="translate(-112,-6) scale(0.78)">
          <path d="M-44 -4 Q-44 -26 -10 -26 L30 -26 Q50 -24 50 -2 Q50 16 30 18 L-14 18 Q-44 18 -44 -4Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-30 -20 L-50 -62 L-32 -70 L-6 -22Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-50 -62 Q-82 -70 -90 -50 Q-86 -38 -66 -42 L-38 -50Z" fill="#B07A3A" stroke={CT} strokeWidth={5} strokeLinejoin="round" />
          <polygon points="-48,-66 -44,-86 -34,-68" fill="#B07A3A" stroke={CT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-46 -68 Q-28 -62 -12 -26" fill="none" stroke="#3A2416" strokeWidth={9} strokeLinecap="round" />
          <circle cx={-72} cy={-54} r={3.5} fill={CT} />
          {[[-30, -34], [-14, -12], [24, 28], [40, 46]].map(([x, xf], i) => <g key={i}><line x1={x} y1={14} x2={xf} y2={58} stroke={CT} strokeWidth={9} strokeLinecap="round" /><line x1={x} y1={14} x2={xf} y2={58} stroke="#B07A3A" strokeWidth={4} strokeLinecap="round" /></g>)}
          <path d="M50 -10 Q76 -4 70 32" fill="none" stroke="#3A2416" strokeWidth={9} strokeLinecap="round" />
        </g>
      </g>);
    case "navio":
      return (<g>
        <path d="M-100 20 Q0 100 100 20Z" fill="#7A4E2D" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        <line x1={0} y1={20} x2={0} y2={-110} stroke={CT} strokeWidth={9} strokeLinecap="round" />
        <path d="M6 -104 L78 -14 L6 -14Z" fill="#EBDDB8" stroke={CT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-120 50 q30 -22 60 0 q30 22 60 0 q30 -22 60 0 q30 22 60 0" fill="none" stroke="#5FA8E0" strokeWidth={7} strokeLinecap="round" />
      </g>);
    case "sonda":
      return (<g>
        <line x1={0} y1={-110} x2={0} y2={50} stroke={CT} strokeWidth={14} strokeLinecap="round" /><line x1={0} y1={-110} x2={0} y2={50} stroke="#C9B48A" strokeWidth={7} strokeLinecap="round" />
        <polygon points="-26,48 26,48 18,100 -18,100" fill="#6E6E76" stroke={CT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-100 -50 q25 -18 50 0 q25 18 50 0 q25 -18 50 0 q25 18 50 0" fill="none" stroke="#5FA8E0" strokeWidth={7} strokeLinecap="round" />
      </g>);
    case "fogo":
      return (<g>
        <path d="M0 -110 Q60 -40 50 20 Q40 80 0 90 Q-40 80 -50 20 Q-60 -40 0 -110Z" fill="#FF6A1A" stroke={CT} strokeWidth={7} strokeLinejoin="round" />
        <path d="M0 -40 Q30 0 24 40 Q14 70 0 72 Q-14 70 -24 40 Q-30 0 0 -40Z" fill="#FFE36B" />
      </g>);
    case "moedas":
      return (<g>{[[-40, 40], [0, 40], [40, 40], [-20, 6], [20, 6], [0, -28]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={34} ry={14} fill="#E0B23A" stroke={CT} strokeWidth={6} /><ellipse cx={x} cy={y - 8} rx={34} ry={14} fill="#F2C94C" stroke={CT} strokeWidth={6} /></g>)}<path d="M-70 -70 L70 70" stroke="#B8322A" strokeWidth={12} strokeLinecap="round" /></g>);
    case "piora":
      return (<g><polyline points="-70,-60 -25,-20 5,-40 60,50" fill="none" stroke="#B8322A" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" /><polygon points="60,50 24,44 52,16" fill="#B8322A" stroke="#B8322A" strokeWidth={8} strokeLinejoin="round" /><line x1={-80} y1={72} x2={80} y2={72} stroke={CT} strokeWidth={6} strokeLinecap="round" /></g>);
    case "proibido":
      return (<g><path d="M-14 50 L-14 -30 Q-14 -44 0 -44 Q14 -44 14 -30 L14 50 Z M-40 50 L-40 -10 Q-40 -22 -27 -22 Q-14 -22 -14 -10 M14 -14 Q14 -26 27 -26 Q40 -26 40 -14 L40 50 Z" fill="#E8C49A" stroke={CT} strokeWidth={6} strokeLinejoin="round" /><circle cx={0} cy={4} r={80} fill="none" stroke="#B8322A" strokeWidth={14} /><line x1={-56} y1={-52} x2={56} y2={60} stroke="#B8322A" strokeWidth={14} strokeLinecap="round" /></g>);
    case "tijolo":
      // tijolos de barro queimados (Gn 11:3)
      return (<g>{[[-62, 40], [0, 40], [62, 40], [-31, 6], [31, 6], [0, -28]].map(([x, y], i) => <rect key={i} x={x - 30} y={y - 16} width={60} height={32} rx={3} fill={i % 2 ? "#9C5534" : "#C8754A"} stroke={CT} strokeWidth={6} />)}</g>);
    case "betume":
      // pote de betume (piche) usado como argamassa (Gn 11:3)
      return (<g><path d="M-62 -40 L62 -40 L50 60 Q0 80 -50 60Z" fill="#5A4636" stroke={CT} strokeWidth={7} strokeLinejoin="round" /><ellipse cx={0} cy={-40} rx={62} ry={18} fill="#141014" stroke={CT} strokeWidth={7} /><path d="M-30 -36 Q-26 -6 -34 14" stroke="#141014" strokeWidth={14} fill="none" strokeLinecap="round" /></g>);
    case "numero":
      return <text x={0} y={42} textAnchor="middle" fontFamily={ANTON} fontSize={130} fill={ink || CT}>{texto}</text>;
    default:
      return null;
  }
};

export const Info: React.FC<{ itens: { icone: string; label: string; texto?: string; sub?: string }[]; ops: string[]; dur: number; escuro?: boolean; dy?: number; t0?: number; passo?: number; seloX?: number }> = ({ itens, ops, escuro, dy = 0, t0: tIni = 10, passo = 34, seloX = 660 }) => {
  const INK = escuro ? "#E8DCC0" : CT;
  const frame = useCurrentFrame();
  const n = itens.length;
  const gap = 450, y0 = 860 + dy - ((n - 1) * gap) / 2;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {escuro ? <svg width={W} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><rect width={1080} height={1920} fill="#2B2118" /><rect x={30} y={30} width={1020} height={1860} rx={14} fill="none" stroke="#B07A3A" strokeWidth={7} /></svg> : <FundoInfo />}
      <svg width={W} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {itens.map((it, i) => {
          const t0 = tIni + i * passo; // t0/passo/seloX: opcionais (padrão = vídeos antigos)
          const pop = interpolate(frame, [t0, t0 + 10, t0 + 16], [0, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
          const cy = y0 + i * gap;
          const opSeta = interpolate(frame, [t0 + 12, t0 + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <g key={i}>
              {i > 0 && (
                <g opacity={interpolate(frame, [t0 - 8, t0 + 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
                  <line x1={540} y1={cy - gap + 268} x2={540} y2={cy - 140} stroke={INK} strokeWidth={9} strokeLinecap="round" />
                  <path d={`M508 ${cy - 172} L540 ${cy - 138} L572 ${cy - 172}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <g transform={`translate(${seloX},${cy - gap / 2 + 40})`}><circle r={40} fill="#F7C948" stroke={CT} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={ANTON} fontSize={62} fill={CT}>{ops[i - 1] === "→" ? "↓" : ops[i - 1]}</text></g>
                </g>
              )}
              <g transform={`translate(540,${cy}) scale(${pop})`}>
                <circle r={128} fill={escuro ? "#3A2E22" : "#FFF8E6"} stroke={escuro ? "#B07A3A" : CT} strokeWidth={8} />
                <circle r={112} fill="none" stroke="#E0A33A" strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
                <g transform="scale(0.78)"><Icone tipo={it.icone} texto={it.texto} ink={INK} /></g>
              </g>
              <g opacity={opSeta} transform={`translate(540,${cy + 196})`}>
                <text textAnchor="middle" fontFamily={ANTON} fontSize={it.label.length > 16 ? 50 : 66} fill={INK} letterSpacing={3}>{it.label}</text>{it.sub && <text y={50} textAnchor="middle" fontFamily={ANTON} fontSize={42} fill={escuro ? "#C79A6B" : "#8A6A40"} letterSpacing={2}>{it.sub}</text>}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
