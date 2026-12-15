// Êxodo 7–10. Coordenadas em pixels do quadro vertical; tempos em frações da cena.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CT, Estrelas, H, Halo, Reboco, W } from "./Cenarios";

const indices = (n: number) => Array.from({ length: n }, (_, i) => i);
const limitar = (x: number) => Math.max(0, Math.min(1, x));
const suave = (x: number) => { const t = limitar(x); return t * t * (3 - 2 * t); };
const volta = (x: number) => x - Math.floor(x);
// Amostras fixas por indivíduo e por atributo, para que altura e fase não formem fileiras.
const amostra = (i: number, chave: number) => volta(Math.sin((i+1)*127.1+chave*311.7)*43758.5453);
const fase = (frame: number, dur: number) => frame / Math.max(1, dur - 1);
const entre = (t: number, a: number, b: number) => b <= a ? Number(t >= a) : limitar((t - a) / (b - a));
const Quadro = ({ children }: React.PropsWithChildren) => <svg width={W} height={H} viewBox="0 0 1080 1920"
  style={{ position: "absolute", inset: 0 }} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;

const horas: Record<string, [string, string, string, number, number]> = {
  dia: ["#75BACC", "#FAE8BF", "#FFF3BD", 307, 0],
  manha: ["#B4C6CB", "#FFDF9E", "#FFF3C5", 695, 0.05],
  tarde: ["#B093AB", "#FCBF84", "#FFE1A0", 630, 0.15],
  aurora: ["#807EA3", "#FFD2AB", "#FFE8B8", 811, 0.2],
  noite: ["#202744", "#717F95", "#E4E8D9", 354, 0.54],
};

const Ceu = ({ hora, id }: { hora: string; id: string }) => {
  const [alto, baixo, luz, y] = horas[hora] ?? horas.dia;
  return <g>
    <defs><linearGradient id={id + "ceu"} x2="0%" y2="100%"><stop stopColor={alto}/><stop offset="1" stopColor={baixo}/></linearGradient></defs>
    <rect width={W} height={1010} fill={`url(#${id}ceu)`}/>
    {hora === "noite" && <Estrelas n={48} seed={32} ymax={750}/>}
    <Halo x={734} y={y} r={195} id={id + "sol"} cor={luz} op={0.76}/>
    <circle cx={734} cy={y} r={hora === "noite" ? 43 : 62} fill={luz}/>
    <path d="M-35 411 q94 -25 155 -15 q55 -28 112 -12 q57 -16 126 4 l90 11 -168 3 -101 8Z M791 593 q63 -17 108 -13 q65 -20 113 -11 l119 5 -146 8Z"
      fill={baixo} opacity={0.46}/>
    <path d="M0 866 l113 -44 112 4 77 -33 89 9 124 44 97 -12 92 16 131 -65 85 1 160 47 v180 H0Z" fill="#BDA28B"/>
    <path d="M0 889 q136 -53 288 -26 t278 5 q234 -46 514 -21 v130 H0Z" fill="#C9B691"/>
  </g>;
};
const Velatura = ({ hora }: { hora: string }) => {
  const id=React.useId(), cor=hora==="noite" ? "#17233E" : "#9A605E";
  return <g opacity={(horas[hora] ?? horas.dia)[4]}>
    <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="715" y2="931">
      <stop stopColor={cor} stopOpacity="0"/><stop offset="1" stopColor={cor}/>
    </linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`}/>
  </g>;
};

// Folhas lanceoladas com folíolos recortados, vistas de perfil e de frente.
const Palmeira = ({ x, y, s, espelho = 1 }: { x: number; y: number; s: number; espelho?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s * espelho} ${s})`}>
    <path d="M-14 2 Q12 -94 1 -194 L18 -195 Q31 -76 11 2Z" fill="#947651" stroke="#504A3F" strokeWidth={4}/>
    <path d="M-2 -36 l20 -6 M4 -76 l16 -6 M7 -118 l13 -5 M6 -158 l14 -4" fill="none" stroke="#68553F" strokeWidth={5}/>
    <g transform="translate(9 -192)" stroke="#364A40" strokeWidth={3}>
      {[-1, 1].map(k => <g key={k} transform={`scale(${k} 1)`}>
        <path d="M-2 2 Q42 -87 106 -53 L88 -52 89 -43 72 -44 72 -35 51 -31 53 -26 33 -17Z" fill="#718053"/>
        <path d="M-2 2 Q60 -45 120 16 L98 9 102 20 85 12 84 20 64 10 64 18 42 8Z" fill="#526E4E"/>
        <path d="M0 0 Q52 2 61 66 L51 51 51 59 39 39 38 45 25 24 26 32Z" fill="#425E49"/>
      </g>)}
      <path d="M1 1 Q-16 -53 2 -77 Q19 -48 7 -4Z" fill="#85905A"/>
      <path d="M-9 1 q-13 2 -12 15 q9 11 17 -3 q7 14 15 0 q1 -13 -12 -13Z" fill="#AD8050"/>
    </g>
  </g>;

