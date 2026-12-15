// Josué 6 — Jericó, a casa de Raabe e a procissão diante da muralha.
import React from "react";
import { useCurrentFrame } from "remotion";
import { CT, Estrelas, H, Halo, Palmeira, Reboco, W } from "./Cenarios";
import { Personagem } from "./Personagem";

const base = 1500;
const duracaoQueda = 45;
const limitar = (t: number) => Math.max(0, Math.min(1, t));
const ceus = {
  dia:   { alto: "#72B9D5", baixo: "#F8DD9D", luz: "#FFF4C1", serra: "#C99E76", terra: "#DAB37B", y: 272 },
  tarde: { alto: "#A3B9C9", baixo: "#F7C080", luz: "#FFE4A2", serra: "#BC8970", terra: "#D5A16E", y: 425 },
  por:   { alto: "#A47EA4", baixo: "#F7AB72", luz: "#FFD38C", serra: "#A46F68", terra: "#C98F68", y: 587 },
  noite: { alto: "#20233F", baixo: "#666482", luz: "#F1EDCA", serra: "#57546B", terra: "#86766F", y: 316 },
};

// Cada bloco tem uma posição na alvenaria e outra no entulho. A mesma pedra
// permanece em cena ao chegar ao solo, inclusive quando a cena começa caída.
const tons = ["#C9A36A", "#D1AC75", "#B08850", "#C39964", "#D4B380"];
const trechos = [
  { x: -8, largura: 84, topo: 749, torre: false },
  { x: 76, largura: 176, topo: 628, torre: true },
  { x: 252, largura: 653, topo: 748, torre: false },
  { x: 905, largura: 153, topo: 653, torre: true },
  { x: 1058, largura: 40, topo: 749, torre: false },
];
const pedras = trechos.flatMap(({ x, largura, topo, torre }, trecho) => {
  const fiadas = Math.ceil((base - topo) / 84);
  const altura = (base - topo) / fiadas;
  const passo = torre ? 86 : 130;
  return Array.from({ length: fiadas + 1 }, (_, fila) => {
    const ameia = fila === 0;
    const intervalo = ameia ? largura / Math.max(1, Math.round(largura / 93)) : passo;
    const inicio = ameia ? x : x - (fila % 2) * passo * 0.48;
    return Array.from({ length: Math.ceil((x + largura - inicio) / intervalo) }, (_, coluna) => {
      const esq = Math.max(x, inicio + coluna * intervalo);
      const dir = Math.min(x + largura, inicio + (coluna + (ameia ? 0.64 : 1)) * intervalo);
      const w = dir - esq, h = ameia ? 52 : altura;
      const cx = esq + w / 2, cy = (ameia ? topo - h : topo + (fila - 1) * altura) + h / 2;
      const semente = trecho * 193 + fila * 17 + coluna * 31;
      return {
        cx, cy, w, h, cor: tons[semente % tons.length],
        atraso: (semente % 8) + (ameia ? 0 : 3),
        dx: Math.sin(semente + 1) * 58,
        fimY: 1472 - (semente % 55) - 56 * Math.pow(Math.sin(cx / 219), 2),
        giro: Math.sin(semente + 3) * 64,
      };
    });
  }).flat();
});

const Portao = () => (
  <g stroke={CT} strokeLinejoin="round">
    <path d="M382 1500 V1178 A158 158 0 0 1 698 1178 V1500Z" fill="#A17A4E" strokeWidth={9} />
    <path d="M406 1500 V1178 A134 134 0 0 1 674 1178 V1500Z" fill="#885637" strokeWidth={7} />
    {[-2, -1, 0, 1, 2].map((i) => {
      const dx = i * 48;
      return <path key={i} d={`M${540 + dx} ${1178 - Math.sqrt(134 ** 2 - dx ** 2)} V1500`} fill="none" stroke={i === 0 ? CT : "#603D2E"} strokeWidth={i === 0 ? 7 : 4} />;
    })}
    {[0, 30, 60, 90, 120, 150, 180].map((a) => <path key={a} d="M382 1178 h24" transform={`rotate(${a} 540 1178)`} strokeWidth={5} />)}
    {[1210, 1405].map((y) => <g key={y}>
      <rect x={408} y={y} width={264} height={18} rx={4} fill="#563F36" strokeWidth={4} />
      {[422, 509, 573, 657].map((x) => <circle key={x} cx={x} cy={y + 9} r={3} fill="#CCA669" stroke="none" />)}
    </g>)}
    <rect x={438} y={1301} width={204} height={24} rx={5} fill="#B07A49" strokeWidth={5} />
    {[464, 616].map((x) => <rect key={x} x={x} y={1294} width={12} height={38} rx={3} fill="#584138" strokeWidth={3} />)}
  </g>
);

