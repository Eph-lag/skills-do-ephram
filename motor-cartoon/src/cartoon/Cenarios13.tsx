// 1 Reis 18 — do cume seco do Carmelo vê-se o Mediterrâneo a oeste.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const limitar = (t: number) => Math.max(0, Math.min(1, t));
const paletas = {
  dia:   { zenite: "#74B7CE", horizonte: "#FFF1C8", luz: "#FFF3B9", y: 320, mar: "#649EA3", serra: "#B9AC92", terra: "#CB9D6C" },
  tarde: { zenite: "#8DA9BF", horizonte: "#F3CC99", luz: "#FFE5A2", y: 568, mar: "#698F99", serra: "#AC9084", terra: "#C29367" },
  por:   { zenite: "#83749D", horizonte: "#F7AC7B", luz: "#FFD38F", y: 800, mar: "#8D899A", serra: "#A17E83", terra: "#B3856B" },
  noite: { zenite: "#20263F", horizonte: "#7C8A9C", luz: "#EAE8D0", y: 382, mar: "#475F75", serra: "#68697A", terra: "#897A70" },
};
type Paleta = typeof paletas.dia;

const CeuEMar = ({ p, noite, frame, nuvem, temporal }: {
  p: Paleta; noite: boolean; frame: number; nuvem: boolean; temporal: number;
}) => {
  const id = React.useId();
  const subida = limitar(frame / 120);
  return <g>
    <defs><linearGradient id={id} x2="0%" y2="100%">
      <stop stopColor={p.zenite} /><stop offset="1" stopColor={p.horizonte} />
    </linearGradient></defs>
    <rect width={W} height={895} fill={`url(#${id})`} />
    {noite && <Estrelas n={54} seed={18} ymax={770} />}
    <Halo id={`${id}-astro`} x={765} y={p.y} r={175} cor={p.luz} op={0.8} />
    <circle cx={765} cy={p.y} r={noite ? 38 : 59} fill={p.luz} />
    <path d="M-25 466 Q85 446 152 451 Q236 420 313 437 Q251 442 199 456Z M827 365 q88 -25 148 -18 l134 -11 v12Z"
      fill={p.horizonte} opacity={0.44} />
    {nuvem && <g transform={`translate(${855 - 21 * subida} ${895 - 132 * subida})`}>
      <path d="M-39 0 Q-45 -10 -32 -13 Q-29 -28 -18 -21 Q-13 -39 -1 -27 Q8 -42 16 -26 Q29 -35 29 -18 Q43 -19 44 -8 Q41 7 15 6 L-19 7Z"
        fill="#FBEDD7" stroke="#AD9D94" strokeWidth={3} />
      <path d="M-31 1 q13 -6 24 -2 q16 -8 30 -4 l14 -4 q-2 14 -31 13Z" fill="#D1C7BD" />
    </g>}
    {temporal > 0 && <g opacity={temporal}>
      <rect width={W} height={895} fill="#303B50" opacity={0.71} />
      <g transform={`translate(${-24 * Math.sin(frame / 99)} 0)`}>
        <path d="M-55 359 Q30 285 136 313 Q219 227 336 266 Q419 174 515 218 Q634 112 789 169 Q901 97 1135 111 V-12 H-55Z" fill="#34394B" />
        <path d="M-55 360 Q31 288 136 313 Q224 226 336 266 Q433 170 515 218 Q408 209 362 292 Q225 268 169 346 Q64 331 -55 406Z" fill="#525769" />
        <path d="M485 459 Q573 397 690 401 Q793 329 905 349 Q1010 292 1140 296 V371 Q1023 355 928 392 Q790 376 716 424Z" fill="#485063" />
      </g>
    </g>}
    <rect y={890} width={W} height={435} fill={p.mar} />
    <path d="M0 890 H1080 M36 921 h185 m86 26 h158 m427 -35 h129" stroke={p.horizonte} strokeWidth={4} opacity={0.62} />
    <g fill={p.luz} opacity={0.45 * (1 - temporal * 0.85)}>
      <path d="M714 900 q51 -6 99 0 l-64 4Z M663 923 q101 -9 182 -2 l-109 7Z M649 949 l213 -6 -60 8 -217 6Z M637 974 q122 -12 260 -5 l-103 7Z" />
    </g>
    <path d="M0 852 Q79 861 151 904 L246 913 L301 943 L408 957 L455 973 Q312 971 258 959 Q132 957 0 949Z" fill={p.serra} />
    <path d="M0 985 Q163 950 320 981 T532 1004 L612 1013 Q501 1016 440 1007 Q236 988 99 1024 L0 1051Z" fill={p.horizonte} opacity={0.64} />
  </g>;
};

