---
name: omni-video
description: Produz Reels e vídeos em motion da Omni Marketing no Remotion — roteiro, voz, animação de texto (desfoque, pílula verde, light sweep, match cut), efeitos, -14 LUFS e legenda; inclui o modelo de vídeo de case/portfólio ("Essa clínica não existe"). Use quando pedirem Reels, vídeo, motion ou vídeo de case da Omni.
---

# Vídeo da Omni (Reels)

Regras completas no cérebro: `06 Processos/Produção de vídeo.md` (**leia antes**; se algo
aqui divergir, vale o cérebro). Assuntos já usados em
`03 Social media/Conteúdos do Instagram.md`.

## Checklist
1. Assunto novo. Roteiro escrito para vídeo (não recortar carrossel), 25–35 s, fala
   **contínua** (sem silêncio no meio).
2. Voz + acabamento (ver "Voz").
3. Motion: ease `cubic-bezier(0.65,0,0.35,1)` em tudo, match cut entre cenas, nada
   parado mais de 2 s, texto no meio da tela (y 760–1160 num 1080x1920), metade de baixo
   sempre preenchida com cartões/gráficos que acompanham a fala, rodapé @the.omni.mkt.
4. Efeitos discretos (clique, whoosh, pop), 1 por vez, 8–12 dB abaixo da voz. Sem música
   (exceto no modelo de case).
5. Final com "Chama no direct".
6. Folha com 14–18 quadros conferida antes do render; volume final -14 LUFS, pico -1,5.
7. Entregar MP4 + `<nome> - legenda.txt` e, no chat, título, legenda e hashtags.
   Registrar no cérebro.

**Proibido:** slide de fotos com zoom lento, recortar telas de carrossel, parada seca,
corte duro sem ligação, música de fundo (fora do modelo de case).

## Código (nesta pasta, `codigo/`)
- `omni_curtida/Video.tsx`: as **peças prontas** da Omni (exporta `BlurChars`, `Pill`,
  `Sweep`, `Swap`, `Bloco`, `Fundo`, `EASE`, `NEON`, `BG`, fontes). Importe, não copie.
- `omni_solenne/Video.tsx`: modelo do vídeo de case (copiar a estrutura).
- `tools/omni_voz.py`: voz clonada do Ephram (só no PC dele, app VoiceStudio em
  `localhost:3900`, perfil "Ephram Omni" `e8a2f9b5`). Corta o "Bem.", aplica o
  acabamento e salva `palavras.json` com o tempo de cada palavra.
- `tools/solenne_gravar.mjs`: grava o site do cliente no celular (390x844, 2x) com
  bolinha de toque. `SITE_DIR=<pasta do site> node solenne_gravar.mjs`; trocar as ações
  por cena para outro site. Precisa de `npm i playwright-core`.

Projeto Remotion: um arquivo por vídeo em `src/videos/omni_<nome>/Video.tsx`, registrado
em `src/Root.tsx`; áudio em `public/omni_<nome>/`. Render:
`npx remotion render src/index.ts <Id> out/<nome>.mp4 --gl=angle --crf=18`.

## Voz
- **Padrão (2026-12-14):** narrador "Narrador Omni A (grave)" do VoiceStudio (id
  `b4f4fd35`), texto limpo SEM `[emphasis]`/`[pause]` (deixavam a voz travando, 2026-12-14),
  sem `instruct`, sem `afftdn`. Detalhes em [[Produção de vídeo]] (seção Voz). Voz clonada do Ephram só
  quando ele pedir. Nada de voz do ElevenLabs grátis (sem licença comercial).
- Acabamento (sempre):
  `highpass=f=90,afftdn=nf=-30:nr=10:tn=1,equalizer=f=300:t=q:w=1.2:g=-5,equalizer=f=550:t=q:w=1.5:g=-2,equalizer=f=3500:t=q:w=1:g=3,highshelf=f=8000:g=2,silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-35dB:stop_silence=0.12,loudnorm=I=-16:TP=-1.5`
- Volume final: `ffmpeg -i video.mp4 -af loudnorm=print_format=summary -f null -`; se
  fora, `loudnorm=I=-14:TP=-2:LRA=7` só no áudio (`-c:v copy`).

## Modelo de vídeo de case ("Essa clínica não existe")
Para todo vídeo que mostra trabalho da Omni para um cliente:
gancho ("Essa clínica não existe… tudo foi a Omni que fez") → perfil do Instagram no
celular → zoom na bio → posts grandes + mosaico → toque no link da bio vira o site →
site rodando no celular, uma função por cena → perfil, post e site lado a lado → final
preto/verde da Omni com "Chama no direct".
- Parte do cliente nas cores e fontes **dele**; só o final vira Omni.
- Narrador "Narrador Omni A (grave)" com ênfase (ver Voz), trilha calma baixinha
  (~0,13) com licença comercial, 50–60 s.
- Peças antes: posts e perfil do cliente (skill `omni-perfil-cliente`) e gravações do
  site (`solenne_gravar.mjs`).

## Se a peça for virar anúncio
Antes de entregar algo que vai ser anunciado (Meta Ads / impulsionar), rode a skill `omni-revisao-anuncio` e só entregue com veredito APROVADO.
