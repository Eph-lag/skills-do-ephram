// Cenários 2D com aparência de pintura (1080x1920): reboco descascado, pedra, madeira, tecido. Toda luz tem fonte visível no quadro.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const W = 1080, H = 1920;
export const rnd = (seed: number) => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
export const CT = "#1D1626";

/** Textura de tinta: granulação + pinceladas, sobre qualquer cenário. */
export const Textura: React.FC<{ forca?: number }> = ({ forca = 0.5 }) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='540' height='960'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  const svg2 = `<svg xmlns='http://www.w3.org/2000/svg' width='1080' height='1920'><filter id='m'><feTurbulence type='fractalNoise' baseFrequency='0.012 0.03' numOctaves='3' seed='9'/><feColorMatrix values='0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 1.1 -0.35'/></filter><rect width='100%' height='100%' filter='url(#m)'/></svg>`;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg2)}")`, backgroundSize: "100% 100%", mixBlendMode: "multiply", opacity: forca * 0.55 }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`, backgroundSize: "100% 100%", mixBlendMode: "soft-light", opacity: forca * 0.7 }} />
    </>
  );
};

/** Manchas de reboco descascado numa região (retângulo). */
export const Reboco: React.FC<{ x: number; y: number; w: number; h: number; n: number; seed: number; claro: string; escuro: string }> = ({ x, y, w, h, n, seed, claro, escuro }) => {
  const r = rnd(seed);
  const blobs = Array.from({ length: n }, (_, i) => {
    const cx = x + r() * w, cy = y + r() * h, rx = 30 + r() * 90, ry = 18 + r() * 60;
    const pts = Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * Math.PI * 2; const j = 0.7 + r() * 0.6; return `${(cx + Math.cos(a) * rx * j).toFixed(0)},${(cy + Math.sin(a) * ry * j).toFixed(0)}`; }).join(" ");
    return <polygon key={i} points={pts} fill={i % 3 === 0 ? escuro : claro} opacity={0.35 + r() * 0.3} />;
  });
  return <g>{blobs}</g>;
};

