// Êxodo 3–34. Coordenadas em pixels no quadro vertical do canal.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CT, Estrelas, H, Halo, Palmeira, Reboco, W } from "./Cenarios";

const limitar = (t: number) => Math.max(0, Math.min(1, t));
const indices = (n: number) => Array.from({ length: n }, (_, i) => i);
const pos = (x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${s})`;
const Quadro = ({ children }: React.PropsWithChildren) =>
  <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}
    strokeLinejoin="round" strokeLinecap="round">{children}</svg>;

// As frações usam o primeiro e o último quadro da Sequence da própria cena.
function useProgresso(inicio: number, fim: number) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / Math.max(1, durationInFrames - 1);
  return fim <= inicio ? Number(t >= inicio) : limitar((t - inicio) / (fim - inicio));
}

const horas = {
  dia:    ["#75B6D0", "#CDE2D8", "#F7E7BE", "#FFF3C3"],
  manha:  ["#93BBD1", "#FFE0A8", "#FFEEBF", "#FFF5CE"],
  tarde:  ["#809CB9", "#EDB282", "#FFD695", "#FFF0AC"],
  por:    ["#756C94", "#DC947C", "#F8BF85", "#FFDB91"],
  aurora: ["#998FAE", "#F6BE9D", "#FFEBB4", "#FFF0BD"],
  noite:  ["#202643", "#424D75", "#9193A0", "#F2E9CA"],
};
function Ceu({ hora, x = 253, y = 560, raio = 64 }: { hora: string; x?: number; y?: number; raio?: number }) {
  const id = React.useId();
  const f = useCurrentFrame();
  const [alto, meio, baixo, luz] = horas[hora as keyof typeof horas] ?? horas.dia;
  return <g>
    <defs><linearGradient id={id} x2="0%" y2="100%"><stop stopColor={alto} />
      <stop offset=".69" stopColor={meio} /><stop offset="1" stopColor={baixo} /></linearGradient></defs>
    <rect width={W} height={1320} fill={`url(#${id})`} />
    {hora === "noite" && <Estrelas n={65} seed={310} ymax={910} />}
    <Halo id={id + "astro"} x={x} y={y} r={raio * 4.1} cor={luz} op={.8} />
    <circle cx={x} cy={y} r={raio} fill={luz} />
    <g fill={baixo} opacity={hora === "noite" ? .14 : .52} transform={pos(Math.sin(f / 90) * 16, 0)}>
      <path d="M-65 383 Q32 365 102 369 Q162 344 226 356 L177 365 302 366 231 377 104 378 47 385Z M713 304 Q814 293 859 281 Q943 260 999 273 L938 283 1130 279 1033 293 857 295Z" />
      <path d="M65 646 Q197 633 271 640 L376 637 306 650 154 652Z M768 555 L902 537 1033 534 952 548Z" />
    </g>
  </g>;
}

const Pedra = ({ x, y, s = 1, cor = "#AA8169" }: { x: number; y: number; s?: number; cor?: string }) =>
  <g transform={pos(x, y, s)}>
    <ellipse cx={4} cy={1} rx={48} ry={8} fill="#503D39" opacity={.2} />
    <path d="M-44 -3 l13 -19 25 -11 29 4 17 19 -7 9 -43 5Z" fill={cor} stroke={CT} strokeWidth={4} />
    <path d="M-36 -9 l10 -12 21 -8 24 4 -17 9Z" fill="#EDC396" opacity={.77} />
    <path d="M4 -14 l18 -11 13 15 -9 6 -28 2Z" fill="#755A50" opacity={.58} />
  </g>;

const relva = "M-22 0 Q-31 -23 -44 -30 Q-25 -28 -12 -12 L-24 -53 Q-7 -39 -4 -16 Q-2 -45 10 -61 L6 -17 Q19 -38 34 -39 L17 -12 43 -20 24 0Z";
const Terreno = ({ noite = false }: { noite?: boolean }) => <g>
  <path d="M-8 1350 Q130 1302 264 1320 Q441 1350 518 1324 L675 1281 Q793 1262 890 1280 L1090 1253 V1930 H-8Z"
    fill={noite ? "#A48B77" : "#DABA8B"} stroke="#795E50" strokeWidth={5} />
  <path d="M0 1357 Q137 1316 246 1328 Q347 1346 417 1343 L287 1356 164 1343 0 1382Z M704 1302 Q840 1268 901 1289 L1080 1264 1080 1290 878 1307 819 1297Z" fill="#F2D3A5" opacity={.67} />
  <g opacity={.17}><Reboco x={0} y={1400} w={W} h={520} n={38} seed={319} claro="#F7DEB4" escuro="#997356" /></g>
  <path d="M-15 1698 l83 -23 62 2 48 -15 m-110 13 30 13 35 1 M767 1823 l52 -28 93 -9 53 -29 139 -13 m-197 43 25 14 55 -2"
    fill="none" stroke="#9A795F" strokeWidth={4} opacity={.72} />
  {[[45,1495,.66],[82,1498,.26],[985,1738,1],[1056,1751,.44],[111,1842,.74],[893,1395,.36]].map(([x,y,s]) =>
    <Pedra key={x} x={x} y={y} s={s} />)}
  {[[37,1477,.75],[1035,1726,.64],[135,1831,.54]].map(([x,y,s]) =>
    <path key={x} transform={pos(x,y,s)} d={relva} fill="#90844F" stroke="#655C45" strokeWidth={3} />)}
</g>;

const Tenda = ({ x, y, s, escura = false }: { x: number; y: number; s: number; escura?: boolean }) =>
  <g transform={pos(x,y,s)} stroke={CT} strokeWidth={5}>
    <ellipse cx={12} cy={3} rx={128} ry={11} fill="#544543" stroke="none" opacity={.23} />
    <path d="M-128 1 L-89 -64 -25 -121 69 -103 110 -2 39 10Z" fill={escura ? "#B29985" : "#E5C698"} />
    <path d="M-25 -121 Q0 -46 40 10 L110 -2 Q86 -56 69 -103Z" fill={escura ? "#87776D" : "#B69470"} />
    <path d="M-94 1 Q-58 -33 -27 -100 Q-20 -39 -4 5Z" fill="#4C4041" />
    <path d="M-56 -84 Q-73 -26 -102 -9 L-125 0Z" fill="#C6A478" stroke="none" />
    <path d="M-3 -112 Q21 -40 57 5 M40 -105 Q59 -42 86 -2" fill="none" stroke="#856D5D" strokeWidth={4} />
    <path d="M-29 -120 l-10 -13 M-91 -62 l-58 71 m217 -110 64 98" fill="none" strokeWidth={3.5} />
  </g>;

function Chamas({ f, brasas = 12 }: { f: number; brasas?: number }) {
  const id = React.useId();
  const onda = Math.sin(f / 5);
  return <g>
    <Halo x={0} y={-82} id={id} r={218} cor="#FFB52F" op={.82 + .1 * onda} />
    <path d={`M-73 -2 Q-99 -42 -69 -97 Q-75 -63 -51 -58 Q-61 -117 ${-30 + 12 * onda} -157 Q-38 -119 -16 -100 Q13 -139 ${2 + 15 * onda} -211 Q57 -170 36 -110 Q56 -118 64 -151 Q91 -111 68 -68 Q87 -75 91 -97 Q109 -30 68 -4 Q4 19 -73 -2Z`}
      fill="#F38030" stroke="#A95228" strokeWidth={4} />
    <path d={`M-54 -4 Q-72 -29 -54 -66 Q-50 -47 -32 -44 Q-45 -88 -20 -121 Q-24 -88 -4 -78 Q17 -102 ${20 - 8 * onda} -150 Q43 -120 28 -69 Q48 -77 55 -99 Q69 -76 57 -42 L73 -54 Q77 -16 50 -4Z`} fill="#FFC445" />
    <path d="M-27 -2 Q-45 -21 -29 -51 Q-27 -34 -11 -32 Q8 -55 7 -80 Q26 -58 16 -32 Q37 -37 39 -45 Q47 -16 26 -3Z" fill="#FFF1A0" />
    {indices(brasas).map(i => {
      const t = ((f * .009 + i * .38197) % 1 + 1) % 1;
      return <path key={i} transform={`translate(${(i * 53 % 125) - 63 + 23 * Math.sin(t * 5 + i)} ${-70 - t * (210 + i % 4 * 30)}) rotate(${19 * Math.sin(i + t * 6)})`}
        d="M0 -9 Q6 -3 3 2 L-1 7 Q-6 4 -3 -2Z" fill={i % 3 ? "#FFCA55" : "#FFED96"} opacity={Math.sin(t * Math.PI)} />;
    })}
  </g>;
}
function Fogueira({ f }: { f: number }) {
  return <g>
    <ellipse cy={3} rx={105} ry={18} fill="#63413A" opacity={.62} />
    <Chamas f={f} />
    <g fill="#835037" stroke={CT} strokeWidth={5}>
      <path d="M-77 -15 l11 -11 140 28 -8 14Z" /><path d="M-69 9 l-2 -13 138 -27 10 15Z" />
    </g>
    <path d="M-45 -1 l48 -10 m12 -2 27 -6" fill="none" stroke="#F4AB52" strokeWidth={4} />
  </g>;
}