const Touceira = ({ x, y, s, lado = 1 }: { x: number; y: number; s: number; lado?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s * lado} ${s})`} stroke={CT} strokeWidth={3.8}>
    {[[0,-146,-13],[-28,-106,-26],[29,-121,14]].map(([dx,dy,r]) => <g key={dx}>
      <path d={`M0 0 Q${dx+6} -60 ${dx} ${dy}`} stroke="#515F41" strokeWidth={6} fill="none"/>
      <g transform={`translate(${dx} ${dy}) rotate(${r})`}>
        <path d="M0 5 Q-15 -18 -38 -14 Q-29 -33 -10 -28 L-16 -37 Q0 -36 8 -27 Q23 -32 38 -13 Q15 -18 0 5Z" fill="#81945A"/>
        <path d="M0 0 q-3 -20 -20 -25 M1 -2 q6 -20 17 -22" fill="none" stroke="#536E48" strokeWidth={2}/>
      </g>
    </g>)}
    <path d="M-10 2 Q-25 -51 -59 -76 Q-25 -67 -8 -38 L-17 -97 Q3 -62 3 -26 Q22 -76 46 -81 Q24 -52 11 -3Z" fill="#71834E"/>
  </g>;

const margem = "M-5 1418 Q133 1370 247 1420 T472 1451 Q613 1432 727 1483 T941 1501 Q1029 1484 1085 1448 V1930 H-5Z";
type NiloProps = { hora?: string; dur?: number; sangue_t0?: number; sangue_t1?: number; sangue_x?: number; sangue_y?: number };

/** Sem tempos, o rio continua natural. Com um limite informado, o outro vale 0 ou 1.
 * dur em frames (padrão: duração do Remotion); origem em pixels no plano da água. */
export const Nilo: React.FC<NiloProps> = ({ hora = "dia", dur, sangue_t0, sangue_t1, sangue_x = 550, sangue_y = 1390 }) => {
  const f = useCurrentFrame(), config = useVideoConfig(), id = React.useId();
  const t = sangue_t0 === undefined && sangue_t1 === undefined ? 0 :
    entre(fase(f, dur ?? config.durationInFrames), sangue_t0 ?? 0, sangue_t1 ?? 1);
  const squash = 0.47;
  const raio = Math.hypot(Math.max(Math.abs(sangue_x), Math.abs(W-sangue_x)),
    Math.max(Math.abs(sangue_y-910), Math.abs(1520-sangue_y)) / squash) + 55;
  const ondas = indices(30).map(i => {
    const x = (i * 239 + f * (0.6 + i % 3 * 0.25)) % 1280 - 126, y = 956 + i * 18;
    return `M${x} ${y} q24 -6 52 -2 t48 -2`;
  }).join(" ");
  return <Quadro>
    <Ceu hora={hora} id={id}/>
    <defs>
      <clipPath id={id + "rio"}><rect y={919} width={W} height={609}/></clipPath>
      <linearGradient id={id + "agua"} x2="0%" y2="100%"><stop stopColor="#8DB7A3"/><stop offset="0.47" stopColor="#559D96"/><stop offset="1" stopColor="#377778"/></linearGradient>
      <linearGradient id={id + "vinho"} x2="0%" y2="100%"><stop stopColor="#9E5046"/><stop offset="1" stopColor="#792C3A"/></linearGradient>
    </defs>
    <path d="M0 895 q143 -45 298 -16 t304 7 q243 -43 478 -10 v60 H0Z" fill="#89916A"/>
    {[[65,907,.54],[134,901,.38],[208,906,.35],[850,897,.36],[913,899,.59],[982,900,.43]].map(([x,y,s],i)=><Palmeira key={x} x={x} y={y} s={s} espelho={i%2?-1:1}/>)}
    <path d="M0 902 q204 -11 416 6 t664 -7 v30 H0Z" fill="#BCA778"/>
    <g clipPath={`url(#${id}rio)`}>
      <rect y={919} width={W} height={609} fill={`url(#${id}agua)`}/>
      {t > 0 && <g>
        <defs><clipPath id={id + "onda"}><ellipse cx={sangue_x} cy={sangue_y} rx={raio*t} ry={raio*t*squash}/></clipPath></defs>
        <rect y={919} width={W} height={609} fill={`url(#${id}vinho)`} clipPath={`url(#${id}onda)`}/>
        {[0, 20, 48].map((recuo,i) => {
          const r = Math.max(0, raio*t - recuo);
          return <ellipse key={recuo} cx={sangue_x} cy={sangue_y} rx={r} ry={r*squash} fill="none"
            stroke={i===0 ? "#C88568" : "#C66957"} strokeWidth={i===0 ? 6 : 3} opacity={(1-suave((t-.82)/.18))*.85}/>;
        })}
      </g>}
      <path d={ondas} stroke="#F6D5A8" fill="none" strokeWidth={3.3} opacity={0.43}/>
    </g>
      <g transform={`translate(${257 + 20*Math.sin(f/109)} ${1030 + 2*Math.sin(f/12)}) rotate(${1.2*Math.sin(f/18)})`}>
        <path d="M-106 7 q92 12 211 0 l-31 8 -145 2Z" fill="#3C6668" opacity=".5"/>
        <g stroke="#554A3C" strokeWidth={4}><path d="M-12 -4 v-123 l93 106Z" fill="#E7D2A0"/>
          <path d="M-12 -127 Q-51 -93 -69 -30 L-12 -33Z" fill="#F7E5BA"/>
          <path d="M-14 -129 l-4 121 M-9 -126 L87 -6" fill="none"/>
          <path d="M-111 -33 Q-86 -9 -50 -12 L61 -12 Q91 -12 106 -45 Q113 -17 84 3 Q26 18 -66 5 Q-101 -2 -111 -33Z" fill="#B58B53"/>
          <path d="M-79 -9 Q-6 7 77 -10 M-45 -9 l-2 13 M38 -9 l1 15" fill="none" strokeWidth={3}/>
        </g>
      </g>
    <g clipPath={`url(#${id}rio)`}>
      {t>.68 && [[315,1220,.73],[803,1330,.88],[537,1104,.5]].map(([x,y,s],i)=>{
        const chegada = suave((raio*t-Math.hypot(x-sangue_x,(y-sangue_y)/squash))/54);
        return <g key={x} opacity={chegada*suave((t-.68-i*.055)/.16)} transform={`translate(${x+10*Math.sin(f/40+i)} ${y+3*Math.sin(f/10+i)}) scale(${s})`}>
          <path d="M-51 6 q45 11 99 0" fill="none" stroke="#CD8272" strokeWidth={3}/>
          <g transform={`rotate(${4*Math.sin(f/19+i)})`}>
            <path d="M-27 -1 l-16 -11 2 18 16 -5 Q3 18 31 2 Q14 -17 -10 -12Z" fill="#BAB09E" stroke="#5C4645" strokeWidth={3}/>
            <path d="M-22 -1 Q-1 -19 21 -5 Q7 2 -15 3Z" fill="#E4D5B8"/><circle cx={22} r={2} fill={CT}/>
          </g>
        </g>;
      })}
    </g>
    <path d={margem} fill="#BB966C" stroke={CT} strokeWidth={6}/>
    <path d="M0 1422 q134 -47 243 2 t230 33 q143 -16 255 31 t214 19 q89 -17 138 -51 v20 q-92 69 -197 58 q-83 1 -182 -39 q-105 -38 -222 -12 q-88 11 -204 -25 q-128 -41 -275 2Z" fill="#8E785B"/>
    <g opacity=".33"><Reboco x={0} y={1580} w={W} h={330} n={27} seed={47} claro="#E6C798" escuro="#876C58"/></g>
    <path d="M18 1690 l93 -17 46 3 m611 125 65 -20 72 3 68 -21 M44 1824 l63 -9 22 -12" stroke="#937759" strokeWidth={4} fill="none"/>
    {[[18,1440,1.12,1],[104,1421,.84,-1],[1018,1490,.98,1],[1070,1473,1.42,-1],[45,1882,1.15,-1]].map(([x,y,s,lado])=>
      <Touceira key={x} x={x} y={y} s={s} lado={lado}/>)}
    <Velatura hora={hora}/>
  </Quadro>;
};