export const Halo: React.FC<{ x: number; y: number; r: number; cor: string; op?: number; id: string }> = ({ x, y, r, cor, op = 1, id }) => (
  <g opacity={op}>
    <defs><radialGradient id={id}><stop offset="0%" stopColor={cor} stopOpacity={0.9} /><stop offset="45%" stopColor={cor} stopOpacity={0.35} /><stop offset="100%" stopColor={cor} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

export const Palmeira: React.FC<{ x: number; y: number; s: number; cor: string }> = ({ x, y, s, cor }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-10 0 Q-4 -180 0 -330 L12 -330 Q10 -180 22 0Z" fill={cor} />
    {[-70, -40, -10, 20, 50, 80].map((a, i) => <path key={i} d={`M6 -330 Q${60 + Math.abs(a)} ${-360 + a * 0.4} ${a * 2.2} ${-290 + Math.abs(a) * 0.6}`} stroke={cor} strokeWidth={9} fill="none" strokeLinecap="round" />)}
  </g>
);

export const Estrelas: React.FC<{ n: number; seed: number; ymax: number }> = ({ n, seed, ymax }) => {
  const frame = useCurrentFrame(); const r = rnd(seed);
  return <g>{Array.from({ length: n }, (_, i) => { const x = r() * W, y = r() * ymax, s = 1.5 + r() * 3; return <circle key={i} cx={x} cy={y} r={s * (0.8 + 0.2 * Math.sin(frame / 14 + i))} fill="#FFF3C4" opacity={0.85} />; })}</g>;
};

const Poeira: React.FC<{ x0: number; y0: number; w: number; h: number; n: number }> = ({ x0, y0, w, h, n }) => {
  const frame = useCurrentFrame(); const r = rnd(7);
  return <g>{Array.from({ length: n }, (_, i) => { const bx = x0 + r() * w, by = y0 + r() * h, sp = 0.15 + r() * 0.3; const x = bx + Math.sin(frame / 50 + i) * 18, y = by + ((frame * sp + i * 40) % h) - h * 0.3; return <circle key={i} cx={x} cy={y0 + ((y - y0) % h + h) % h} r={2 + r() * 3} fill="#FFE8A8" opacity={0.55} />; })}</g>;
};

/* ---------------- QUARTO DO DANIEL (interior) ---------------- */
export const Quarto: React.FC<{ hora: string; silJanela?: boolean }> = ({ hora, silJanela }) => {
  const frame = useCurrentFrame();
  const noite = hora === "noite";
  const parede = noite ? "#6B3A3F" : "#C0693E";
  const parede2 = noite ? "#4E2A33" : "#9C4B2E";
  const chao = noite ? "#3D3340" : "#7C675B";
  const ceu = noite ? ["#0D1235", "#2A2F78", "#5B3F86"] : hora === "manha" ? ["#FFE6A8", "#FFD27A", "#F4A860"] : hora === "meio" ? ["#6FBDEB", "#B9E0F4", "#F6F0D2"] : ["#F7B05C", "#EE7F4F", "#8E4A7A"];
  const flick = 0.88 + 0.12 * Math.sin(frame / 5) * Math.cos(frame / 11);
  const sil = (i: number) => {
    const t = interpolate(frame, [20 + i * 14, 50 + i * 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const cx = 410 + i * 82, base = 1000 - 70 * t, alt = 190 - i * 4;
    return (
      <g key={i} transform={`translate(${cx},${base})`} opacity={t}>
        <circle cx={0} cy={-alt + 50} r={44} fill="#150F26" />
        <path d={`M-62 20 Q-60 ${-alt + 100} 0 ${-alt + 98} Q60 ${-alt + 100} 62 20Z`} fill="#150F26" />
      </g>
    );
  };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="q-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ceu[0]} /><stop offset="0.6" stopColor={ceu[1]} /><stop offset="1" stopColor={ceu[2]} /></linearGradient>
        <linearGradient id="q-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={parede2} /><stop offset="1" stopColor={parede} /></linearGradient>
        <clipPath id="q-jan"><path d="M360 1010 L360 560 Q360 360 540 360 Q720 360 720 560 L720 1010Z" /></clipPath>
        <linearGradient id="q-feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={noite ? "#9FB4FF" : "#FFC878"} stopOpacity={noite ? 0.2 : 0.55} /><stop offset="1" stopColor={noite ? "#9FB4FF" : "#FFC878"} stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={W} height={1380} fill="url(#q-par)" />
      <Reboco x={0} y={0} w={W} h={1380} n={26} seed={3} claro={noite ? "#7B4650" : "#D98A5A"} escuro={noite ? "#3A1E28" : "#7A3A24"} />
      {/* rodapé de madeira */}
      <rect x={0} y={1330} width={W} height={50} fill={noite ? "#2C2130" : "#6A3F2A"} />
      {/* chão de pedra */}
      <rect y={1380} width={W} height={540} fill={chao} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} x2={W} y1={1380 + i * i * 14 + i * 40} y2={1380 + i * i * 14 + i * 40} stroke={noite ? "#241B2A" : "#54433A"} strokeWidth={4} />)}
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={80 + i * 70} x2={-300 + i * 120} y1={1380} y2={1920} stroke={noite ? "#241B2A" : "#54433A"} strokeWidth={3} opacity={0.6} />)}
      {/* janela em arco, aberta para o lado de Jerusalém */}
      <path d="M330 1030 L330 560 Q330 330 540 330 Q750 330 750 560 L750 1030Z" fill={noite ? "#4A3040" : "#8A5A3C"} stroke={CT} strokeWidth={8} />
      <g clipPath="url(#q-jan)">
        <rect x={340} y={340} width={400} height={680} fill="url(#q-ceu)" />
        {noite && <Estrelas n={26} seed={5} ymax={800} />}
        {noite && <circle cx={650} cy={470} r={42} fill="#F6F0D2" />}
        {/* colinas e a cidade distante (Jerusalém), com um ponto de luz */}
        <path d="M340 880 Q430 800 520 850 Q620 790 740 860 L740 1020 L340 1020Z" fill={noite ? "#1B1636" : "#7A3C5E"} />
        <path d="M400 860 h18 v-24 h14 v24 h18 v-40 h16 v40 h20 v-20 h14 v28 h-100Z" fill={noite ? "#2A2352" : "#5E2D4A"} />
        <circle cx={462} cy={824} r={7} fill="#FFE9A0" />
        <Halo x={462} y={824} r={46} cor="#FFD36B" id="q-hal-jer" op={0.8} />
        {silJanela && [0, 1, 2, 3].map(sil)}
      </g>
      {/* peitoril e batentes */}
      <rect x={300} y={1010} width={480} height={40} rx={10} fill={noite ? "#5B4150" : "#A9805A"} stroke={CT} strokeWidth={6} />
      {/* venezianas abertas (madeira) */}
      <path d="M330 380 L250 430 L250 1000 L330 1030Z" fill={noite ? "#3F2A30" : "#6B3F2A"} stroke={CT} strokeWidth={6} />
      <path d="M750 380 L830 430 L830 1000 L750 1030Z" fill={noite ? "#3F2A30" : "#6B3F2A"} stroke={CT} strokeWidth={6} />
      {[470, 560, 650, 740, 830, 920].map((y) => <line key={y} x1={256} x2={326} y1={y + 6} y2={y + 4} stroke={CT} strokeWidth={3} opacity={0.5} />)}
      {[470, 560, 650, 740, 830, 920].map((y) => <line key={y} x1={754} x2={824} y1={y + 4} y2={y + 6} stroke={CT} strokeWidth={3} opacity={0.5} />)}
      {/* feixe de luz da janela sobre o chão */}
      <polygon points="360,1050 720,1050 960,1900 90,1900" fill="url(#q-feixe)" />
      <Poeira x0={400} y0={1060} w={380} h={760} n={16} />
      {/* nicho com lamparina (esquerda) */}
      <path d="M100 850 L100 700 Q100 640 170 640 Q240 640 240 700 L240 850Z" fill={noite ? "#2E1B24" : "#6E3A24"} stroke={CT} strokeWidth={6} />
      <rect x={130} y={820} width={80} height={30} rx={8} fill="#B8863A" stroke={CT} strokeWidth={4} />
      <path d="M150 820 Q170 790 190 820Z" fill="#E8B64A" stroke={CT} strokeWidth={4} />
      <ellipse cx={170} cy={780} rx={9 * flick} ry={22 * flick} fill="#FFD36B" />
      <Halo x={170} y={780} r={noite ? 300 : 190} cor="#FFB347" id="q-hal-lamp" op={noite ? flick : 0.5} />
      {/* prateleira com rolos (direita) */}
      <rect x={810} y={720} width={230} height={16} fill="#6B3F2A" stroke={CT} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={826 + i * 52} y={664} width={30} height={56} rx={15} fill="#EBD9A8" stroke={CT} strokeWidth={4} />)}
      <rect x={810} y={900} width={230} height={16} fill="#6B3F2A" stroke={CT} strokeWidth={4} />
      {[0, 1, 2].map((i) => <rect key={i} x={830 + i * 64} y={846} width={36} height={54} rx={18} fill="#D9C390" stroke={CT} strokeWidth={4} />)}
      {/* jarro de água */}
      <path d="M900 1380 Q850 1400 860 1230 Q864 1180 900 1170 Q936 1180 940 1230 Q950 1400 900 1380Z" fill="#A9573A" stroke={CT} strokeWidth={6} />
      <rect x={880} y={1156} width={40} height={20} rx={6} fill="#8A432E" stroke={CT} strokeWidth={5} />
      {/* tapete tecido */}
      <polygon points="230,1520 850,1520 1000,1810 80,1810" fill="#8E2F3A" stroke={CT} strokeWidth={6} />
      <polygon points="270,1545 810,1545 940,1785 140,1785" fill="none" stroke="#F0C45A" strokeWidth={10} />
      {Array.from({ length: 7 }, (_, i) => <polygon key={i} points={`${380 + i * 50},1590 ${405 + i * 50},1640 ${380 + i * 50},1690 ${355 + i * 50},1640`} fill={i % 2 ? "#F0C45A" : "#EBD9A8"} opacity={0.9} />)}
    </svg>
  );
};

