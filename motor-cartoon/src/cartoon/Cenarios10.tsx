// Juízes 16 — o templo dos filisteus e o moinho da prisão de Gaza.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, H, Halo, Reboco, W } from "./Cenarios";
import { Personagem } from "./Personagem";

const limitar = (t: number) => Math.max(0, Math.min(1, t));
const deNoite = (hora: string) => hora === "noite" || hora === "madrugada";
const luzDaAbertura = (hora: string) => deNoite(hora) ? "#A6B6CD" :
  hora === "tarde" || hora === "por" ? "#F4B477" : "#F7DDA9";

const Alvenaria = ({ cor }: { cor: string }) => {
  const id = React.useId();
  return <g>
    <defs>
      <pattern id={id} width={296} height={202} patternUnits="userSpaceOnUse">
        <rect width={296} height={202} fill={cor} />
        <path d="M-3 3 H298 M0 102 L163 99 L298 102 M177 0 L174 55 L178 100 M38 101 L42 160 L40 202"
          fill="none" stroke={CT} strokeWidth={5} opacity={0.6} />
        <path d="M9 10 L112 9 M190 9 L257 10 M54 109 L138 107 M188 66 l10 -3 23 1"
          fill="none" stroke="#E1C7A0" strokeWidth={4} opacity={0.19} strokeLinecap="round" />
      </pattern>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>;
};

const Tocha = ({ x, frame }: { x: number; frame: number }) => {
  const id = React.useId();
  const chama = Math.sin(frame / 4.7 + x);
  return <g transform={`translate(${x} 963)`}>
    <Halo x={0} y={-54} r={180} cor="#FFC569" id={id} op={0.52 + chama * 0.035} />
    <g stroke={CT} strokeWidth={6} strokeLinejoin="round">
      <path d="M-13 20 h26 v76 h-26Z" fill="#705449" />
      <path d="M-21 -6 h42 l-13 64 h-16Z" fill="#594136" />
      <path d={`M-22 -4 Q-43 -35 -17 -65 Q-18 -42 -8 -44 Q8 -74 ${chama * 9} -103 Q39 -71 22 -45 Q32 -47 34 -62 Q47 -22 18 -3Z`}
        fill="#E78337" strokeWidth={4} />
      <path d="M-10 -6 Q-19 -27 -5 -44 Q-4 -31 2 -29 L12 -56 Q22 -24 12 -6Z" fill="#FFE394" stroke="none" />
      <path d="M-31 -7 h62 l-9 23 h-43Z" fill="#99704C" />
    </g>
  </g>;
};

const Fileira = ({ y, n, escala }: { y: number; n: number; escala: number }) => <g fill="#5A2420">
  {Array.from({ length: n }, (_, i) => {
    const s = escala * (0.87 + ((i * 7) % 11) * 0.023);
    const x = (i + 0.5) * W / n + Math.sin(i * 6.8) * 9;
    return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 4 L-19 -53 Q-16 -70 -7 -70 H7 Q20 -67 20 -51 L28 4Z" />
      <ellipse cx={i % 3 - 1} cy={-83} rx={13} ry={17} />
      {i % 4 === 1 && <path d="M11 -61 Q24 -73 28 -93 l7 2 q-3 36 -19 48Z" />}
    </g>;
  })}
</g>;

