// Terra de Uz — Jó 1–2, 38 e 42. Coordenadas de cena em 1080 × 1920.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const limitar = (n: number) => Math.max(0, Math.min(1, n));
const paletas = {
  dia:   { alto: "#79B8C9", baixo: "#FFE2AE", luz: "#FFF2B9", y: 363, serra: "#B49483", terra: "#CFA974" },
  tarde: { alto: "#89A2BB", baixo: "#FBC589", luz: "#FFE2A0", y: 530, serra: "#B58676", terra: "#C19668" },
  por:   { alto: "#736F9D", baixo: "#F3A078", luz: "#FFD392", y: 679, serra: "#966E78", terra: "#B18770" },
  noite: { alto: "#232840", baixo: "#82899D", luz: "#E8E2D3", y: 340, serra: "#68677C", terra: "#81756C" },
};
const paleta = (hora: string) => paletas[hora as keyof typeof paletas] ?? paletas.dia;
const Quadro = ({ children }: { children: React.ReactNode }) =>
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}
    strokeLinejoin="round" strokeLinecap="round">{children}</svg>;

const Ceu = ({ hora, palido = false }: { hora: string; palido?: boolean }) => {
  const id = React.useId();
  const p = paleta(hora);
  return <g>
    <defs>
      <linearGradient id={id} x2="0%" y2="100%">
        <stop stopColor={p.alto} /><stop offset="0.94" stopColor={p.baixo} />
      </linearGradient>
    </defs>
    <rect width={W} height={1100} fill={`url(#${id})`} />
    {hora === "noite" && <Estrelas n={49} seed={84} ymax={725} />}
    {palido && <rect width={W} height={1100} fill="#DED9CC" opacity={hora === "noite" ? 0.22 : 0.62} />}
    <Halo x={805} y={p.y} r={palido ? 130 : 208} id={`${id}-halo`} cor={p.luz} op={0.55} />
    <circle cx={805} cy={p.y} r={hora === "noite" ? 42 : 66} fill={p.luz} />
    <g fill={p.luz} opacity={hora === "noite" ? 0.13 : 0.43}>
      <path d="M-40 322 Q51 299 144 301 Q208 271 313 285 Q362 279 454 291 Q342 308 262 307 Q135 327 -40 328Z" />
      <path d="M530 599 Q630 577 688 585 Q769 563 849 577 Q930 566 1093 582 Q960 599 822 596 Q697 610 530 599Z" />
      <path d="M36 523 Q125 503 223 510 L297 515 Q168 529 36 523Z" />
    </g>
    <path d="M-30 884 L96 810 179 799 239 750 283 759 394 694 472 756 514 761 609 815 736 757 821 768 939 685 994 711 1102 664 V1120 H-30Z"
      fill={p.serra} />
    <path d="M394 694 l-55 93 53 -29 36 11 44 -13Z M939 685 l-75 105 59 -41 33 4 38 -42Z" fill={p.luz} opacity={0.26} />
  </g>;
};

const Chao = ({ cor, sombra = "#72564B" }: { cor: string; sombra?: string }) => <g>
  <path d="M-10 1538 Q173 1488 394 1509 T762 1516 Q935 1484 1090 1509 V1930 H-10Z" fill={cor} />
  <path d="M-22 1577 Q103 1528 291 1534 Q157 1546 81 1576Z M837 1548 Q930 1514 1090 1525 V1537Z M-11 1843 Q75 1824 189 1834 L-11 1859Z M823 1770 q104 -22 217 -10 q-92 3 -183 19Z"
    fill={sombra} opacity={0.25} />
  <g opacity={0.28}><Reboco x={0} y={1547} w={W} h={368} n={42} seed={142} claro="#F0D2A9" escuro={sombra} /></g>
</g>;

