// Reels Omni "Curtida não paga boleto" (motion). Regras: Cerebro Claude\Omni Marketing\Omni - Regras de vídeo (motion).md
// Narração contínua numa faixa só (public/omni_curtida/voz.wav); tempos das palavras vieram de palavras.json (faster-whisper).
// Textos na faixa do meio (y ~820-1160); gráficos em cima. Ease 65/65 em tudo. Coração e botão atravessam cenas (match cut).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMichroma } from "@remotion/google-fonts/Michroma";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

export const { fontFamily: MICH } = loadMichroma();
export const { fontFamily: KANIT } = loadKanit("normal", { weights: ["300", "500", "600"] });
export const NEON = "#00FF00", BG = "#0D0D0D", TXT = "#F2F2F2", GRAY = "#888888";
export const EASE = Easing.bezier(0.65, 0, 0.35, 1);
export const GLOW = `0 0 8px ${NEON}aa, 0 0 24px ${NEON}66, 0 0 60px ${NEON}44`;
const PRE = 10;
const T = (s: number) => PRE + Math.round(s * 30); // segundo da fala -> quadro
export const DURACAO = T(29.2) + 50;

export const tw = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const bnc = (f: number, at: number, d = 12) => spring({ frame: f - at, fps: 30, config: { damping: d, stiffness: 150 } });

export const BlurChars: React.FC<{ text: string; f: number; at: number; size: number; color?: string; glow?: boolean; gap?: number }> =
  ({ text, f, at, size, color = TXT, glow, gap = 1.1 }) => (
    <span style={{ fontFamily: MICH, fontSize: size, color, whiteSpace: "pre", textShadow: glow ? GLOW : undefined }}>
      {[...text].map((c, i) => {
        const p = tw(f, at + i * gap, at + i * gap + 10);
        return <span key={i} style={{ display: "inline-block", opacity: p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * 24}px)` }}>{c === " " ? " " : c}</span>;
      })}
    </span>
  );
export const Sweep: React.FC<{ f: number; at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ f, at, children, style }) => {
  const x = tw(f, at, at + 22, 130, -30);
  return (
    <span style={{ position: "relative", display: "inline-block", ...style }}>
      {children}
      <span aria-hidden style={{ position: "absolute", inset: "-10% -5%", mixBlendMode: "screen", opacity: f > at && f < at + 24 ? 1 : 0,
        background: `linear-gradient(105deg, transparent ${x - 12}%, rgba(255,255,255,.85) ${x}%, transparent ${x + 12}%)` }} />
    </span>
  );
};
export const Pill: React.FC<{ f: number; at: number; children: React.ReactNode; size: number }> = ({ f, at, children, size }) => {
  const s = bnc(f, at, 13);
  return (
    <Sweep f={f} at={at + 12} style={{ transform: `rotate(-2deg) scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 1.4), borderRadius: 999 }}>
      <span style={{ display: "inline-block", background: NEON, color: BG, fontFamily: MICH, fontSize: size, padding: `${size * 0.3}px ${size * 0.5}px`, borderRadius: 999,
        boxShadow: `0 0 0 8px ${BG}, 0 0 0 10px ${NEON}, 0 0 50px ${NEON}88, 0 0 120px ${NEON}44`, lineHeight: 1 }}>{children}</span>
    </Sweep>
  );
};
export const Swap: React.FC<{ f: number; at: number; a: React.ReactNode; b: React.ReactNode }> = ({ f, at, a, b }) => {
  const p = tw(f, at, at + 10);
  return (
    <span style={{ display: "inline-grid", justifyItems: "center" }}>
      <span style={{ gridArea: "1/1", opacity: 1 - p, filter: `blur(${p * 16}px)`, transform: `scale(${1 + p * 0.1})` }}>{a}</span>
      <span style={{ gridArea: "1/1", opacity: p, filter: `blur(${(1 - p) * 16}px)`, transform: `scale(${0.9 + p * 0.1})` }}>{b}</span>
    </span>
  );
};
// bloco de texto: entra e sai com desfoque, sempre na faixa do meio
export const Bloco: React.FC<{ f: number; de: number; ate: number; y?: number; children: React.ReactNode }> = ({ f, de, ate, y = 900, children }) => {
  if (f < de - 2 || f > ate + 10) return null;
  const o = tw(f, ate - 2, ate + 8);
  return <div style={{ position: "absolute", left: 50, right: 50, top: y, textAlign: "center", lineHeight: 1.22, opacity: 1 - o, filter: `blur(${o * 14}px)`, transform: `scale(${1 + o * 0.06})` }}>{children}</div>;
};
export const M = (s: number, extra: React.CSSProperties = {}) => ({ fontFamily: MICH, fontSize: s, color: TXT, ...extra });