const Coluna = ({ x, lado, tempo }: { x: number; lado: number; tempo: number }) => {
  const t = limitar((tempo - 6) / 35);
  const rachadura = tempo < 0 ? 0 : limitar((tempo + 1) / 10);
  return <g transform={`translate(${x} 1700)`} stroke={CT} strokeWidth={7} strokeLinejoin="round">
    <g transform={`rotate(${lado * 85 * t * t})`}>
      <path d="M-64 -1030 H64 L77 -45 H-77Z" fill="#BE9D76" />
      <path d="M30 -1028 H61 L73 -50 H38Z" fill="#93765C" stroke="none" />
      <path d="M-49 -1007 L-57 -78" stroke="#E6C697" strokeWidth={11} opacity={0.8} />
      {[-830, -623, -425, -227].map((y, i) => {
        const r = 64 + (i + 1) * 2.6;
        return <path key={y} d={`M${-r} ${y} q49 8 ${2 * r} 0`} fill="none" strokeWidth={4} />;
      })}
      <path d="M-96 -1095 H96 V-1063 L75 -1049 L67 -1018 H-67 L-75 -1049 L-96 -1063Z" fill="#CEAE80" />
      <path d="M-92 -1063 H91 M-71 -1044 H72" stroke="#705B4C" strokeWidth={5} />
      <path d="M-79 -71 H79 L90 -41 V-24 H-90 V-41Z" fill="#A98966" />
      {rachadura > 0 && <g fill="none" strokeLinecap="round" strokeWidth={8}>
        <path pathLength={1} strokeDasharray="1" strokeDashoffset={1 - rachadura}
          d="M-67 -632 l44 29 -17 34 46 43 -16 57 54 68 -15 40" />
        <path pathLength={1} strokeDasharray="1" strokeDashoffset={1 - rachadura}
          d="M67 -838 l-38 54 16 27 -42 49 M-9 -469 l-31 26 -30 -6" />
      </g>}
    </g>
    <path d="M-94 -27 H94 L105 -8 V5 H-105 V-8Z" fill="#A88867" />
  </g>;
};

const Teto = ({ tempo }: { tempo: number }) => <g stroke={CT} strokeWidth={6} strokeLinejoin="round">
  {[0, 1].map(fila => Array.from({ length: fila ? 9 : 8 }, (_, i) => {
    const x = (i + (fila ? 0 : 0.5)) * 135;
    const y = fila ? 562 : 467;
    const sinal = (fila + i) % 2 ? 1 : -1;
    const t = limitar((tempo - 7 - (i * 3 + fila) % 9) / 33);
    const fimY = 1600 + ((i * 37 + fila * 81) % 156);
    const giro = sinal * (15 + (i * 21 + fila * 33) % 62);
    return <g key={i} transform={`translate(${x + sinal * t * 56} ${y + (fimY - y) * t * t}) rotate(${giro * t})`}>
      <path d="M-68 -48 H60 L68 -39 V38 L61 48 H-63 L-68 41Z" fill={fila ? "#AE8A66" : "#C9A279"} />
      {fila ? <path d="M-64 30 H62" stroke="#755C4E" strokeWidth={9} /> :
        <path d="M-62 -29 h32 l25 21 25 -21 h40" stroke="#805545" fill="none" strokeWidth={7} />}
    </g>;
  }))}
</g>;

const Poeira = ({ tempo }: { tempo: number }) => {
  const sobe = limitar((tempo - 16) / 34);
  const assenta = limitar((tempo - 54) / 42);
  if (sobe === 0 || assenta === 1) return null;
  return <g opacity={limitar(sobe * 3) * (1 - assenta)}>
    {[0, 1].map(fila => Array.from({ length: 8 }, (_, i) => {
      const x = -90 + i * 180 + Math.sin(i + fila) * 63 * sobe;
      const y = 1910 - (fila ? 600 : 1220) * sobe + 780 * assenta;
      return <ellipse key={i} cx={x} cy={y + Math.cos(i * 2) * 57}
        rx={66 + 275 * sobe} ry={60 + (fila ? 635 : 1000) * sobe} fill={fila ? "#C2AC8B" : "#AA9782"} />;
    }))}
  </g>;
};