const Muralha = ({ tempo }: { tempo: number }) => {
  const queda = limitar(tempo / duracaoQueda);
  const altura = 1 - queda * queda;
  return <>
    {queda > 0 && <path transform={`translate(0 ${base}) scale(1 ${queda * queda})`}
      d="M-12 0 V-43 L65 -65 L112 -47 L203 -88 L270 -62 L336 -93 L422 -58 L490 -72 L560 -49 L652 -81 L740 -57 L813 -90 L896 -59 L993 -81 L1092 -44 V0Z"
      fill="#A88152" stroke={CT} strokeWidth={5} />}
    {queda < 1 && <g transform={`translate(0 ${base}) scale(1 ${altura}) translate(0 ${-base})`}>
      {trechos.map(({ x, largura, topo }) => <rect key={x} x={x} y={topo} width={largura} height={base - topo} fill="#946F49" />)}
    </g>}
    {pedras.map(({ cx, cy, w, h, cor, atraso, dx, fimY, giro }, i) => {
      const t = limitar((tempo - atraso) / (duracaoQueda - atraso));
      const posY = cy + (fimY - cy) * t * t;
      const x = -w / 2, y = -h / 2;
      return <g key={i} transform={`translate(${cx + dx * t} ${posY}) rotate(${giro * t}) scale(${1 - 0.23 * t})`}>
        <path d={`M${x + 5} ${y} H${-x - 4} L${-x} ${y + 7} V${-y - 5} L${-x - 6} ${-y} H${x + 3} L${x} ${-y - 6} V${y + 5}Z`} fill={cor} stroke={CT} strokeWidth={4.5} />
        {w > 33 && <path d={`M${x + 9} ${y + 10} H${x + w * 0.61}`} stroke="#EAD09E" strokeWidth={4} strokeLinecap="round" opacity={0.72} />}
      </g>;
    })}
    {queda < 1 && <g transform={`translate(0 ${base}) scale(1 ${altura}) translate(0 ${-base})`} opacity={limitar((1 - queda) * 3)}>
      {[164, 354, 723, 982].map((x, i) => <g key={x} transform={`translate(${x} ${i === 0 || i === 3 ? 787 : 895})`}>
        <path d="M-14 34 V-8 Q-14 -31 0 -38 Q14 -31 14 -8 V34Z" fill="#4F3D38" stroke={CT} strokeWidth={6} />
        <path d="M-20 37 H19" stroke="#E2C391" strokeWidth={7} />
      </g>)}
      <Portao />
    </g>}
  </>;
};

const CasaRaabe = ({ frame }: { frame: number }) => {
  const vento = Math.sin(frame / 23) * 8;
  const cordao = `M822 926 C817 1060 ${833 + vento} 1150 824 1250 S${817 - vento} 1390 ${825 + vento} 1483`;
  return <g stroke={CT} strokeLinejoin="round">
    <path d="M741 1501 V852 L883 817 L928 850 V1501Z" fill="#B37D56" strokeWidth={8} />
    <path d="M741 852 L884 823 V1501 H741Z" fill="#E3BE89" strokeWidth={6} />
    <path d="M729 849 L881 812 L937 843 L932 863 L881 837 L731 869Z" fill="#8E6047" strokeWidth={6} />
    <path d="M786 939 V908 Q786 877 816 875 Q845 875 845 903 V939Z" fill="#48333A" strokeWidth={6} />
    <path d="M776 940 L853 935" strokeWidth={12} strokeLinecap="round" />
    <path d={cordao} fill="none" strokeWidth={12} strokeLinecap="round" />
    <path d={cordao} fill="none" stroke="#C21F2A" strokeWidth={8} strokeLinecap="round" />
    <circle cx={822} cy={937} r={7} fill="#C21F2A" strokeWidth={3} />
  </g>;
};

