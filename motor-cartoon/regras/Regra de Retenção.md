---
tipo: regra
criado: 2026-11-30
origem: insights do Instagram do vídeo do Judas (o que teve mais curtidas, ~1 mil visualizações no 1º dia)
---

# ⭐ Regra de Retenção (desde 2026-11-30)

Vale para TODO vídeo curto novo (os já feitos não são refeitos). Junto com o [[Modelo de Vídeo (Paulo v2)]]; onde ele disser outra coisa, **vale esta nota**.

## O que a curva do Judas mostrou (Reels, 1:24)
| trecho | o que estava na tela | retenção |
|---|---|---|
| 0–3 s | 1ª imagem parada + frase longa numa caixa | 100% → ~62% |
| 3–13 s | fim do gancho (6,6 s) + cena 2 de contexto cheia de nomes ("Na casa de Caifás, chefes dos sacerdotes e anciãos planejaram…") | ~62% → ~33% |
| 13–75 s | a história (falas, ceia, Getsêmani, beijo) | ~31% → ~22% (quase plano: **a história funciona**) |
| 75–84 s | "E você, o que nunca trocaria? Manda pra quem…" + "comente amém" | ~21% → ~5% |
Fontes: 91% Aba Reels, 8% Explorar (público que não segue: decide em 1–2 s).

## Regras novas
1. **1º segundo com MOVIMENTO e IMPACTO.** O vídeo nunca abre com personagem parado. A 1ª cena começa no meio de uma ação (`acao` no elenco, câmera entrando rápido, objeto caindo, tochas chegando, o beijo acontecendo). A voz começa no 1º quadro.
2. **Gancho de no máximo 4 s e no máximo 12 palavras**, em 1 ou 2 frases curtas. O texto grande na tela tem **2 a 4 palavras** (não uma frase inteira numa caixa).
3. **A pergunta do gancho só se responde no FIM** (laço aberto até a última cena da história). Ex.: Judas → "O que Judas fez com o dinheiro?" responde-se na penúltima cena.
4. **Proibido cena de "contexto" logo depois do gancho.** A cena 2 já é ação/tensão. O contexto entra DENTRO da ação, em no máximo 1 frase curta. Nunca listar grupos e nomes ("chefes dos sacerdotes e anciãos", "Socó e Azeca"): no curto, 1 nome por frase. A referência bíblica fica só no `texto_tela` (ex.: "MATEUS 26").
5. **Primeiros 15 s com corte a cada 2–3 s** (cenas curtas, câmera trocando, ação em cada uma). Depois o ritmo normal (4–6 s por cena) pode seguir — o meio está segurando bem.
6. **Final enxuto:** a recompensa (resposta do gancho) fica na ÚLTIMA cena da história, e logo depois **uma única cena de fechamento de no máximo 4 s**, na mesma imagem: pergunta curta + "comente amém" juntos (ex.: "E você, o que nunca trocaria? Comente amém."). **Tirar "Manda pra quem precisa ouvir isso"** e não fazer duas cenas de despedida.
7. **Vida no fundo (2026-12-04):** cena externa sempre com `"vida"` (gente andando atrás). Ver [[Biblioteca Cartoon 2D]].
8. **Loop:** a última imagem é o mesmo enquadramento da 1ª (callback), para o Reels/Shorts emendar no começo quando repetir.
8. **Duração:** continua o mínimo de 65 s (monetização), mas o alvo passa a ser **65–75 s** (não ir para 85–90 s sem necessidade).

## ⭐ Atualização 2026-12-13 (aprovada pelo Ephram): estudo TikTok + YouTube + Instagram
Dados: TikTok Elias (851 views, **maioria saiu em 0:01**, média 6,8 s, 1,7% até o fim); YouTube
Tempestade (1,4 mil, **54,9% continuaram**, curva cai até 10 s e depois fica reta ~45%; público
**mulheres 35–44, Brasil**); Instagram Zaqueu (1.370, 98% não seguidores, 0 comentários).
O alcance existe; o problema é o **1º segundo** e quase ninguém chega ao "comente amém".

9. **Abertura em ação (0–2 s):** a cena 1 é o MOMENTO MAIS FORTE da história (onda, fogo, queda,
   pedra), com `acao`/movimento, `clima: "impacto"` (o áudio põe o som de impacto no 1º quadro)
   e `texto_tela` de 3 a 5 palavras. Paisagem calma nunca nos primeiros 2 s.
10. **Primeiros 15 s:** cenas de 3 a 4 s (máx. 4,5 s), uma ação em cada. ⚠️ 2026-12-14: o Ephram achou o vídeo "em 2x"; agora a voz é ~10% mais calma e cada cena tem ~1 s a mais de respiro. Pode passar de 80 s, tudo bem.
11. **Pergunta de comentário no meio (~20–30 s):** 1 cena curta com uma pergunta para o
    espectador ("Você teria coragem? Comenta.") e `texto_tela` "COMENTA AÍ 👇". Continua a
    pergunta final + amém no fim.
12. **Micro-gancho a cada ~10 s:** uma frase de suspense ("Mas aí aconteceu uma coisa…",
    "Ninguém esperava o que veio depois.") a cada 3 ou 4 cenas, sem inventar fato bíblico.
13. **Loop:** a última cena repete o enquadramento e o cenário da cena 1 (regra 8, agora obrigatória).
14. **Temas:** primeiro os de perigo/milagre que se VÊ (fogo, água, queda, gigante, prisão, cura);
    tom de fé e família (público feminino 35–44).
15. **Postagem:** o `.txt` traz a linha `1º COMENTÁRIO: <a pergunta do meio>`; o robô de postagem
    põe esse texto como 1º comentário. Toda segunda o robô faz o relatório semanal de retenção.

## Como conferir antes do render
- Cena 1: tem `acao` ou movimento forte? Voz começa em ≤ 0,3 s? Narração ≤ 12 palavras?
- Cena 2: é ação (não contexto)? Tem mais de 1 nome próprio/grupo na mesma frase? → reescrever.
- Do início até 15 s: nenhuma cena acima de 4,5 s.
- Fim: só 1 cena depois da recompensa, ≤ 4 s, com pergunta + amém.

## Próximo passo sugerido
O gerador de roteiros do artefato (botão Gerar) ainda escreve no formato antigo (cena 2 de contexto, 2 cenas de despedida). Atualizar o REGRAS do `historias-cartoons.html` quando o usuário pedir.