export const Templo: React.FC<{ hora: string; queda_t?: number; caido?: boolean; multidao?: boolean }> = ({
  hora, queda_t, caido, multidao,
}) => {
  const frame = useCurrentFrame();
  const tempo = caido ? 96 : queda_t === undefined ? -1 : frame - queda_t * 30;
  const publico = multidao && tempo < 14;
  const entulho = limitar((tempo - 30) / 20);
  const fundo = <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} strokeLinejoin="round">
    <Alvenaria cor={deNoite(hora) ? "#55484A" : "#836954"} />
    {/* Claustro aberto ao céu, atrás do terraço e da arquitrave. */}
    {[92, 390, 690, 988].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-93 396 V226 A93 97 0 0 1 93 226 V396Z" fill={luzDaAbertura(hora)} stroke={CT} strokeWidth={10} />
      <path d="M-93 227 A93 97 0 0 1 93 227" fill="none" stroke="#BB9974" strokeWidth={20} />
    </g>)}
    <path d="M0 1450 H1080 V1920 H0Z" fill="#A4866D" />
    <path d="M0 1450 H1080 M0 1631 H1080 M0 1856 H1080 M219 1450 L-75 1920 M860 1450 L1156 1920 M565 1450 L602 1920"
      fill="none" stroke="#755E55" strokeWidth={6} />
    <Reboco x={0} y={1500} w={W} h={420} n={26} seed={103} claro="#D2B998" escuro="#77665B" />
    <Tocha x={144} frame={frame} /><Tocha x={936} frame={frame} />
    {publico && <g opacity={1 - limitar(tempo / 14)}>
      <Fileira y={431} n={32} escala={0.87} />
      <Fileira y={1437} n={21} escala={1.17} />
      <Fileira y={1498} n={16} escala={1.52} />
    </g>}
    <Coluna x={400} lado={-1} tempo={tempo} />
    <Coluna x={680} lado={1} tempo={tempo} />
    <Teto tempo={tempo} />
    {entulho > 0 && <g opacity={entulho}>
      <path d="M-30 1736 Q85 1717 147 1743 T292 1732 Q380 1724 475 1751 T633 1748 Q758 1728 884 1740 T1100 1724 V1774 Q954 1799 810 1776 T563 1785 Q416 1800 297 1775 T-30 1781Z" fill="#B7A58A" />
      {Array.from({ length: 17 }, (_, i) => <path key={i} transform={`translate(${i * 68 - 13} ${1754 + Math.sin(i * 3) * 32}) scale(${0.7 + i % 3 * 0.24})`}
        d="M-26 4 l15 -17 22 -4 15 19 -18 8Z" fill="#A48B71" stroke="#67574F" strokeWidth={4} />)}
    </g>}
  </svg>;
  return <>
    {fundo}
    {queda_t !== undefined && !caido &&
      <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        <Poeira tempo={tempo} />
      </svg>}
  </>;
};

const Corrente = ({ x, y, giro }: { x: number; y: number; giro: number }) => <g transform={`translate(${x} ${y}) rotate(${giro})`}>
  <path d="M-21 -19 L19 -23 L24 22 L-18 25Z" fill="#49434A" stroke={CT} strokeWidth={6} />
  {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${Math.sin(i * 0.65) * 6} ${i * 26 + 10}) rotate(${i % 2 ? -13 : 11})`} fill="none">
    <ellipse rx={i % 2 ? 8 : 13} ry={21} stroke={CT} strokeWidth={10} />
    <ellipse rx={i % 2 ? 8 : 13} ry={21} stroke="#817A77" strokeWidth={4} />
  </g>)}
</g>;

const eixoMo = { x: 535, y: 1193 };
const pontaTrave = 422;

// Projeta a trave e a mão de Sansão no mesmo plano elíptico.
const projetarMo = (giro: number, u: number, v: number, altura: number) => {
  const angulo = giro * Math.PI / 180;
  return {
    x: u * Math.cos(angulo) - v * Math.sin(angulo),
    y: (u * Math.sin(angulo) + v * Math.cos(angulo)) * 0.372 - altura,
  };
};

const Mo = ({ giro }: { giro: number }) => {
  const angulo = giro * Math.PI / 180;
  const ponto = (u: number, v: number, altura: number) => {
    const { x, y } = projetarMo(giro, u, v, altura);
    return `${x},${y}`;
  };
  const cantos = [[-46, -18], [pontaTrave, -18], [pontaTrave, 18], [-46, 18]];
  return <g transform={`translate(${eixoMo.x} ${eixoMo.y})`} stroke={CT} strokeWidth={8} strokeLinejoin="round">
    <ellipse cy={194} rx={362} ry={93} fill="#302B31" opacity={0.5} stroke="none" />
    <path d="M-305 81 A305 105 0 0 1 305 81 V153 A305 105 0 0 1 -305 153Z" fill="#615954" />
    <ellipse cy={81} rx={305} ry={105} fill="#938675" />
    <path d="M-277 0 A277 103 0 0 1 277 0 V77 A277 103 0 0 1 -277 77Z" fill="#887B6D" />
    <path d="M-241 85 Q-152 149 -39 150 M113 140 l27 -5 M187 109 l29 -11" fill="none" stroke="#B2A18A" strokeWidth={6} strokeLinecap="round" />
    <ellipse rx={277} ry={103} fill="#B0A492" />
    <g transform="scale(1 0.372)">
      <g transform={`rotate(${giro})`} fill="none" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30})`}>
          <path d="M61 12 Q148 23 257 -17 M156 30 l89 6" stroke="#766C61" strokeWidth={5} />
        </g>)}
        <path d="M186 133 l17 -16 18 2 11 -17" stroke="#5F574F" strokeWidth={8} />
      </g>
    </g>
    <ellipse rx={46} ry={19} fill="#484047" />
    <path d="M-24 0 V-146 H24 V0 Q0 13 -24 0Z" fill="#835C42" />
    <path d="M-25 -72 H25 V-54 H-25Z" fill="#51494B" strokeWidth={4} />
    <g strokeWidth={5}>
      {cantos.map(([u, v], i) => {
        const [u2, v2] = cantos[(i + 1) % 4];
        if ((u2 - u) * Math.cos(angulo) - (v2 - v) * Math.sin(angulo) > 0) return null;
        return <polygon key={i} points={[ponto(u, v, 134), ponto(u2, v2, 134), ponto(u2, v2, 105), ponto(u, v, 105)].join(" ")}
          fill={i % 2 ? "#805E46" : "#6F4D37"} />;
      })}
      <polygon points={cantos.map(([u, v]) => ponto(u, v, 134)).join(" ")} fill="#B18354" />
      <path d={`M${ponto(59, -6, 134)} Q${ponto(170, 5, 134)} ${ponto(224, -3, 134)} T${ponto(392, -4, 134)}`}
        fill="none" stroke="#815B3B" strokeWidth={3} />
    </g>
    <ellipse cy={-138} rx={13} ry={7} fill="#51474A" strokeWidth={4} />
  </g>;
};