const Cume = ({ p }: { p: Paleta }) => <g>
  <path d="M-15 912 L107 965 201 976 259 1006 392 1021 492 1069 601 1089 721 1165 1094 1243 V1534 H-15Z" fill={p.serra} />
  <path d="M-15 981 L102 1006 209 1044 282 1047 438 1114 579 1146 668 1202 856 1239 1094 1320 V1570 H-15Z" fill="#9B7966" />
  <path d="M-10 1003 L99 1033 159 1086 264 1113 337 1168 514 1225 608 1291 757 1337 1090 1413 V1590 H-10Z" fill="#AA8868" />
  <path d="M0 1057 l130 40 78 65 121 33 -85 -51 -65 -23 -42 -40Z M346 1167 l60 52 128 34 -77 -41Z" fill="#D5B084" />
  {/* Lajes claras na borda do platô. */}
  <path d="M-12 1296 L90 1244 196 1254 283 1315 381 1329 489 1370 672 1354 769 1315 833 1324 939 1272 1094 1265 V1925 H-12Z"
    fill={p.terra} stroke={CT} strokeWidth={6} />
  <path d="M0 1301 l93 -51 94 10 77 55 -118 -23 -73 19Z M721 1342 l64 -24 48 13 108 -54 139 -8 v31 l-126 6 -85 41 -93 -3Z"
    fill="#F0CCA0" />
  <path d="M0 1343 l134 -37 103 22 -86 -6 -50 32 -101 23Z M836 1358 l98 -39 146 -11 v22 l-112 6 -77 29Z" fill="#956C55" />
  <g opacity={0.31}><Reboco x={0} y={1445} w={W} h={495} seed={318} n={48} claro="#F2D5A4" escuro="#795C50" /></g>
  <g fill="none" stroke="#88644F" strokeWidth={4}>
    <path d="M-8 1625 l102 -24 35 -24 76 -7 M94 1601 l46 10 61 -5 M776 1787 l48 -18 63 6 59 -32 135 -14 M887 1775 l30 26 60 4" />
  </g>
  {[[42,1398,0.83],[242,1354,0.45],[992,1385,0.8],[1054,1605,1],[86,1739,0.65]].map(([x,y,s]) =>
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5 1 Q-12 -38 -50 -57 L-25 -50 -29 -79 -14 -46 0 -23 Q6 -58 -1 -87 L13 -62 21 -94 21 -57 12 -29 38 -53 56 -55 33 -40 14 -11 8 2Z"
        fill="#846442" stroke={CT} strokeWidth={4.5} />
      <path d="M-23 2 l-17 -20 24 13 -4 -26 14 25 12 -22 -4 29Z" fill="#B49857" />
    </g>)}
  <g stroke={CT} strokeWidth={5}>
    <path d="M-14 1817 l67 -52 68 2 51 33 -13 32 -94 13Z" fill="#AA8B76" />
    <path d="M-10 1813 l64 -48 65 2 24 17 -82 9Z" fill="#DEC09A" stroke="none" />
    <path d="M926 1530 l34 -38 45 -6 28 23 -14 23 -54 9Z" fill="#AA8B76" />
  </g>
</g>;

