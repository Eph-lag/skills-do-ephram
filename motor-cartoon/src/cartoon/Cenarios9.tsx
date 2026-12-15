// Gênesis 6–9. A soleira, o fim da rampa e o percurso dos pares usam o mesmo piso.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const limitar = (t: number) => Math.max(0, Math.min(1, t));
const suave = (t: number) => t * t * (3 - 2 * t);
const ceus = {
  dia:   { alto: "#75BCD1", baixo: "#F8E4B1", luz: "#FFF3C0", serra: "#A9B397", y: 300 },
  tarde: { alto: "#A7B9C7", baixo: "#F5C18C", luz: "#FFE6A1", serra: "#B49D88", y: 476 },
  por:   { alto: "#927A9B", baixo: "#F5AE7F", luz: "#FFD28F", serra: "#AB8584", y: 604 },
  noite: { alto: "#222841", baixo: "#747A92", luz: "#FFF0CE", serra: "#646B7B", y: 310 },
  chuva: { alto: "#343C54", baixo: "#A0B0B8", luz: "#DAE3DC", serra: "#78848C", y: 592 },
};
const espectro = ["#DC635C", "#ED9858", "#F5D667", "#87B878", "#5AAAC0", "#657CB5", "#997EB0"];
const casco = "M26 966 Q388 1047 752 1004 Q942 981 1052 906 Q1044 1151 971 1290 Q899 1426 713 1443 Q472 1463 247 1406 Q95 1357 26 966Z";

const Terra = ({ serra }: { serra: string }) => <>
  <path d="M0 960 Q78 924 172 838 L250 875 L416 737 L523 816 L635 782 L812 895 L925 825 L1080 895 V1410 H0Z" fill={serra} />
  <path d="M0 1094 Q168 1011 330 1039 T691 991 Q895 909 1080 1001 V1490 H0Z" fill="#B5AC78" />
  <path d="M0 1292 Q227 1203 483 1271 T1080 1218 V1920 H0Z" fill="#BAA261" />
  <path d="M0 1468 Q203 1391 485 1433 Q762 1458 1080 1338 V1920 H0Z" fill="#D4AD79" />
  <path d="M0 1553 Q187 1534 290 1507 T616 1472 Q350 1514 199 1571 Q105 1605 0 1594Z" fill="#EAC592" />
  <Reboco x={0} y={1573} w={W} h={332} n={22} seed={91} claro="#E8C491" escuro="#A78660" />
  {[[67, 1452], [474, 1644], [905, 1491], [992, 1512], [127, 1756]].map(([x, y]) =>
    <path key={x} transform={`translate(${x} ${y})`} d="M-22 2 Q-14 -7 -6 -1 Q-11 -13 -10 -21 Q1 -17 4 -4 Q9 -16 21 -16 L11 2Z" fill="#88894F" />)}
</>;

type AguaBaixa = boolean | "seco";

