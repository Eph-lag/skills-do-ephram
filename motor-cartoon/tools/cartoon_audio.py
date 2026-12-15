"""ÁUDIO DO CARTOON 2D: voz + trilha que muda com o CLIMA de cada cena + efeitos.
Uso:  python tools/cartoon_audio.py <nome>
Lê   src/videos/<nome>/roteiro.json
Gera public/<nome>/voz/cNN.mp3, public/<nome>/audio.wav (-15 LUFS) e src/videos/<nome>/timeline.json

VOZ (campo "voz" no roteiro):
  "voicestudio" (padrão desde 2026-11-22) -> perfil "Narrador Cartoons" do VoiceStudio (localhost:3900), PT-BR clonado.
      Velocidade por clima (nunca lenta, pedido do usuário). Se o VoiceStudio estiver fechado, cai no edge-tts.
  "edge"  -> edge-tts pt-BR-AntonioNeural.   "voz_externa": true -> usa os mp3 que já estão na pasta.
CLIMA (campo "clima" em cada cena): neutro | suspense | tensao | impacto | alegria | calma
  muda a trilha (suspense = batida de coração, tensão = pulso que sobe, alegria = acorde maior com sininhos, calma = fundo suave),
  e põe efeito no começo da cena (impacto = estrondo, tensão = vento rápido, alegria = brilho).
  Cenas com "tempestade": chuva + trovão no mesmo instante do relâmpago do cenário Navio.
"""
import asyncio, json, os, subprocess, sys, math, hashlib, urllib.request
NOME = sys.argv[1]
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROT = os.path.join(RAIZ, "src", "videos", NOME, "roteiro.json")
PUB = os.path.join(RAIZ, "public", NOME)
VOZ = os.path.join(PUB, "voz")
os.makedirs(VOZ, exist_ok=True)
EDGE = "pt-BR-AntonioNeural"
VS = "http://localhost:3900"
PERFIL = "Narrador Mark (expressivo)"  # desde 2026-11-23 (antes: "Narrador Cartoons", achada robotizada pelo usuário)
rot = json.load(open(ROT, encoding="utf-8"))
ENTRADA, CAUDA = 0.35, 0.9  # respiro antes/depois da fala (2026-12-14: Ephram achou tudo em 2x)
FADE_FIM = rot.get("fade_fim", 1.5)  # fade do som no fim (s)
FPS, OV = 30, 10
# velocidade da voz por clima (2026-12-14: ~10% mais calma que antes, pedido do Ephram: "de 2x para 1,5x")
VEL = {"suspense": 0.94, "calma": 0.96, "neutro": 1.0, "impacto": 0.98, "tensao": 1.04, "alegria": 1.03}

def taxa(r):
    """edge-tts: voz natural, nunca lenta (pedido do usuário, 2026-11-20). Entre 0% e +14%."""
    try: v = int(str(r).replace("%", "").replace("+", ""))
    except Exception: v = 4
    return f"{max(-8, min(10, v)):+d}%"

def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)

def vs_online():
    try:
        with urllib.request.urlopen(VS + "/health", timeout=3) as r: return r.status == 200
    except Exception: return False

def vs_perfil():
    with urllib.request.urlopen(VS + "/profiles", timeout=10) as r:
        for p in json.load(r):
            if p.get("name") == PERFIL: return p["id"]
    return None

from voz_comum import PREFIXO, ponto_de_corte