const Oferenda = ({ molhada }: { molhada: boolean }) => <g stroke={CT} strokeWidth={5}>
  <g fill="#794A30">
    <path d="M-113 0 l9 -17 209 4 4 16 -117 4Z" /><path d="M-97 -11 l5 -14 195 12 -4 15Z" />
    <path d="M-105 -4 l-5 -14 203 -13 7 17Z" />
    <path d="M-92 -12 l178 -12" stroke={molhada ? "#8CD1DE" : "#BB8852"} strokeWidth={4} />
  </g>
  {/* Três porções de carne sobre a lenha. */}
  <path d="M-90 -23 Q-94 -36 -80 -48 Q-64 -59 -46 -49 Q-33 -43 -35 -26 Q-43 -18 -66 -19Z" fill="#AD7961" />
  <path d="M-26 -25 Q-31 -39 -19 -55 Q-6 -70 13 -60 Q32 -51 27 -30 Q17 -19 -5 -21Z" fill="#B78169" />
  <path d="M36 -28 Q32 -43 47 -53 Q65 -62 79 -48 Q92 -37 87 -22 Q62 -17 36 -22Z" fill="#A57159" />
</g>;

const AltarEmRuinas = () => <g transform="translate(540 1520)" stroke={CT} strokeWidth={5}>
  {[[-156,-15,-17],[-51,-29,10],[49,-23,-12],[126,-48,22],[-95,17,18],[15,9,-21],[168,25,-8]].map(([x,y,angulo]) =>
    <g key={x} transform={`translate(${x} ${y}) rotate(${angulo})`}>
      <path d="M-33 -5 l7 -20 21 -8 29 5 10 15 -9 15 -40 5Z" fill="#AD9984" />
      <path d="M-25 -19 l20 -9 25 5 -18 10Z" fill="#CABA9E" stroke="none" />
    </g>)}
</g>;

// Cada fileira lista as bordas das pedras, da esquerda para a direita.
// No altar do Senhor as três fileiras de quatro pedras ficam expostas.
const pedrasSenhor = [[-125,-64,3,62,125],[-119,-75,-6,67,119],[-114,-54,8,56,114]];
const pedrasBaal = [[-131,-54,34,130],[-117,-28,55,117]];
const AltarDePedra = ({ baal = false, agua = false, tempo = -1 }: { baal?: boolean; agua?: boolean; tempo?: number }) => {
  const fileiras = baal ? pedrasBaal : pedrasSenhor;
  const pedras = baal ? ["#8A6D60","#A28570","#997768"] : ["#BFAD94","#AC9D90","#CABA9E","#AD9984"];
  const restante = 1 - limitar((tempo - 19) / 21);
  const oferenda = 1 - limitar((tempo - 11) / 15);
  return <g>
    {agua && restante > 0 && <g opacity={restante}>
      <ellipse cy={2} rx={186} ry={43} fill="none" stroke="#634D41" strokeWidth={19} />
      <ellipse cy={3} rx={186} ry={42} fill="none" stroke="#468A9E" strokeWidth={12} />
      <path d="M-175 17 Q-136 40 -54 43 M44 44 Q107 41 141 31" fill="none" stroke="#C0E7E5" strokeWidth={4} />
    </g>}
    {restante > 0 && <g opacity={restante}>
      <ellipse cy={1} rx={139} ry={14} fill="#584643" opacity={0.35} />
      {fileiras.map((bordas, fila) => bordas.slice(1).map((direita, i) => {
        const x = bordas[i], w = direita - x, h = baal ? 48 : 34;
        const y = -fila * h;
        return <g key={`${fila}-${i}`} transform={`translate(${x} ${y})`}>
          <path d={`M0 -8 L3 ${-h + 5} L${w * 0.29} ${-h - 2} L${w - 8} ${-h + 1} L${w} ${-h + 9} L${w - 2} -6 L${w * 0.76} 1 L8 0Z`}
            fill={pedras[(i + fila * 2) % pedras.length]} stroke={CT} strokeWidth={5} />
          <path d={`M8 ${-h + 9} l${w * 0.22} -6 ${w * 0.47} 1`} fill="none" stroke={agua ? "#9FDDE4" : "#E1CCAC"} strokeWidth={3.5} />
        </g>;
      }))}
      {agua && <path d="M-65 -95 q10 6 5 19 v14 M43 -90 q11 2 11 10 v11 M98 -55 v13" fill="none" stroke="#78BDCB" strokeWidth={5} />}
    </g>}
    {oferenda > 0 && <g transform={`translate(0 ${-fileiras.length * (baal ? 48 : 34) - 3})`} opacity={oferenda}>
      <Oferenda molhada={agua} />
    </g>}
  </g>;
};