// Fachada, lateral, quatro cunhais e lajes usam a mesma pose no último frame e na casa caída.
const CasaDePedra = ({ tempo }: { tempo: number }) => {
  const mover = (x: number, y: number, destinoX: number, destinoY: number, giro: number, atraso: number) => {
    const t = limitar((tempo - atraso) / (44 - atraso));
    return `translate(${x + (destinoX - x) * t} ${y + (destinoY - y) * t * t}) rotate(${giro * t})`;
  };
  const pedra = ["#DFB780", "#D3A678", "#E4C193", "#D8AE81"];
  const cunhal = (x: number, y: number, lado: number, atraso: number) =>
    <g key={x} transform={mover(x, y, x + lado * 57, y, lado * 78, atraso)}>
      <path d="M-14 0 L-16 -246 H14 L17 0Z" fill="#C29671" />
      <path d="M-14 -60 h28 M-14 -119 h28 M-14 -182 h28" fill="none" strokeWidth={3} />
    </g>;
  return <g stroke={CT} strokeWidth={5}>
    {cunhal(128, -74, -1, 0)}{cunhal(560, -74, 1, 1)}
    {/* Blocos laterais em perspectiva. */}
    {[0, 1, 2, 3].map(linha => [0, 1].map(col => {
      const x = 432 + col * 64, y = -62 * linha - col * 37;
      return <g key={`${linha}-${col}`} transform={mover(x, y, x + 22 * linha, -col * 37 - linha * 8, 6 + linha * 5, 2 + col)}>
        <path d="M0 0 l64 -37 v-62 l-64 37Z" fill={linha % 2 ? "#B18769" : "#A88063"} />
        {linha === 2 && col === 1 && <path d="M14 -21 l31 -18 v-26 l-31 18Z" fill="#594946" strokeWidth={3} />}
      </g>;
    }))}
    {/* A porta ocupa dois vãos. O interior escuro desaparece ao abrir a fachada. */}
    {tempo < 30 && <g opacity={1 - limitar(tempo / 30)}>
      <path d="M140 0 V-128 H292 V0Z" fill="#4F403E" />
      <path d="M155 0 v-116 h40 V0Z" fill="#775546" />
    </g>}
    {[0, 1, 2, 3].map(linha => Array.from({ length: 6 }, (_, col) => {
      if (linha < 2 && (col === 2 || col === 3)) return null;
      const x = col * 72 + 36, y = -linha * 62 - 31;
      const sinal = col < 3 ? -1 : 1;
      const marca = (linha * 7 + col * 3) % 11;
      return <g key={`${linha}-${col}`} transform={mover(x, y, x + sinal * (10 + marca * 7),
        -25 - linha * 11 + (marca % 3) * 7, sinal * (7 + marca * 3), 2 + marca % 7)}>
        <path d="M-36 -31 H36 V31 H-36Z" fill={pedra[(linha + col * 3) % 4]} />
        {linha === 2 && (col === 1 || col === 4) ?
          <path d="M-19 18 v-23 q0 -16 18 -17 q19 0 19 17 v23Z" fill="#66504B" /> :
          <path d="M-27 -20 l17 -2 13 2" stroke="#F3D3A2" strokeWidth={3} fill="none" />}
      </g>;
    }))}
    {cunhal(0, 0, -1, 0)}{cunhal(432, 0, 1, 2)}
    {Array.from({ length: 6 }, (_, i) => {
      const x = i * 76 - 12;
      return <g key={i} transform={mover(x, -248, x + (i - 2.5) * 17, -53 - (i % 3) * 15, (i % 2 ? 1 : -1) * (13 + i * 2), 7 + i % 4)}>
        <path d="M0 -20 l130 -75 h76 L76 -20Z" fill="#E5C28C" />
        <path d="M0 -20 h76 V0 H0Z" fill="#AF7854" />
        {i === 5 && <path d="M76 -20 l130 -75 v20 L76 0Z" fill="#8F674E" />}
        <path d="M20 -17 v15 h12 v-15Z" fill="#675044" strokeWidth={3} />
      </g>;
    })}
  </g>;
};