const Monte = ({ frame, serra, aguaBaixa }: { frame: number; serra: string; aguaBaixa?: AguaBaixa }) => {
  const nivel = aguaBaixa ? 1500 : 1235 + 265 * suave(limitar(frame / 140));
  const escalaFolhas = aguaBaixa ? 1 : 0.7 + 0.3 * limitar(frame / 100);
  return <>
    <path d="M0 964 L177 720 L260 781 L389 657 L587 904 L733 794 L906 606 L1080 798 V1920 H0Z" fill={serra} />
    <path d="M784 740 L906 606 L1008 719 L944 679 L922 693 L894 655 L862 702 L855 684Z M327 723 L389 657 L460 750 L405 704 L383 711 L379 689Z" fill="#EEE2C8" />
    <path d="M0 998 L130 919 L403 1198 L639 1078 L836 1147 L1080 919 V1920 H0Z" fill="#828B88" />
    <path d="M0 1100 L181 1212 L306 1204 L519 1378 L801 1213 L947 1235 L1080 1135 V1920 H0Z" fill="#A99883" />
    {aguaBaixa !== "seco" && <g transform={`translate(0 ${nivel})`}>
      <path d="M0 0 Q233 -8 486 0 T1080 -3 V700 H0Z" fill="#8DAEB2" />
      <path d="M12 49 h180 m634 -19 h189 M-13 102 h94 m866 -16 h126" stroke="#CBD8CB" strokeWidth={6} strokeLinecap="round" />
    </g>}
    <path d="M-25 1597 L149 1490 L252 1457 L344 1411 L561 1416 L743 1384 L884 1438 L980 1485 L1100 1553 V1940 H-25Z" fill="#A87E65" stroke={CT} strokeWidth={7} />
    <path d="M-10 1600 L149 1494 L250 1462 L344 1417 L566 1424 L741 1390 L871 1438 L769 1430 L697 1461 L531 1466 L476 1495 L307 1489 L236 1526 L149 1531Z" fill="#D2B091" />
    <path d="M204 1598 l80 -55 112 -17 -63 35 -46 -2Z M795 1514 l80 -33 69 14 -91 4Z M612 1694 l103 -49 64 8 -92 14Z" fill="#815F54" />
    {[[95, 1587], [847, 1486], [741, 1565], [274, 1527]].map(([x, y], i) =>
      <g key={x} transform={`translate(${x} ${y}) scale(${escalaFolhas})`} stroke="#4D5943" strokeWidth={3}>
        <path d="M0 1 Q-5 -19 -19 -20 Q-19 -4 0 -3 Q0 -23 18 -29 Q20 -10 2 -5Z" fill={i % 2 ? "#78945D" : "#A1AE70"} />
      </g>)}
  </>;
};

// Cada onda é um motivo periódico. A espuma acompanha a crista inclusive na volta do laço.
const Ondas = ({ frame, y, periodo, altura, cor, velocidade }: {
  frame: number; y: number; periodo: number; altura: number; cor: string; velocidade: number;
}) => {
  const curva = `c${periodo * 0.22} 0 ${periodo * 0.30} ${altura} ${periodo / 2} ${altura} s${periodo * 0.30} ${-altura} ${periodo / 2} ${-altura}`;
  const n = Math.ceil(W / periodo) + 3;
  return <g transform={`translate(${(frame * velocidade) % periodo - periodo} ${y})`}>
    <path d={`M0 0 ${Array(n).fill(curva).join(" ")} v${H - y + altura} H0Z`} fill={cor} stroke="#394E5B" strokeWidth={5} />
    {Array.from({ length: n }, (_, i) => <path key={i} transform={`translate(${i * periodo} 0)`} d={`M-26 11 Q1 1 32 12 m9 4 13 4`} fill="none" stroke="#D2DFDB" strokeWidth={5} strokeLinecap="round" />)}
  </g>;
};

const Cavername = () => <g stroke={CT} strokeLinejoin="round">
  {/* As duas bordas abertas deixam o céu e a serra visíveis entre as costelas. */}
  <g fill="#AD7D4D" strokeWidth={5}>
    <path d="M629 1015 L634 857 H646 L644 1015Z M736 1014 L737 854 H749 L750 1012Z" />
    <path d="M625 855 L755 851 V865 L625 870Z M625 945 L754 941 V954 L625 959Z" />
  </g>
  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const x = 78 + 108 * i, curva = Math.sin(i * Math.PI / 8);
    const topo = 928 + 74 * curva, pe = 1308 + 123 * curva;
    return <g key={i}>
      <path d={`M${x + 46} ${topo - 51} l21 -5 Q${x + 102} ${topo + 139} ${x + 57} ${pe} l-23 1 Q${x + 79} ${topo + 146} ${x + 46} ${topo - 51}Z`} fill="#6E4526" strokeWidth={5} />
      <path d={`M${x - 16} ${topo} l24 1 Q${x + 4} ${pe - 136} ${x + 58} ${pe} l-25 1 Q${x - 12} ${pe - 119} ${x - 16} ${topo}Z`} fill="#A77648" strokeWidth={6} />
    </g>;
  })}
  <path d="M103 1278 Q355 1444 752 1399 Q923 1380 1000 1240 L986 1288 Q923 1422 747 1438 Q350 1482 115 1316Z" fill="#6E4526" strokeWidth={7} />
  <path d="M59 1038 Q309 1112 630 1100 L629 1128 Q284 1134 66 1070Z M71 1091 Q237 1144 441 1150 L442 1179 Q217 1172 78 1126Z" fill="#8A5A32" strokeWidth={6} />
  <g fill="#BB8B59" strokeWidth={5}>
    {[159, 318, 475].map(x => <path key={x} d={`M${x} 1173 h16 l-5 316 h-17Z`} />)}
    <path d="M162 1464 l151 -244 11 7 -150 247Z M322 1228 l141 235 12 -7 -140 -235Z" />
    <path d="M125 1195 H509 V1217 H125Z" fill="#D2A16A" />
    {[161, 322, 478].map(x => <path key={x} d={`M${x - 4} 1201 l21 9 m-21 -3 21 9`} stroke="#654A38" strokeWidth={3} />)}
  </g>
  {[0, 1, 2].map(i => <g key={i} transform={`translate(${636 + (i % 2) * 18} ${1511 - 19 * i})`} strokeWidth={5}>
    <path d="M0 0 l218 -20 31 7 -218 23Z" fill="#D2A16B" />
    <path d="M0 0 l31 10 218 -23 v14 L31 24 0 15Z" fill="#8A5A32" />
  </g>)}