export const Fundo: React.FC<{ f: number }> = ({ f }) => {
  const a = f / 90, m = "radial-gradient(ellipse 60% 55% at 50% 45%, #000, transparent)";
  return (
    <AbsoluteFill style={{ background: BG }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 40% at ${50 + Math.sin(a) * 14}% ${42 + Math.cos(a * 0.7) * 8}%, #00ff0022, transparent 70%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 50% 30% at ${50 - Math.sin(a * 0.8) * 20}% 85%, #00990018, transparent 70%)` }} />
      <AbsoluteFill style={{ opacity: 0.06, backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "90px 90px",
        backgroundPosition: `0 ${f * 0.4}px`, maskImage: m, WebkitMaskImage: m }} />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = random(`x${i}`) * 1080, y = (random(`y${i}`) * 1920 - f * (0.6 + random(`s${i}`) * 1.6) + 1920 * 4) % 1920;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4, height: 4, borderRadius: 4, background: NEON, opacity: 0.15 + random(`o${i}`) * 0.35, boxShadow: `0 0 10px ${NEON}` }} />;
      })}
    </AbsoluteFill>
  );
};

const Coracao: React.FC<{ size: number; cheio: number; cor?: string }> = ({ size, cheio, cor = NEON }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ overflow: "visible", filter: cheio > 0.5 ? `drop-shadow(0 0 10px ${cor}) drop-shadow(0 0 30px ${cor}88)` : undefined }}>
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.2 0 3.6 1.3 5.2 3.2 1.6-1.9 3-3.2 5.2-3.2 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"
      fill={cor} fillOpacity={cheio} stroke={cor} strokeWidth={1.6} />
  </svg>
);