/* ---------------- RUA + CASA (exterior) ---------------- */
export const Rua: React.FC<{ hora: string; feixe?: boolean; danielJanela?: boolean }> = ({ hora, feixe, danielJanela }) => {
  const frame = useCurrentFrame();
  const noite = hora === "noite";
  const tarde = hora === "tarde";
  const ceu = noite ? ["#0A0F33", "#262A73", "#4C3A80"] : tarde ? ["#4C4A8F", "#E7774F", "#F9B866"] : ["#5FA8E0", "#9CCBEA", "#F6E0B0"];
  const pulso = 0.9 + 0.1 * Math.sin(frame / 12);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="r-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ceu[0]} /><stop offset="0.55" stopColor={ceu[1]} /><stop offset="1" stopColor={ceu[2]} /></linearGradient>
        <linearGradient id="r-feixe" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#FFD58A" stopOpacity={0.75} /><stop offset="1" stopColor="#FFD58A" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={W} height={1500} fill="url(#r-ceu)" />
      {noite && <Estrelas n={40} seed={11} ymax={700} />}
      {noite && <circle cx={860} cy={260} r={64} fill="#F6F0D2" />}
      {!noite && <circle cx={tarde ? 180 : 860} cy={tarde ? 1120 : 260} r={tarde ? 110 : 80} fill={tarde ? "#FFE3A0" : "#FFF3C4"} opacity={0.95} />}
      {/* silhueta da cidade ao fundo */}
      <g fill={noite ? "#171335" : tarde ? "#7B3F66" : "#8DAECB"}>
        <path d="M0 1120 h70 v-120 h50 v-60 h40 v60 h60 v90 h60 v-170 h40 v-40 h30 v40 h40 v170 h80 v-100 h60 v-60 h70 v60 h50 v100 h120 v-140 h50 v140 h110 v100 H0Z" />
        <path d="M600 1130 Q640 1000 690 1130Z" /><path d="M760 1130 Q820 960 880 1130Z" />
      </g>
      <Palmeira x={110} y={1500} s={1.5} cor={noite ? "#0F0C25" : "#3D2A3A"} />
      <Palmeira x={990} y={1500} s={1.2} cor={noite ? "#0F0C25" : "#3D2A3A"} />
      {/* casas laterais */}
      <rect x={0} y={880} width={190} height={640} fill={noite ? "#38284A" : "#A5663F"} stroke={CT} strokeWidth={6} />
      <rect x={890} y={920} width={190} height={600} fill={noite ? "#38284A" : "#A5663F"} stroke={CT} strokeWidth={6} />
      {/* casa do Daniel */}
      <rect x={190} y={560} width={700} height={940} fill={noite ? "#5E3B4F" : tarde ? "#C97E4C" : "#D69A55"} stroke={CT} strokeWidth={8} />
      <Reboco x={190} y={560} w={700} h={940} n={30} seed={21} claro={noite ? "#7A5266" : "#E2A671"} escuro={noite ? "#3A2438" : "#8C4B2E"} />
      <rect x={170} y={530} width={740} height={50} fill={noite ? "#4A2E3F" : "#B1693F"} stroke={CT} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={190 + i * 104} y={508} width={60} height={30} fill={noite ? "#4A2E3F" : "#B1693F"} stroke={CT} strokeWidth={5} />)}
      {/* janela de cima, aberta e iluminada */}
      <path d="M440 940 L440 800 Q440 720 540 720 Q640 720 640 800 L640 940Z" fill="#FFD27A" stroke={CT} strokeWidth={8} />
      <Halo x={540} y={830} r={noite ? 420 : 300} cor="#FFB347" id="r-hal-jan" op={pulso} />
      <path d="M440 940 L440 800 Q440 720 540 720 Q640 720 640 800 L640 940Z" fill="none" stroke={CT} strokeWidth={8} />
      <path d="M440 800 L390 830 L390 930 L440 940Z" fill={noite ? "#3F2A30" : "#6B3F2A"} stroke={CT} strokeWidth={5} />
      <path d="M640 800 L690 830 L690 930 L640 940Z" fill={noite ? "#3F2A30" : "#6B3F2A"} stroke={CT} strokeWidth={5} />
      <rect x={420} y={940} width={240} height={26} rx={8} fill={noite ? "#5B4150" : "#A9805A"} stroke={CT} strokeWidth={5} />
      {danielJanela && (
        <g fill="#1B1230">
          <circle cx={540} cy={872} r={30} /><path d="M494 940 Q496 900 540 900 Q584 900 586 940Z" />
        </g>
      )}
      {feixe && <polygon points="440,780 440,930 -60,1060 -60,640" fill="url(#r-feixe)" opacity={0.9} />}
      {/* porta em arco com luz quente */}
      <path d="M450 1500 L450 1290 Q450 1180 540 1180 Q630 1180 630 1290 L630 1500Z" fill="#5B3320" stroke={CT} strokeWidth={8} />
      <path d="M540 1190 L540 1500" stroke={CT} strokeWidth={5} />
      <path d="M520 1500 h40 v-4 h-40Z" fill="#FFD27A" />
      <Halo x={540} y={1500} r={260} cor="#FFB347" id="r-hal-port" op={noite || tarde ? 0.55 : 0.15} />
      <circle cx={512} cy={1360} r={8} fill="#F0C45A" stroke={CT} strokeWidth={3} />
      {/* rua de pedra portuguesa */}
      <rect y={1500} width={W} height={420} fill={noite ? "#3A3045" : "#8A7A6E"} />
      {Array.from({ length: 9 }, (_, row) => Array.from({ length: 14 }, (_, c) => {
        const y = 1510 + row * 46 + row * row * 1.6, w = 54 + row * 5, x = (c * (w + 8) + (row % 2) * (w / 2)) - 30;
        return <rect key={row + "-" + c} x={x} y={y} width={w} height={34 + row * 2} rx={9} fill={(row + c) % 3 === 0 ? (noite ? "#4B3F58" : "#A39384") : (noite ? "#2E2538" : "#766659")} opacity={0.9} />;
      }))}
    </svg>
  );
};

