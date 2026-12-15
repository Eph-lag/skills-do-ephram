"""Prefixo "Bem. " da voz clonada: usado por cartoon_audio.py e filme_audio.py. Teste: python tools/voz_comum.py
A voz (omnivoice) engole a 1a palavra; fala-se "Bem. " antes e corta-se no 1o silencio."""
import numpy as np

PREFIXO = "Bem. "
BEM_MAX = 55  # passos de 10 ms. Nas 89 falas reais o "Bem" dura 0,17-0,41 s; acima disto ele emendou na frase

def ponto_de_corte(a, sr):
    """Amostra onde a frase comeca (depois do "Bem."), ou None se o prefixo nao saiu separado."""
    w = int(0.01 * sr)
    e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, mode="valid")[::w])
    on = np.where(e > 0.01)[0]
    if not len(on): return None
    gap = 0
    for i in range(on[0], min(len(e), 160)):
        if e[i] < 0.006: gap += 1
        else:
            if gap >= 18:  # pausa >= 180 ms
                return None if i - gap - on[0] > BEM_MAX else max(0, i - 3) * w
            gap = 0
    return None

if __name__ == "__main__":
    sr = 16000
    fala = lambda s: 0.2 * np.sin(np.arange(int(s * sr)) * 0.3)
    mudo = lambda s: np.zeros(int(s * sr))
    bom = np.concatenate([mudo(.1), fala(.4), mudo(.3), fala(1)])
    emendado = np.concatenate([mudo(.1), fala(1.0), mudo(.3), fala(1)])  # pausa da virgula, nao do "Bem"
    assert abs(ponto_de_corte(bom, sr) / sr - .77) < .05
    assert ponto_de_corte(emendado, sr) is None
    assert ponto_de_corte(mudo(1), sr) is None
    print("voz_comum ok")