export const Moinho: React.FC<{ hora: string }> = ({ hora }) => {
  const frame = useCurrentFrame();
  const id = React.useId();
  const luz = luzDaAbertura(hora);
  // O trecho visível do giro percorre a frente da mó.
  const giro = Math.max(58, 121 - frame * 0.32);
  const mao = projetarMo(giro, pontaTrave, 0, 122);
  const altSansao = 520;
  const escalaSansao = altSansao / 420;
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}-feixe`} x1="0%" x2="100%" y1="0%" y2="100%">
        <stop stopColor={luz} stopOpacity={0.41} /><stop offset="1" stopColor={luz} stopOpacity={0.04} />
      </linearGradient>
    </defs>
    <Alvenaria cor="#48444A" />
    <path d="M0 1295 L244 1217 H855 L1080 1270 V1920 H0Z" fill="#50494A" stroke={CT} strokeWidth={8} />
    <path d="M0 0 H133 L244 1217 L0 1295Z M1001 0 H1080 V1270 L855 1217Z" fill={CT} opacity={0.29} />
    <Reboco x={0} y={1340} w={W} h={580} n={34} seed={105} claro="#8F7D70" escuro="#2B282E" />
    <ellipse cx={535} cy={1435} rx={482} ry={173} fill="none" stroke="#927D68" strokeWidth={22} opacity={0.29} />
    <Corrente x={814} y={650} giro={9} /><Corrente x={928} y={717} giro={-6} />
    <Halo x={286} y={395} r={184} cor={luz} id={`${id}-janela`} op={0.27} />
    <path d="M178 510 V297 L363 276 V492Z" fill="#282630" stroke={CT} strokeWidth={10} />
    <path d="M206 479 V322 L346 307 V467Z" fill={luz} />
    <path d="M206 479 L346 467 L1004 1462 Q793 1545 463 1475Z" fill={`url(#${id}-feixe)`} />
    {[239, 278, 317].map(x => <path key={x} d={`M${x} 306 v173`} stroke="#38323A" strokeWidth={10} />)}
    <path d="M172 498 L360 478 L378 492 L182 518Z" fill="#807570" stroke={CT} strokeWidth={6} />
    <Mo giro={giro} />
    {/* Na pose estende, a mão fica 126 unidades à direita e 214 acima dos pés. */}
    <Personagem quem="sansao_raspado" pose="estende" expr="preocupada" olhar={1}
      tinta={deNoite(hora) ? [0.78, 0.78, 1] : undefined} alt={altSansao}
      x={eixoMo.x + mao.x - 126 * escalaSansao} y={eixoMo.y + mao.y + 214 * escalaSansao} />
  </svg>;
};