export const VideoOmniCurtida: React.FC = () => {
  const f = useCurrentFrame();
  const cam = 1 + 0.04 * (f / DURACAO) + Math.sin(f / 60) * 0.005;
  // punch-in de câmera nos impactos
  const punch = [T(1.54), T(5.44), T(18.44), T(28.08)].reduce((acc, at) => acc + 0.035 * Math.max(0, 1 - Math.abs(f - at - 3) / 9), 0);

  // ---------- cartão do post (cenas 1 e 5) ----------
  const postIn = tw(f, 2, 18), postOut = tw(f, T(2.5), T(3.1)), postBack = tw(f, T(10.1), T(10.7)), postEnd = tw(f, T(19.2), T(19.8));
  const postVis = postIn * (1 - postOut) + postBack * (1 - postEnd);
  const likes = Math.round(tw(f, T(0.68), T(1.5), 0, 1000));

  // ---------- coração que atravessa as cenas ----------
  const hX = interpolate(f, [T(5.2), T(6.1), T(6.5), T(7.1)], [250, 560, 400, 540], { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hY = interpolate(f, [T(5.2), T(6.1), T(6.5), T(7.1)], [620, 470, 300, 470], { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hSize = interpolate(f, [T(5.2), T(6.1), T(7.1)], [64, 150, 200], { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hVis = f < T(5.2) ? postVis : f < T(10.2) ? 1 - tw(f, T(9.7), T(10.2)) : 0;
  const hCheio = f < T(5.2) ? tw(f, T(0.68), T(0.9)) * (1 - tw(f, T(1.54), T(1.8)) * 0.8) : f < T(7.5) ? 0.2 : tw(f, T(7.5), T(7.7));
  const hCor = f >= T(1.54) && f < T(7.5) ? GRAY : NEON;
  const hShake = f > T(1.54) && f < T(2.4) ? Math.sin(f * 2.3) * 8 * (1 - tw(f, T(1.6), T(2.4))) : 0;
  const hPop = f >= T(7.5) && f < T(9) ? 1 + 0.25 * Math.max(0, 1 - Math.abs(f - T(7.5) - 3) / 6) : 1;

  // cursor (cena 4)
  const curIn = tw(f, T(7.0), T(7.45));
  const curX = f < T(9.46) ? interpolate(curIn, [0, 1], [900, 575]) : interpolate(tw(f, T(9.46), T(10.0)), [0, 1], [575, 1250]);
  const curY = f < T(9.46) ? interpolate(curIn, [0, 1], [700, 500]) : interpolate(tw(f, T(9.46), T(10.0)), [0, 1], [500, 380]);
  const curBlur = f > T(9.46) && f < T(10) ? 8 : 0;

  // boleto (cena 3)
  const bolIn = tw(f, T(5.3), T(5.8)), bolOut = tw(f, T(7.0), T(7.4));
  const bolHit = f > T(6.1) && f < T(6.6) ? Math.sin((f - T(6.1)) * 1.4) * 10 * (1 - tw(f, T(6.1), T(6.6))) : 0;

  // botão CTA (cenas 5-6) que vira 3 botões (cena 7)
  const btnIn = tw(f, T(11.5), T(12.0));
  const btnFill = tw(f, T(17.54), T(18.2));
  const btnSplit = tw(f, T(21.9), T(22.5));
  const chips = ["Chama no direct", "Clica no link", "Pede o orçamento"];
  const chipAt = [T(22.4), T(23.62), T(24.66)];

  // rede do "algoritmo" (cena 2)
  const algIn = tw(f, T(3.0), T(3.6)), algOut = tw(f, T(5.0), T(5.4));

  return (
    <AbsoluteFill style={{ background: BG, fontFamily: KANIT }}>
      <Sequence from={PRE} layout="none"><Audio src={staticFile("omni_curtida/voz.wav")} /></Sequence>
      <Fundo f={f} />
      <AbsoluteFill style={{ transform: `scale(${cam + punch})` }}>
        {algIn > 0 && algOut < 1 && (
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: algIn * (1 - algOut), filter: `blur(${algOut * 10}px)` }}>
            {Array.from({ length: 14 }).map((_, i) => {
              const x1 = 140 + random(`a${i}`) * 800, y1 = 260 + random(`b${i}`) * 480, x2 = 140 + random(`c${i}`) * 800, y2 = 260 + random(`d${i}`) * 480;
              const p = tw(f, T(3.0) + i * 2, T(3.0) + i * 2 + 14);
              return <g key={i}>
                <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={NEON} strokeOpacity={0.35} strokeWidth={2} />
                <circle cx={x1} cy={y1} r={7 * p} fill={NEON} style={{ filter: `drop-shadow(0 0 8px ${NEON})` }} />
              </g>;
            })}
          </svg>
        )}

        {postVis > 0.01 && (
          <div style={{ position: "absolute", left: 190, top: 200, width: 700, opacity: postVis, filter: `blur(${(1 - postVis) * 16}px)`,
            transform: `translateY(${(1 - postVis) * 60}px) scale(${0.92 + postVis * 0.08})`, background: "#111", border: "1px solid #2A2A2A", borderRadius: 28, padding: 26 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 54, height: 54, borderRadius: 54, border: `3px solid ${NEON}`, background: "#1A1A1A" }} />
              <div style={{ color: TXT, fontWeight: 500, fontSize: 28 }}>seu.negocio</div>
            </div>
            <div style={{ marginTop: 20, height: 300, borderRadius: 18, background: `radial-gradient(circle at 30% 30%, #00ff0055, #0b2a0b 60%, #0d0d0d)` }} />
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 20, height: 64 }}>
              <span style={{ width: 64 }} />
              <span style={{ color: TXT, fontSize: 30, fontWeight: 600 }}>{f < T(10) ? likes.toLocaleString("pt-BR") : "1.000"} curtidas</span>
              <span style={{ marginLeft: "auto", color: GRAY, fontSize: 30, opacity: tw(f, T(1.54), T(1.9)) }}>0 vendas</span>
            </div>
            <div style={{ marginTop: 18, height: 84, borderRadius: 999, display: "grid", placeItems: "center", opacity: btnIn * (1 - btnSplit),
              border: `3px dashed ${btnFill > 0.5 ? NEON : GRAY}`, background: `rgba(0,255,0,${btnFill * 0.95})`, transform: `scale(${0.9 + 0.1 * btnIn + 0.06 * btnFill * Math.max(0, 1 - Math.abs(f - T(17.8)) / 8)})`,
              boxShadow: btnFill > 0.5 ? `0 0 40px ${NEON}88` : "none" }}>
              <Swap f={f} at={T(17.54)} a={<span style={{ fontFamily: MICH, fontSize: 34, color: GRAY, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 6)) }}>???</span>}
                b={<span style={{ fontFamily: MICH, fontSize: 30, color: BG }}>CHAMA NO DIRECT</span>} />
            </div>
          </div>
        )}
        {f > T(0.68) && f < T(2.3) && Array.from({ length: 12 }).map((_, i) => {
          const p = tw(f, T(0.68) + i * 2, T(0.68) + i * 2 + 22), ang = random(`h${i}`) * Math.PI - Math.PI;
          return <div key={i} style={{ position: "absolute", left: 250 + Math.cos(ang) * 260 * p, top: 640 + Math.sin(ang) * 300 * p, opacity: (1 - p) * (p > 0 ? 1 : 0), transform: `scale(${0.5 + p})` }}><Coracao size={36} cheio={1} /></div>;
        })}

        {bolIn > 0 && bolOut < 1 && (
          <div style={{ position: "absolute", left: 190, top: 380, width: 700, height: 300, borderRadius: 22, background: "#F2F2F2", padding: 30,
            opacity: bolIn * (1 - bolOut), transform: `translateX(${(1 - bolIn) * 700 + bolOut * -200}px) rotate(${-3 + bolHit * 0.3}deg) translateY(${bolHit}px)`, filter: `blur(${bolOut * 12}px)`,
            boxShadow: "0 30px 80px #000" }}>
            <div style={{ fontFamily: MICH, fontSize: 30, color: BG }}>BOLETO</div>
            <div style={{ fontWeight: 300, fontSize: 26, color: "#333", marginTop: 6 }}>Aluguel · Fornecedor · Salário</div>
            <div style={{ display: "flex", gap: 4, marginTop: 34, height: 110 }}>
              {Array.from({ length: 46 }).map((_, i) => <div key={i} style={{ width: 2 + ((random(`bar${i}`) * 9) | 0), background: BG, height: `${100 * tw(f, T(5.5) + i * 0.4, T(5.5) + i * 0.4 + 6)}%` }} />)}
            </div>
          </div>
        )}

        {hVis > 0.01 && (
          <div style={{ position: "absolute", left: (f < T(5.2) ? 250 : hX) - hSize / 2 + hShake, top: (f < T(5.2) ? 620 : hY) - hSize / 2, opacity: hVis, transform: `scale(${hPop})` }}>
            <Coracao size={hSize} cheio={hCheio} cor={hCor} />
          </div>
        )}
        {f > T(8.12) && f < T(9.6) && Array.from({ length: 8 }).map((_, i) => {
          const p = tw(f, T(8.12) + i * 2, T(8.12) + i * 2 + 16), ang = (i / 8) * Math.PI * 2;
          return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * 190 * p - 8, top: 470 + Math.sin(ang) * 190 * p - 8, width: 16, height: 16, background: NEON,
            transform: "rotate(45deg)", opacity: (1 - p) * (p > 0 ? 1 : 0), boxShadow: `0 0 14px ${NEON}` }} />;
        })}
        {curIn > 0 && f < T(10.1) && (
          <svg width={70} height={70} viewBox="0 0 24 24" style={{ position: "absolute", left: curX, top: curY, opacity: curIn, filter: `blur(${curBlur}px) drop-shadow(0 4px 10px #000)`,
            transform: `scale(${f > T(7.45) && f < T(7.75) ? 0.85 : 1})` }}>
            <path d="M3 2l7 19 2.6-7.4L20 11z" fill={TXT} stroke={BG} strokeWidth={1.2} />
          </svg>
        )}

        {f > T(21.9) && f < T(26.2) && chips.map((c, i) => {
          const s = bnc(f, chipAt[i], 11), out = tw(f, T(25.7), T(26.2));
          return (
            <div key={c} style={{ position: "absolute", left: 210, width: 660, top: interpolate(btnSplit, [0, 1], [740, 260 + i * 160]), height: 120, borderRadius: 999, display: "grid", placeItems: "center",
              background: s > 0.3 ? NEON : "transparent", border: `3px solid ${NEON}`, opacity: Math.min(1, 0.25 + s) * (1 - out), transform: `scale(${0.7 + 0.3 * s})`, filter: `blur(${out * 10}px)`,
              boxShadow: s > 0.3 ? `0 0 50px ${NEON}77` : "none" }}>
              <span style={{ fontFamily: KANIT, fontWeight: 600, fontSize: 40, color: s > 0.3 ? BG : NEON }}>{c}</span>
            </div>
          );
        })}
        {f > T(25.9) && f < T(28.2) && Array.from({ length: 5 }).map((_, i) => {
          const s = bnc(f, T(26.56) + i * 3, 12), out = tw(f, T(27.8), T(28.2));
          return <div key={i} style={{ position: "absolute", left: 470, top: 330, width: 140, height: 190, borderRadius: 18, background: "#1A1A1A", border: `2px solid ${NEON}`,
            transform: `rotate(${(i - 2) * 14 * s}deg) translateY(${-60 * s}px) scale(${s})`, transformOrigin: "50% 120%", opacity: 1 - out, boxShadow: `0 0 30px ${NEON}55`,
            display: "grid", placeItems: "center", fontFamily: MICH, fontSize: 48, color: NEON }}>{i + 1}</div>;
        })}
        <Img src={staticFile("omni_perfil/obj-lupa.png")} style={{ position: "absolute", left: 230, top: 160, width: 620, opacity: tw(f, T(28.0), T(28.6)) * 0.9,
          filter: `blur(${(1 - tw(f, T(28.0), T(28.6))) * 16}px)`, WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)", transform: `translateY(${Math.sin(f / 18) * 6}px)` }} />
      </AbsoluteFill>

      <Bloco f={f} de={T(0.3)} ate={T(2.5)}>
        <Swap f={f} at={T(1.54)} a={<BlurChars text="1.000 CURTIDAS" f={f} at={T(0.6)} size={62} glow />}
          b={<span style={M(70, { color: GRAY })}>0 VENDAS.</span>} />
      </Bloco>
      <Bloco f={f} de={T(2.6)} ate={T(5.2)}>
        <div><BlurChars text="O PROBLEMA NÃO É O" f={f} at={T(3.2)} size={46} /></div>
        <div style={{ position: "relative", display: "inline-block", marginTop: 14 }}>
          <BlurChars text="ALGORITMO" f={f} at={T(4.1)} size={86} />
          <div style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 8, background: NEON, boxShadow: GLOW, transformOrigin: "left", transform: `scaleX(${tw(f, T(4.6), T(5.0))})` }} />
        </div>
      </Bloco>
      <Bloco f={f} de={T(5.4)} ate={T(7.1)} y={830}>
        <div><BlurChars text="CURTIDA" f={f} at={T(5.4)} size={70} /></div>
        <div style={{ marginTop: 22 }}><Pill f={f} at={T(6.1)} size={60}>NÃO PAGA BOLETO.</Pill></div>
      </Bloco>
      <Bloco f={f} de={T(7.18)} ate={T(10.1)} y={860}>
        {([["CURTE.", T(7.5)], ["ACHA BONITO.", T(8.12)], ["VAI EMBORA.", T(9.46)]] as const).map(([w, at], i) => {
          const s = bnc(f, at, 13);
          return <div key={i} style={{ ...M(i === 2 ? 76 : 56, { color: i === 2 ? NEON : TXT, textShadow: i === 2 ? GLOW : undefined }), opacity: Math.min(1, s * 1.3), transform: `translateY(${(1 - s) * 40}px) scale(${0.85 + 0.15 * s})`, marginTop: 10 }}>{w}</div>;
        })}
      </Bloco>
      <Bloco f={f} de={T(10.22)} ate={T(13.7)} y={1000}>
        <div><BlurChars text="NENHUM POST DISSE" f={f} at={T(10.3)} size={50} /></div>
        <div style={{ marginTop: 16 }}><BlurChars text="O QUE FAZER DEPOIS." f={f} at={T(12.6)} size={54} color={NEON} glow /></div>
      </Bloco>
      <Bloco f={f} de={T(13.76)} ate={T(19.3)} y={1000}>
        <div><Swap f={f} at={T(17.54)} a={<BlurChars text="SEM CHAMADA" f={f} at={T(13.8)} size={50} />} b={<span style={M(50)}>COM CHAMADA</span>} /></div>
        <div style={{ marginTop: 20 }}>
          <Swap f={f} at={T(18.44)} a={<span style={M(72, { color: GRAY, opacity: tw(f, T(16.2), T(16.6)) })}>SÓ ENTRETÉM.</span>}
            b={<Pill f={f} at={T(18.44)} size={76}>VENDE.</Pill>} />
        </div>
      </Bloco>
      <Bloco f={f} de={T(19.4)} ate={T(25.8)} y={830}>
        <div><BlurChars text="EM TODO POST, DIGA O" f={f} at={T(19.9)} size={44} /></div>
        <div style={{ marginTop: 14 }}><Sweep f={f} at={T(22.0)}><BlurChars text="PRÓXIMO PASSO." f={f} at={T(21.3)} size={74} color={NEON} glow /></Sweep></div>
      </Bloco>
      <Bloco f={f} de={T(25.9)} ate={T(27.9)} y={880}>
        <div><BlurChars text="QUER 5 CHAMADAS" f={f} at={T(26.0)} size={56} /></div>
        <div><BlurChars text="PRONTAS?" f={f} at={T(27.0)} size={70} color={NEON} glow /></div>
      </Bloco>
      {f >= T(28.0) && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 860, textAlign: "center" }}>
          <div><BlurChars text="COMENTA" f={f} at={T(28.05)} size={66} /></div>
          <div style={{ marginTop: 26 }}><Pill f={f} at={T(28.45)} size={88}>PRÓXIMO</Pill></div>
          <div style={{ marginTop: 60, fontWeight: 300, fontSize: 28, color: GRAY, opacity: tw(f, T(28.9), T(29.4)) }}>@the.omni.mkt</div>
        </div>
      )}

      <Img src={staticFile("omni_perfil/logo-nome.png")} style={{ position: "absolute", top: 110, left: "50%", height: 46, transform: "translateX(-50%)", opacity: tw(f, 4, 20) }} />
      {[T(2.55), T(5.3), T(10.15), T(13.7), T(19.35), T(25.85), T(28.0)].map((at, i) => {
        const o = Math.max(0, 1 - Math.abs(f - at) / 5) * 0.5;
        return o ? <AbsoluteFill key={i} style={{ opacity: o, background: `linear-gradient(${100 + i * 25}deg, transparent 20%, ${NEON}99 50%, transparent 80%)`, mixBlendMode: "screen" }} /> : null;
      })}
      <AbsoluteFill style={{ background: BG, opacity: tw(f, DURACAO - 14, DURACAO - 1) }} />
    </AbsoluteFill>
  );
};