</g>;

const CascoPronto = ({ id }: { id: string }) => <g stroke={CT} strokeLinejoin="round">
  <path d="M121 991 V876 L247 819 L893 804 L970 852 V991 Q674 1068 121 991Z" fill="#B58655" strokeWidth={8} />
  <path d="M122 974 V877 L243 830 V993Z" fill="#8A5A32" strokeWidth={5} />
  <path d="M248 870 L949 849 M248 920 L949 895 M249 963 L944 940" stroke="#815C3D" strokeWidth={4} />
  <path d="M85 883 L204 775 L854 744 L990 839 L974 857 L242 878 L105 904Z" fill="#6E4526" strokeWidth={8} />
  <path d="M204 775 L854 744 L972 836 L245 858Z" fill="#AC7748" strokeWidth={5} />
  {[295, 415, 535, 655, 775].map((x, i) => <path key={x} d={`M${x} ${773 - i * 6} l62 72`} stroke="#785034" strokeWidth={5} />)}
  <path d="M202 777 L853 747" fill="none" stroke="#D7A36B" strokeWidth={6} />
  <path d="M636 947 V865 L744 861 V944Z" fill="#44343A" strokeWidth={8} />
  <path d="M646 932 V875 L733 872" fill="none" stroke="#765A47" strokeWidth={6} />
  <path d="M625 946 L752 942 L751 955 L625 959Z" fill="#D4A36C" strokeWidth={5} />
  <path d={casco} fill="#8A5A32" strokeWidth={10} />
  <g clipPath={`url(#${id}-casco)`}>
    <path d="M-30 1050 Q2 1334 365 1381 Q839 1472 1090 1085 V1470 H-30Z" fill="#6E4526" stroke="none" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(0 ${i * 63})`}>
      <path d="M4 965 Q427 1136 841 1036 Q990 1000 1084 912" fill="none" stroke="#523A2E" strokeWidth={5} />
      <path d="M99 1003 Q189 1042 274 1053 M574 1073 Q664 1072 739 1060" fill="none" stroke="#BB8655" strokeWidth={4} strokeLinecap="round" />
      {[204, 549, 860].map((x, j) => {
        const dx = i % 2 * 82, y = [1036, 1072, 1030][j] + (i % 2 ? [16, -2, -25][j] : 0);
        return <g key={x} transform={`translate(${x + dx} ${y})`}>
          <path d="M0 0 l5 60" stroke="#60432F" strokeWidth={4} />
          <circle cx={-9} cy={15} r={3} fill="#48362D" stroke="none" />
        </g>;
      })}
    </g>)}
    <path d="M29 967 Q415 1060 766 1010 Q938 990 1053 906 l-4 32 Q943 1022 773 1039 Q409 1093 30 994Z" fill="#CA9860" strokeWidth={6} />
  </g>
  <path d={casco} fill="none" strokeWidth={9} />
  <path d="M323 1312 V1092 Q323 1070 347 1069 L477 1068 Q501 1068 501 1091 V1312Z" fill="#513D36" strokeWidth={9} />
  <path d="M336 1305 V1094 Q336 1083 350 1083 H476 Q488 1083 488 1094 V1305Z" fill="#302833" stroke="none" />
</g>;

const Porta = ({ t }: { t: number }) => t > 0 ? <g transform={`translate(501 0) scale(${t} 1)`} stroke={CT} strokeWidth={5}>
  <path d="M0 1312 H-178 V1092 Q-178 1070 -154 1069 H-24 Q0 1068 0 1092Z" fill="#AD7A48" />
  <path d="M-135 1073 V1309 M-90 1072 V1309 M-45 1072 V1309" stroke="#735036" strokeWidth={4} />
  <path d="M-168 1270 l151 -129 v18 l-151 129Z" fill="#CE9B61" />
  {[-1, 1].map(k => <g key={k} transform={`translate(0 ${1184 + k * 78})`}>
    <path d="M1 -7 H-57 l-11 7 11 7 H1Z" fill="#5B5350" />
    <circle cx={-47} cy={0} r={3} fill="#C5AB85" stroke="none" />
  </g>)}
</g> : null;

const Rampa = () => <g stroke={CT} strokeWidth={6} strokeLinejoin="round">
  <path d="M324 1311 H501 L339 1561 L179 1570Z" fill="#C59661" />
  <path d="M179 1570 L339 1561 L501 1311 V1325 L342 1576 L179 1585Z" fill="#765038" />
  {[1, 2, 3, 4, 5, 6].map(i => {
    const t = i / 7;
    return <path key={i} d={`M${328 - 145 * t} ${1312 + 259 * t} l${165 - 16 * t} ${-9 * t}`} stroke="#7D583B" strokeWidth={6} />;
  })}
</g>;

const especies = ["girafa", "elefante", "leao", "ovelha", "camelo", "ave"] as const;
type Especie = typeof especies[number];
const pelagem = { girafa: "#E9B65E", elefante: "#9BACBA", leao: "#DCAA59", ovelha: "#F3E6CF", camelo: "#C59661", ave: "#75A49B" };

// Desenhos de perfil, ancorados entre os pés. Cada perna gira no quadril.
const Animal = ({ especie, passo }: { especie: Especie; passo: number }) => {
  const ave = especie === "ave", elefante = especie === "elefante";
  const alto = especie === "girafa" || especie === "camelo";
  const quadril = ave ? -19 : alto ? -55 : elefante ? -44 : -28;
  const cabeca = { girafa: [41, -126], elefante: [34, -67], leao: [32, -53], ovelha: [24, -43], camelo: [47, -93], ave: [15, -43] }[especie];
  const cor = pelagem[especie];
  return <g fill={cor} stroke={CT} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round">
    {(ave ? [-4, 4] : [-26, 15, -18, 22]).map((x, i) => {
      const giro = Math.sin(passo + (i === 1 || i === 2 ? Math.PI : 0)) * 15;
      const largura = elefante ? 11 : ave ? 3 : 7;
      return <g key={x} transform={`translate(${x} ${quadril}) rotate(${giro})`}>
        <path d={`M0 0 h${largura} l-2 ${-quadril - 7} q6 1 6 6 h${-largura - 4}Z`} fill={ave ? "#CF9A58" : i < 2 ? "#937E68" : cor} strokeWidth={ave ? 2.4 : 3.4} />
      </g>;
    })}
    {!ave && <path d={`M-25 ${quadril - 17} Q-43 ${quadril - 19} -41 ${quadril + 5} l-4 6`} fill="none" />}
    {especie === "girafa" && <>
      <path d="M-33 -67 Q-13 -83 12 -76 L31 -124 L43 -121 L25 -58 Q20 -44 -5 -46 Q-38 -44 -33 -67Z" />
      <path d="M-23 -65 l11 -5 5 10 -10 5Z M1 -73 l9 4 -3 10 -11 -3Z M22 -88 l8 1 -4 11 -7 -3Z M29 -106 l7 1 -3 9 -7 -2Z" fill="#AA7039" stroke="none" />
      <path d="M35 -130 l-3 -12 m12 13 1 -13" strokeWidth={5} />
      <path d="M33 -125 q-15 -15 -19 -6 q3 10 16 12" />
      <ellipse cx={43} cy={-124} rx={18} ry={11} />
    </>}
    {elefante && <>
      <ellipse cx={-4} cy={-53} rx={42} ry={31} />
      <path d="M10 -69 Q17 -91 41 -83 Q57 -79 55 -58 L52 -32 Q54 -23 62 -32 Q65 -39 70 -34 Q70 -13 53 -14 Q38 -14 38 -46 Q18 -40 12 -52Z" />
      <path d="M22 -74 Q-3 -86 -3 -68 Q-3 -46 15 -43 Q28 -51 22 -74Z" fill="#8195A9" />
      <path d="M43 -48 q9 4 15 -4 q-2 14 -15 12Z" fill="#FFF1CC" strokeWidth={2.5} />
    </>}
    {especie === "leao" && <>
      <ellipse cx={-4} cy={-34} rx={32} ry={19} />
      <path d="M11 -64 l6 -10 8 3 9 -7 7 6 10 -1 4 11 5 7 -6 11 -1 9 -12 2 -9 6 -10 -7 -10 -3 1 -10 -7 -8Z" fill="#A8653C" />
      <path d="M20 -59 q-2 -13 6 -12 l7 9 q13 -3 15 9 l9 4 -2 8 q-19 9 -32 -4Z" />
      <path d="M-46 -25 q-11 0 -7 9 q9 0 9 -9Z" fill="#925434" />
    </>}
    {especie === "ovelha" && <>
      <path d="M-34 -35 Q-40 -47 -28 -49 Q-29 -60 -16 -57 Q-7 -67 2 -58 Q15 -64 21 -52 Q35 -53 30 -38 Q34 -25 19 -25 Q12 -15 1 -22 Q-10 -15 -18 -23 Q-32 -18 -34 -35Z" />
      <path d="M14 -48 Q20 -58 33 -51 L43 -39 Q40 -28 27 -30 Q16 -32 14 -48Z" fill="#C9AD8E" />
      <path d="M20 -49 q-12 -8 -16 -2 q3 7 12 8" fill="#DDC8AE" />
    </>}
    {especie === "camelo" && <>
      <path d="M-37 -60 Q-36 -72 -28 -74 Q-18 -102 -5 -81 Q1 -74 7 -81 Q19 -91 25 -67 Q34 -64 35 -84 L36 -95 L49 -93 Q52 -64 40 -53 Q30 -43 13 -45 L-17 -44 Q-35 -43 -37 -60Z" />
      <path d="M37 -90 q-9 -15 -3 -18 l9 9 q10 -4 14 4 l9 2 q2 11 -12 11 l-13 -2Z" />
    </>}
    {ave && <>
      <path d="M-17 -33 l-15 -14 2 18 12 8 q11 14 26 4 q12 -10 12 -23 q8 -11 -3 -15 q-12 -3 -14 14 q-3 10 -20 8Z" />
      <path d="M-19 -31 Q-5 -36 5 -30 Q-2 -16 -19 -25Z" fill="#4F827B" />
      <path d="M22 -47 l12 4 -12 4Z" fill="#E5B15F" strokeWidth={2.5} />
    </>}
    <circle cx={cabeca[0] + 3} cy={cabeca[1] - 1} r={ave ? 2.4 : 3.1} fill={CT} stroke="none" />
  </g>;
};

const Fila = ({ frame, id, fecharEm }: { frame: number; id: string; fecharEm?: number }) => {
  const espacamento = 198;
  const fimDoPercurso = 900; // O animal inteiro já passou pelo batente.
  const inicioDoPrimeiro = 701;
  const inicioDoUltimo = inicioDoPrimeiro - (especies.length - 1) * espacamento;
  const velocidade = fecharEm === undefined ? 3 : (fimDoPercurso - inicioDoUltimo) / Math.max(1, fecharEm - 1);
  if (fecharEm !== undefined && frame >= fecharEm) return null;
  const avanco = frame * velocidade;
  return <g clipPath={`url(#${id}-embarque)`}>
    {[1, 0].map(longe => especies.map((especie, i) => {
      const d = inicioDoPrimeiro - i * espacamento + avanco + longe * 48;
      if (d < 0 || d >= fimDoPercurso) return null;
      const subida = limitar((d - 450) / 300);
      const x = -190 + Math.min(d, 450) + 151 * subida + Math.max(0, d - 750);
      const passo = avanco / 16.2 + i * 1.9 + longe * 2;
      const y = 1563 - subida * 252 - longe * 9 - Math.abs(Math.cos(passo)) * 2;
      return <g key={especie + longe} transform={`translate(${x - longe * 13} ${y}) scale(${longe ? 0.84 : 1})`}>
        <Animal especie={especie} passo={passo} />
      </g>;
    }))}
  </g>;
};