const Poeira = ({ tempo }: { tempo: number }) => {
  const sobe = limitar((tempo - 8) / 37);
  const baixa = limitar((tempo - duracaoQueda) / 56);
  if (sobe === 0 || baixa === 1) return null;
  return <g opacity={0.8 * sobe * (1 - baixa)}>
    {Array.from({ length: 15 }, (_, i) => {
      const altura = 55 + (i * 47) % 133;
      const x = 540 + (i * 82 - 572) * (0.83 + 0.32 * sobe + 0.1 * baixa);
      const y = 1498 - altura * sobe * (1 - baixa);
      return <ellipse key={i} cx={x} cy={y} rx={30 + 82 * sobe} ry={20 + altura * 0.45 * sobe} fill={i % 3 ? "#E8B072" : "#F2C691"} />;
    })}
  </g>;
};

// Bocal na boca e campana na mão erguida. Coordenadas relativas aos pés.
const Shofar = () => (
  <g transform="translate(0 -266)" stroke={CT} strokeLinejoin="round">
    <path d="M0 -4 C-24 -4 -21 14 -43 11 C-69 9 -75 -21 -80 -45 L-111 -68 C-115 -22 -97 26 -56 32 C-21 38 -16 3 0 4Z" fill="#D9B98A" strokeWidth={5} />
    <path d="M-72 4 Q-79 14 -89 14 M-80 -12 Q-89 -4 -98 -5" fill="none" stroke="#A77D55" strokeWidth={4} />
    <ellipse cx={-95} cy={-56} rx={19} ry={6} transform="rotate(35 -95 -56)" fill="#795436" strokeWidth={4} />
  </g>
);

const Arca = () => (
  <g stroke={CT} strokeWidth={5} strokeLinejoin="round">
    <path d="M-85 -218 V-309 L-66 -322 H94 V-233 L74 -218Z" fill="#AF802C" />
    <rect x={-85} y={-309} width={159} height={92} fill="#E0B23A" />
    <rect x={-72} y={-296} width={132} height={65} rx={4} fill="none" stroke="#FBE29A" />
    <path d="M-91 -310 L-72 -325 H102 L81 -309 V-299 H-91Z" fill="#F2CA5E" />
    {[-1, 1].map((lado) => <g key={lado} transform={`translate(${lado * 49} -324) scale(${-lado} 1)`} fill="#F4CF65" strokeWidth={3.5}>
      <path d="M-14 0 Q-14 -15 -4 -25 Q7 -27 9 -12 L17 0Z" />
      <circle cx={5} cy={-29} r={8} />
      <path d="M-6 -12 Q-26 -18 -32 -42 Q-15 -34 -8 -32 Q11 -55 42 -50 Q16 -39 5 -19Z" />
      <path d="M-2 -22 Q9 -39 27 -44" fill="none" stroke="#AA7829" />
    </g>)}
  </g>
);

const Vara = ({ x, y }: { x: number; y: number }) => <g strokeLinecap="round">
  <path d={`M${x} ${y} h356`} stroke={CT} strokeWidth={14} />
  <path d={`M${x} ${y} h356`} stroke="#936137" strokeWidth={8} />
</g>;

// Reaproveita inclusive as sandálias de Personagem. O recorte na bainha
// deixa os pés alternarem o passo sem alterar as poses do motor.
const Passada = ({ id, pose, fase }: { id: string; pose: string; fase: number }) => (
  <g>
    {[-1, 1].map((lado) => {
      const dx = lado * Math.sin(fase) * 9;
      const levantar = Math.max(0, lado * Math.cos(fase)) * 4;
      return <g key={lado} transform={`translate(${dx} ${-levantar})`}>
        <g clipPath={`url(#${id}-pe${lado})`}><use href={`#${id}-${pose}`} /></g>
      </g>;
    })}
    <g clipPath={`url(#${id}-corpo)`}><use href={`#${id}-${pose}`} /></g>
  </g>
);