const Casa = ({ x, y, s }: { x: number; y: number; s: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#625746" strokeWidth={3.5}>
    <path d="M-64 0 v-80 l107 -2 35 12 v68Z" fill="#DBB687"/>
    <path d="M43 -82 l35 12 v68 L43 0Z" fill="#AE8A65"/>
    <path d="M-69 -89 l113 -2 39 12 -6 10 -35 -9 -109 2Z" fill="#E2C69C"/>
    <path d="M-38 -1 v-49 h24 v49Z M10 -62 h18 v15 H10Z" fill="#615244"/>
    <path d="M-56 -21 h16 m48 8 h17 m22 -48 18 5" fill="none" stroke="#B8956D"/>
  </g>;

const Plantas = ({ id }: { id: string }) => <defs>
  <g id={id+"flor"} stroke="#385376" strokeWidth={1.4}>
    <path d="M0 -3 C-10 -16 -16 -7 -9 0 C-21 3 -13 15 -4 9 C-2 21 10 16 8 6 C22 8 19 -5 8 -5 C10 -18 -3 -18 0 -3Z" fill="#839EDB"/>
    <circle cy={1} r={3} fill="#F4CE72" stroke="none"/>
  </g>
  <g id={id+"linho"} stroke="#495D42" strokeWidth={3}>
    <path d="M0 0 Q0 -41 -9 -84 M0 -22 Q18 -44 23 -61 M-5 -52 l-23 -17" fill="none"/>
    <path d="M-1 -26 q-19 -4 -22 -20 q16 3 22 20 M3 -28 q22 -2 28 -14 q-15 1 -28 14 M-7 -64 q8 -17 6 -24 q-10 7 -6 24" fill="#7E9960"/>
    <use href={`#${id}flor`} x={-9} y={-87}/><use href={`#${id}flor`} transform="translate(24 -64) scale(.76)"/>
    <path d="M-31 -69 q-7 -11 3 -13 q9 2 4 11Z" fill="#94A679"/>
  </g>
  <g id={id+"cevada"} stroke="#6E633E" strokeWidth={2.8}>
    <path d="M0 0 Q-2 -50 17 -88 M0 -23 Q-17 -55 -25 -51 Q-19 -27 -1 -15 M3 -37 q22 -30 30 -28 q-9 22 -30 28Z" fill="#A29E55"/>
    <g transform="translate(12 -73) rotate(15)">
      <path d="M0 6 Q-12 -3 -9 -14 L-3 -10 Q-12 -24 -8 -30 L-1 -22 Q-6 -36 0 -42 Q8 -36 5 -24 L10 -32 Q15 -21 6 -13 L12 -18 Q15 -8 1 6Z" fill="#D7B560"/>
      <path d="M-7 -10 l-13 -26 m13 13 -9 -25 m15 15 -3 -22 m10 30 4 -24 m-2 37 11 -27" fill="none" strokeWidth={2}/>
    </g>
  </g>
  <g id={id+"resto"} fill="none" stroke="#83704C" strokeWidth={5}>
    <path d="M0 0 l-4 -27 -14 6 -10 -7 M7 1 l10 -18 10 6 12 -4"/>
    <path d="M-3 -27 l-4 -4 m24 13 4 -4" stroke="#DBBF8D" strokeWidth={3}/>
  </g>
</defs>;

export const CampoEgito: React.FC<{ hora?: string; destruido?: boolean }> = ({ hora = "dia", destruido = false }) => {
  const id = React.useId();
  return <Quadro>
    <Ceu hora={hora} id={id}/><Plantas id={id}/>
    <g stroke="#8E7965" strokeWidth={3}>
      <path d="M52 880 l141 -158 143 158Z" fill="#D9B989"/>
      <path d="M193 722 l143 158 -101 -5Z" fill="#B19879"/>
      <path d="M160 761 l36 -39 7 38 -13 -6 -8 5Z" fill="#EED6A5" stroke="none"/>
      <path d="M710 888 l12 -92 68 -1 4 22 h49 l4 -22 71 -1 15 95Z" fill="#CEAF81"/>
      <path d="M713 795 h81 m48 0 h79 M805 889 v-45 h26 v45" fill="#766955"/>
      <path d="M732 809 l-2 45 m131 -46 -2 46" stroke="#A28561" strokeWidth={5}/>
    </g>
    <path d="M0 894 q262 -36 529 -7 t551 -11 v167 H0Z" fill={destruido ? "#B2A281" : "#969B6C"}/>
    {[[69,974,.9],[135,957,.62],[943,957,.75],[1030,965,1.15]].map(([x,y,s])=><Palmeira key={x} x={x} y={y} s={s}/>)}
    {[[180,971,.66],[274,962,.49],[353,978,.8],[818,970,.59],[882,974,.53]].map(([x,y,s])=><Casa key={x} x={x} y={y} s={s}/>)}
    <path d="M0 986 q261 -28 569 -7 t511 -8 v949 H0Z" fill={destruido ? "#AB916C" : "#9F9F63"}/>
    <path d="M0 1014 l445 -32 85 1 -530 64Z M0 1104 l583 -118 41 1 L0 1146Z M566 1004 l514 18 v19Z M397 1062 l683 25 v28Z" fill={destruido ? "#927B60" : "#708155"}/>
    {/* O canal faz a curva atrás da faixa de terra onde o elenco pisa. */}
    <path d="M670 977 Q621 1008 410 1041 T-60 1153 v103 Q102 1174 415 1097 T694 980Z" fill="#B89C6A" stroke="#6E7056" strokeWidth={3}/>
    <path d="M677 980 Q633 1014 416 1051 T-55 1169 v61 Q167 1138 421 1083 T689 980Z" fill="#5F9D99"/>
    <path d="M39 1151 l95 -27 m141 -39 67 -16 m143 -31 48 -8" stroke="#BFD5B5" strokeWidth={4}/>
    <path d="M-5 1373 Q176 1306 351 1349 T692 1378 Q876 1361 1085 1301 V1925 H-5Z" fill="#CAAA7C" stroke="#70664E" strokeWidth={5}/>
    <path d="M-5 1383 Q193 1320 352 1361 T694 1390 Q866 1374 1085 1317 v24 q-230 67 -389 78 q-188 13 -352 -37 q-161 -40 -349 29Z" fill="#E0C292"/>
    <g opacity=".36"><Reboco x={0} y={1470} w={W} h={460} n={27} seed={34} claro="#E9CEA2" escuro="#A18060"/></g>
    {[0,1,2].map(row => <g key={row}>
      {indices(24).map(i => {
        const x = -32+i*49+row*15+amostra(i,row)*16, y = 1160 + row*78 + 26*Math.sin(x/242)+amostra(i,row+5)*14;
        if (x < 260 && y < 1256-x*.39) return null;
        const tipo = destruido ? "resto" : x < 485 ? "linho" : "cevada";
        const inclina = (amostra(i,row+8)-.5)*(destruido?91:28);
        return <use key={i} href={`#${id}${tipo}`} transform={`translate(${x} ${y}) rotate(${inclina}) scale(${.43+row*.21+amostra(i,row+3)*.22})`}/>;
      })}
    </g>)}
    <path d="M0 1621 q73 -23 145 -22 l-52 12 -93 18Z M861 1707 q115 -32 219 -30 v7 l-133 12Z M111 1805 l43 -11 51 3 -48 5Z" fill="#AA8B66"/>
    {[[12,1590,1.25],[61,1562,1],[95,1583,.85],[963,1548,.94],[1009,1571,1.22],[1062,1562,1.36],[30,1898,1.56],[1063,1856,1.4]].map(([x,y,s],i)=>
      <use key={i} href={`#${id}${destruido ? "resto" : x<500 ? "linho" : "cevada"}`} transform={`translate(${x} ${y}) rotate(${7*Math.sin(i)}) scale(${s})`}/>)}
    <Velatura hora={hora}/>
  </Quadro>;
};

type Tipo = "ras" | "mosquitos" | "moscas" | "gafanhotos" | "granizo" | "escuridao";
type Enxame = { f: number; quantidade: number; id: string };

const Ras = ({ f, quantidade, id }: Enxame) => <g>
  <defs>
    <g id={id+"ra"} stroke={CT} strokeWidth={2.8}>
      <path d="M-15 -9 q-13 -8 -22 4 l-7 5 13 -1 8 -4 11 4Z" fill="#596A43"/>
      <path d="M-26 -11 Q-25 -27 -8 -29 Q0 -33 9 -29 Q12 -39 19 -36 Q24 -34 23 -28 Q41 -27 38 -19 Q34 -10 18 -9 Q10 1 -8 -3 Q-24 1 -26 -11Z" fill="#829A52"/>
      <path d="M-21 -17 q5 -9 12 -8 m4 1 5 -2" stroke="#AABD6D" strokeWidth={4}/>
      <path d="M3 -14 Q7 -9 14 -9 l5 10 12 1 -4 -3 7 1 -7 -5 -5 1 -3 -12" fill="#829953"/>
      <path d="M-17 -17 q-13 0 -10 12 q3 9 16 5 l11 -7 -16 3 q14 -9 9 -13Z" fill="#687E48"/>
      <path d="M-19 -3 l-8 5 -12 1 8 -4 -11 1 12 -5" fill="#96A65F"/>
      <ellipse cx={19} cy={-32} rx={6} ry={6.5} fill="#F2D477"/>
      <path d="M16 -32 h6" strokeWidth={2.7}/>
      <path d="M24 -18 q8 1 12 -3" fill="none" strokeWidth={2}/>
      <circle cx={33} cy={-25} r={1.35} fill={CT} stroke="none"/>
    </g>
  </defs>
  {indices(quantidade).map(i => {
    const per = 56 + i%7*6, ciclo = f/per + i*.731;
    const u = volta(ciclo), salto = i%5===0 ? 0 : limitar((u-.25)/.49);
    const lado = i%5===0 ? (i%2 ? -1 : 1) : Math.floor(ciclo)%2===0 ? 1 : -1;
    const altura = 4*salto*(1-salto);
    const y = 1455 + i/(Math.max(1,quantidade-1))*415 + 14*Math.sin(i*5);
    const x = 54 + volta(i*.618+0.18)*827 + (lado===1 ? salto : 1-salto)*(66+i%5*19);
    const s = .49 + (y-1450)/570;
    return <g key={i} opacity={suave((f-i%9)/8)}>
      <ellipse cx={x} cy={y+3} rx={26*s*(1-.37*altura)} ry={4.8*s} fill="#53462E" opacity={.29-.15*altura}/>
      <g transform={`translate(${x} ${y-altura*(63+i%4*23)}) scale(${lado*s} ${s}) rotate(${-16*altura*(1-2*salto)})`}>
        <ellipse cx={24} cy={-12} rx={10+2*Math.sin(f/5+i)} ry={(9+3.5*Math.sin(f/5+i))*(1-.35*altura)} fill="#D1CE86" stroke={CT} strokeWidth={2.5}/>
        <use href={`#${id}ra`}/>
      </g>
    </g>;
  })}
</g>;

const Mosquitos = ({ f, quantidade, id }: Enxame) => <g>
  <defs>
    <g id={id+"pernilongo"} stroke={CT} strokeWidth={1.9} fill="none">
      <path d="M-2 0 Q-24 -6 -16 -18 Q-9 -23 2 -3 Q1 -24 11 -23 Q18 -18 5 -1Z" fill="#DBDDD0" fillOpacity=".72" stroke="#586967"/>
      <path d="M-4 3 l-9 8 -15 2 m27 -10 -4 13 -11 7 m19 -21 8 9 9 2 M7 -3 l18 -9 M7 -4 l5 -10"/>
      <path d="M-24 8 q7 -7 21 -10 l6 -3 5 4 -5 3 -7 -1Z" fill="#4B403A"/>
      <circle cx={5} cy={-4} r={3.4} fill="#3B3433"/>
    </g>
  </defs>
  {/* Pontos de cada núcleo compartilham um traçado; as órbitas individuais respiram. */}
  {indices(6).map(k => {
    const cx = 140 + k%3*389 + 114*Math.sin(f/29+k*2.8);
    const cy = 627 + Math.floor(k/3)*543 + 152*Math.sin(f/33+k*1.6);
    const abertura = .75+.22*Math.sin(f/22+k);
    const pontos = indices(quantidade).map(i => {
      const a = i*2.399+k+f*(.016+i%4*.004), r = Math.sqrt((i+.4)/quantidade);
      const x = cx + abertura*r*272*Math.cos(a)+11*Math.sin(f/3+i);
      const y = cy + abertura*r*207*Math.sin(a)+10*Math.cos(f/4+i);
      return `M${x.toFixed(1)} ${y.toFixed(1)} l${2+i%3} -2`;
    }).join(" ");
    return <path key={k} d={pontos} fill="none" stroke="#302E2C" strokeWidth={3.4+k%3*.65} opacity={.77}/>;
  })}
  {indices(Math.ceil(quantidade*.33)).map(i => {
    const a = f/(17+i%5)+i*2.4;
    const x = 90+volta(i*.618)*904 + 87*Math.cos(a)+13*Math.sin(3*a);
    const y = 543+volta(i*.391)*1083 + 77*Math.sin(a);
    return <use key={i} href={`#${id}pernilongo`} transform={`translate(${x} ${y}) rotate(${18*Math.sin(a)}) scale(${i%2?-1:1} 1) scale(${.49+i%5*.16})`}/>;
  })}
</g>;

const Moscas = ({ f, quantidade, id }: Enxame) => <g>
  <defs>
    <g id={id+"mosca"} stroke={CT} strokeWidth={2.1}>
      <path d="M-1 1 l-10 9 -10 2 m23 -10 -2 11 -7 6 m14 -18 8 7 8 -1" fill="none"/>
      <path d="M-20 -1 Q-21 -9 -8 -12 Q3 -15 9 -8 Q16 0 4 5 Q-9 10 -20 -1Z" fill="#404442"/>
      <path d="M-15 -6 l3 10 m3 -13 4 12" stroke="#727967" fill="none"/>
      <ellipse cx={4} cy={-5} rx={8} ry={8.5} fill="#4C6260"/>
      <circle cx={13} cy={-7} r={6.9} fill="#945A42"/><path d="M13 -10 l2 -1" stroke="#EDB67B"/>
    </g>
    <g id={id+"asaMosca"} stroke="#505D61" strokeWidth={1.6} fill="#D4EDF0" fillOpacity=".79">
      <path d="M3 -7 Q-11 -34 -24 -29 Q-34 -18 -11 -10Z M3 -7 Q-15 -6 -24 7 Q-23 16 -13 12 Q0 7 3 -7Z"/>
      <path d="M0 -8 l-20 -15 M0 -6 l-17 15" fill="none" strokeWidth={1}/>
    </g>
  </defs>
  {[0,1,2].map(k=>{
    const cx=219+k*318+125*Math.sin(f/29+k), cy=607+k*211+98*Math.cos(f/26+k);
    const d=indices(quantidade).map(i=>{
      const a=amostra(i,9+k)*Math.PI*2+f*.025, r=Math.sqrt(amostra(i,6+k));
      const x=cx+183*r*Math.cos(a)+11*Math.sin(f/4+i), y=cy+116*r*Math.sin(a)+8*Math.cos(f/4+i);
      return `M${x.toFixed(1)} ${y.toFixed(1)} l-3 -2 1 3 -4 1`;
    }).join(" ");
    return <path key={k} d={d} fill="none" stroke="#4F4742" strokeWidth={2.5} opacity=".69"/>;
  })}
  {indices(quantidade).map(i => {
    const u = volta(f/(145+i%6*12)+i*.7549), a = f*.09+i*4;
    const pousa = i%4===1 ? suave((u-.45)/.18)*(1-suave((u-.78)/.19)) : 0;
    const base = 55 + volta(i*.618+.14)*965;
    const x = base + (1-pousa)*(59*Math.sin(a)+29*Math.sin(2.7*a));
    const alvo = 1500+volta(i*.419)*322;
    const ar = 395+amostra(i,2)*1090+53*Math.sin(1.3*a)+30*Math.sin(3*a);
    const y = ar+(alvo-ar)*pousa;
    const s = .33+volta(i*.777)*.84, batida = .27+.73*Math.abs(Math.sin(f*1.05+i));
    return <g key={i} transform={`translate(${x} ${y}) scale(${(i%2?-1:1)*s} ${s}) rotate(${(1-pousa)*18*Math.cos(a)})`}>
      <use href={`#${id}mosca`}/>
      <use href={`#${id}asaMosca`} transform={`translate(3 -7) scale(1 ${batida*(1-pousa)+.33*pousa}) translate(-3 7)`}/>
    </g>;
  })}
</g>;

const Gafanhotos = ({ f, quantidade, id, avanco }: Enxame & { avanco: number }) => <g>
  <defs>
    <linearGradient id={id+"chegada"} gradientUnits="userSpaceOnUse" x1={-240+avanco*1450} x2={avanco*1450}><stop stopColor="white"/><stop offset="1" stopColor="black"/></linearGradient>
    <mask id={id+"frente"}><rect width={W} height={H} fill={`url(#${id}chegada)`}/></mask>
    <linearGradient id={id+"ceuVelado"} x2="0%" y2="100%"><stop stopColor="#3B3927" stopOpacity=".43"/><stop offset=".67" stopColor="#4F4B30" stopOpacity=".32"/><stop offset="1" stopColor="#54442D" stopOpacity=".17"/></linearGradient>
    <g id={id+"gaf"} stroke={CT} strokeWidth={2.5}>
      <path d="M-39 5 Q-17 -5 -4 -6 L15 -12 Q24 -16 28 -6 L26 0 Q9 7 -10 8Z" fill="#A59D53"/>
      <path d="M-26 4 l4 2 m4 -5 4 4 m4 -7 4 5" stroke="#71633F"/>
      <path d="M-17 1 L-29 -12 Q-29 -17 -23 -15 L-4 -3 Q-2 3 -8 4 L-24 -9 -32 9 -41 12" fill="#B3AA62"/>
      <path d="M6 1 l5 11 11 3 M13 -1 l9 9 9 1 M23 -12 l13 -15 M25 -11 l17 -8" fill="none"/>
      <ellipse cx={20} cy={-8} rx={4} ry={5} fill="#473E32"/><circle cx={21} cy={-9} r={1.2} fill="#ECD895" stroke="none"/>
    </g>
    <g id={id+"asaGaf"} stroke="#5B593C" strokeWidth={1.8}>
      <path d="M8 -5 Q-9 -28 -40 -32 Q-50 -33 -46 -24 Q-27 -8 7 -3Z" fill="#D4C294" fillOpacity=".89"/>
      <path d="M9 -5 Q-19 -17 -46 -13 Q-45 -7 -27 -4 L5 -1Z" fill="#929052"/>
      <path d="M5 -5 l-43 -23 m25 15 -4 -8 m-5 5 -4 -8 M-6 -6 l-28 -4" fill="none" strokeWidth={1.4}/>
    </g>
  </defs>
  <g opacity={avanco} mask={`url(#${id}frente)`}>
    <rect width={W} height={H} fill={`url(#${id}ceuVelado)`}/>
    {indices(4).map(k => {
      const marcas = indices(quantidade*2).map(i => {
        const x = volta(amostra(i,1+k)+f*(.002+k*.00028))*1230-75;
        const y = 377+k*125+95*Math.sin(x/298+k*.7+f/63)+197*(amostra(i,k+11)-.5)+19*Math.sin(i+f/8);
        return `M${x.toFixed(1)} ${y.toFixed(1)} l-7 ${-2-i%5} 4 6 -10 -1`;
      }).join(" ");
      return <path key={k} d={marcas} fill="none" stroke="#514E33" strokeWidth={3+k%2} opacity={.56+k*.09}/>;
    })}
  </g>
  {indices(quantidade).map(i => {
    const voa = volta(i*.618 + f/(172+i%7*9));
    const pouso = .15+.65*amostra(i,12);
    const pousa = i%5===1 ? suave((voa-pouso+.12)/.12)*(1-suave((voa-pouso-.09)/.1)) : 0;
    const x = -92 + 1264*(voa+(pouso-voa)*pousa) - (1-avanco)*1030;
    const yAr = 357+amostra(i,4)*872+voa*175+33*Math.sin(f/10+i);
    const y = yAr + (1310+i%4*115-yAr)*pousa;
    const s = .46+volta(i*.735)*.98;
    return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${12+11*Math.sin(f/12+i)-21*pousa})`}>
      <use href={`#${id}gaf`}/>
      <use href={`#${id}asaGaf`} transform={`translate(8 -5) scale(1 ${(.55+.65*Math.abs(Math.sin(f*.71+i)))*(1-pousa)+.13*pousa}) translate(-8 5)`}/>
    </g>;
  })}
</g>;

const Granizo = ({ f, quantidade, id }: Enxame) => {
  const raio = volta((f+17)/83);
  const clarão = Math.max(0, 1-Math.abs(raio-.28)*24, .67-Math.abs(raio-.4)*25);
  return <g>
    <defs>
      <linearGradient id={id+"tormenta"} x2="0%" y2="100%"><stop stopColor="#273447" stopOpacity=".82"/><stop offset="1" stopColor="#485267" stopOpacity=".24"/></linearGradient>
      <g id={id+"gelo"}>
        <path d="M-4 4 L19 -54 6 -5Z" fill="#DCE9EE" opacity=".57"/>
        <path d="M-10 -2 l5 -9 11 1 5 7 -5 12 -12 -1Z" fill="#ADD4E2" stroke="#526878" strokeWidth={2.4}/>
        <path d="M-6 -2 l3 -6 7 1 -4 5Z" fill="#F6FBED"/>
      </g>
      <path id={id+"chama"} d="M-29 1 Q-37 -13 -23 -32 Q-24 -15 -13 -20 Q-7 -32 -19 -63 Q7 -51 9 -31 Q18 -36 19 -49 Q34 -31 26 -19 Q39 -22 42 -38 Q49 -13 34 -2 Q5 7 -29 1Z" fill="#E78438" stroke="#874D36" strokeWidth={2.5}/>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}tormenta)`}/>
    <g transform={`translate(${17*Math.sin(f/55)} 0)`}>
      <path d="M-30 261 Q68 187 151 217 Q236 130 349 163 Q464 70 568 119 Q684 46 768 86 Q944 29 1110 46 V-8 H-30Z" fill="#364455"/>
      <path d="M-30 261 Q61 186 151 217 Q236 130 349 163 Q448 76 539 109 Q461 104 379 190 Q262 157 174 247 Q67 224 -30 292Z" fill="#586372"/>
    </g>
    {clarão>0 && <g opacity={clarão}>
      <rect width={W} height={H} fill="#F2DBAD" opacity=".22"/>
      <g transform={`translate(${Math.floor((f+17)/83)%2 ? -385 : 0} 0)`}>
        <path d="M818 86 l-126 233 49 -16 -116 191 40 -14 -111 224 181 -290 -49 16 128 -201 -55 18Z" fill="#FFF5CC"/>
        <path d="M692 319 l-48 20 -28 48 17 -57 66 -40Z" fill="#FBE6AD"/>
      </g>
    </g>}
    {indices(Math.ceil(quantidade/5)).map(i=>{
      const u = volta(f/(51+i%3*9)+i*.618);
      const x = -97+volta(i*.381+Math.floor(f/(51+i%3*9)+i*.618)*.23)*1080 + 123*u;
      const y = 1350 + volta(i*.713)*468, s = .55+volta(i*.639)*.85;
      return <g key={i} opacity={Math.sin(Math.PI*u)} transform={`translate(${x} ${y}) scale(${s} ${s*(.89+.15*Math.sin(f*.57+i))})`}>
        <path d="M-98 4 q32 -12 53 -7 l24 -10 -4 10 45 -7 18 6 -32 8Z" fill="#974F35"/>
        <use href={`#${id}chama`}/>
        <path d="M-22 0 q-8 -10 2 -19 q3 12 11 8 q11 -9 2 -25 q20 10 15 23 q12 -2 16 -11 q3 11 -6 21Z" fill="#FFD366"/>
      </g>;
    })}
    {indices(quantidade).map(i => {
      const u = volta(f/(34+i%7*2)+amostra(i,4)), alvoY = 1340 + amostra(i,7)*540;
      const alvoX = -454+volta(i*.618+.09)*1580, s = .5+amostra(i,2)*.92;
      if (u<.7) {
        const queda = Math.pow(u/.7,1.29);
        return <use key={i} href={`#${id}gelo`} transform={`translate(${alvoX+(1-queda)*473} ${-95+(alvoY+95)*queda}) scale(${s})`}/>;
      }
      if (u<.88) {
        const p = (u-.7)/.18;
        return <path key={i} transform={`translate(${alvoX-35*p} ${alvoY-4*p*(1-p)*55*s}) rotate(${p*65}) scale(${s})`}
          d="M-9 -2 l6 -8 10 2 3 8 -7 9 -10 -3Z" fill="#C5DCE1" stroke="#566878" strokeWidth={2.4}/>;
      }
      const p=(u-.88)/.12;
      return <path key={i} transform={`translate(${alvoX-35} ${alvoY}) scale(${s})`} opacity={1-p} fill="#DCECF1" stroke="#738597" strokeWidth={1.5}
        d={[-1,0,1].map((k) => `M${k*(7+30*p)} ${-3-4*p*(1-p)*(14+9*(1-Math.abs(k)))} l-5 -4 4 -6 6 4Z`).join(" ")}/>;
    })}
  </g>;
};

