// Reels Omni "Essa clínica não existe": perfil, posts e site da Solenne (cliente de exemplo) feitos pela Omni.
// Narração ElevenLabs (Márcio Duarte) em public/omni_solenne/voz.wav; tempos de palavras.json. Trilha calma baixinha (pedido do Ephram).
// Parte da Solenne em creme/terracota com Instrument Serif; o final vira a marca Omni (Michroma/Kanit, preto e verde).
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BG, BlurChars, EASE, Fundo, KANIT, MICH, NEON, Pill, TXT, bnc, tw } from "../omni_curtida/Video";

const P = (f: string) => staticFile("omni_solenne/" + f);
const h = delayRender("fontes da Solenne");
Promise.all([
  new FontFace("ISerif", `url(${P("fontes/InstrumentSerif-Regular.ttf")})`).load(),
  new FontFace("ISerif", `url(${P("fontes/InstrumentSerif-Italic.ttf")})`, { style: "italic" }).load(),
  new FontFace("ISans", `url(${P("fontes/InstrumentSans.ttf")})`, { weight: "400 700" }).load(),
]).then((fs) => { fs.forEach((x) => document.fonts.add(x)); continueRender(h); });

const SERIF = "ISerif", SANS = "ISans";
const CREME = "#f5efe7", TINTA = "#2b1d16", TERRA = "#a3482a", ACC = "#e3a27f";
const V0 = 30; // a voz começa em 1 s
const T = (s: number) => V0 + Math.round(s * 30);
export const DURACAO = T(51.3) + 90;

// celular: tela 600 x 1298 (escala 1,538 sobre a página de 390 x 844)
const K = 600 / 390, SW = 600, SH = 1298, BZ = 18, PX = 540 - SW / 2 - BZ, PY = 470;