const Cortejo = ({ frame }: { frame: number }) => {
  const id = React.useId();
  // A arca e os quatro carregadores cruzam a borda como um único grupo.
  // A margem de 225 px cobre as varas, as figuras e a campana no retorno.
  const periodo = 1780;
  const posicao = (inicio: number) => ((inicio - frame * 1.55 + 225) % periodo + periodo) % periodo - 225;
  const passo = frame * Math.PI / 18;
  const balanco = Math.sin(passo * 2) * 3;
  return <g>
    <defs>
      <g id={`${id}-soprando`}><Personagem quem="sacerdote" x={0} y={0} alt={380} pose="braco_erguido" flip olhar={1} /></g>
      <g id={`${id}-carregando`}><Personagem quem="sacerdote" x={0} y={0} alt={380} olhar={-1} /></g>
      <clipPath id={`${id}-corpo`}><rect x={-140} y={-401} width={280} height={387} /></clipPath>
      {[-1, 1].map((lado) => <clipPath key={lado} id={`${id}-pe${lado}`}><rect x={lado < 0 ? -80 : 0} y={-14} width={80} height={22} /></clipPath>)}
    </defs>
    {Array.from({ length: 7 }, (_, i) => {
      const fase = passo + i * 0.91;
      return <g key={i} transform={`translate(${posicao(-155 + i * 153)} ${1680 - 4 * Math.abs(Math.sin(fase))}) rotate(${Math.sin(fase) * 1.8})`}>
        <Passada id={id} pose="soprando" fase={fase} />
        <Shofar />
      </g>;
    })}
    <g transform={`translate(${posicao(1106)} ${1680 + balanco})`}>
      {[-101, 154].map((x) => <g key={x} transform={`translate(${x} -27) scale(0.96)`}><Passada id={id} pose="carregando" fase={passo + Math.PI} /></g>)}
      <Vara x={-145} y={-247} />
      <Arca />
      <Vara x={-179} y={-223} />
      {[-145, 113].map((x) => <g key={x} transform={`translate(${x} 0)`}><Passada id={id} pose="carregando" fase={passo} /></g>)}
      {[-72, 62].map((x) => <path key={x} d={`M${x - 6} -232 v9 q6 9 12 0 v-9`} fill="none" stroke="#F5D16E" strokeWidth={6} />)}
    </g>
  </g>;
};

export const Jerico: React.FC<{ hora: string; queda_t?: number; caida?: boolean; cortejo?: boolean; raabe?: boolean }> = ({ hora, queda_t, caida, cortejo, raabe }) => {
  const frame = useCurrentFrame();
  const id = React.useId();
  const ceu = hora === "noite" || hora === "por" || hora === "tarde" ? ceus[hora] : ceus.dia;
  const tempo = caida ? duracaoQueda + frame : queda_t === undefined ? 0 : frame - queda_t * 30;
  return <svg width={W} height={H} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }} strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}-ceu`} x2="0" y2="1">
        <stop stopColor={ceu.alto} /><stop offset="1" stopColor={ceu.baixo} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-ceu)`} />
    {hora === "noite" && <Estrelas n={46} seed={62} ymax={690} />}
    <Halo x={309} y={ceu.y} r={234} cor={ceu.luz} id={`${id}-luz`} op={0.62} />
    <circle cx={309} cy={ceu.y} r={hora === "noite" ? 43 : 68} fill={ceu.luz} />
    <path d="M0 938 L156 846 L250 873 L437 776 L522 805 L673 737 L800 830 L914 793 L1080 851 V1510 H0Z" fill={ceu.serra} />
    <path d="M0 1050 Q208 916 452 977 T860 961 Q960 926 1080 969 V1510 H0Z" fill={ceu.terra} />
    {[[32, 997, 0.85], [301, 960, 0.75], [862, 948, 0.9]].map(([x, y, s]) => <Palmeira key={x} x={x} y={y} s={s} cor={hora === "noite" ? "#47475A" : "#878052"} />)}
    <path d="M0 1316 Q342 1276 604 1324 T1080 1289 V1920 H0Z" fill={ceu.terra} />
    <Reboco x={0} y={1530} w={W} h={390} n={16} seed={68} claro="#EACA94" escuro="#AB865F" />
    <path d="M0 1525 Q256 1489 558 1504 T1080 1488" fill="none" stroke="#78573D" strokeWidth={16} opacity={0.26} />
    <Muralha tempo={tempo} />
    {!caida && <Poeira tempo={tempo} />}
    {raabe && <CasaRaabe frame={frame} />}
    {hora === "noite" && <rect width={W} height={H} fill="#302D50" opacity={0.13} />}
    {cortejo && <Cortejo frame={frame} />}
  </svg>;
};