function Dancarinos({ f, frente, raio = 165 }: { f: number; frente: boolean; raio?: number }) {
  return <g fill="#493741" stroke="#493741" strokeWidth={7}>
    {indices(frente ? 4 : 5).map(i => {
      const a = Math.PI * (i + .35) / (frente ? 3.7 : 4.7);
      const fase = f / 5.5 + i * 1.74 + Number(frente);
      const p = Math.sin(fase), salto = Math.max(0, p) * 10;
      return <g key={i} transform={pos(Math.cos(a) * raio, (frente ? 1 : -1) * Math.sin(a) * raio * .31, frente ? 1 : .83)}>
        <ellipse cy={1} rx={15} ry={3} opacity={.2} stroke="none" />
        <g transform={`translate(${p * 3} ${-salto}) rotate(${p * 9} 0 -20)`}>
          <circle cy={-67} r={9} stroke="none" />
          <path d={i % 2 ? "M-7 -57 q8 -4 14 1 l8 37 q-16 5 -29 -1Z" : "M-7 -58 h14 l5 33 -23 1Z"} strokeWidth={3} />
          <path d={`M-7 -51 l-12 ${-3 - p * 6} -8 -18 M6 -51 l15 ${-9 + p * 3} 5 -15 M-5 -21 l-9 11 ${-3 - salto / 2} 9 M6 -21 l11 8 -4 ${12 - salto / 2}`} fill="none" />
        </g>
      </g>;
    })}
  </g>;
}

const nuvemForma = "M-212 16 Q-229 -9 -201 -34 Q-194 -68 -150 -66 Q-138 -112 -91 -101 Q-61 -139 -16 -116 Q22 -151 64 -118 Q109 -128 136 -90 Q184 -97 195 -57 Q237 -51 228 -17 Q254 12 218 33 Q146 64 72 43 Q13 72 -54 46 Q-143 67 -212 31Z";
const nuvemBase = "M-208 14 Q-172 30 -133 11 Q-100 35 -62 15 Q-17 40 25 12 Q78 42 117 4 Q159 16 189 -10 Q222 -13 228 -20 Q249 10 217 30 Q149 59 76 38 Q8 64 -51 42 Q-143 60 -206 30Z";
const Nuvem = ({ cor, sombra }: { cor: string; sombra: string }) => <g>
  <path d={nuvemForma} fill={cor} /><path d={nuvemBase} fill={sombra} />
  <path d="M-158 -47 Q-133 -76 -101 -63 Q-74 -95 -39 -79 M87 -65 Q118 -79 141 -57" fill="none" stroke={sombra} strokeWidth={5} opacity={.55} />
</g>;

const montanha = "M-30 1160 L65 1030 132 1002 203 892 248 853 307 732 354 710 390 569 438 544 494 395 549 354 580 288 631 268 668 307 698 320 739 447 790 493 825 604 860 628 920 794 971 845 1019 938 1110 1002 V1415 H-30Z";
function MonteSinai({ flash }: { flash: number }) {
  const id = React.useId();
  return <g>
    <path d={montanha} fill="#AE7054" stroke="#664F49" strokeWidth={6} />
    <path d="M-10 1173 L205 890 251 855 307 735 355 712 391 570 438 545 494 397 549 355 581 290 631 271 594 351 550 384 536 463 486 489 444 627 407 650 369 785 306 837 274 923 193 985 151 1084Z" fill="#DF9F74" />
    <path d="M630 271 L666 311 697 322 736 447 788 497 824 608 859 630 920 797 971 849 1020 942 1082 990 V1266 L882 1147 833 1025 749 951 730 830 671 746 653 632 623 553 640 470 604 432 624 351Z" fill="#79524B" />
    <path d="M593 393 l-34 89 -43 49 -23 101 -44 45 -68 170 -75 66 -64 136 99 -111 66 -46 67 -151 49 -38 57 -165 38 -58Z M737 502 l20 127 49 75 42 139 -65 -91 -46 -110 -30 -67Z" fill="#8E5949" />
    <path d="M375 845 l65 -117 45 -39 -39 92Z M523 563 l32 -74 29 -22 -24 60Z M579 341 l18 -39 25 -18 -16 37Z" fill="#F1B78B" />
    <g stroke="#784E45" strokeWidth={5} fill="none" opacity={.73}>
      <path d="M460 549 l29 -16 24 -41 M473 558 l23 -12 M341 773 l41 -27 21 -52 M574 466 l19 -38 -5 -25 M679 531 l11 63 30 46 M830 832 l31 68 40 29 M247 962 l54 -43" />
    </g>
    <path d="M0 1157 l144 -90 102 -33 94 -92 94 -31 88 -97 80 -34 77 55 71 17 125 97 115 35 100 75 v353 H0Z" fill="#BA8869" />
    <path d="M336 958 l102 -42 84 -96 80 -37 -61 61 -36 65 -63 38 -62 76 -153 74Z M602 783 l79 62 68 13 120 96 -139 -67 -63 -12Z" fill="#CD9D77" />
    <path d="M0 1215 l152 -86 132 -25 110 -65 171 20 114 -63 115 24 126 -49 160 48 v360 H0Z" fill="#C69E7C" />
    {flash > 0 && <g opacity={flash}>
      <defs><radialGradient id={id} cx="56%" cy="13%" r="79%"><stop stopColor="#F1F7FF" stopOpacity=".87" />
        <stop offset=".62" stopColor="#CAD9EC" stopOpacity=".35" /><stop offset="1" stopColor="#D4E3F5" stopOpacity="0" /></radialGradient></defs>
      <path d={montanha} fill={`url(#${id})`} />
    </g>}
  </g>;
}