const Pomba = ({ frame }: { frame: number }) => {
  const t = limitar(frame / 121), chegada = 1 - (1 - t) ** 2;
  const asa = (1 - t) * Math.sin(frame / 3.6);
  const x = -79 + 767 * chegada, y = 643 + 277 * chegada - 116 * Math.sin(Math.PI * chegada);
  return <g transform={`translate(${x} ${y + (1 - t) * Math.sin(frame / 6) * 7})`} stroke={CT} strokeWidth={4} strokeLinejoin="round">
    <path d={`M-2 1 Q-18 -12 -33 ${-30 + asa * 30} Q-53 ${-58 + asa * 40} -40 ${-57 + asa * 40} Q-12 ${-48 + asa * 39} 9 -8Z`} fill="#D3DCE1" />
    <path d="M-22 -2 L-61 -15 L-53 -2 L-58 2 L-28 10 Q-9 25 14 15 Q28 10 28 -2 Q32 -15 23 -20 Q11 -27 4 -11 Q-1 -4 -22 -2Z" fill="#FFFCF2" />
    <path d={`M-17 5 Q-34 -8 -42 ${-38 + asa * 41 + t * 44} Q-24 ${-29 + asa * 36 + t * 31} -17 ${-24 + asa * 32 + t * 28} Q-22 ${-36 + asa * 34 + t * 34} -21 ${-40 + asa * 36 + t * 33} Q2 ${-27 + asa * 29 + t * 25} 6 -4`} fill="#FFFCF2" />
    <path d="M27 -13 l14 4 -14 5Z" fill="#D3A05C" strokeWidth={2.5} />
    <circle cx={21} cy={-13} r={2.8} fill={CT} stroke="none" />
    <g transform="translate(35 -8) rotate(-18)" stroke="#40593C" strokeWidth={2.3} fill="#71954D">
      <path d="M-3 10 Q8 -2 32 -13" fill="none" />
      <path d="M5 3 Q-3 -6 3 -15 Q12 -9 8 1Z M12 -3 Q22 -4 27 2 Q17 8 12 -3Z M17 -5 Q11 -16 18 -22 Q25 -17 21 -7Z M25 -10 Q32 -23 42 -20 Q39 -11 25 -10Z" />
    </g>
  </g>;
};