// ---------- peças ----------
const Linha: React.FC<{ f: number; at: number; ate?: number; partes: [string, boolean?][]; size?: number; y?: number; cor?: string }> = ({ f, at, ate = 1e9, partes, size = 84, y = 190, cor = TINTA }) => {
  if (f < at - 1 || f > ate + 12) return null;
  const sai = tw(f, ate, ate + 10);
  let i = 0;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: "center", fontFamily: SERIF, fontSize: size, lineHeight: 1.02, letterSpacing: "-0.02em", color: cor,
      opacity: 1 - sai, filter: `blur(${sai * 14}px)` }}>
      {partes.map(([t, it], k) => (
        <React.Fragment key={k}>
          {t.split(" ").map((w, j) => {
            const p = tw(f, at + (i++) * 3, at + i * 3 + 9);
            return <span key={j} style={{ display: "inline-block", whiteSpace: "pre", fontStyle: it ? "italic" : "normal", color: it ? TERRA : cor, opacity: p, filter: `blur(${(1 - p) * 12}px)`, transform: `translateY(${(1 - p) * 18}px)` }}>{w + " "}</span>;
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

const Celular: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; w?: number }> = ({ children, style, w = SW }) => {
  const s = w / SW;
  return (
    <div style={{ position: "absolute", width: (SW + BZ * 2) * s, height: (SH + BZ * 2) * s, borderRadius: 92 * s, background: "#1a1310", padding: BZ * s,
      boxShadow: "0 40px 90px rgba(60,30,15,.35), 0 0 0 2px #3a2a22 inset", ...style }}>
      <div style={{ position: "relative", width: SW * s, height: SH * s, borderRadius: 76 * s, overflow: "hidden", background: "#fff" }}>
        {children}
        <div style={{ position: "absolute", left: "50%", top: 14 * s, width: 170 * s, height: 46 * s, marginLeft: -85 * s, borderRadius: 30 * s, background: "#000" }} />
      </div>
    </div>
  );
};

// tela do perfil (imagem 390 x 928 em 3x), com marcador nas linhas da bio
const BIO = [195, 213, 231, 249, 267, 285, 305];
const Perfil: React.FC<{ f: number; rol: number; marcas: { linha: number; at: number }[]; s?: number }> = ({ f, rol, marcas, s = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: -rol * K * s, width: SW * s }}>
    <Img src={P("perfil.png")} style={{ width: SW * s, display: "block" }} />
    {marcas.map(({ linha, at }, i) => {
      const p = tw(f, at, at + 9);
      return <div key={i} style={{ position: "absolute", left: 12 * K * s, top: (BIO[linha] + 1) * K * s, height: 17 * K * s, width: 330 * K * s * p, background: ACC, opacity: 0.38, borderRadius: 4 * s, mixBlendMode: "multiply" }} />;
    })}
  </div>
);

const Video: React.FC<{ src: string; de: number; ate: number; inicio: number; vel: number; f: number }> = ({ src, de, ate, inicio, vel, f }) => {
  if (f < de - 6 || f > ate + 6) return null;
  const o = Math.min(tw(f, de - 6, de + 2), 1 - tw(f, ate - 2, ate + 6));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Sequence from={de - 6} layout="none">
        <OffthreadVideo src={P("site/" + src)} startFrom={Math.round(inicio * 30)} playbackRate={vel} muted style={{ width: SW, height: SH, objectFit: "cover" }} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Chip: React.FC<{ f: number; at: number; t: string }> = ({ f, at, t }) => {
  const s = bnc(f, at, 13);
  return <span style={{ display: "inline-block", margin: "0 10px", padding: "16px 34px", borderRadius: 999, background: TERRA, color: CREME, fontFamily: SANS, fontWeight: 600, fontSize: 38,
    opacity: Math.min(1, s * 1.5), transform: `scale(${0.8 + 0.2 * s})` }}>{t}</span>;
};

// ---------- vídeo ----------
export const VideoOmniSolenne: React.FC = () => {
  const f = useCurrentFrame();

  // posts: qual cartão grande aparece e quando (tempos da fala)
  const cartoes: [string, number, number][] = [
    ["post-5.png", 14.9, 17.7], ["post-2.png", 17.7, 21.18],
    ["post-1.png", 24.5, 25.48], ["post-6.png", 25.48, 26.1], ["post-4.png", 26.1, 26.6], ["post-3.png", 26.6, 27.74],
  ];
  const emPosts = f >= T(14.44) && f < T(27.9);
  const mosaico = f >= T(21.18) - 4 && f < T(24.5) + 8;

  // câmera do celular
  const entra = tw(f, T(-0.4), T(1.6));
  const zoomBio = tw(f, T(7.2), T(8.6)) - tw(f, T(13.8), T(14.6));
  const zoomLink = tw(f, T(27.9), T(29.0)) - tw(f, T(30.1), T(31.0));
  const fundoPosts = tw(f, T(14.3), T(15.0)) - tw(f, T(27.6), T(28.4));
  const trio = tw(f, T(42.9), T(43.5));
  const escala = 1 + 0.75 * zoomBio + 0.6 * zoomLink - 0.12 * fundoPosts;
  const origemY = zoomLink > 0 ? 971 : 885;
  const deslY = (1000 - 885) * zoomBio + (1000 - 971) * zoomLink + (1 - entra) * 1500;
  const rol = 84 * (tw(f, T(13.9), T(14.7)) - tw(f, T(27.8), T(28.6)));
  const naTela = f < T(30.2) ? "perfil" : "site";
  const flash = f > T(29.9) && f < T(30.5) ? 1 - Math.abs(f - T(30.2)) / 9 : 0;
  const deriva = Math.sin(f / 70) * 6;

  // fim Omni
  const omni = tw(f, T(46.9), T(47.5));

  return (
    <AbsoluteFill style={{ background: CREME, overflow: "hidden" }}>
      {/* fundo creme com luz pêssego andando */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 45% at ${50 + Math.sin(f / 80) * 18}% ${40 + Math.cos(f / 95) * 10}%, #f1d6bd, transparent 70%), linear-gradient(170deg, #f7ede2, #ecdcc8)` }} />

      {/* celular */}
      {f < T(43.6) && (
        <div style={{ position: "absolute", inset: 0, transformOrigin: `540px ${origemY}px`,
          transform: `translateY(${deslY}px) scale(${escala * (1 - 0.5 * trio)}) perspective(1600px) rotateX(${(1 - entra) * 22}deg) rotateY(${deriva * 0.4}deg)`,
          opacity: 1 - trio, filter: fundoPosts > 0 ? `blur(${fundoPosts * 8}px)` : undefined }}>
          <Celular style={{ left: PX, top: PY, opacity: 1 - fundoPosts * 0.55 }}>
            {naTela === "perfil" ? (
              <Perfil f={f} rol={rol} marcas={[{ linha: 2, at: T(11.0) }, { linha: 3, at: T(12.0) }, { linha: 4, at: T(13.4) }, { linha: 6, at: T(28.4) }]} />
            ) : (
              <>
                <Video f={f} src="capa.mp4" de={T(30.2)} ate={T(33.0)} inicio={1.0} vel={1.3} />
                <Video f={f} src="quiz.mp4" de={T(33.0)} ate={T(35.36)} inicio={0.6} vel={2.0} />
                <Video f={f} src="lente.mp4" de={T(35.36)} ate={T(37.86)} inicio={0.2} vel={1.15} />
                <Video f={f} src="laser.mp4" de={T(37.86)} ate={T(40.74)} inicio={0.2} vel={1.3} />
                <Video f={f} src="agendar.mp4" de={T(40.74)} ate={T(43.4)} inicio={0.3} vel={1.4} />
              </>
            )}
            {/* toque no link da bio */}
            {f > T(28.9) && f < T(29.9) && (() => {
              const p = tw(f, T(29.1), T(29.6));
              return <div style={{ position: "absolute", left: 140 * K - 40, top: 314 * K - 40, width: 80, height: 80, borderRadius: 80, border: "4px solid " + TERRA, background: TERRA + "33",
                transform: `scale(${0.6 + p})`, opacity: 1 - p * 0.9 }} />;
            })()}
            <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
          </Celular>
        </div>
      )}

      {/* cartões dos posts */}
      {emPosts && !mosaico && cartoes.map(([img, de, ate], i) => {
        const a = T(de), b = T(ate);
        if (f < a - 2 || f > b + 12) return null;
        const p = tw(f, a - 2, a + 12), q = tw(f, b - 2, b + 10);
        const x = (1 - p) * 700 - q * 700, r = (1 - p) * 8 - q * 8;
        return <Img key={i} src={P(img)} style={{ position: "absolute", left: 540 - 380, top: 520, width: 760, height: 950, borderRadius: 26, objectFit: "cover",
          boxShadow: "0 40px 90px rgba(60,30,15,.35)", transform: `translateX(${x}px) rotate(${r}deg) scale(${1 + 0.03 * Math.sin((f - a) / 40)})`, opacity: Math.min(p * 1.4, 1 - q * 0.6) }} />;
      })}
      {mosaico && ["post-5.png", "post-6.png", "post-4.png", "post-3.png", "post-2.png", "post-1.png"].map((img, i) => {
        const a = T(21.18) + i * 3, p = bnc(f, a, 14), sai = tw(f, T(24.3), T(24.6));
        const c = i % 3, l = Math.floor(i / 3);
        return <Img key={img} src={P(img)} style={{ position: "absolute", left: 90 + c * 310, top: 560 + l * 400, width: 280, height: 350, borderRadius: 16, objectFit: "cover",
          boxShadow: "0 20px 50px rgba(60,30,15,.3)", opacity: Math.min(1, p * 1.4) * (1 - sai), transform: `scale(${(0.7 + 0.3 * p) * (1 - sai * 0.2)}) rotate(${(c - 1) * 2 * (1 - p)}deg)` }} />;
      })}

      {/* trio final: perfil, conteúdo, site */}
      {f >= T(42.9) && f < T(47.6) && (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - omni, filter: `blur(${omni * 12}px)` }}>
          {[
            { at: T(43.18), x: 70, el: <Celular w={290} style={{ position: "relative" }}><Perfil f={f} rol={0} marcas={[]} s={290 / SW} /></Celular> },
            { at: T(43.98), x: 395, el: <Img src={P("post-5.png")} style={{ width: 290, height: 362, borderRadius: 16, marginTop: 155, boxShadow: "0 30px 60px rgba(60,30,15,.3)" }} /> },
            { at: T(44.86), x: 720, el: <Celular w={290} style={{ position: "relative" }}><Img src={P("site/capa.png")} style={{ width: 290, display: "block" }} /></Celular> },
          ].map(({ at, x, el }, i) => {
            const s = bnc(f, at, 14);
            return <div key={i} style={{ position: "absolute", left: x, top: 690, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 80 + Math.sin((f + i * 30) / 40) * 8}px) scale(${0.85 + 0.15 * s})` }}>{el}</div>;
          })}
        </div>
      )}

      {/* faixa creme atrás dos títulos, para o celular ampliado não encostar no texto */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 420, background: "linear-gradient(180deg, #f6ece1 0%, #f6ece1 62%, rgba(246,236,225,0) 100%)", opacity: Math.max(zoomBio, zoomLink) }} />
      {/* textos de cima (parte Solenne) */}
      <Linha f={f} at={T(0.1)} ate={T(1.9)} partes={[["Essa clínica"], ["não existe.", true]]} size={110} y={170} />
      <Linha f={f} at={T(2.14)} ate={T(5.7)} partes={[["Tudo aqui foi a"], ["Omni", true], ["que fez."]]} y={180} />
      <Linha f={f} at={T(5.92)} ate={T(8.9)} partes={[["Começa pelo"], ["Instagram", true]]} />
      <Linha f={f} at={T(9.0)} ate={T(14.2)} partes={[["Uma bio em"], ["quatro linhas", true]]} y={150} />
      <Linha f={f} at={T(14.44)} ate={T(21.0)} partes={[["Posts com a"], ["identidade", true], ["da clínica"]]} y={140} size={76} />
      <Linha f={f} at={T(21.18)} ate={T(24.3)} partes={[["Cada post responde uma"], ["dúvida real", true]]} y={140} size={76} />
      {[["Melasma.", 24.5, 25.4], ["Acne.", 25.48, 26.05], ["Laser.", 26.1, 26.55], ["Firmeza.", 26.6, 27.7]].map(([t, a, b]) => (
        <Linha key={t as string} f={f} at={T(a as number)} ate={T(b as number)} partes={[[t as string, true]]} size={120} y={170} />
      ))}
      <Linha f={f} at={T(27.74)} ate={T(30.4)} partes={[["O link leva direto"], ["para o site", true]]} />
      <Linha f={f} at={T(30.68)} ate={T(32.9)} partes={[["Um site"], ["sob medida", true]]} />
      <Linha f={f} at={T(33.0)} ate={T(35.2)} partes={[["Quiz da"], ["pele", true]]} />
      <Linha f={f} at={T(35.36)} ate={T(37.7)} partes={[["A pele"], ["de perto", true]]} />
      <Linha f={f} at={T(37.86)} ate={T(40.6)} partes={[["Laser,"], ["passo a passo", true]]} />
      <Linha f={f} at={T(40.74)} ate={T(43.0)} partes={[["Agenda no"], ["WhatsApp", true]]} />
      <Linha f={f} at={T(43.18)} ate={T(45.7)} partes={[["Perfil, conteúdo"], ["e site", true]]} />
      <Linha f={f} at={T(45.92)} ate={T(47.0)} partes={[["falando a"], ["mesma língua", true]]} />

      {/* chips de identidade */}
      {f >= T(17.8) && f < T(21.4) && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center", opacity: 1 - tw(f, T(21.0), T(21.4)) }}>
          <Chip f={f} at={T(17.96)} t="cores" /><Chip f={f} at={T(19.16)} t="fontes" /><Chip f={f} at={T(20.38)} t="tom" />
        </div>
      )}
      {/* @ da Solenne embaixo, na parte do Instagram */}
      {f > T(5.9) && f < T(14.4) && <div style={{ position: "absolute", left: 0, right: 0, top: 1820, textAlign: "center", fontFamily: SANS, fontSize: 30, color: TINTA, opacity: 0.55 * tw(f, T(5.9), T(6.4)) }}>@solenne.dermato</div>}

      {/* final Omni */}
      {omni > 0 && (
        <AbsoluteFill style={{ opacity: omni }}>
          <Fundo f={f} />
          <div style={{ position: "absolute", left: 60, right: 60, top: 700, textAlign: "center" }}>
            <div style={{ fontFamily: KANIT, fontWeight: 300, fontSize: 52, color: TXT, opacity: tw(f, T(47.2), T(47.6)) }}>É isso que a</div>
            <div style={{ marginTop: 30 }}><BlurChars text="OMNI" f={f} at={T(47.9)} size={170} glow gap={3} /></div>
            <div style={{ marginTop: 30, fontFamily: KANIT, fontWeight: 300, fontSize: 52, color: TXT, opacity: tw(f, T(48.5), T(49.0)) }}>faz pela sua <span style={{ color: NEON, fontWeight: 500 }}>marca.</span></div>
            <div style={{ marginTop: 120 }}><Pill f={f} at={T(50.0)} size={50}>CHAMA NO DIRECT ↓</Pill></div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1740, textAlign: "center", fontFamily: KANIT, fontSize: 34, color: "#888", opacity: tw(f, T(50.4), T(50.9)) }}>@the.omni.mkt</div>
        </AbsoluteFill>
      )}

      {/* som */}
      <Sequence from={V0}><Audio src={P("voz.wav")} /></Sequence>
      <Audio src={P("musica.mp3")} volume={(x) => 0.13 * interpolate(x, [0, 30, DURACAO - 60, DURACAO], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      {[T(14.3), T(27.8), T(42.9), T(46.9)].map((at) => <Sequence key={at} from={at} durationInFrames={20}><Audio src={P("whoosh.wav")} volume={0.22} /></Sequence>)}
      {[T(14.9), T(17.7), T(24.5)].map((at) => <Sequence key={at} from={at} durationInFrames={12}><Audio src={P("pop.wav")} volume={0.16} /></Sequence>)}
      <Sequence from={T(29.1)} durationInFrames={10}><Audio src={P("clique.wav")} volume={0.3} /></Sequence>
      <Sequence from={T(50.0)} durationInFrames={12}><Audio src={P("pop.wav")} volume={0.2} /></Sequence>
    </AbsoluteFill>
  );
};