export const Sinai: React.FC<{
  hora?: string; nuvem?: boolean; relampago?: boolean; fumaca?: boolean;
  fogueira_longe?: boolean; tendas?: boolean; raios_sol?: boolean;
}> = ({ hora = "dia", nuvem = false, relampago = false, fumaca = false, fogueira_longe = false, tendas = false, raios_sol = false }) => {
  const f = useCurrentFrame(), id = React.useId();
  const pulso = f % 96;
  const flash = relampago ? Math.max(0, 1 - Math.abs(pulso - 12) / 3, .58 - Math.abs(pulso - 18) / 4) : 0;
  const raios = raios_sol && (hora === "aurora" || hora === "manha");
  return <Quadro>
    <Ceu hora={hora} x={raios ? 445 : 225} y={raios ? 590 : 425} />
    {raios && <g fill="#FFF4C7" opacity={.20} transform="translate(445 590)">
      {[-83,-61,-38,-11,15,44,69,89].map((a,i) => <path key={a} transform={`rotate(${a})`} d={`M0 12 l${-39 - i % 3 * 16} -1040 112 0Z`} />)}
    </g>}
    <path d="M0 930 l134 -115 74 42 105 -120 151 124 265 -57 104 -145 73 48 112 -124 80 89 v690 H0Z" fill="#B59B8C" />
    <MonteSinai flash={flash} />
    {fumaca && <g>
      <path d={`M616 277 Q635 246 616 217 Q596 182 625 151 Q647 129 ${630+14*Math.sin(f/29)} 96
        Q677 137 647 168 Q622 195 645 222 Q659 245 633 276Z`} fill="#6F6667" opacity={.78} />
      {indices(9).map(i => {
        const t = (f/174 + i/9)%1;
        const x = 626 + 126*t*t + 24*Math.sin(t*9+f/90)*t;
        return <g key={i} opacity={.88*Math.sin(Math.PI*t)} transform={`translate(${x} ${274-374*t}) rotate(${i*41+35*t}) scale(${.26+.83*t})`}>
          <path d="M-45 8 Q-57 -9 -40 -24 Q-38 -49 -12 -45 Q8 -63 24 -43 Q52 -45 55 -16 Q71 5 49 19 Q39 43 12 34 Q-18 49 -30 27 Q-49 29 -45 8Z" fill={i%3 ? "#686269" : "#7A7074"} />
        </g>;
      })}
    </g>}
    {(nuvem || relampago) && <g transform={`translate(605 315) rotate(${3.1 * Math.sin(f / 75)})`}>
      <g transform={pos(0,-22,1.41)}><Nuvem cor="#50586B" sombra="#343B50" /></g>
      <g transform={pos(-158 + 14 * Math.sin(f / 57),38,.72)}><Nuvem cor="#626A79" sombra="#424A5D" /></g>
      <g transform={pos(116 - 19 * Math.sin(f / 57),45,.86)}><Nuvem cor="#555E70" sombra="#383F53" /></g>
      {flash > 0 && <g opacity={flash}>
        <Halo x={31} y={-63} id={id} r={112} cor="#DCEAFF" />
        <path d="M63 -113 l-38 42 16 -2 -41 52 19 -38 -19 2Z M-94 -40 l-24 20 13 -2 -28 29 12 -23 -11 1Z" fill="#F4FAFF" />
      </g>}
    </g>}
    <path d="M0 1240 Q173 1198 302 1204 Q488 1213 623 1183 T881 1165 L1080 1136 V1400 H0Z" fill="#C8A483" />
    <path d="M36 1248 l95 -18 53 -2 -52 10Z M660 1230 l94 -20 81 3 -98 6Z M929 1200 l99 -26 52 -4 v6Z" fill="#DAB796" />
    <Terreno noite={hora === "noite"} />
    {tendas && [[100,1228,.50],[247,1215,.38],[334,1224,.34],[970,1232,.48],[35,1386,1.16],[1014,1359,.95]].map(([x,y,s]) =>
      <Tenda key={x} x={x} y={y} s={s} escura={hora === "noite"} />)}
    {hora === "noite" && <rect width={W} height={H} fill="#242941" opacity={.30} />}
    {fogueira_longe && <g transform={pos(807,1262,.49)}>
      <Dancarinos f={f} frente={false} /><Fogueira f={f} /><Dancarinos f={f} frente />
    </g>}
  </Quadro>;
};