const Nuvens = ({ frame }: { frame: number }) => <g>
  {[0, 1, 2].map(i => <g key={i} transform={`translate(${-88 + i * 430 + 22 * Math.sin(frame / 88 + i)} ${142 + (i % 2) * 118})`}>
    <path d="M-135 25 Q-127 -28 -68 -25 Q-41 -96 44 -66 Q89 -105 154 -63 Q239 -73 255 -5 Q308 -11 329 34 Q248 71 149 54 Q51 85 -35 55 Q-96 67 -135 25Z" fill="#465167" />
    <path d="M-121 35 Q-43 52 0 31 Q66 57 121 22 Q184 44 227 13 Q288 13 327 34 Q218 87 146 54 Q49 85 -35 55 Q-96 66 -121 35Z" fill="#394358" />
  </g>)}
</g>;

const Chuva = ({ frame }: { frame: number }) => {
  const relampago = frame % 75 > 66;
  return <>
    {Array.from({ length: 105 }, (_, i) => {
      const x = ((i * 383 + Math.floor(i / 7) * 67 - frame * 13) % 1230 + 1230) % 1230 - 45;
      const y = (i * 619 + frame * 41) % 2040 - 85;
      return <path key={i} d={`M${x} ${y} l-19 60`} stroke="#D3E2EE" strokeWidth={i % 3 ? 2.5 : 4} opacity={0.62} strokeLinecap="round" />;
    })}
    {relampago && <g>
      <path d="M788 201 l-81 137 39 -6 -93 150 142 -188 -50 8 75 -101Z" fill="#F1E9BD" />
      <rect width={W} height={H} fill="#F1F4FF" opacity={0.21} />
    </g>}
  </>;
};