const Escuridao = ({ f, avanco, luz, id }: { f: number; avanco: number; luz: number; id: string }) => {
  const borda = -205 + (luz+425)*avanco;
  return <g>
    <defs>
      <linearGradient id={id+"breu"} gradientUnits="userSpaceOnUse" x1={borda-210} x2={borda} y1="0" y2="0">
        <stop stopColor="#101523" stopOpacity=".985"/><stop offset=".52" stopColor="#182031" stopOpacity=".9"/><stop offset="1" stopColor="#283043" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id={id+"faixa"} gradientUnits="userSpaceOnUse" x1={luz-66} x2={luz} y1="0" y2="0">
        <stop stopColor="white"/><stop offset="1" stopColor="black"/>
      </linearGradient>
      <mask id={id+"sombra"}><rect width={W} height={H} fill={`url(#${id}faixa)`}/></mask>
    </defs>
    <g mask={`url(#${id}sombra)`}>
      <rect width={W} height={H} fill={`url(#${id}breu)`}/>
      {avanco<1 && indices(7).map(i=>{
        const x=borda-169+45*Math.sin(f/24+i), y=i*318+23*Math.sin(f/26+i);
        return <path key={i} transform={`translate(${x} ${y})`}
          d="M-91 -65 Q-6 -77 48 -42 Q105 -58 150 -22 Q203 -30 254 8 Q186 -7 139 18 Q99 47 19 49 Q-32 79 -94 49Z"
          fill="#20283B" opacity={.27*Math.sin(Math.PI*avanco)}/>;
      })}
      {indices(9).map(i=><path key={i} transform={`translate(${borda-68+37*Math.sin(f/38+i)} ${100+i*224+18*Math.sin(f/27+i)})`}
        d="M-1520 15 Q-1130 -80 -907 -14 T-480 -16 Q-262 -68 -122 -36 L-16 -9 Q-149 -33 -277 -1 Q-418 41 -631 23 T-1002 31 Q-1202 63 -1520 44Z"
        fill={i%2?"#343B50":"#2B3448"} opacity={.19+.05*Math.sin(f/39+i)}/>)}
    </g>
  </g>;
};