const RodaDeProfetas = ({ frente, frame }: { frente: boolean; frame: number }) => <g fill="#5A2420" stroke="#5A2420">
  {Array.from({length: frente ? 9 : 12}, (_, i) => {
    const a = (i + 0.5) * Math.PI / (frente ? 9 : 12);
    const fase = frame / 6 + i * 2.3 + (frente ? 1 : 0);
    const x = 261 + Math.cos(a) * 223 + 4 * Math.sin(fase);
    const y = 1495 + (frente ? 1 : -1) * Math.sin(a) * 90;
    const salto = Math.max(0, Math.sin(fase)) * 15;
    return <g key={i} transform={`translate(${x} ${y - salto}) scale(${frente ? 0.86 : 0.71}) rotate(${7 * Math.sin(fase)})`}>
      <circle cy={-63} r={10} />
      <path d="M-8 -52 Q0 -55 8 -50 L15 -20 Q0 -15 -15 -19Z" />
      <g fill="none" strokeWidth={6.5}>
        <path d={`M-7 -47 l-12 ${-4 - 6 * Math.sin(fase)} -7 -15 M6 -47 l15 -8 8 ${-11 + 6 * Math.cos(fase)}`} />
        <path d={`M-6 -19 l-6 10 ${-3 - salto / 3} 9 M6 -19 l9 8 -3 ${11 - salto / 2}`} />
      </g>
    </g>;
  })}
</g>;

const Fogo = ({ x, tempo }: { x: number; tempo: number }) => {
  const id = React.useId();
  const descida = limitar((tempo + 1) / 12);
  const chama = 1 - limitar((tempo - 26) / 14);
  const impacto = limitar((tempo - 10) / 7);
  const pulso = 1 + 0.07 * Math.sin(tempo * 0.8);
  return <g transform={`translate(${x} 0)`}>
    {chama > 0 && <g opacity={chama}>
      <g transform={`scale(${pulso} ${descida})`}>
        <path d="M-125 -10 Q-43 419 -80 689 L-52 664 Q-77 1024 -46 1229 Q-52 1383 -12 1519 Q57 1434 53 1198 L74 1223 Q47 934 82 673 Q58 361 125 -10Z" fill="#FF8C27" opacity={0.63} />
        <path d="M-68 -10 Q-21 334 -45 648 L-25 622 Q-50 989 -25 1220 L-36 1205 Q-33 1403 0 1515 Q33 1380 25 1167 Q12 914 42 690 Q25 409 77 -10Z" fill="#FFD044" />
        <path d="M-26 -10 Q-4 382 -20 764 Q-9 1063 -13 1231 L0 1503 Q17 1367 9 1113 Q4 970 23 747 Q9 398 30 -10Z" fill="#FFF5B5" />
      </g>
      {impacto > 0 && <g transform={`translate(0 1519) scale(${impacto * pulso} ${impacto})`}>
        <Halo id={id} x={0} y={-51} r={260} cor="#FFBA39" op={0.83} />
        <path d="M-151 -2 Q-110 -32 -134 -105 Q-93 -79 -84 -55 Q-93 -127 -60 -184 Q-64 -117 -25 -97 L12 -198 Q12 -149 42 -88 Q64 -107 73 -154 Q93 -115 76 -62 Q114 -69 130 -108 Q131 -44 153 -7 Q3 28 -151 -2Z" fill="#FF922C" />
        <path d="M-104 -3 q24 -19 12 -52 l34 24 q-7 -44 18 -79 q-4 39 24 58 l31 -57 q-2 41 24 61 l38 -29 q-12 37 25 69Z" fill="#FFDB5C" />
      </g>}
    </g>}
    {tempo > 23 && <g fill="#635B60">
      {Array.from({length: 10}, (_, i) => {
        const idade = tempo - 24 - i * 11;
        if (idade < 0) return null;
        const t = (idade % 110) / 110;
        return <ellipse key={i} cx={-37 + i % 3 * 31 + 97 * t + 18 * Math.sin(5 * t + i)} cy={1508 - t * 287}
          rx={11 + 34 * t} ry={8 + 21 * t} opacity={0.45 * (1 - t) * limitar(idade / 8)} />;
      })}
    </g>}
  </g>;
};