/* ---------------- PALÁCIO (dia) ---------------- */
export const Palacio: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="p-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4F9AD8" /><stop offset="0.7" stopColor="#A9D3EE" /><stop offset="1" stopColor="#F6E0B0" /></linearGradient>
    </defs>
    <rect width={W} height={1560} fill="url(#p-ceu)" />
    <circle cx={880} cy={260} r={90} fill="#FFF3C4" /><Halo x={880} y={260} r={260} cor="#FFF3C4" id="p-sol" op={0.7} />
    {[[200, 360, 1], [640, 520, 0.8], [90, 760, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y}) scale(${s})`} fill="#fff" opacity={0.92}><ellipse cx={0} cy={0} rx={130} ry={44} /><ellipse cx={-60} cy={-22} rx={70} ry={42} /><ellipse cx={50} cy={-30} rx={80} ry={48} /></g>)}
    {/* torre em degraus */}
    <rect x={400} y={430} width={280} height={150} fill="#D9A55A" stroke={CT} strokeWidth={7} />
    <rect x={330} y={580} width={420} height={170} fill="#CE9650" stroke={CT} strokeWidth={7} />
    <rect x={250} y={750} width={580} height={200} fill="#C58A47" stroke={CT} strokeWidth={7} />
    {/* faixa de azulejo azul vitrificado com animais dourados */}
    <rect x={250} y={880} width={580} height={46} fill="#2A5DA8" stroke={CT} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={266 + i * 64} y={892} width={30} height={22} rx={5} fill="#F2B632" />)}
    <rect x={330} y={700} width={420} height={36} fill="#2A5DA8" stroke={CT} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={350 + i * 66} y={708} width={30} height={20} rx={5} fill="#F2B632" />)}
    {/* bandeiras */}
    <line x1={540} y1={430} x2={540} y2={330} stroke={CT} strokeWidth={8} /><path d="M544 336 L650 360 L544 392Z" fill="#B8322A" stroke={CT} strokeWidth={5} />
    {/* corpo principal */}
    <rect x={80} y={950} width={920} height={560} fill="#D6A15C" stroke={CT} strokeWidth={8} />
    <Reboco x={80} y={950} w={920} h={560} n={22} seed={8} claro="#E7B97C" escuro="#9A6A34" />
    <rect x={60} y={930} width={960} height={40} fill="#B7803F" stroke={CT} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={120 + i * 150} y={1010} width={64} height={440} fill="#E9C48A" stroke={CT} strokeWidth={6} />)}
    {/* portão em arco */}
    <path d="M400 1510 L400 1240 Q400 1100 540 1100 Q680 1100 680 1240 L680 1510Z" fill="#2E1D2F" stroke={CT} strokeWidth={8} />
    <path d="M370 1510 L370 1240 Q370 1070 540 1070 Q710 1070 710 1240 L710 1510" fill="none" stroke="#2A5DA8" strokeWidth={28} />
    <Halo x={540} y={1400} r={200} cor="#FFB347" id="p-por" op={0.5} />
    {/* escadaria e pátio */}
    <rect y={1510} width={W} height={410} fill="#B7A48D" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={300 - i * 40} y={1510 + i * 38} width={480 + i * 80} height={38} fill={i % 2 ? "#CDBBA3" : "#D8C8B0"} stroke={CT} strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} x2={W} y1={1680 + i * 48} y2={1680 + i * 48} stroke="#9A8870" strokeWidth={3} />)}
    <Palmeira x={60} y={1540} s={1.4} cor="#4B3A2A" /><Palmeira x={1030} y={1540} s={1.4} cor="#4B3A2A" />
  </svg>
);

/* ---------------- MURAL com o decreto (praça de dia) ---------------- */
export const Mural: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="m-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3A55E" /><stop offset="1" stopColor="#C77B45" /></linearGradient>
        <linearGradient id="m-luz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF0B8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFF0B8" stopOpacity={0} /></linearGradient>
      </defs>
      <rect width={W} height={1500} fill="url(#m-par)" />
      <Reboco x={0} y={0} w={W} h={1500} n={34} seed={14} claro="#EEBC82" escuro="#8C4E2C" />
      {/* arcada ao fundo */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${40 + i * 340} 1000 L${40 + i * 340} 620 Q${40 + i * 340} 440 ${210 + i * 340} 440 Q${380 + i * 340} 440 ${380 + i * 340} 620 L${380 + i * 340} 1000Z`} fill="#6B3B33" stroke={CT} strokeWidth={7} />)}
      {/* quadro do decreto, em pedra */}
      <rect x={290} y={620} width={500} height={720} rx={14} fill="#9C8A78" stroke={CT} strokeWidth={9} />
      <rect x={320} y={650} width={440} height={660} rx={8} fill="#B8A793" stroke={CT} strokeWidth={5} />
      <rect x={350} y={690} width={380} height={520} rx={4} fill="#F1E3BD" stroke={CT} strokeWidth={5} />
      <rect x={338} y={680} width={404} height={20} rx={10} fill="#D9B97A" stroke={CT} strokeWidth={4} />
      <rect x={338} y={1200} width={404} height={20} rx={10} fill="#D9B97A" stroke={CT} strokeWidth={4} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} stroke="#6E5230" strokeWidth={5} strokeLinecap="round">
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${380 + k * 38} ${740 + i * 38} l10 -12 l10 12`} fill="none" opacity={(i * 7 + k * 3) % 5 === 0 ? 0.35 : 0.85} />)}
        </g>
      ))}
      <circle cx={640} cy={1160} r={34} fill="#B8322A" stroke={CT} strokeWidth={5} />
      <path d="M626 1160 l10 10 l16 -20" stroke="#F1E3BD" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* tochas na parede */}
      {[170, 910].map((x, i) => (
        <g key={i}>
          <rect x={x - 12} y={760} width={24} height={110} fill="#4B2E1F" stroke={CT} strokeWidth={4} />
          <ellipse cx={x} cy={735} rx={20 + 3 * Math.sin(frame / 4 + i)} ry={44 + 4 * Math.cos(frame / 5 + i)} fill="#FFB347" stroke={CT} strokeWidth={4} />
          <Halo x={x} y={735} r={190} cor="#FFB347" id={`m-t${i}`} op={0.45} />
        </g>
      ))}
      <polygon points="0,0 560,0 1080,1500 540,1500" fill="url(#m-luz)" />
      {/* chão de pedra */}
      <rect y={1500} width={W} height={420} fill="#8A7A6E" />
      {Array.from({ length: 8 }, (_, row) => Array.from({ length: 12 }, (_, c) => <rect key={row + "-" + c} x={c * 96 - (row % 2) * 48} y={1510 + row * 50} width={86} height={40} rx={8} fill={(row + c) % 2 ? "#9D8E80" : "#776859"} />))}
    </svg>
  );
};

/* ---------------- SALA DO REI DARIO (noite) ---------------- */
export const Sala: React.FC<{ harpa?: boolean; semDecreto?: boolean; banco?: boolean }> = ({ harpa, semDecreto, banco }) => {
  const frame = useCurrentFrame();
  const flick = 0.9 + 0.1 * Math.sin(frame / 6) * Math.cos(frame / 9);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="s-par" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B1744" /><stop offset="1" stopColor="#4B2655" /></linearGradient>
        <linearGradient id="s-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A0F33" /><stop offset="1" stopColor="#3A3079" /></linearGradient>
        <clipPath id="s-jan"><path d="M390 1000 L390 640 Q390 440 540 440 Q690 440 690 640 L690 1000Z" /></clipPath>
      </defs>
      <rect width={W} height={1450} fill="url(#s-par)" />
      <Reboco x={0} y={0} w={W} h={1450} n={20} seed={31} claro="#5B3770" escuro="#1D0F30" />
      <path d="M380 1010 L380 640 Q380 430 540 430 Q700 430 700 640 L700 1010Z" fill="#150F26" stroke={CT} strokeWidth={8} />
      <g clipPath="url(#s-jan)"><rect x={390} y={440} width={300} height={560} fill="url(#s-ceu)" /><Estrelas n={18} seed={2} ymax={900} /><circle cx={600} cy={560} r={34} fill="#F6F0D2" /></g>
      {/* cortinas púrpura */}
      <path d="M250 330 L430 330 Q400 700 440 1050 L250 1050Z" fill="#6B2D7A" stroke={CT} strokeWidth={6} />
      <path d="M830 330 L650 330 Q680 700 640 1050 L830 1050Z" fill="#6B2D7A" stroke={CT} strokeWidth={6} />
      <rect x={230} y={310} width={620} height={34} rx={14} fill="#F2B632" stroke={CT} strokeWidth={5} />
      {[300, 360, 770, 720].map((x, i) => <line key={i} x1={x} x2={x + (i < 2 ? 14 : -14)} y1={360} y2={1020} stroke="#4A1D58" strokeWidth={6} opacity={0.6} />)}
      {/* colunas */}
      {[80, 940].map((x) => <g key={x}><rect x={x - 46} y={200} width={92} height={1250} fill="#7A5B8C" stroke={CT} strokeWidth={7} /><rect x={x - 62} y={180} width={124} height={44} fill="#F2B632" stroke={CT} strokeWidth={6} /><rect x={x - 62} y={1410} width={124} height={44} fill="#F2B632" stroke={CT} strokeWidth={6} /></g>)}
      {/* chão */}
      <rect y={1450} width={W} height={470} fill="#3A2848" />
      {Array.from({ length: 7 }, (_, row) => <line key={row} x1={0} x2={W} y1={1450 + row * row * 12 + row * 30} y2={1450 + row * row * 12 + row * 30} stroke="#2B1B38" strokeWidth={4} />)}
      {/* mesa com o decreto e lamparina */}
      <rect x={640} y={1400} width={360} height={36} rx={10} fill="#6B3F2A" stroke={CT} strokeWidth={6} />
      <rect x={670} y={1436} width={30} height={230} fill="#4B2E1F" stroke={CT} strokeWidth={5} /><rect x={940} y={1436} width={30} height={230} fill="#4B2E1F" stroke={CT} strokeWidth={5} />
      {!semDecreto && <rect x={700} y={1370} width={150} height={32} rx={4} fill="#F1E3BD" stroke={CT} strokeWidth={4} />}
      {!semDecreto && <circle cx={830} cy={1386} r={11} fill="#B8322A" stroke={CT} strokeWidth={3} />}
      {harpa && (
        <g>
          <path d="M150 1400 Q120 1120 210 1000 Q300 1080 300 1400Z" fill="none" stroke={CT} strokeWidth={22} strokeLinejoin="round" />
          <path d="M150 1400 Q120 1120 210 1000 Q300 1080 300 1400Z" fill="none" stroke="#C8962E" strokeWidth={12} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={190 + i * 17} y1={1060 + i * 20} x2={170 + i * 22} y2={1390} stroke="#EBD9A8" strokeWidth={3} />)}
        </g>
      )}
      {banco && (
        <g>
          <rect x={380} y={1430} width={320} height={34} rx={8} fill="#6B3F2A" stroke={CT} strokeWidth={6} />
          <rect x={400} y={1464} width={26} height={150} fill="#4B2E1F" stroke={CT} strokeWidth={4} /><rect x={654} y={1464} width={26} height={150} fill="#4B2E1F" stroke={CT} strokeWidth={4} />
        </g>
      )}
      <rect x={900} y={1350} width={56} height={50} rx={10} fill="#B8863A" stroke={CT} strokeWidth={4} />
      <ellipse cx={928} cy={1322} rx={10 * flick} ry={26 * flick} fill="#FFD36B" />
      <Halo x={928} y={1330} r={420} cor="#FFB347" id="s-hal" op={flick} />
      {/* tapete */}
      <polygon points="200,1560 880,1560 1040,1840 40,1840" fill="#5B1E3E" stroke={CT} strokeWidth={6} />
      <polygon points="250,1590 830,1590 960,1810 120,1810" fill="none" stroke="#F2B632" strokeWidth={9} />
    </svg>
  );
};

/* ---------------- MESA VISTA DE CIMA: o rei assina o decreto ---------------- */
export const MesaTopo: React.FC<{ seloT: number }> = ({ seloT }) => {
  const frame = useCurrentFrame();
  const flick = 0.9 + 0.1 * Math.sin(frame / 5);
  const prog = interpolate(frame, [6, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const selo = interpolate(frame, [seloT, seloT + 5, seloT + 9], [0, 1.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const caneta = 380 + prog * 280;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <rect width={W} height={H} fill="#5B3B28" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M0 ${i * 90 + 20} Q540 ${i * 90 + (i % 2 ? 50 : -10)} 1080 ${i * 90 + 24}`} stroke="#3F2616" strokeWidth={4} fill="none" opacity={0.6} />)}
      <rect x={110} y={380} width={860} height={1160} rx={8} fill="#F1E3BD" stroke={CT} strokeWidth={9} />
      <Reboco x={110} y={380} w={860} h={1160} n={10} seed={4} claro="#FFF3D4" escuro="#D9BE86" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} stroke="#6E5230" strokeWidth={6} strokeLinecap="round" fill="none">
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${190 + k * 62} ${470 + i * 62} l12 -14 l12 14`} opacity={(i * 5 + k) % 6 === 0 ? 0.3 : 0.85} />)}
        </g>
      ))}
      <line x1={260} y1={1330} x2={740} y2={1330} stroke="#6E5230" strokeWidth={5} strokeDasharray="4 12" />
      <path d={`M280 1316 Q330 1250 380 1316 T${caneta} 1306`} stroke="#171020" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - prog)} />
      {/* selo de cera */}
      <g transform={`translate(780,1390) scale(${selo})`} opacity={selo > 0 ? 1 : 0}>
        <circle r={64} fill="#B8322A" stroke={CT} strokeWidth={6} /><circle r={42} fill="none" stroke="#7D1F1A" strokeWidth={6} />
        <path d="M-18 8 l12 -22 l12 22 l12 -22 l12 22" stroke="#7D1F1A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* tinteiro */}
      <circle cx={160} cy={300} r={54} fill="#2A2030" stroke={CT} strokeWidth={6} /><circle cx={160} cy={300} r={32} fill="#0E0A14" />
      {/* mão do rei Dario (manga púrpura com borda dourada) segurando a pena */}
      <g transform={`translate(${caneta},1306)`}>
        {/* manga púrpura vinda do canto superior direito, punho dourado, mão e pena */}
        <line x1={420} y1={-760} x2={70} y2={-120} stroke={CT} strokeWidth={178} strokeLinecap="round" />
        <line x1={420} y1={-760} x2={70} y2={-120} stroke="#6B2D7A" strokeWidth={160} strokeLinecap="round" />
        <line x1={96} y1={-168} x2={60} y2={-102} stroke={CT} strokeWidth={196} strokeLinecap="butt" />
        <line x1={96} y1={-168} x2={60} y2={-102} stroke="#F2B632" strokeWidth={178} strokeLinecap="butt" />
        <ellipse cx={34} cy={-62} rx={62} ry={70} fill="#D9A877" stroke={CT} strokeWidth={7} />
        <line x1={34} y1={-40} x2={0} y2={0} stroke="#171020" strokeWidth={11} strokeLinecap="round" />
        <circle cx={34} cy={-40} r={16} fill="#D9A877" stroke={CT} strokeWidth={5} />
      </g>
      <Halo x={90} y={110} r={520} cor="#FFB347" id="mt-hal" op={flick * 0.9} />
      <rect x={30} y={40} width={120} height={150} rx={30} fill="#B8863A" stroke={CT} strokeWidth={6} />
      <ellipse cx={90} cy={110} rx={12 * flick} ry={30 * flick} fill="#FFD36B" />
    </svg>
  );
};

/* ---------------- TAPETE VISTO DE CIMA: Daniel ajoelhado ---------------- */
export const TapeteTopo: React.FC = () => {
  const frame = useCurrentFrame();
  const resp = Math.sin(frame / 20) * 3;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs><linearGradient id="tt-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFC878" stopOpacity={0.6} /><stop offset="1" stopColor="#FFC878" stopOpacity={0.05} /></linearGradient></defs>
      <rect width={W} height={H} fill="#6B5A50" />
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={0} x2={W} y1={i * 200 + 20} y2={i * 200 + 20} stroke="#4A3C34" strokeWidth={5} />)}
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 220 + 40} x2={i * 220 + 40} y1={0} y2={H} stroke="#4A3C34" strokeWidth={3} opacity={0.6} />)}
      <rect x={150} y={300} width={780} height={1320} rx={20} fill="#8E2F3A" stroke={CT} strokeWidth={8} />
      <rect x={200} y={350} width={680} height={1220} rx={10} fill="none" stroke="#F0C45A" strokeWidth={12} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 3 }, (_, c) => <polygon key={r + "-" + c} points={`${300 + c * 240},${450 + r * 230} ${360 + c * 240},${520 + r * 230} ${300 + c * 240},${590 + r * 230} ${240 + c * 240},${520 + r * 230}`} fill={(r + c) % 2 ? "#F0C45A" : "#EBD9A8"} opacity={0.85} />))}
      {/* faixa de luz da janela (fonte visível: a janela fica acima do quadro) */}
      <polygon points="260,0 820,0 980,1100 100,1100" fill="url(#tt-f)" />
      {/* Daniel, visto de cima, ajoelhado e de frente para a janela */}
      <g transform={`translate(540,${1020 + resp})`}>
        <ellipse cx={0} cy={120} rx={250} ry={210} fill="#2F4B8F" stroke={CT} strokeWidth={8} />
        <ellipse cx={0} cy={250} rx={240} ry={100} fill="#F0C45A" opacity={0.0} />
        <path d="M-170 40 Q-250 190 -120 300 Q0 360 120 300 Q250 190 170 40Z" fill="#2F4B8F" stroke={CT} strokeWidth={8} />
        <path d="M-60 -10 L-70 -230" stroke={CT} strokeWidth={28} strokeLinecap="round" /><path d="M-60 -10 L-70 -230" stroke="#2F4B8F" strokeWidth={18} strokeLinecap="round" />
        <path d="M60 -10 L70 -230" stroke={CT} strokeWidth={28} strokeLinecap="round" /><path d="M60 -10 L70 -230" stroke="#2F4B8F" strokeWidth={18} strokeLinecap="round" />
        <circle cx={0} cy={-244} r={32} fill="#C98F5E" stroke={CT} strokeWidth={6} />
        <circle cx={0} cy={-30} r={112} fill="#8C8794" stroke={CT} strokeWidth={8} />
        <path d="M-60 -70 Q0 -130 60 -70" stroke="#6E6A72" strokeWidth={10} fill="none" strokeLinecap="round" />
        <rect x={-16} y={-8} width={32} height={20} rx={6} fill="#C98F5E" opacity={0} />
      </g>
      {/* sandálias deixadas ao lado */}
      <g transform="translate(210,1500) rotate(-12)"><ellipse rx={34} ry={80} fill="#3A2A2A" stroke={CT} strokeWidth={5} /><ellipse cx={90} cy={20} rx={34} ry={80} fill="#3A2A2A" stroke={CT} strokeWidth={5} /></g>
    </svg>
  );
};

/* ---------------- INFOGRÁFICO (fundo bege) ---------------- */
export const FundoInfo: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
    <rect width={W} height={H} fill="#EADFC6" />
    <Reboco x={0} y={0} w={W} h={H} n={26} seed={77} claro="#F3EAD4" escuro="#D4C29A" />
  </svg>
);