const Tenda = ({ x, y, s }: { x: number; y: number; s: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={CT} strokeWidth={5}>
    <path d="M-135 1 L-93 -68 M117 0 L81 -63" fill="none" strokeWidth={3} />
    <path d="M-123 -2 Q-85 -41 -48 -94 L45 -103 Q79 -51 109 -12 L31 0Z" fill="#9B5746" />
    <path d="M-48 -94 Q-31 -51 7 -4 L-80 -1Z" fill="#D9AE79" />
    <path d="M-48 -61 L-33 -2 H-66Z" fill="#503D3E" />
    <path d="M-3 -98 Q15 -55 53 -11 l12 -2 Q29 -59 10 -99Z" fill="#D69A6A" stroke="none" />
  </g>;

const FumacaDistante = ({ frame }: { frame: number }) => <g>
  {[196, 318, 898].map((x, coluna) => <g key={x}>
    {Array.from({ length: 14 }, (_, i) => {
      const t = ((frame / 147 + i / 14 + coluna * 0.21) % 1);
      return <ellipse key={i} cx={x + 120 * t * t + 10 * Math.sin(t * 13 + coluna)} cy={846 - t * (300 + coluna * 42)}
        rx={11 + 52 * t} ry={22 + 26 * t} fill={coluna % 2 ? "#574B50" : "#443F49"}
        opacity={0.83 * (1 - t * t) * limitar(t * 18)} />;
    })}
  </g>)}
</g>;

type Especie = "ovelha" | "camelo" | "boi" | "jumenta";
const Animal = ({ especie, fase }: { especie: Especie; fase: number }) => {
  const camelo = especie === "camelo", ovelha = especie === "ovelha", boi = especie === "boi";
  const pelo = { ovelha: "#F7E9D1", camelo: "#CF9659", boi: "#AD7351", jumenta: "#A7A0A0" }[especie];
  const anca = camelo ? -49 : ovelha ? -23 : -34;
  const olhoY = camelo ? -83 : ovelha ? -36 : -46;
  return <g stroke={CT} strokeWidth={3.4} fill={pelo}>
    <ellipse cy={1} rx={37} ry={5} fill="#544837" opacity={0.24} stroke="none" />
    {[-28, 11, -19, 21].map((x, i) =>
      <path key={x} d={`M${x} ${anca} h7 l${i % 2 ? 3 : -2} ${-anca - 6} l3 4 h-10Z`}
        fill={i < 2 ? "#937B68" : pelo} />)}
    <path d={`M-24 ${anca - 9} Q-39 ${anca - 13} -39 ${anca + 7} l-3 7`} fill="none" />
    {ovelha ? <path d="M-32 -28 Q-39 -40 -27 -44 Q-28 -55 -13 -52 Q-5 -62 5 -52 Q20 -57 24 -45 Q36 -42 29 -29 Q30 -18 18 -19 Q8 -10 0 -18 Q-16 -11 -20 -20 Q-32 -17 -32 -28Z" /> :
      camelo ? <path d="M-33 -54 Q-36 -67 -26 -69 Q-15 -100 -1 -76 Q5 -61 18 -64 Q27 -66 28 -86 L38 -86 Q44 -53 25 -45 Q13 -37 -12 -42 Q-31 -39 -33 -54Z" /> :
        <path d="M-34 -39 Q-38 -53 -23 -57 Q-12 -60 9 -56 Q20 -54 27 -62 L39 -51 Q32 -28 18 -27 Q7 -21 -12 -25 Q-32 -22 -34 -39Z" />}
    <g transform={`rotate(${Math.sin(fase) * 3} 26 ${olhoY + 7}) translate(33 ${olhoY})`}>
      {boi && <path d="M-7 -6 Q-23 -9 -20 -23 Q-14 -16 -5 -16 L6 -15 Q13 -16 17 -25 Q23 -9 8 -5Z" fill="#F1D6A3" />}
      {especie === "jumenta" && <path d="M-5 -3 Q-21 -22 -15 -33 Q-5 -36 0 -10 Q0 -36 10 -38 Q17 -27 7 -5Z" />}
      <path d="M-12 -4 Q-8 -16 4 -12 Q12 -10 14 -3 l7 6 q3 9 -8 11 Q0 18 -8 9Z" fill={ovelha ? "#BEA18A" : pelo} />
      <path d="M-6 -6 q-12 -9 -17 -3 q1 8 14 10" />
      <circle cx={5} cy={-4} r={2.5} fill={CT} stroke="none" />
      <path d="M13 8 q4 2 7 -1" fill="none" strokeWidth={2} />
    </g>
  </g>;
};

const Cerca = ({ x, fundo }: { x: number; fundo?: boolean }) =>
  <g transform={`translate(${x} ${fundo ? 995 : 1468})`} stroke={CT} strokeWidth={4} fill="#B58A60">
    <path d="M0 -31 l462 -9 v8 L0 -23Z M0 -14 l462 -9 v6 L0 -8Z" />
    {[0, 92, 185, 277, 370, 462].map((cx, i) =>
      <path key={cx} transform={`translate(${cx} ${-i * 1.8})`} d="M-5 3 v-44 l6 -4 5 4 v44Z" />)}
  </g>;

const Rebanhos = ({ dobro, frame }: { dobro: boolean; frame: number }) => {
  const fileira = (especie: Especie, n: number, x: number, y: number, intervalo: number, escala: number) =>
    Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x + intervalo * i} ${y + 14 * Math.sin(i * 2)}) scale(${escala})`}>
      {especie === "boi" && <g transform="translate(30 -15)"><Animal especie="boi" fase={frame / 32 + i} /></g>}
      <Animal especie={especie} fase={frame / 38 + i + y} />
      {especie === "boi" && <g stroke={CT} strokeWidth={2.6}>
        <path d="M12 -51 l31 -18 4 6 -32 19Z" fill="#A78352" />
        <path d="M15 -51 q-3 16 6 13 M44 -66 q-2 14 5 12" fill="none" />
      </g>}
    </g>);
  return <g>
    {(dobro ? [1, 0] : [0]).map(longe => <g key={longe}>
      {fileira("ovelha", 6, 44 + longe * 20, 1156 - longe * 85, 73, longe ? 0.65 : 0.82)}
      {fileira("camelo", 3, 626 + longe * 24, 1162 - longe * 87, 152, longe ? 0.77 : 0.96)}
      {fileira("boi", 2, 102 + longe * 45, 1404 - longe * 115, 224, longe ? 0.90 : 1.13)}
      {fileira("jumenta", 3, 655 + longe * 28, 1390 - longe * 110, 149, longe ? 0.85 : 1.04)}
    </g>)}
  </g>;
};

export const Fazenda: React.FC<{ hora: string; vazia?: boolean; dobro?: boolean; fumaca?: boolean }> = ({
  hora, vazia = false, dobro = false, fumaca = false,
}) => {
  const frame = useCurrentFrame();
  return <Quadro>
    <Ceu hora={hora} />
    {fumaca && <FumacaDistante frame={frame} />}
    <path d="M-20 862 Q126 752 321 823 T671 842 Q858 764 1100 831 V1565 H-20Z" fill={dobro ? "#789364" : "#A7A375"} />
    <path d="M-20 961 Q209 829 419 880 Q630 941 808 872 Q964 807 1100 875 V1570 H-20Z" fill={dobro ? "#9AB36B" : "#C2B783"} />
    <path d="M-20 1045 Q187 908 463 941 T852 927 L1100 881 V1571 H-20Z" fill={dobro ? "#7E9D58" : "#AAAC6D"} />
    <path d="M637 900 Q389 990 495 1126 Q589 1250 447 1538 L625 1544 Q655 1326 553 1121 Q481 993 656 900Z" fill={dobro ? "#BDA66D" : "#D4B784"} />
    <g transform="translate(87 933) scale(0.64)"><CasaDePedra tempo={-1} /></g>
    <Tenda x={765} y={911} s={0.68} /><Tenda x={950} y={941} s={0.89} />
    <g fill={dobro ? "#466B49" : "#7B8254"} opacity={0.8}>
      {Array.from({ length: dobro ? 94 : 44 }, (_, i) => <path key={i}
        transform={`translate(${(i * 283 + 26) % W} ${971 + (i * 137) % 511}) scale(${0.5 + (i % 4) * 0.18})`}
        d="M-11 1 l-6 -11 12 7 1 -17 5 15 8 -8 -4 13Z" />)}
    </g>
    <Cerca x={21} fundo /><Cerca x={592} fundo />
    {[[21, 9], [483, 471], [592, 602], [1054, 1064]].map(([fundo, frente], i) => {
      const fundoY = 995 - (i % 2) * 9, frenteY = fundoY + 473;
      return <g key={fundo} stroke="#70553F" strokeWidth={5} fill="none">
        <path d={`M${fundo} ${fundoY - 30} L${frente} ${frenteY - 30} M${fundo} ${fundoY - 14} L${frente} ${frenteY - 14}`} />
        <path d={`M${(fundo + frente) / 2} ${fundoY + 195} v42`} stroke={CT} strokeWidth={7} />
      </g>;
    })}
    {!vazia && <Rebanhos dobro={dobro} frame={frame} />}
    <Cerca x={9} /><Cerca x={602} />
    <Chao cor={paleta(hora).terra} />
    {hora === "noite" && <rect width={W} height={H} fill="#343852" opacity={0.28} />}
  </Quadro>;
};

// Uma hélice projetada de lado. A faixa cruza a frente e o fundo do funil a cada volta.
const Funil = ({ frame, areia = false }: { frame: number; areia?: boolean }) => {
  const id = React.useId();
  const eixo = (t: number) => 69 * Math.sin(t * 5.2) + 8 * t * Math.sin(frame / 23 + t * 4);
  const raio = (t: number) => 13 + 342 * (1 - t) ** 1.55;
  const centro = (t: number) => 1052 * t;
  const borda = (t: number, lado: number) => `${eixo(t) + lado * raio(t)},${centro(t)}`;
  const amostras = Array.from({ length: 35 }, (_, i) => i / 34);
  const contorno = [...amostras.map(t => borda(t, -1)), ...amostras.slice().reverse().map(t => borda(t, 1))].join(" ");
  const ponto = (t: number, espessura: number) => {
    const angulo = Math.PI * 2 * 4.1 * t - frame / 13;
    return `${eixo(t) + raio(t) * Math.cos(angulo)},${centro(t) + raio(t) * 0.21 * Math.sin(angulo) + espessura * (1 - t * 0.84)}`;
  };
  const faixa = Array.from({ length: 177 }, (_, i) => i / 176);
  const fita = (inicio: number, fim: number) =>
    [...faixa.map(t => ponto(t, inicio)), ...faixa.slice().reverse().map(t => ponto(t, fim))].join(" ");
  return <g>
    <defs>
      <linearGradient id={id}>
        <stop stopColor={areia ? "#AC8268" : "#544C64"} />
        <stop offset="0.38" stopColor={areia ? "#E0B985" : "#C8885F"} />
        <stop offset="0.55" stopColor={areia ? "#F6DAA5" : "#FFE49D"} />
        <stop offset="1" stopColor={areia ? "#BD9070" : "#756278"} />
      </linearGradient>
    </defs>
    <polygon points={contorno} fill={`url(#${id})`} />
    <ellipse rx={raio(0)} ry={70} fill={areia ? "#D4AA7D" : "#B77557"} stroke={areia ? "#AE866C" : CT} strokeWidth={6} />
    <ellipse rx={243} ry={42} fill={areia ? "#E8C790" : "#F6BA72"} />
    <ellipse rx={147} ry={20} fill={areia ? "#F0D4A3" : "#FFF1BA"} />
    <polygon points={fita(-24, 29)} fill={areia ? "#C69B72" : "#745B70"} stroke={areia ? "#A27B62" : CT} strokeWidth={3.5} />
    <polygon points={fita(-23, -12)} fill={areia ? "#F8D6A0" : "#FFD68E"} />
    {Array.from({ length: areia ? 22 : 39 }, (_, i) => {
      const t = ((i * 0.091 + frame / 374) % 1);
      const angulo = i * 2.4 - frame / 12;
      const r = raio(t) * 1.23 + 16;
      return <path key={i} transform={`translate(${eixo(t) + r * Math.cos(angulo)} ${centro(t) + r * 0.24 * Math.sin(angulo)}) rotate(${Math.sin(angulo) * 25})`}
        d="M-10 1 q8 -6 19 -3 l-6 5Z" fill={areia ? "#997457" : "#F4C78C"} opacity={0.8} />;
    })}
  </g>;
};

const Rajadas = ({ frame, poeira }: { frame: number; poeira: boolean }) => <g>
  {Array.from({ length: 12 }, (_, i) => {
    const x = ((frame * (8 + i % 4) + i * 277) % 1580) - 355;
    const y = 459 + (i * 163) % 918;
    return <path key={i} transform={`translate(${x} ${y})`}
      d="M0 0 Q72 -26 140 -12 T272 -19 M187 1 q39 0 62 -10" fill="none"
      stroke={i % 3 ? "#FFDFB2" : "#8D6F61"} strokeWidth={i % 3 ? 6 : 3} opacity={0.64} />;
  })}
  {poeira && Array.from({ length: 44 }, (_, i) => {
    const x = ((frame * 13 + i * 179) % 1170) - 54;
    const y = 887 + (i * 113) % 595 + 16 * Math.sin(x / 82 + i);
    return <path key={i} d={`M${x} ${y} l11 -5 6 2 -8 6Z`} fill={i % 3 ? "#E8C38E" : "#A27E63"} />;
  })}
</g>;

const PoeiraDaQueda = ({ tempo }: { tempo: number }) => {
  if (tempo <= 12 || tempo >= 61) return null;
  return <g>
    {Array.from({ length: 12 }, (_, i) => {
      const t = limitar((tempo - 12 - i % 4 * 2) / 42);
      return <g key={i} transform={`translate(${108 + i * 73 + 79 * t} ${1441 - (51 + i % 3 * 24) * t}) scale(${t})`}
        opacity={Math.sin(Math.PI * t) * 0.94}>
        <path d="M-102 13 Q-118 -18 -87 -34 Q-91 -69 -48 -70 Q-33 -111 9 -90 Q52 -104 68 -71 Q111 -73 112 -34 Q153 -20 135 11 Q62 38 -15 25Z"
          fill={i % 2 ? "#DCBA8E" : "#BD9A76"} />
      </g>;
    })}
  </g>;
};

export const CasaVento: React.FC<{ hora: string; queda_t?: number; caida?: boolean }> = ({
  hora, queda_t, caida = false,
}) => {
  const frame = useCurrentFrame();
  const tempo = caida ? 61 : queda_t === undefined ? -1 : frame - queda_t * 30;
  return <Quadro>
    <Ceu hora={hora} />
    <path d="M-10 942 Q158 839 358 904 T728 936 Q907 818 1090 879 V1555 H-10Z" fill="#C69F7B" />
    <path d="M-10 1108 Q126 927 348 967 Q555 1001 659 1040 Q854 931 1090 950 V1563 H-10Z" fill="#D8B784" />
    <path d="M-8 1256 Q238 1069 456 1118 T850 1134 Q1009 1104 1090 1057 V1560 H-8Z" fill="#BB946C" />
    <path d="M0 1284 Q145 1160 306 1156 Q171 1190 63 1276Z M781 1111 q135 -86 299 -105 v18 q-143 19 -256 88Z"
      fill="#E6C895" />
    {!caida && <g transform="translate(218 546) scale(0.71 0.72)" opacity={0.87}><Funil frame={frame} areia /></g>}
    <ellipse cx={554} cy={1439} rx={449} ry={43} fill="#795F52" opacity={0.43} />
    <g transform="translate(151 1435) scale(1.35)"><CasaDePedra tempo={tempo} /></g>
    <Chao cor={paleta(hora).terra} />
    {hora === "noite" && <rect width={W} height={H} fill="#34364F" opacity={0.29} />}
    <Rajadas frame={frame} poeira={!caida} />
    {!caida && <PoeiraDaQueda tempo={tempo} />}
  </Quadro>;
};

export const Cinzas: React.FC<{ hora: string }> = ({ hora }) => <Quadro>
  <Ceu hora={hora} palido />
  <path d="M-20 945 Q164 829 349 877 T709 923 Q920 845 1100 841 V1544 H-20Z" fill="#B7AAA1" />
  {/* Perfil da cidade murada, visto do lado de fora da porta. */}
  <g transform="translate(0 954)" stroke="#71676B" strokeWidth={4} fill="#BAABA1">
    <path d="M-12 8 V-68 H175 V-92 H260 V-66 H365 V-38 H665 V-65 H822 V-85 H934 V-58 H1090 V18Z" />
    <path d="M-12 7 V-42 L1090 -24 V23Z" fill="#A79A94" />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${46 + i * 204} ${i % 2 * 6})`}>
      <path d="M-26 8 l4 -85 h9 v10 h10 v-10 h10 v10 h10 v-10 h9 l5 87Z" />
      <path d="M-4 -49 h6 v17 h-6Z" fill="#7D7477" stroke="none" />
    </g>)}
    <path d="M486 14 v-43 q23 -45 48 1 v44Z" fill="#746A6A" />
  </g>
  <path d="M-10 1010 Q200 915 404 963 T751 983 Q939 933 1090 952 V1600 H-10Z" fill="#C6B8A8" />
  <path d="M501 969 Q332 1041 515 1104 T555 1256 L656 1268 Q760 1177 572 1093 T520 969Z" fill="#DDD0B9" />
  <Chao cor={hora === "noite" ? "#827E80" : "#B9ACA1"} sombra="#787178" />
  <path d="M-25 1518 Q113 1481 210 1400 Q286 1367 348 1303 Q390 1295 436 1253 Q470 1231 518 1225 Q556 1196 592 1209 Q647 1216 697 1272 Q752 1320 815 1339 Q900 1404 1104 1441 V1602 Q899 1641 726 1612 Q553 1656 371 1634 Q146 1661 -25 1619Z"
    fill="#A29B9C" stroke={CT} strokeWidth={6} />
  <path d="M588 1211 Q541 1241 535 1267 l-71 53 -66 15 -40 39 -78 20 64 -13 79 -9 54 -27 57 -5 74 -50 97 -17 Q646 1208 588 1211Z"
    fill="#C7C3BF" />
  <path d="M306 1437 Q365 1430 411 1389 Q366 1447 285 1477 L211 1489Z M576 1486 Q681 1446 727 1394 Q702 1458 645 1481Z M800 1513 q83 -36 123 -33 l72 19 q-115 -4 -195 14Z" fill="#847E84" />
  <g opacity={0.3}><Reboco x={13} y={1515} w={1050} h={88} n={34} seed={28} claro="#CFCCC6" escuro="#68646C" /></g>
  <g transform="translate(755 1683) rotate(-14)" stroke={CT} strokeWidth={5}>
    <ellipse cy={12} rx={61} ry={10} fill="#675B5C" opacity={0.32} stroke="none" />
    <path d="M-53 2 l19 -30 26 7 15 -13 42 17 Q39 11 14 20 L-22 16Z" fill="#BB7353" />
    <path d="M-53 2 l20 -29 24 7 -7 7 -14 -2 -12 20Z" fill="#E0A176" strokeWidth={3} />
    <path d="M-20 5 Q9 12 35 -9" fill="none" stroke="#8B5143" strokeWidth={3} />
  </g>
  {hora === "noite" && <rect width={W} height={H} fill="#39394C" opacity={0.27} />}
</Quadro>;

export const Redemoinho: React.FC<{ hora: string }> = ({ hora }) => {
  const frame = useCurrentFrame();
  const id = React.useId();
  const p = paleta(hora);
  return <Quadro>
    <defs>
      <linearGradient id={id} x2="0%" y2="100%">
        <stop stopColor="#252639" /><stop offset="0.51" stopColor="#514A60" />
        <stop offset="0.87" stopColor={p.serra} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <path d="M-40 220 Q67 139 209 177 Q342 82 458 149 Q529 88 645 116 Q788 54 897 139 Q1008 98 1110 142 V-10 H-40Z" fill="#252437" />
    <path d="M-40 438 Q96 325 242 354 Q347 239 498 282 Q642 190 804 243 Q921 176 1120 216 V91 Q970 47 798 122 Q650 76 534 162 Q395 116 275 227 Q116 173 -40 288Z" fill="#373549" />
    <path d="M-12 692 Q107 583 229 602 Q328 532 446 555 Q335 583 245 646 Q107 637 -12 724Z M734 508 Q871 416 1096 435 V475 Q893 460 734 508Z" fill="#777083" />
    <path d="M-15 1404 L177 1262 242 1276 340 1197 429 1241 540 1306 651 1264 773 1308 938 1239 1095 1267 V1580 H-15Z" fill="#565364" />
    <path d="M-15 1462 Q204 1330 443 1416 T824 1432 Q983 1368 1095 1383 V1560 H-15Z" fill="#7B6864" />
    <Halo x={604} y={493} r={372} id={`${id}-claridade`} cor="#FFCF83" op={0.5 + 0.04 * Math.sin(frame / 26)} />
    <path d="M549 388 L108 1452 Q184 1480 274 1451 L602 503 L835 1454 L981 1456 L661 389Z"
      fill="#FFD99A" opacity={0.12} />
    <g transform="translate(605 355)"><Funil frame={frame} /></g>
    <g transform="translate(547 1410)" fill="none" stroke="#EDBB82" strokeWidth={6}>
      {[0, 1, 2].map(i => <ellipse key={i} rx={59 + i * 38} ry={12 + i * 5} pathLength={100}
        strokeDasharray="46 11 21 22" strokeDashoffset={-frame * 0.9 + i * 19} opacity={0.8 - i * 0.16} />)}
    </g>
    <Chao cor={hora === "noite" ? "#74605C" : "#987963"} sombra="#544754" />
    <path d="M401 1547 Q525 1519 648 1536 Q577 1543 516 1554Z M479 1568 q82 -17 124 -10 l-56 10Z" fill="#E0B284" opacity={0.54} />
  </Quadro>;
};