const Chuva = ({ frame, temporal }: { frame: number; temporal: number }) => <g opacity={temporal}>
  <g stroke="#D8ECED">
    {Array.from({ length: 175 }, (_, i) => {
      const y = ((i * 137 + frame * (23 + i % 5)) % 2030) - 55;
      const x = ((i * 317 + 2200 - y * 0.32) % 1160) - 40;
      return <path key={i} d={`M${x} ${y} l-11 34`} opacity={0.28 + (i % 4) / 12} strokeWidth={2 + i % 2} />;
    })}
  </g>
  {Array.from({ length: 14 }, (_, i) => {
    const onda = ((frame + i * 13) % 28) / 28;
    return <ellipse key={i} cx={i * 173 % W} cy={1610 + i * 93 % 310} rx={3 + onda * 18} ry={1 + onda * 3}
      stroke="#BBD4DB" strokeWidth={2} fill="none" opacity={(1 - onda) * 0.8} />;
  })}
</g>;

export const Carmelo: React.FC<{
  hora: string; altar?: string; fogo_t?: number; agua?: boolean; chuva?: boolean; nuvem?: boolean; profetas?: boolean;
}> = ({ hora, altar, fogo_t, agua = false, chuva = false, nuvem = false, profetas = false }) => {
  const frame = useCurrentFrame();
  const p = paletas[hora as keyof typeof paletas] ?? paletas.dia;
  const dois = altar === "dois";
  const roda = altar === "baal" || profetas;
  const x = dois ? 776 : 540;
  const temAltar = dois || altar === "elias";
  const tempo = fogo_t === undefined ? -1 : frame - fogo_t * 30;
  const temporal = chuva ? limitar((frame + 1) / 40) : 0;
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} strokeLinejoin="round" strokeLinecap="round">
    <CeuEMar p={p} noite={hora === "noite"} frame={frame} nuvem={nuvem} temporal={temporal} />
    <Cume p={p} />
    {chuva && <g opacity={temporal}>
      <path d="M0 1684 q76 -20 208 -16 l103 6 -87 14 -139 6 -85 -3Z M579 1615 q104 -18 228 -8 l-95 12Z M631 1857 q135 -21 298 -18 l171 9 -13 16 -264 14Z"
        fill="#899C9E" stroke="#807D76" strokeWidth={3} />
      <path d="M49 1680 l119 -5 M790 1853 l161 -5" stroke="#C6CDCA" strokeWidth={3} />
    </g>}
    {altar === "ruinas" && <AltarEmRuinas />}
    {(dois || altar === "baal") && <g>
      {roda && <RodaDeProfetas frente={false} frame={frame} />}
      <g transform="translate(261 1495)"><AltarDePedra baal /></g>
      {roda && <RodaDeProfetas frente frame={frame} />}
    </g>}
    {temAltar && <g transform={`translate(${x} 1520)`}>
      {tempo > 12 && <g opacity={limitar((tempo - 12) / 24)}>
        <path d="M-182 -5 l43 -11 41 3 57 -11 63 7 38 -5 42 7 49 1 26 12 -49 13 -50 -1 -43 10 -74 -4 -36 5 -48 -11 -41 -2Z" fill="#504648" />
        <path d="M-120 1 l47 -8 43 4 64 -6 46 9 -60 2 -45 5Z" fill="#322D34" />
      </g>}
      <AltarDePedra agua={agua} tempo={tempo} />
    </g>}
    {hora === "noite" && <rect y={890} width={W} height={H-890} fill="#20243F" opacity={0.38} />}
    {chuva && <rect y={890} width={W} height={H-890} fill="#374558" opacity={temporal * 0.45} />}
    {temAltar && tempo >= 0 && <Fogo x={x} tempo={tempo} />}
    {chuva && <Chuva frame={frame} temporal={temporal} />}
  </svg>;
};