type PragaProps = { tipo: Tipo; dur: number; t0?: number; t1?: number; densidade?: number; x0?: number; x1?: number; luz_x?: number };
/** Camada transparente sobre o elenco. t0/t1 delimitam entrada e saída inclusivas
 * (0..1, do primeiro ao último frame). x0/x1 recortam em px; luz_x inicia a área
 * preservada à direita. densidade multiplica a população, limitada a 1,5. */
export const Praga: React.FC<PragaProps> = ({ tipo, dur, t0 = 0, t1 = 1, densidade = 1, x0 = 0, x1 = W, luz_x }) => {
  const frame = useCurrentFrame(), id = React.useId(), tempo = fase(frame,dur);
  const f = frame - t0*Math.max(1,dur-1), t = entre(tempo,t0,t1);
  const dens = Math.min(1.5, Math.max(0,densidade));
  if (tempo<=t0 || tempo>=t1 || x1<=x0 || dens===0) return null;
  const alpha = suave(t/.13)*suave((1-t)/.17);
  const bases = { ras: 28, mosquitos: 42, moscas: 38, gafanhotos: 40, granizo: 57, escuridao: 0 };
  const enxame = { f, quantidade: Math.ceil(bases[tipo]*dens), id };
  return <Quadro>
    <defs><clipPath id={id+"area"}><rect x={x0} width={x1-x0} height={H}/></clipPath></defs>
    <g clipPath={`url(#${id}area)`} opacity={alpha}>
      {tipo==="ras" && <Ras {...enxame}/>}
      {tipo==="mosquitos" && <Mosquitos {...enxame}/>}
      {tipo==="moscas" && <Moscas {...enxame}/>}
      {tipo==="gafanhotos" && <Gafanhotos {...enxame} avanco={suave(t/.42)}/>}
      {tipo==="granizo" && <Granizo {...enxame}/>}
      {tipo==="escuridao" && <Escuridao id={id} f={f} avanco={suave(t/.65)} luz={luz_x ?? W+90}/>}
    </g>
  </Quadro>;
};