export const Arca: React.FC<{ hora: string; fase?: string; chuva?: boolean; animais?: boolean; pomba?: boolean; arcoiris?: boolean; porta_t?: number; agua_baixa?: AguaBaixa; arcoiris_fixo?: boolean }> = ({
  hora, fase = "terra", chuva, animais, pomba, arcoiris, porta_t, agua_baixa, arcoiris_fixo,
}) => {
  const frame = useCurrentFrame();
  const id = React.useId();
  const noite = hora === "noite" || hora === "madrugada";
  const ceu = chuva ? ceus.chuva : noite ? ceus.noite : hora === "tarde" || hora === "por" ? ceus[hora] : ceus.dia;
  const mar = fase === "diluvio", monte = fase === "monte", obra = fase === "obra";
  const fecharEm = porta_t === undefined ? undefined : porta_t * 30;
  const porta = mar || monte ? 1 : fecharEm === undefined ? 0 : suave(limitar((frame - fecharEm) / 20));
  const oscilacao = Math.sin(frame / 32);
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}-ceu`} x1="0%" x2="0%" y1="0%" y2="100%">
        <stop stopColor={ceu.alto} /><stop offset="0.72" stopColor={ceu.baixo} />
      </linearGradient>
      <clipPath id={`${id}-casco`}><path d={casco} /></clipPath>
      <clipPath id={`${id}-embarque`}><rect x={-100} y={1000} width={588} height={650} /></clipPath>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-ceu)`} />
    {noite && !chuva && <Estrelas n={52} seed={86} ymax={710} />}
    <Halo x={236} y={ceu.y} r={chuva ? 156 : 230} cor={ceu.luz} id={`${id}-luz`} op={0.58} />
    <circle cx={236} cy={ceu.y} r={noite || chuva ? 45 : 68} fill={ceu.luz} />
    {arcoiris && <g fill="none" opacity={arcoiris_fixo ? 0.91 : 0.91 * suave(limitar(frame / 20))}>
      {espectro.map((cor, i) => {
        const raio = 654 - 17 * i;
        return <path key={cor} d={`M${554 - raio} 830 a${raio} ${raio} 0 0 1 ${2 * raio} 0`} stroke={cor} strokeWidth={18} />;
      })}
    </g>}
    {chuva && <Nuvens frame={frame} />}
    {mar ? <>
      <Ondas frame={frame} y={1036} periodo={305} altura={17} cor="#8B9FA8" velocidade={0.7} />
      <Ondas frame={frame} y={1168} periodo={403} altura={39} cor="#728D9B" velocidade={-1.25} />
    </> : monte ? <Monte frame={frame} serra={ceu.serra} aguaBaixa={agua_baixa} /> : <Terra serra={ceu.serra} />}
    {!mar && <ellipse cx={557} cy={monte ? 1432 : 1448} rx={monte ? 271 : 372} ry={18} fill="#654936" opacity={0.32} />}
    <g transform={mar ? `translate(0 ${9 * Math.sin(frame / 32 + 0.6)}) rotate(${2 * oscilacao} 540 1350)` : undefined}>
      {obra ? <Cavername /> : <>
        <CascoPronto id={id} />
        {!mar && !monte && <Rampa />}
        {fase === "terra" && animais && <Fila frame={frame} id={id} fecharEm={fecharEm === undefined ? undefined : Math.max(0, fecharEm)} />}
        <Porta t={porta} />
      </>}
      {pomba && <Pomba frame={frame} />}
    </g>
    {mar && <>
      <Ondas frame={frame} y={1359} periodo={385} altura={66} cor="#536F80" velocidade={2.3} />
      <Ondas frame={frame} y={1538} periodo={549} altura={83} cor="#425F73" velocidade={-2.8} />
      <Ondas frame={frame} y={1725} periodo={667} altura={94} cor="#384F65" velocidade={3.3} />
    </>}
    {(noite || chuva) && <rect width={W} height={H} fill="#30344D" opacity={noite ? 0.19 : 0.12} />}
    {chuva && <Chuva frame={frame} />}
  </svg>;
};