def corta_prefixo(bruto, destino):
    """Grava em destino o audio sem o "Bem.". False = o prefixo nao saiu separado (gera de novo)."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", bruto, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    i = ponto_de_corte(np.frombuffer(raw, np.int16).astype(np.float32) / 32768, 16000)
    if i is None: return False
    r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{i / 16000:.3f}", "-i", bruto, "-af", "afade=t=in:d=0.012", "-c:a", "libmp3lame", "-q:a", "2", destino], capture_output=True)
    return r.returncode == 0 and os.path.exists(destino)

def vs_falar(texto, perfil, vel, destino):
    corpo = json.dumps({"model": "omnivoice", "input": PREFIXO + texto, "voice": perfil, "language": "pt", "speed": vel, "response_format": "mp3"}).encode()
    req = urllib.request.Request(VS + "/v1/audio/speech", data=corpo, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=240) as r: b = r.read()
    if len(b) < 1000: raise RuntimeError("áudio vazio")
    open(destino, "wb").write(b)

modo = "externa" if rot.get("voz_externa") else rot.get("voz", "voicestudio")
perfil = None
if modo == "voicestudio":
    if vs_online():
        perfil = vs_perfil()
        if not perfil: print("! perfil", PERFIL, "não existe no VoiceStudio; usando edge-tts"); modo = "edge"
    else:
        print("! VoiceStudio fechado (localhost:3900); usando edge-tts"); modo = "edge"
print("VOZ:", modo, perfil or "")

async def main():
    for c in rot["cenas"]:
        f = os.path.join(VOZ, f"c{c['n']:02d}.mp3")
        txt = c.get("narracao", "").strip()
        if not txt:
            c["_voz"] = 0.0; continue
        if modo == "externa" and os.path.exists(f) and os.path.getsize(f) > 1000:
            c["_voz"] = dur(f); continue
        if modo == "voicestudio":
            vel = float(c.get("vel", VEL.get(c.get("clima", "neutro"), 1.0)))
            chave = hashlib.md5(f"{perfil}|{vel}|{PREFIXO}|{txt}".encode()).hexdigest()[:12]
            meta = f + ".chave"
            if not (os.path.exists(f) and os.path.exists(meta) and open(meta).read() == chave):
                bruto = f[:-4] + ".bruto.mp3"
                for tent in range(5):
                    try:
                        vs_falar(txt, perfil, vel, bruto)
                        if corta_prefixo(bruto, f): open(meta, "w").write(chave); break
                        print("voz cena", c["n"], "sem pausa depois do prefixo, gerando de novo")
                    except Exception as e: print("voz cena", c["n"], "tentativa", tent + 1, "falhou:", e); await asyncio.sleep(6)
                else: raise SystemExit(f"cena {c['n']}: não consegui separar o prefixo da voz")
            c["_voz"] = dur(f); continue
        for tent in range(5):
            t2 = txt if tent < 3 else txt.replace(":", ",")
            try:
                import edge_tts
                await edge_tts.Communicate(t2, EDGE, rate=taxa(c.get("rate", "+0%")), pitch=c.get("pitch", "+0Hz")).save(f)
                if os.path.getsize(f) > 1000: break
            except Exception as e:
                print("voz cena", c["n"], "tentativa", tent + 1, "falhou:", type(e).__name__); await asyncio.sleep(1.5)
        c["_voz"] = dur(f)
asyncio.run(main())

t = 0.0
cenas = []
for c in rot["cenas"]:
    # "entrada"/"cauda" (s) opcionais na cena ou no roteiro; sem eles, o padrão de sempre
    E = c.get("entrada", rot.get("entrada", ENTRADA)); C = c.get("cauda", rot.get("cauda", CAUDA))
    d = max(float(c["dur"]), (c["_voz"] + E + C) if c["_voz"] > 0 else 0)
    d = math.ceil(d * 10) / 10
    cenas.append({"n": c["n"], "inicio": round(t, 3), "dur": d, "voz": round(c["_voz"], 3), "voz_inicio": round(t + E, 3), "clima": c.get("clima", "neutro")})
    t += d
total = round(t, 3)
marcas = {"selos": {}}
for c, k in zip(rot["cenas"], cenas):
    if c.get("selo_t") is not None: marcas["selos"][str(c["n"])] = round(k["inicio"] + c["selo_t"], 3)
    elif c.get("selo"): marcas["selo"] = round(k["inicio"] + k["dur"] - 1.6, 3)
    if c.get("boom"): marcas["boom"] = k["inicio"]
timeline = {"fps": FPS, "total": total, "cenas": cenas, "marcas": marcas}
json.dump(timeline, open(os.path.join(RAIZ, "src", "videos", NOME, "timeline.json"), "w"), indent=1)

# ---------------- mix ----------------
ins, filt, fx = [], [], []
idx = 0
for c, k in zip(rot["cenas"], cenas):
    if c["_voz"] <= 0: continue
    ins += ["-i", os.path.join(VOZ, f"c{c['n']:02d}.mp3")]
    ms = int(k["voz_inicio"] * 1000)
    filt.append(f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{idx}]")
    idx += 1
filt.append("".join(f"[v{i}]" for i in range(idx)) + f"amix=inputs={idx}:normalize=0:dropout_transition=0,loudnorm=I=-17:TP=-3:LRA=5[voz]")

# trilha por clima (expressões do aevalsrc; D = duração do trecho)
def leito(clima, D):
    if clima == "suspense":
        return (f"0.42*sin(2*PI*55*t)+0.28*sin(2*PI*82.4*t)+0.10*sin(2*PI*(466+5*sin(2*PI*0.3*t))*t)*(0.5+0.5*sin(2*PI*0.12*t))"
                f"+0.9*sin(2*PI*52*t)*(exp(-26*mod(t,0.9))+0.7*exp(-26*mod(t+0.68,0.9)))", "lowpass=f=1100", 0.20)
    if clima == "tensao":
        return (f"0.42*sin(2*PI*65*t)*(0.55+0.45*sin(2*PI*2*t))+0.18*sin(2*PI*(140+90*t/{D})*t)+0.8*sin(2*PI*45*t)*exp(-14*mod(t,0.5))", "lowpass=f=1400", 0.20)
    if clima == "alegria":
        nota = "(523.25*eq(mod(floor(t*4),4),0)+659.25*eq(mod(floor(t*4),4),1)+783.99*eq(mod(floor(t*4),4),2)+1046.5*eq(mod(floor(t*4),4),3))"
        return (f"0.26*sin(2*PI*261.63*t)+0.22*sin(2*PI*329.63*t)+0.2*sin(2*PI*392*t)+0.12*sin(2*PI*523.25*t)+0.22*sin(2*PI*{nota}*t)*exp(-7*mod(t,0.25))", "tremolo=f=3:d=0.15,lowpass=f=4000", 0.16)
    if clima == "calma":
        return ("0.3*sin(2*PI*220*t)+0.22*sin(2*PI*277.18*t)+0.2*sin(2*PI*329.63*t)+0.1*sin(2*PI*440*t)", "tremolo=f=0.2:d=0.3,lowpass=f=1500", 0.14)
    if clima == "impacto":
        return ("0.5*sin(2*PI*49*t)+0.3*sin(2*PI*73.4*t)", "lowpass=f=500", 0.18)
    return ("0.5*sin(2*PI*110*t)+0.35*sin(2*PI*164.81*t)+0.25*sin(2*PI*220*t+0.4*sin(2*PI*0.1*t))", "lowpass=f=420,tremolo=f=0.18:d=0.35", 0.12)

leitos = []
for j, k in enumerate(cenas):
    ini = max(0.0, k["inicio"] - 0.4); D = k["dur"] + 0.8
    expr, extra, vol = leito(k["clima"], D)
    ms = int(ini * 1000)
    filt.append(f"aevalsrc='{expr}':s=44100:d={D:.2f},{extra},afade=t=in:d=0.5,afade=t=out:st={D-0.6:.2f}:d=0.6,aformat=channel_layouts=stereo,volume={vol},adelay={ms}|{ms}[b{j}]")
    leitos.append(f"[b{j}]")
    s0 = int(k["inicio"] * 1000) + 60
    if k["clima"] == "impacto":
        filt.append(f"aevalsrc='0.95*sin(2*PI*(58-24*t)*t)*exp(-2.4*t)':s=44100:d=2.2,aformat=channel_layouts=stereo,adelay={s0}|{s0},volume=1.0[fx{j}]"); fx.append(f"[fx{j}]")
    elif k["clima"] == "tensao":
        filt.append(f"anoisesrc=color=pink:amplitude=0.6:s=44100:d=0.9,highpass=f=600,lowpass=f=5000,afade=t=in:d=0.45,afade=t=out:st=0.45:d=0.45,aformat=channel_layouts=stereo,adelay={s0}|{s0},volume=0.5[fx{j}]"); fx.append(f"[fx{j}]")
    elif k["clima"] == "alegria":
        filt.append(f"aevalsrc='0.3*(sin(2*PI*1318.5*t)*exp(-5*t)+sin(2*PI*1760*max(t-0.12,0))*exp(-5*max(t-0.12,0))*gte(t,0.12)+sin(2*PI*2093*max(t-0.24,0))*exp(-5*max(t-0.24,0))*gte(t,0.24))':s=44100:d=1.4,aformat=channel_layouts=stereo,adelay={s0}|{s0},volume=0.55[fx{j}]"); fx.append(f"[fx{j}]")
# chuva e trovão nas cenas de tempestade
for j, (c, k) in enumerate(zip(rot["cenas"], cenas)):
    if not c.get("tempestade"): continue
    ms = int(k["inicio"] * 1000)
    filt.append(f"anoisesrc=color=pink:amplitude=0.5:s=44100:d={k['dur']:.2f},highpass=f=1200,lowpass=f=7000,afade=t=in:d=0.3,afade=t=out:st={max(0.1,k['dur']-0.4):.2f}:d=0.4,aformat=channel_layouts=stereo,volume=0.10,adelay={ms}|{ms}[ch{j}]"); fx.append(f"[ch{j}]")
    q = 0
    while True:  # relâmpago do Navio: frame local % 75 > 66 (o frame local começa OV quadros antes da cena)
        tt = k["inicio"] + (67 + 75 * q - OV) / FPS
        if tt > k["inicio"] + k["dur"] - 0.3: break
        if tt >= k["inicio"]:
            m = int(tt * 1000)
            filt.append(f"anoisesrc=color=brown:amplitude=0.9:s=44100:d=2.4,lowpass=f=260,afade=t=in:d=0.05,afade=t=out:st=0.4:d=2.0,aformat=channel_layouts=stereo,volume=0.9,adelay={m}|{m}[tr{j}_{q}]"); fx.append(f"[tr{j}_{q}]")
        q += 1
# ---- sons das PRAGAS, do MAR e das AÇÕES (2026-11-30, Êxodo): sincronizados com os campos da cena ----
def som(nome, expr_ou_src, ini_s, d, vol, extra=""):
    m = int(max(0, ini_s) * 1000)
    src = expr_ou_src if expr_ou_src.startswith("anoisesrc") else f"aevalsrc='{expr_ou_src}':s=44100:d={d:.2f}"
    filt.append(f"{src}{extra},afade=t=in:d={min(0.25, d/3):.2f},afade=t=out:st={max(0.05, d-0.35):.2f}:d=0.35,aformat=channel_layouts=stereo,adelay={m}|{m},volume={vol}[{nome}]"); fx.append(f"[{nome}]")
for j, (c, k) in enumerate(zip(rot["cenas"], cenas)):
    ini, D = k["inicio"], k["dur"]
    em = lambda p: ini + D * p - (OV / FPS * (1 - p) if j else 0)  # a imagem da cena comeca OV quadros antes (menos a 1a)
    pr = c.get("praga")
    for q, p in enumerate(pr if isinstance(pr, list) else ([pr] if pr else [])):
        t0 = em(float(p.get("t0", 0))); d = max(0.4, em(float(p.get("t1", 1))) - t0)
        tp = p.get("tipo"); nm = f"pg{j}_{q}"
        if tp == "ras":  # coaxar em rajadas
            som(nm, "0.5*sin(2*PI*(150+60*sin(2*PI*28*t))*t)*gt(sin(2*PI*2.3*t+sin(7*t)),0.55)", t0, d, 0.55)
        elif tp == "mosquitos":  # zumbido fino
            som(nm, "0.35*sin(2*PI*(610+35*sin(2*PI*6*t))*t)*(0.6+0.4*sin(2*PI*0.7*t))", t0, d, 0.35)
        elif tp == "moscas":  # zumbido grave, chegando e passando
            som(nm, "0.45*(sin(2*PI*(185+18*sin(2*PI*11*t))*t)+0.5*sin(2*PI*(370+30*sin(2*PI*11*t))*t))*(0.5+0.5*sin(2*PI*0.9*t))", t0, d, 0.4)
        elif tp == "gafanhotos":  # nuvem de asas
            som(nm, f"anoisesrc=color=white:amplitude=0.7:s=44100:d={d:.2f}", t0, d, 0.32, ",highpass=f=2500,lowpass=f=7000,tremolo=f=22:d=0.6")
        elif tp == "granizo":  # pedras batendo + trovão no começo
            som(nm, "0.9*gt(random(0),0.9975)*(random(1)*2-1)", t0, d, 0.9, ",highpass=f=900")
            som(nm + "t", f"anoisesrc=color=brown:amplitude=0.9:s=44100:d=2.4", t0 + 0.15, 2.4, 0.8, ",lowpass=f=240")
        elif tp == "escuridao":  # grave que se fecha
            som(nm, "0.5*sin(2*PI*44*t)*(0.6+0.4*sin(2*PI*0.25*t))", t0, d, 0.5)
    if c.get("abre_t0") is not None:  # vento leste forte e água se erguendo (Êx 14:21)
        a0 = em(float(c["abre_t0"])); a1 = em(float(c.get("abre_t1", 1)))
        som(f"mar{j}", f"anoisesrc=color=pink:amplitude=0.9:s=44100:d={max(0.5, a1 - a0 + 0.6):.2f}", a0, max(0.5, a1 - a0 + 0.6), 0.55, ",lowpass=f=900,tremolo=f=0.8:d=0.4")
    if c.get("fecha"):  # as águas voltam: estrondo
        som(f"fec{j}", f"anoisesrc=color=brown:amplitude=1:s=44100:d={D:.2f}", em(0.25), D * 0.75, 0.8, ",lowpass=f=500")
    if c.get("cenario") == "sarca":  # fogo crepitando
        som(f"sar{j}", "0.7*gt(random(0),0.9965)*(random(1)*2-1)", ini, D, 0.5, ",highpass=f=1500")
    for i2, a in enumerate(c.get("elenco") or []):
        for x in (a.get("acao") if isinstance(a.get("acao"), list) else ([a["acao"]] if a.get("acao") else [])):
            if x.get("tipo") == "quebrar":  # pedra batendo e se partindo (no impacto: 72% da janela)
                ti = em(float(x.get("t0", .2)) + (float(x.get("t1", .7)) - float(x.get("t0", .2))) * 0.72)
                som(f"qb{j}_{i2}", "0.95*sin(2*PI*(75-30*t)*t)*exp(-6*t)+0.6*gt(random(0),0.985)*(random(1)*2-1)*exp(-5*t)", ti, 1.2, 1.1)
selos = list(marcas["selos"].values()) + ([marcas["selo"]] if "selo" in marcas else [])
for j, tt in enumerate(selos):
    m = int(tt * 1000)
    filt.append(f"aevalsrc='0.9*sin(2*PI*(70-30*t)*t)*exp(-9*t)':s=44100:d=0.7,aformat=channel_layouts=stereo,adelay={m}|{m},volume=1.2[sel{j}]"); fx.append(f"[sel{j}]")
if "boom" in marcas:
    m = int(marcas["boom"] * 1000) + 100
    filt.append(f"aevalsrc='0.9*sin(2*PI*(55-20*t)*t)*exp(-2.2*t)':s=44100:d=2.2,aformat=channel_layouts=stereo,adelay={m}|{m},volume=0.9[bo]"); fx.append("[bo]")
filt.append("".join(leitos) + f"amix=inputs={len(leitos)}:normalize=0[trilha]")
mix = "[voz][trilha]" + "".join(fx)
filt.append(f"{mix}amix=inputs={2 + len(fx)}:normalize=0:duration=longest,atrim=0:{total},afade=t=in:d=0.6,afade=t=out:st={total-FADE_FIM}:d={FADE_FIM},loudnorm=I=-15:TP=-1.5:LRA=8[out]")
script = os.path.join(PUB, "_mix.txt")
open(script, "w", encoding="utf-8").write(";\n".join(filt))
cmd = ["ffmpeg", "-v", "error", "-y"] + ins + ["-/filter_complex", script, "-map", "[out]", "-ar", "44100", os.path.join(PUB, "audio.wav")]
r = subprocess.run(cmd, capture_output=True, text=True)
print(r.stderr[-1500:] if r.returncode else "audio ok")
print("TOTAL", total, "s", f"{int(total//60)}:{int(total%60):02d}")
if total < 65:
    print("\n" + "!" * 70 + f"\n!! AVISO: o vídeo tem {total:.1f} s. O MÍNIMO OBRIGATÓRIO é 65 s (monetização exige > 1 min).\n!! Acrescente 1-2 cenas fiéis ao texto (ou alongue frases) ANTES de renderizar.\n" + "!" * 70)
for k in cenas: print(k)