function Ovelha({ x, y, s }: { x: number; y: number; s: number }) {
  return <g transform={pos(x,y,s)} stroke="#514743" strokeWidth={3.5}>
    <ellipse cy={1} rx={31} ry={5} fill="#725741" opacity={.22} stroke="none" />
    <path d="M-17 -25 l-2 24 m12 -24 3 22 m17 -24 -1 25 m11 -27 2 22" fill="none" />
    <path d="M-31 -24 q-8 -10 0 -17 q-1 -11 13 -11 q6 -11 17 -5 q13 -7 20 3 q15 -2 17 12 q9 13 -4 19 q-9 12 -20 5 q-10 6 -18 0 q-18 6 -25 -6Z" fill="#F4EADA" />
    <path d="M23 -46 q11 -6 15 3 l9 12 q0 10 -9 9 q-14 -4 -15 -17 q-8 1 -13 -7 q4 -5 13 0Z" fill="#C9AD8E" /><circle cx={34} cy={-39} r={2} fill={CT} stroke="none" />
  </g>;
}
function Arbusto() {
  // Cada ramo nasce do mesmo colo e conserva as folhas enquanto as chamas oscilam.
  const ramos = [[-59,1.03],[-38,1.02],[-21,1.13],[2,1.2],[23,1.07],[44,1.03],[64,.92]];
  return <g>
    {ramos.map(([giro,s],i) => <g key={giro} transform={`rotate(${giro}) scale(${s})`}>
      <path d="M-8 0 Q-14 -48 -4 -87 L-12 -121 -9 -153 -4 -173 -4 -132 3 -108 11 -136 23 -151 17 -130 7 -107 5 -79 Q-1 -38 9 -2Z" fill="#65412F" stroke={CT} strokeWidth={3.5} />
      <path d="M-3 -74 l-19 -15 -12 -25 20 23 15 6 M-6 -113 l-20 -20 -3 -14 9 13 17 10" fill="#65412F" stroke="#4E372C" strokeWidth={3} />
      {[[-5,-164,12],[-10,-135,-39],[19,-142,40],[-24,-135,-48],[-27,-102,-64],[5,-96,50]].map(([x,y,a],j) =>
        <g key={j} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d="M0 4 Q-16 -8 -4 -31 Q11 -17 0 4Z M3 -4 Q6 -27 25 -28 Q22 -9 3 -4Z"
            fill={(i+j)%3 === 0 ? "#A5AA53" : "#71884E"} stroke="#354936" strokeWidth={2.8} />
        </g>)}
    </g>)}
    <path d="M-34 4 Q-12 -5 -14 -34 L-3 -25 6 -48 10 -23 22 -34 Q6 -4 39 5Z" fill="#694832" stroke={CT} strokeWidth={4} />
  </g>;
}
function Sandalias() {
  return <g transform={pos(453,1634,1.12)}>
    {[[-31,5,-18],[26,-4,9]].map(([x,y,r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cy={3} rx={25} ry={39} fill="#856C52" opacity={.35} />
      <path d="M-14 28 Q-22 20 -23 -8 Q-27 -33 -8 -39 Q9 -45 19 -29 Q23 -17 14 1 L12 25 Q3 39 -14 28Z" fill="#99683D" stroke={CT} strokeWidth={4} />
      <path d="M-18 -12 Q-13 -22 -4 -24 L12 -6 M-4 -24 l15 -8 M-14 14 Q0 2 13 9" fill="none" stroke="#533B2D" strokeWidth={6} />
      <path d="M-17 -14 l12 -11 13 15" fill="none" stroke="#E1AB69" strokeWidth={3} />
    </g>)}
  </g>;
}

export const Sarca: React.FC<{ hora?: string; sandalias?: boolean }> = ({ hora = "tarde", sandalias = false }) => {
  const f = useCurrentFrame(), id = React.useId();
  return <Quadro>
    <Ceu hora={hora} x={254} y={638} raio={76} />
    <path d="M0 967 l106 -98 87 25 139 -134 42 13 117 -130 115 90 90 -31 138 135 72 -33 174 135 v480 H0Z" fill="#B49889" />
    <path d="M0 997 l106 -123 88 27 134 -132 -74 115 -58 52Z M414 847 l80 -197 102 86 -87 -39Z" fill="#DAB390" />
    <path d="M0 1083 Q170 969 319 963 L458 913 577 910 766 854 1080 824 V1560 H0Z" fill="#C0966F" />
    <path d="M0 1114 Q178 1027 328 1008 T616 947 Q427 955 329 980 Q174 990 0 1086Z" fill="#DEBA8A" />
    {[[77,1068,.72],[178,1034,.62],[249,1022,.53],[322,990,.44],[373,984,.38]].map(([x,y,s]) =>
      <Ovelha key={x} x={x} y={y} s={s} />)}
    <path d="M0 1219 L113 1172 239 1179 390 1135 529 1130 705 1033 766 1017 905 917 1003 900 1080 837 V1519 H0Z" fill="#AE7D5B" />
    <path d="M562 1144 l158 -104 49 -12 143 -101 96 -18 -104 50 -73 72 -88 34 -95 76Z" fill="#DDA273" />
    <Terreno noite={hora === "noite"} />
    <path d="M570 1385 l49 -69 98 -30 90 13 75 -21 93 46 21 61 -106 40 -186 7Z" fill="#B38560" stroke={CT} strokeWidth={6} />
    <path d="M576 1380 l47 -58 90 -30 94 14 74 -21 89 43 -75 -12 -119 29 -83 -1Z" fill="#E2B27F" />
    {hora === "noite" && <rect width={W} height={H} fill="#262943" opacity={.32} />}
    <g transform={pos(780,1353,1.3)}>
      <Halo x={0} y={-140} r={344} id={id} cor="#FFB52B" op={.83} />
      {[[-78,-69,.83],[0,-94,1.09],[74,-62,.9]].map(([x,y,s],i) =>
        <g key={x} transform={pos(x,y,s)}><Chamas f={f+i*13} brasas={6} /></g>)}
      <Arbusto />
      {[[-86,-54,-28],[49,-77,18],[12,-17,12]].map(([x,y,a],i) =>
        <g key={x} transform={`translate(${x} ${y}) rotate(${a + Math.sin(f/7+i)*8})`}>
          <path d={`M0 2 Q-21 -11 -13 -36 Q-10 -26 -4 -23 Q5 -39 ${2+5*Math.sin(f/6+i)} -56 Q22 -32 10 -16 Q5 -9 0 2Z`} fill="#FFB137" />
          <path d="M-1 -2 q-9 -10 -6 -22 l5 6 8 -14 q4 16 -7 30Z" fill="#FFDF71" />
        </g>)}
    </g>
    {sandalias && <Sandalias />}
  </Quadro>;
};

function Jarro({ x, y, s }: { x: number; y: number; s: number }) {
  return <g transform={pos(x,y,s)} stroke={CT} strokeWidth={4}>
    <ellipse cy={1} rx={27} ry={6} fill="#493F46" stroke="none" opacity={.42} />
    <path d="M-12 -55 h25 l-3 12 q25 12 16 38 q-3 6 -11 8 h-24 q-23 -11 -17 -29 q4 -13 17 -18Z" fill="#A9795F" />
    <path d="M-16 -34 q-11 9 -8 22 M-12 -54 h25" fill="none" stroke="#D3A480" strokeWidth={4} />
  </g>;
}

// Uma fachada em perspectiva: u percorre a rua, v mede a altura na parede.
// A beira do telhado, as juntas, a soleira e a verga convergem para o mesmo fundo.
function Casa({ perto, longe, direita, pintura, f, variante }: {
  perto: number; longe: number; direita: boolean; pintura: number; f: number; variante: number;
}) {
  const id = React.useId();
  const ponto = (u: number, v: number): [number,number] => {
    const x = perto + (longe-perto)*u;
    const chao = 1650 - x*1.24 + (direita ? 21 : 0);
    const teto = 476 + x*.85 + (variante%3)*17;
    return [x, chao - (chao-teto)*v];
  };
  const pol = (coords: number[][]) => coords.map(([u,v]) => ponto(u,v).join(",")).join(" ");
  const faixa = (a: number,b: number,v0: number,v1: number) => pol([[a,v0],[b,v0],[b,v1],[a,v1]]);
  const [wx,wy] = ponto(.15,.39);
  const [jx,jy] = ponto(.94,0);
  const s = (longe-perto)/270;
  const tom = ["#958578","#A18B79","#AA9381"][variante%3];
  const trilha = "M" + [[.34,.014],[.35,.19],[.335,.34],[.34,.496],[.60,.50],[.86,.495],
    [.855,.32],[.864,.19],[.86,.014]].map(([u,v])=>ponto(u,v).join(" ")).join(" L");
  return <g transform={direita ? "translate(1080 0) scale(-1 1)" : undefined} stroke={CT} strokeWidth={4*s}>
    <polygon points={faixa(0,1,0,1)} fill={tom} />
    <path d={`M${ponto(1,1)} l${16*s} ${-11*s} L${ponto(1,0)[0]+16*s} ${ponto(1,0)[1]-10*s} L${ponto(1,0)}Z`} fill="#685D5D" />
    <polygon points={faixa(0,1,.94,.986)} fill="#857265" stroke="none" />
    <polygon points={faixa(0,1,.989,1.024)} fill="#C6AC91" />
    {[.06,.31,.63,.92].map(u => <g key={u} transform={pos(...ponto(u,.963),s)}>
      <path d="M-5 -4 l8 -3 6 3 v10 l-7 3 -7 -4Z" fill="#67564B" strokeWidth={2.6} /></g>)}
    <g stroke="#7B695F" fill="none" strokeWidth={2.6*s} opacity={.82}>
      {[[.08,.12],[.82,.30],[.13,.73],[.78,.83],[.27,.21],[.02,.55]].map(([u,v]) =>
        <polyline key={u} points={pol([[u-.07,v],[u+.05,v],[u+.05,v+.022],[u+.13,v+.022]])} />)}
    </g>
    <polygon points={faixa(.31,.89,0,.512)} fill="#C5AE94" />
    <polygon points={faixa(.376,.823,.008,.47)} fill="#6B564A" />
    {[.435,.53,.63,.73].map(u => <polyline key={u} points={pol([[u,.015],[u,.468]])} fill="none" stroke="#4D4140" strokeWidth={2.6*s} />)}
    {[.15,.36].map(v => <polygon key={v} points={faixa(.38,.818,v,v+.012)} fill="#9C7D60" strokeWidth={2*s} />)}
    <polygon points={faixa(.29,.906,.479,.519)} fill="#D0B89C" />
    <polygon points={pol([[.29,0],[.90,0],[.94,-.012],[.265,-.012]])} fill="#AF9883" />
    {pintura>0 && <g fill="none" stroke="#7A1E1E">
      {[0,-3.8,3.8].map((d,i) => <path key={d} d={trilha} transform={pos(d*s,i*s)} pathLength={1}
        strokeWidth={(i ? 2.5 : 10)*s} strokeDasharray={`${limitar(pintura*1.02-i*.01)} 2`} />)}
    </g>}
    <polygon points={faixa(.048,.246,.376,.493)} fill="#47434A" />
    <g transform={pos(wx,wy,s)}>
      <g stroke="none"><Halo id={id} x={0} y={-11} r={74} cor="#FFC569" op={.74 + .1*Math.sin(f/5+variante)} /></g>
      <path d="M-20 -1 q11 1 17 -2 l18 -6 7 2 q-3 14 -17 16 q-18 2 -25 -10Z" fill="#BE8B56" strokeWidth={2.8} />
      <path d={`M12 -8 Q4 -16 ${10 + Math.sin(f/4+variante)*3} -29 Q12 -21 17 -17 Q20 -9 12 -8Z`} fill="#FFD170" stroke="none" />
    </g>
    <polygon points={faixa(.033,.26,.363,.379)} fill="#CAB39A" />
    {variante%2 ? <g>
      <polygon points={faixa(.38,.82,.715,.795)} fill="#645851" />
      {[.419,.50,.58,.66,.74,.81].map(u => <polyline key={u} points={pol([[u,.718],[u-.018,.791]])} fill="none" stroke="#AE9376" strokeWidth={4*s} />)}
    </g> : <g transform={pos(...ponto(.24,1.02),s*.74)}><Jarro x={0} y={0} s={1} /><Jarro x={39} y={5} s={.7} /></g>}
    {variante%2===0 && <Jarro x={jx} y={jy+4} s={s*.87} />}
  </g>;
}

export const RuaPascoa: React.FC<{ pintar_t0?: number; pintar_t1?: number; vento?: boolean }> =
({ pintar_t0 = .12, pintar_t1 = .78, vento = false }) => {
  const f = useCurrentFrame(), t = useProgresso(pintar_t0,pintar_t1), id = React.useId();
  const casas = [[378,476,0],[379,465,1],[205,377,0],[227,378,1],[-34,204,0],[-42,226,1]];
  const rua = "M531 1000 Q422 1196 282 1342 Q152 1516 0 1654 V1920 H1080 V1674 Q872 1486 731 1281 Q611 1132 565 1000Z";
  return <Quadro>
    <Ceu hora="noite" x={628} y={430} raio={57} />
    <path d="M0 954 l171 -40 101 10 160 -84 94 20 95 -17 112 27 132 -56 215 65 v267 H0Z" fill="#6F7083" />
    <path d="M0 1010 l221 -45 94 9 142 -66 108 35 99 -16 151 16 133 -39 132 24 v181 H0Z" fill="#53576B" />
    <rect y={1009} width={W} height={H-1009} fill="#938579" />
    <Palmeira x={490} y={1012} s={.45} cor="#565863" />
    <Palmeira x={610} y={1008} s={.33} cor="#646773" />
    <path d={rua} fill="#A49685" />
    <g opacity={.22}><Reboco x={0} y={1390} w={W} h={535} n={39} seed={125} claro="#D5C0A6" escuro="#695E63" /></g>
    <path d="M38 1781 l99 -30 49 7 61 -21 M777 1661 l44 6 52 -16 113 26 M418 1431 l24 -10 17 2" fill="none" stroke="#786D69" strokeWidth={4} />
    {vento && <g clipPath={`url(#${id})`}>
      <defs><clipPath id={id}><path d={rua} /></clipPath></defs>
      {indices(8).map(i => {
        const idade = (f / 100 + i / 8) % 1, s = .12 + idade * idade * 2;
        const x = 549 + idade * (i % 2 ? -69 : 86) + 40 * idade * Math.sin(idade*8+i);
        return <g key={i} transform={pos(x,1030 + 913 * idade * idade,s)} opacity={.30 * Math.sin(idade * Math.PI)}>
          <path d="M-74 -37 Q-34 -32 5 -12 Q38 6 95 6 Q43 14 -5 -6 Q-35 -23 -74 -27Z" fill="#C1DBEA" />
          <path d="M-86 -19 Q-53 -11 -24 4 Q9 22 42 21" fill="none" stroke="#C6DDE9" strokeWidth={3} />
        </g>;
      })}
    </g>}
    {casas.map(([perto,longe,d],i) => <Casa key={i} perto={perto} longe={longe} direita={!!d} f={f} variante={i}
      pintura={limitar(t * casas.length - (casas.length - 1 - i))} />)}
  </Quadro>;
};

function Coluna({ fogo, f }: { fogo: boolean; f: number }) {
  const id = React.useId();
  const a = 15*Math.sin(f/37), b = 12*Math.sin(f/29+.8);
  // O contorno inteiro ondula, da base no horizonte até a crista.
  const pluma = `M-8 0 Q-32 -66 -18 -110 Q-43 -137 -26 -181 Q-53 -201 -34 -248
    Q-67 -281 -47 -323 Q-86 -355 -64 -399 Q-96 -426 -70 -465
    Q-104 -500 -81 -545 Q-123 -571 -96 -626 Q-134 -661 -104 -701
    Q-148 -723 -130 -765 Q-164 -808 -122 -837 Q-123 -882 ${-73+a} -891
    Q-49 -933 ${6+a} -914 Q55 -936 84 -897 Q140 -905 151 -859
    Q185 -824 153 -789 Q157 -749 118 -734 Q131 -694 98 -666
    Q115 -632 83 -600 Q105 -557 73 -527 Q99 -485 72 -460
    Q89 -428 60 -396 Q78 -363 54 -334 Q68 -298 42 -264
    Q58 -231 33 -198 Q47 -158 23 -126 Q37 -87 14 -45 L8 0Z`;
  return <g transform={pos(822,1156)}>
    <Halo id={id} x={0} y={-470} r={260} cor={fogo ? "#FFAA38" : "#FFE2A7"} op={.70} />
    {fogo ? <g>
      <path d={`M-5 0 Q-46 -97 -22 -177 Q-4 -245 -36 -329 Q-81 -425 -58 -527
        Q-49 -570 -66 -608 Q-38 -589 -34 -563 Q-24 -634 -66 -700 Q-121 -782 ${-85+a} -864
        Q-86 -798 -52 -772 Q-19 -743 -22 -687 Q3 -735 -19 -812 Q-44 -897 ${1+b} -981
        Q-6 -917 29 -868 Q53 -838 48 -777 Q71 -797 ${78+a} -851 Q115 -793 77 -721
        Q48 -662 65 -597 Q81 -619 83 -650 Q108 -592 79 -521 Q52 -454 67 -410
        Q77 -435 79 -456 Q88 -385 50 -302 Q14 -223 31 -148 Q40 -84 8 0Z`} fill="#F58A32" />
      <path d={`M0 -5 Q16 -100 -5 -175 Q-27 -248 -8 -319 Q19 -402 -19 -485
        Q-46 -554 -30 -615 Q-15 -586 -12 -569 Q3 -627 -27 -698 Q-57 -763 ${-39+a} -814
        Q-40 -766 -16 -731 Q12 -694 10 -654 Q31 -722 16 -780 Q5 -827 ${17+b} -873
        Q20 -833 37 -804 Q65 -748 38 -675 Q19 -619 43 -552 Q72 -465 40 -381
        Q11 -294 17 -230 Q42 -110 0 -5Z`} fill="#FFCA52" />
      <path d={`M4 -155 Q14 -250 1 -311 Q-15 -381 5 -434 Q26 -487 4 -535 Q-9 -573 -2 -603
        Q2 -576 14 -560 Q43 -513 26 -449 Q8 -390 17 -333 Q29 -244 4 -155Z`} fill="#FFF1A3" />
      {indices(15).map(i => {
        const t=(f/108 + i*.38197)%1;
        return <path key={i} transform={pos((i%2?1:-1)*(29+62*t)+11*Math.sin(7*t+i),-480-540*t,.48+.39*t)}
          d="M-2 5 q-7 -8 4 -22 q-1 8 2 12Z" fill="#FFD77C" opacity={Math.sin(Math.PI*t)} />;
      })}
    </g> : <g transform={`skewX(${.8*Math.sin(f/60)})`}>
      <defs><clipPath id={id+"pluma"}><path d={pluma} /></clipPath></defs>
      <path d={pluma} fill="#F2D49A" />
      <g clipPath={`url(#${id+"pluma"})`}>
        <path d={`M${18+a} -922 Q73 -903 59 -866 Q90 -846 66 -809 Q83 -780 48 -759
          Q69 -725 35 -698 Q53 -657 22 -633 Q50 -604 17 -564 Q43 -534 13 -497
          Q39 -456 9 -422 Q31 -396 10 -361 Q31 -331 9 -301 Q24 -272 6 -247
          Q26 -208 6 -181 Q18 -150 3 -118 Q18 -74 3 0 H210 V-960Z`} fill="#D7B581" />
        {indices(8).map(i => {
          const y = -100-i*104, s = .13+i*.082, oscilacao = Math.sin(f/42+i);
          return <g key={i} transform={`translate(${-8+oscilacao*12} ${y+oscilacao*8}) rotate(${i%2 ? -12 : 8}) scale(${s})`}>
            <path d="M-119 18 Q-110 -18 -74 -15 Q-58 -49 -15 -42 Q17 -68 59 -47 Q19 -56 -7 -29 Q-45 -36 -61 -7 Q-99 -13 -119 18Z" fill="#FFE7B3" />
            <path d="M16 41 Q42 20 66 23 Q85 1 115 5 Q88 9 75 32 Q45 28 16 41Z" fill="#C9A876" opacity={.68} />
          </g>;
        })}
        <path d="M-138 -801 Q-131 -846 -97 -846 Q-86 -887 -48 -879 Q-23 -907 13 -893 Q-25 -892 -36 -865 Q-79 -868 -85 -836 Q-120 -835 -138 -801Z" fill="#FFEBBE" />
      </g>
    </g>}
    <ellipse cy={2} rx={33} ry={5} fill={fogo ? "#FFC05E" : "#EACB8C"} opacity={.62} />
  </g>;
}

function Viajante({ i, fase }: { i: number; fase: number }) {
  const bicho = i % 7 === 2 || i % 9 === 4;
  const boi = i % 9 === 4;
  const cor = i % 3 ? "#51404D" : "#443649";
  const passo = Math.sin(fase), sobe = Math.abs(Math.cos(fase)) * 2;
  return <g fill={cor} stroke={cor} strokeLinejoin="round">
    <ellipse cx={-3} rx={bicho ? 36 : 17} ry={3.4} fill="#675157" stroke="none" opacity={.29} />
    {bicho ? <g transform={pos(0,-sobe*.65,boi ? 1.18 : .77)}>
      {[-25,14,-17,21].map((x,j) => <path key={j} d={`M${x} -24 l${passo * (j===1 || j===2 ? -9 : 9)} 13 l${passo * (j%2 ? 4 : -4)} 10`}
        strokeWidth={5} fill="none" />)}
      {boi ? <>
        <path d="M-37 -38 Q-34 -54 -13 -51 L13 -50 Q24 -61 32 -53 L45 -51 53 -37 47 -30 33 -31 Q30 -15 18 -17 L11 -23 Q-6 -14 -26 -21Z" />
        <path d="M34 -49 q-14 -10 -8 -21 q0 9 12 13 l5 6 M44 -50 q11 -7 13 -18 q4 15 -10 21Z" />
        <path d="M-33 -41 q-11 4 -7 23 l-5 7" fill="none" strokeWidth={4} />
      </> : <path d="M-36 -31 Q-42 -42 -29 -46 Q-28 -56 -15 -52 Q-5 -61 4 -53 Q14 -58 23 -47 Q35 -49 36 -40 L44 -32 Q43 -26 35 -27 L25 -30 Q20 -18 10 -23 Q0 -15 -11 -21 Q-24 -16 -28 -25 Q-34 -22 -36 -31Z" />}
    </g> : <g transform={`translate(0 ${-sobe}) scale(${i%6 === 3 ? .67 : 1})`}>
      {[-1,1].map(lado => <path key={lado} d={`M${lado*4} -29 l${lado * passo * 9} 14 l${lado * passo * 5} ${12 - Math.max(0,lado * Math.cos(fase))*4} l5 1`}
        strokeWidth={5} fill="none" />)}
      <path d={i%3 ? "M-7 -59 q8 -5 14 1 l4 19 7 16 q-16 5 -31 -1Z" : "M-7 -59 q10 -5 15 2 l3 36 7 10 q-16 4 -33 0Z"} />
      <path d="M-6 -61 q-8 -8 -3 -16 q9 -11 18 -2 l3 8 3 4 -4 1 -2 7Z" />
      {i%3 === 0 && <path d="M-9 -77 q8 -10 16 0 l1 8 -2 15 -19 5Z" />}
      {i%4 !== 3 && <path d="M-10 -57 q-14 -6 -20 5 q-11 21 9 26 l15 -2Z" />}
      <path d={`M4 -53 l${5 + passo * 4} 13 9 -5`} fill="none" strokeWidth={5} />
      {i % 8 === 0 && <path d="M17 -53 l5 53" fill="none" strokeWidth={3} />}
    </g>}
  </g>;
}
function Cortejo({ f }: { f: number }) {
  // Projeção contínua: o passo encolhe junto com a figura que se afasta.
  const pessoas = indices(44).map(i => ({ i, dist: ((i + f / 22) % 44) / 44 }))
    .sort((a,b) => b.dist - a.dist);
  return <g>{pessoas.map(({i,dist}) => {
    const prof = Math.exp(-3.65 * dist), s = .16 + 2.06 * prof;
    const x = 854 - 1125 * prof, y = 1138 + 482 * prof + Math.sin(dist*9)*22*prof;
    return <g key={i} transform={pos(x,y,s)} opacity={limitar((1-dist)*15)}>
      <Viajante i={i} fase={f / 6 + i*1.9} /></g>;
  })}</g>;
}
export const Deserto: React.FC<{ hora?: string; fogo?: boolean; povo?: boolean }> =
({ fogo = false, hora = fogo ? "noite" : "dia", povo = false }) => {
  const f = useCurrentFrame(), noite = hora === "noite";
  return <Quadro>
    <Ceu hora={hora} x={252} y={noite ? 389 : 782} raio={noite ? 46 : 85} />
    <path d="M-9 1001 Q142 895 271 924 Q397 951 525 895 Q662 817 764 861 Q905 937 1090 831 V1450 H-9Z" fill={noite ? "#686B83" : "#D4AF88"} />
    <path d="M0 1051 Q199 918 350 973 Q489 1029 632 974 Q833 864 1080 954 V1490 H0Z" fill={noite ? "#827D8A" : "#E4BB83"} />
    <path d="M0 1125 Q241 1138 449 1024 Q592 948 718 986 Q553 992 450 1080 Q289 1191 0 1194Z" fill={noite ? "#605E78" : "#BE926F"} />
    <path d="M0 1258 Q272 1146 504 1175 Q674 1198 887 1077 Q1004 1011 1080 1032 V1920 H0Z" fill={noite ? "#A08E88" : "#E6C293"} />
    <path d="M0 1258 Q248 1158 433 1173 Q231 1191 0 1323Z M799 1142 Q896 1081 972 1058 Q913 1088 883 1122Z" fill={noite ? "#BBB0A0" : "#F8D9A3"} />
    <path d="M0 1508 Q260 1398 487 1421 Q710 1443 1080 1239 V1920 H0Z" fill={noite ? "#A58D80" : "#D9AF7B"} />
    <path d="M0 1548 Q162 1486 283 1464 Q128 1470 0 1512Z M671 1411 Q869 1360 1080 1243 V1267 Q877 1383 671 1411Z" fill={noite ? "#C3A795" : "#F6D59F"} />
    <g opacity={.22}><Reboco x={0} y={1505} w={W} h={415} n={38} seed={622} claro="#F5DCAC" escuro="#9A775B" /></g>
    <g fill="none" stroke={noite ? "#796E73" : "#B99469"} strokeWidth={4}>
      <path d="M62 1670 q81 -19 158 -9 m-146 21 65 -7 M844 1596 q94 -32 183 -42 m-77 25 51 -11 M505 1804 q66 -14 126 -11" />
    </g>
    {[[55,1800,.76],[998,1680,.66],[1021,1684,.31]].map(([x,y,s]) => <Pedra key={x} x={x} y={y} s={s} />)}
    {noite && <rect width={W} height={H} fill="#262C4E" opacity={.19} />}
    <Coluna fogo={fogo} f={f} />
    {povo && <Cortejo f={f} />}
  </Quadro>;
};

const corpoBezerro = "M-115 -135 Q-113 -168 -85 -179 Q-63 -200 -39 -193 Q-24 -187 -9 -185 L48 -187 Q87 -192 108 -172 Q127 -151 115 -117 L105 -92 108 -36 115 -10 108 -3 86 -3 85 -13 83 -43 72 -83 Q63 -95 63 -110 Q30 -99 -1 -106 L-29 -114 -39 -84 -37 -35 -31 -9 -37 -3 -60 -3 -62 -16 -63 -63 -67 -89 Q-95 -97 -104 -119Z";
function Estatua({ f }: { f: number }) {
  const id = React.useId();
  const cabeca = "M-102 -179 Q-120 -191 -136 -181 L-151 -159 -176 -146 Q-184 -136 -171 -127 L-151 -123 -129 -132 -115 -130 Q-98 -123 -90 -140Z";
  return <g stroke={CT} strokeWidth={5}>
    <defs><clipPath id={id}><path d={corpoBezerro} /><path d={cabeca} /></clipPath></defs>
    <path d="M81 -176 Q114 -186 125 -158 Q134 -127 125 -103 Q119 -88 131 -74 Q117 -75 113 -88 Q108 -98 114 -115 Q122 -148 108 -158Z" fill="#B7792F" />
    <path d="M65 -128 Q93 -124 88 -103 L75 -78 69 -35 75 -13 68 -8 49 -9 48 -21 50 -75 45 -95Z M-44 -125 L-33 -106 -15 -79 -14 -35 -6 -15 -12 -9 -31 -10 -36 -27 -40 -69 -57 -91Z" fill="#BD8032" />
    <path d={corpoBezerro} fill="#E6AC43" />
    <path d="M-110 -145 Q-90 -169 -76 -169 Q-58 -191 -37 -187 Q-18 -180 -6 -179 L51 -181 Q73 -184 87 -175 L66 -169 2 -169 -24 -172 -45 -159 -59 -133 -69 -140 -84 -117 -99 -125Z" fill="#FFDF7D" stroke="none" />
    <path d="M-81 -108 Q-60 -100 -54 -116 Q-45 -135 -37 -133 Q-44 -109 -34 -111 Q-8 -113 6 -117 Q48 -113 60 -132 Q60 -104 79 -100 L91 -69 91 -16 105 -11 103 -5 89 -5 81 -54 72 -83 Q65 -92 62 -108 Q30 -98 -1 -106 L-29 -114 -39 -84 -37 -34 -31 -9 -37 -3 -59 -4 -63 -64 -68 -90Z" fill="#C78C32" stroke="none" />
    <path d={cabeca} fill="#F0BA50" />
    <path d="M-166 -144 l23 -12 13 -21 19 1 -17 8 -9 20 -24 11Z" fill="#FFE799" stroke="none" />
    <path d="M-175 -143 q9 -5 17 2 l7 13 -17 -1 q-11 -5 -7 -14Z" fill="#D79838" stroke="#A66C31" strokeWidth={2.4} />
    <path d="M-115 -171 Q-100 -186 -81 -180 Q-85 -163 -104 -159Z" fill="#F4C35E" />
    <path d="M-109 -168 l18 -8 -12 10Z" fill="#A36B32" stroke="none" />
    <path d="M-138 -179 Q-152 -196 -141 -214 Q-141 -194 -127 -188Z" fill="#E8AD48" />
    <path d="M-123 -180 Q-120 -193 -127 -205 Q-113 -200 -109 -187 Q-106 -177 -118 -173Z" fill="#FFDA76" />
    <path d="M-147 -156 q5 -7 12 -4" fill="none" stroke="#503A30" strokeWidth={3} />
    <circle cx={-139} cy={-156} r={3} fill="#553D2D" stroke="none" />
    <circle cx={-168} cy={-138} r={2.5} fill="#6F4A2F" stroke="none" />
    <path d="M-55 -16 l15 -1 m129 1 15 -1" stroke="#80592F" strokeWidth={3} />
    <g clipPath={`url(#${id})`} stroke="none" fill="#FFEDAD" opacity={.54}>
      <g transform={pos(-196 + ((f + 5) % 112) * 3.7,0)}>
        <path d="M-46 -217 h15 l-72 231 h-22Z M-24 -217 h5 l-72 231 h-9Z" />
      </g>
    </g>
    <path d="M-34 -173 q19 6 38 4 m9 0 25 -1" fill="none" stroke="#FFF1B5" strokeWidth={4} />
  </g>;
}
function Altar() {
  return <g transform={pos(665,1420,.95)} stroke={CT} strokeWidth={5}>
    <path d="M-112 -49 l16 -14 64 5 5 54 -77 1 -10 -9Z" fill="#978778" />
    <path d="M-31 -56 l64 -6 12 11 -5 48 -70 -1Z" fill="#A89A86" />
    <path d="M40 -54 l57 -8 18 12 -6 42 -69 6Z" fill="#8F837A" />
    <path d="M-99 -88 l24 -19 66 3 5 47 -89 2Z" fill="#C2B19B" />
    <path d="M-3 -102 l48 -9 46 6 10 45 -100 5Z" fill="#AD9F8F" />
    <path d="M-89 -92 l19 -9 37 1 M12 -95 l33 -9 26 2" fill="none" stroke="#DECCAE" />
  </g>;
}

export const Bezerro: React.FC<{ danca?: boolean; altar?: boolean }> = ({ danca = false, altar = false }) => {
  const f = useCurrentFrame(), id = React.useId();
  return <Quadro>
    <Ceu hora="por" x={207} y={773} raio={63} />
    <path d="M0 943 l141 -84 97 21 121 -104 77 27 97 -104 60 36 137 -98 96 117 91 -35 163 109 v544 H0Z" fill="#967D85" />
    <path d="M479 796 l55 -89 53 34 -43 -12Z M611 757 l119 -112 70 91 -66 -59 -31 42 -18 -2Z" fill="#BE9690" />
    <path d="M0 1050 l137 -99 156 18 124 -75 87 -2 147 -86 103 45 100 -29 226 126 v460 H0Z" fill="#A6867D" />
    <path d="M0 1132 Q216 1061 423 1077 T815 1036 L1080 1001 V1920 H0Z" fill="#B4997C" />
    {[[15,1133,.61],[172,1104,.49],[263,1117,.42],[925,1057,.38],[1037,1070,.51],[10,1258,1.08],[1007,1219,.87]].map(([x,y,s]) =>
      <Tenda key={x} x={x} y={y} s={s} escura />)}
    <Terreno />
    <rect width={W} height={H} fill="#42364E" opacity={.18} />
    <g transform={pos(692,1205,1.39)}>
      <Halo id={id} x={-17} y={-143} r={240} cor="#FFCB62" op={.44} />
      <ellipse cy={12} rx={172} ry={18} fill="#695E5E" opacity={.36} />
      <path d="M-161 -85 l46 -26 216 -2 48 24 -29 18 -247 7Z" fill="#C7BFB0" stroke={CT} strokeWidth={5} />
      <path d="M-161 -85 l35 17 245 -5 30 -16 -9 89 -37 15 -225 5 -32 -18Z" fill="#989393" stroke={CT} strokeWidth={5} />
      <path d="M-160 -79 l35 16 1 77 -28 -15Z M119 -68 l28 -15 -9 81 -31 12Z" fill="#716B72" />
      <path d="M-115 -56 l98 -3 m68 22 21 -3 6 -19 14 -9 M-93 1 l23 -13 24 1" stroke="#756E72" strokeWidth={3} fill="none" />
      <g transform="translate(5 -93)"><Estatua f={f} /></g>
    </g>
    <g transform={pos(861,1262,1.19)} strokeLinecap="round">
      {[[0,0,-18],[-22,2,32],[14,10,-8],[-10,-8,19],[-30,12,-12]].map(([x,y,a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
        <ellipse rx={14} ry={8} fill="none" stroke="#6F4D35" strokeWidth={7} />
        <ellipse rx={14} ry={8} fill="none" stroke="#F4C55A" strokeWidth={3.8} />
        <path d="M-10 -4 q4 -4 10 -3" fill="none" stroke="#FFF0A6" strokeWidth={2.5} />
      </g>)}
    </g>
    {danca && <g transform={pos(450,1371,1.73)}><Dancarinos f={f} frente={false} raio={206} /></g>}
    {altar && <Altar />}
    <g transform={pos(316,1435,1.17)}><Fogueira f={f} /></g>
    {danca && <g transform={pos(470,1416,1.73)}><Dancarinos f={f} frente raio={209} /></g>}
  </Quadro>;
};

const contornoTabua = "M-48 -5 L-48 -91 Q-48 -133 -4 -137 Q42 -139 47 -99 L49 -10 44 0 -41 0Z";
const gravuras = [
  "M-31 -91 l8 -2 4 4 9 -3 m8 -1 5 3 9 -4 8 2",
  "M-31 -74 l6 2 9 -4 5 3 m8 -1 5 -2 6 4 11 -3",
  "M-30 -56 l10 -2 5 4 8 -4 m10 1 7 2 7 -4 8 1",
  "M-29 -38 l7 1 5 -4 10 2 m9 0 6 -2 11 2",
  "M-28 -21 l6 -2 6 3 8 -2 m8 -1 8 3 10 -3",
];
function Tabua({ escrita = 1 }: { escrita?: number }) {
  return <g>
    <path d={contornoTabua} transform="translate(1 5)" fill="#77797A" stroke={CT} strokeWidth={4.5} />
    <path d={contornoTabua} fill="#B8B8B0" stroke={CT} strokeWidth={4} />
    <path d="M-42 -12 l-1 -77 q0 -37 36 -41 m17 -1 13 4" fill="none" stroke="#E0DDD0" strokeWidth={4} />
    <path d="M22 -122 q17 7 18 35 l3 75 -11 5 3 -79Z" fill="#A3A49E" />
    {gravuras.map((d,i) => {
      const t = limitar(escrita * gravuras.length - i);
      if (t === 0) return null;
      const traco = `${t} 2`;
      return <g key={i} fill="none">
        <path d={d} transform="translate(0 1.7)" stroke="#DEDBCD" strokeWidth={2.8} pathLength={1} strokeDasharray={traco} />
        <path d={d} stroke="#6F716E" strokeWidth={3.3} pathLength={1} strokeDasharray={traco} />
        {t < 1 && <g>
          <path d={d} stroke="#FFF1AD" strokeWidth={4.2} pathLength={1} strokeDasharray={`${Math.min(t,.27)} 2`} strokeDashoffset={-Math.max(0,t-.27)} />
          <ellipse cx={-31+58*t} cy={[-91,-74,-56,-38,-21][i]} rx={4.2} ry={4} fill="#FFF2B5" />
        </g>}
      </g>;
    })}
  </g>;
}

// As quatro faces recompõem o contorno de uma tábua no quadro do impacto.
// cx/cy são os centros de rotação de cada fragmento, no desenho original.
const fraturas = [
  { cx: -24, cy: -98, d: "M-48 -91 Q-48 -133 -4 -137 L2 -106 -9 -94 4 -74 -14 -63 -30 -72 -48 -60Z" },
  { cx: 24, cy: -96, d: "M-4 -137 Q42 -139 47 -99 L48 -69 29 -63 21 -71 4 -74 -9 -94 2 -106Z" },
  { cx: -23, cy: -34, d: "M-48 -60 L-30 -72 -14 -63 4 -74 11 -52 -1 -37 6 -24 -4 0 -41 0 -48 -5Z" },
  { cx: 26, cy: -33, d: "M4 -74 L21 -71 29 -63 48 -69 49 -10 44 0 -4 0 6 -24 -1 -37 11 -52Z" },
];
function Fragmentos({ t }: { t: number }) {
  const id = React.useId();
  return <g>{[-1,1].map((lado,k) => fraturas.map(({d,cx,cy},j) => {
    const i = k * 4 + j;
    const voo = limitar(t / (.59 + (i * 3 % 8)*.041));
    const salto = 4*voo*(1-voo)*(37 + (i*19%75));
    // Um segundo salto curto amortece antes de a pedra assentar.
    const quique = limitar((t - (.59 + (i*3%8)*.041)) / .12);
    const avanco = 1 - (1-t)**2;
    const xInicial = lado*53 + cx;
    const xFinal = [-185,-103,-154,-60,45,129,92,206][i];
    const x = xInicial + (xFinal-xInicial)*avanco;
    const yFinal = [-7,-24,33,26,-18,-24,35,18][i];
    const y = cy + (yFinal-cy)*avanco - salto - 32*quique*(1-quique);
    const rot = avanco*(lado*27 + (j%2 ? 1 : -1)*(22 + j*17));
    return <g key={i}>
      <ellipse cx={x} cy={yFinal+12} rx={22+t*10} ry={5} fill="#665550" opacity={.18*voo} />
      <g transform={`translate(${x} ${y}) scale(1 ${1-.52*avanco}) rotate(${rot}) translate(${-cx} ${-cy})`}>
        <defs><clipPath id={id+i}><path d={d} /></clipPath></defs>
        <path d={d} transform="translate(1 4)" fill="#78797B" stroke={CT} strokeWidth={3.8} />
        <path d={d} fill={j%2 ? "#B8B8B0" : "#C6C5B8"} stroke={CT} strokeWidth={3.4} />
        <g clipPath={`url(#${id+i})`} fill="none" stroke="#797971" strokeWidth={2.8}>
          {gravuras.map(linha => <path key={linha} d={linha} />)}
        </g>
      </g>
    </g>;
  }))}</g>;
}

export const TopoSinai: React.FC<{
  tabuas?: boolean; escrita_t0?: number; escrita_t1?: number; quebradas?: boolean;
}> = ({ tabuas = false, escrita_t0 = .12, escrita_t1 = .85, quebradas = false }) => {
  const f = useCurrentFrame(), id = React.useId(), escrita = useProgresso(escrita_t0, escrita_t1);
  return <Quadro>
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#777D90" /><stop offset=".58" stopColor="#BEC1BF" />
      <stop offset="1" stopColor="#E8D7B8" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {[[145,83,1.98],[692,-17,1.6],[1126,192,1.55],[-97,505,1.49],[1163,655,1.65],[-156,859,1.65],[770,956,1.85],[212,999,1.67]].map(([x,y,s],i) =>
      <g key={x} transform={pos(x+Math.sin(f/100+i)*22,y,s)} opacity={i<3 ? .75 : .55}>
        <Nuvem cor={i<3 ? "#9B9FAA" : "#D6D4C7"} sombra={i<3 ? "#858C9B" : "#B2B5B7"} /></g>)}
    <path d="M0 1337 l171 -91 135 15 123 -82 171 34 168 -78 120 40 192 -61 v806 H0Z" fill="#8B7974" />
    <path d="M0 1461 l159 -62 152 -18 145 -71 138 17 217 -80 100 22 169 -22 v673 H0Z" fill="#B4957F" stroke={CT} strokeWidth={6} />
    <path d="M0 1464 l161 -59 156 -20 135 -68 139 20 -132 6 -95 51 -169 31 -112 45Z" fill="#D2B39A" />
    <g opacity={.28}><Reboco x={0} y={1488} w={W} h={446} n={28} seed={668} claro="#DEC5A6" escuro="#916E60" /></g>
    <g fill="none" stroke="#77635F" strokeWidth={5}>
      <path d="M0 1628 l114 -23 55 -40 74 -8 m-129 48 64 8 42 -6 M776 1721 l47 -30 84 -6 69 -37 104 -14 m-177 54 40 17 57 2 M285 1919 l48 -46 65 -22 29 -25" />
    </g>
    <path d="M389 1310 q64 35 228 31 q242 -1 356 -62 l15 15 q-146 81 -379 76 q-151 -3 -220 -37Z" fill="#77665F" opacity={.35} />
    <path d="M376 1282 l39 -82 97 -80 159 -27 165 12 106 47 48 79 -31 59 -172 37 -229 12 -150 -19Z" fill="#A39083" stroke={CT} strokeWidth={7} />
    <path d="M376 1282 l39 -82 97 -80 159 -27 165 12 106 47 -61 60 -192 52 -197 25Z" fill="#DECAAD" stroke={CT} strokeWidth={5} />
    <path d="M392 1274 l43 -64 99 -75 148 -24 -130 39 -81 65 -36 54Z" fill="#EFDBC0" />
    <path d="M505 1297 l169 -21 61 -16 -38 27 -147 24Z M892 1233 l56 -44 23 30 -23 35 -82 25Z" fill="#796A65" />
    <path d="M567 0 h104 l222 1197 q-124 75 -370 46Z" fill="#FFF0B5" opacity={.22} />
    <path d="M601 0 h35 l137 1199 q-73 31 -164 34Z" fill="#FFE7A0" opacity={.24} />
    <Halo x={693} y={1179} r={249} cor="#FFE49B" id={id+"luz"} op={.82} />
    {indices(28).map(i => {
      const t = (f/220 + i*.38197) % 1;
      return <circle key={i} cx={625 + 60*t + (i*31%165-82)*(.36+t) + 7*Math.sin(i+t*8)}
        cy={130 + t*1080} r={1.7 + i%3} fill="#FFF1B4" opacity={.85*Math.sin(Math.PI*t)} />;
    })}
    {quebradas ? <g transform={pos(728,1514,1.22)}><Fragmentos t={1} /></g> :
      tabuas && <g transform="matrix(1.29 -.12 -.41 .65 660 1237)">
        <g transform="translate(-55 0) rotate(-5)"><Tabua escrita={limitar(escrita*2)} /></g>
        <g transform="translate(57 -4) rotate(7)"><Tabua escrita={limitar(escrita*2-1)} /></g>
      </g>}
    <Pedra x={53} y={1514} s={.75} /><Pedra x={1015} y={1786} s={1.03} />
  </Quadro>;
};

// Sobreposição SVG transparente. (x,y) é o ponto de impacto e esc multiplica pixels.
// Entrada nos 12 frames anteriores a t0. dur é o número de frames desde a colisão
// até o repouso. Os oito fragmentos permanecem visíveis depois de t0 + dur.
export const TabuasQuebrando: React.FC<{ x: number; y: number; esc: number; t0: number; dur: number }> =
({ x, y, esc, t0, dur }) => {
  const f = useCurrentFrame(), idade = f - t0;
  if (idade < -12) return null;
  const t = limitar(idade / Math.max(1,dur)), queda = limitar(1 + idade/12);
  return <Quadro><g transform={pos(x,y,esc)}>
    {idade < 0 ? <g transform={`translate(${-94*(1-queda)} ${-283*(1-queda*queda)}) rotate(${-25*(1-queda)})`}>
      <g transform="translate(-53 0)"><Tabua /></g><g transform="translate(53 0)"><Tabua /></g>
    </g> : <>
      <Fragmentos t={t} />
      {t < .87 && indices(11).map(i => {
        const a = limitar(t/(.46+(i%4)*.09)), dx = (i%2 ? 1 : -1)*(74+i*11);
        return <path key={i} transform={`translate(${dx*a} ${-3-4*a*(1-a)*(60+i%6*16)}) rotate(${(i+3)*29*a})`}
          d="M-4 -5 l8 4 -2 5 -6 -1Z" fill="#CECCC1" stroke="#655953" strokeWidth={1.5} opacity={1-a} />;
      })}
      {t < .9 && indices(10).map(i => {
        const a = limitar(t/.9), lado = i%2 ? 1 : -1;
        return <ellipse key={i} cx={lado*(22+(31+i*14)*a)} cy={-4-(27+i%4*15)*a}
          rx={10+39*a} ry={8+(13+i%3*5)*a} fill={i%3 ? "#D9B183" : "#EDD0A0"}
          opacity={.57*Math.sin(Math.PI*a)*(1-.35*a)} />;
      })}
    </>}
  </g></Quadro>;
};
