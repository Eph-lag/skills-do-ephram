---
name: contraponto-reels
description: Use quando o usuário pedir um Reels/Short/TikTok de notícia ou atualidade no formato "Contraponto" (vídeo vertical 9:16 de 45-60s com apuração, nuvem laranja como personagem, legenda palavra por palavra e marca d'água @CONTRAPONTO), ou só a capa, o título, a legenda do post e as hashtags de um vídeo desse formato. Também quando pedir "vídeo de notícia com opinião", "vídeo do Contraponto" ou "faz um vídeo sobre o assunto do momento".
---

# Contraponto Reels

Vídeo vertical 9:16, 45 a 60 s, sobre um assunto em alta, com apuração, opinião e personagem fixo.
Todo vídeo sai com: **MP4 + capa + título + legenda do post + hashtags + fontes**.

Arquivos desta skill (pasta da skill):
- `poses/`: as 14 poses da nuvem (`pose_<pose>_<aberta|fechada>.png`, fundo verde) e o `prompt.txt` usado para gerá-las.
- `scripts/montar_fundo.py`, `scripts/montar_final.py`: modelos de montagem (copiar para a pasta do vídeo).
- `scripts/tempos_palavras.py`: tempo de cada palavra da voz.
- `scripts/fazer_capa.py`: a capa no padrão fixo.
- `exemplo_capa.jpg`: capa de referência.

## Entradas
- **TEMA**: se o usuário não disser, pesquise o que está em alta no Brasil hoje (WebSearch extended) e escolha um assunto público, que dá para confirmar e que gera debate. Evite assuntos que expõem pessoa comum (não pública).
- **OPINIÃO**: se o usuário não der, escreva uma *sugestão* marcada como sugestão e peça aprovação.

## 1. Apuração (antes de tudo)
- Confirme cada dado em pelo menos uma fonte confiável (veículo, órgão oficial). Liste todas.
- Separe **fato** de **opinião**. Não invente falas, números nem imagens.
- Quando as fontes divergirem, diga isso na entrega e use só o que bate.
- Confira a **data** de cada notícia: assunto de ano passado não entra como novidade.

## 2. Roteiro (linguagem falada, frases curtas, tom animado, ~2,5 palavras/s)
**No máximo 150 palavras** (números por extenso contam). Com 190 palavras a voz deu 78 s, e o vídeo teve que ser cortado.
1. **Gancho (0-3 s)**: curioso e forte (número e fato, nome e pergunta, frase que dá vontade de saber o resto).
2. O que aconteceu.
3. Contexto.
4. Detalhes com **uma virada**.
5. O que **não foi provado / não está decidido**.
6. Opinião.
7. Pergunta para os comentários.

## 3. Imagens
- Uma imagem **real** por frase: gravação, foto, manchete com o nome do veículo, mapa. Anote a origem de cada uma.
- Simulações ou gráficos feitos por nós levam o selo "SIMULAÇÃO" ou "ILUSTRAÇÃO".
- Troca a cada 2-3 s, **corte seco**. Só **2 a 4 efeitos** (flash, barra de luz ou glitch), apenas nas mudanças de assunto.
- Assunto sensível (conteúdo adulto, violência): só manchetes, fotos de divulgação vestidas, entrevistas. Nada sugestivo.

## 4. Personagem: a nuvem
- Original: **nuvem de pensamento laranja** com olhos, boca, braços e mãos. Usar as poses de `poses/` (não gerar de novo).
- Entra **deslizando de baixo no 1º segundo** e fica até o fim, com cerca de **1/3 da altura** da tela.
- Muda de **pose e de lado a cada cena**: apontando, braços abertos, mão no queixo (dúvida), mão na cintura, punho erguido, espiando pelo canto, surpreso.
- Boca abre e fecha com a voz (PNG de boca aberta ou fechada pela amplitude do áudio). Balanço leve de ±2,5°.
- **Na opinião**: vai para o centro e cresce (~1,35x).
- Para uma pose nova, use o `poses/prompt.txt`, ou este prompt:
  > Personagem cartoon 2D original: uma nuvem de pensamento fofinha laranja (#FF8A1F) com contorno marrom-escuro grosso, dois olhos grandes ovais brancos com pupila preta, boca expressiva, bracinhos finos laranja com mãos de luva branca de 4 dedos. Estilo vetor chapado, sombra suave, sem texto. Corpo inteiro, centralizado. Fundo verde chapado #00FF00. POSE: {pose}. BOCA: {aberta, falando | fechada, sorriso leve}.

## 5. Legenda no vídeo
- **Uma palavra por vez**, MAIÚSCULA, Impact 150 px, inclinada, **amarela (#FFDD00) com contorno preto** de 12 px.
- Palavra de impacto em **vermelho (#EB1E1E)**.
- No **meio da tela** (y≈1170; 1080 na opinião), sem cobrir rostos.
- Marca d'água **@CONTRAPONTO** no alto (Arial Black 54, branco com contorno preto, y=110).

## 6. Entrega para postar (sempre no chat e no `roteiro.md`)
**Título da capa**: 3 linhas curtas em MAIÚSCULAS, a 3ª é a virada (vai em vermelho). Até ~20 letras por linha.
Exemplos: `FALTAM 5 DIAS… / E PEDIRAM PRA / ADIAR A 6x1?` · `NA RECEITA, / NO LUGAR DO NOME: / "BIBI"` · `O FILHO DO FÁBIO JR. / AGORA COBRA / R$ 200 POR MÊS`

**Legenda do post** (3 partes, até ~400 caracteres):
1. O gancho em uma frase (pode ter 1 emoji).
2. Resumo: "Neste vídeo: o que é fato, o que ainda não foi provado e o que eu acho."
3. A pergunta do final + 👇

**Hashtags**: 7 a 8, nesta ordem: 3 do assunto, 2 do tema geral (#politica, #brasil, #noticias…), 2 de alcance (#reels, #fy) e **sempre #contraponto** no fim.

**Fontes**: lista com veículo + data + link.

## 7. Capa (padrão fixo, igual venha do Claude ou do ChatGPT)
Layout (1080x1920, igual a `exemplo_capa.jpg`):
- Parte de cima (y 0-1000): quadro do vídeo com manchete/foto real e a faixa preta com o nome do veículo e a data.
- **@CONTRAPONTO** no alto (y=110), branco com contorno preto.
- **Faixa preta opaca #0C0C10 de y 1000 a 1400**, de lado a lado.
- Título em **Impact 115 px**, centralizado, linhas em y 1080 / 1200 / 1320, cores **#FFDD00 / #FFDD00 / #EB1E1E**, contorno preto de 8 px.
- Nuvem laranja embaixo (abaixo da faixa), ~1/3 da altura.

**No Claude** (padrão): `python scripts/fazer_capa.py --video "Contraponto - X.mp4" --t <segundo com manchete + nuvem> "L1" "L2" "L3" -o "Contraponto - X - capa.jpg"`. Olhar a capa e trocar o `--t` se o fundo estiver fraco.

**No ChatGPT**: ChatGPT erra letras, então ele faz **só o fundo**, e o texto entra pelo script:
1. Prompt para o ChatGPT (anexar `exemplo_capa.jpg` e a foto/manchete real do assunto):
   > Imagem vertical 1080x1920 para capa de Reels de notícia. Use a foto anexada do assunto na metade de cima, com aparência de print de jornal. Deixe a faixa entre 52% e 73% da altura totalmente lisa e escura (#0C0C10), sem nada escrito. Não escreva nenhum texto, nenhuma letra, nenhum logo na imagem. Sem personagens.
2. `python scripts/fazer_capa.py --imagem fundo_chatgpt.png --pose poses/pose_<pose>_fechada.png "L1" "L2" "L3" -o capa.jpg` (o `--pose` cola a nuvem e o @CONTRAPONTO).

Se só houver o ChatGPT (sem script): pedir a capa inteira com o layout acima, citando cores, posições e o texto exato, anexando `exemplo_capa.jpg` como modelo. Conferir letra por letra antes de postar.

## 8. Entrega antes de gerar mídia
1. Título da capa. 2. Tabela: tempo | narração | imagem (origem) | legenda (palavra vermelha) | transição | pose e lado. 3. Legenda do post + hashtags. 4. Fontes.
5. **Parar e esperar aprovação antes de gerar mídia paga** (voz da ElevenLabs, imagens).

## 9. Produção (depois de aprovado)
Salvar tudo em `Desktop\cLAUDE\Contraponto\AAAA-MM-DD - Tema\`. Copiar para lá `scripts/montar_fundo.py`, `scripts/montar_final.py` e a pasta `poses/`.
1. **Voz**:
   - Paga: ElevenLabs "Paulo – Narrador Energético de Shorts e Reels" (voice_id `o1OFbwdvCgUIEgO4HfqF`), modelo eleven_v4, 1 take (~1.000 créditos por vídeo). Não clonar essa voz em outro programa: é de um locutor real.
   - Grátis (sem créditos ou se o usuário pedir): `python -m edge_tts --voice pt-BR-AntonioNeural --rate=+12% --pitch=+4Hz -f texto.txt --write-media voz_original.mp3`.
   - Depois: ffmpeg `silenceremove` + `loudnorm` (+ `atempo` se passar de 60 s) → `voz.wav`.
2. **Tempos**: `python scripts/tempos_palavras.py voz.wav palavras.json`. Corrigir nomes no dicionário `CORR` do montar_final e juntar "R" "$" "200" num item só.
3. **Imagens reais**:
   - Vídeos: `python -m yt_dlp "ytsearch6:<busca>"` (telejornais); folha de quadros com ffmpeg `tile` para escolher o trecho. Não usar trecho cuja tarja fale de outro assunto.
   - Manchetes: Playwright (`browser_run_code_unsafe`), celular 540x960 escala 2, removendo pop-ups e elementos fixos; nome do veículo e data numa faixa preta por cima.
   - Fotos de uso livre com crédito: Agência Brasil, Agência Senado, STF.
4. **Montagem**: `montar_fundo.py` (trocar a lista `SHOTS`) → `fundo.mp4`; `montar_final.py` (trocar `CENAS`, `EFEITOS`, `VERMELHAS`, `CORR` e o início da opinião) → MP4 final 1080x1920, 30 fps.
5. **Capa**: seção 7.
6. Conferir o vídeo (quadros soltos ou skill `ai-video-qa`) e entregar no chat: caminho do MP4 e da capa, título, legenda do post, hashtags e fontes.

Ferramentas: Python 3 com Pillow, numpy e faster-whisper; ffmpeg; yt-dlp; edge-tts; fontes Impact e Arial Black (Windows). Poses novas: ChatGPT via `codex exec ... < /dev/null`, depois recorte do verde.
