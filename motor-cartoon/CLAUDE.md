# Motor das historinhas cartoon (2D, vertical 1080x1920)

Instruções para o Claude Code. Abra o Claude nesta pasta e peça, por exemplo:
"faz uma historinha cartoon sobre Davi e Golias".

O motor monta o vídeo por código (Remotion + React). Não usa IA de imagem: os cenários, os
personagens e as ações já estão desenhados em `src/cartoon/`. A voz sai do edge-tts, que é grátis,
e a trilha e os efeitos saem do ffmpeg.

## O que precisa estar instalado (uma vez só)
- Node.js 18 ou mais novo, Python 3.10 ou mais novo, e o **ffmpeg** no PATH.
- Nesta pasta: `npm install` e `pip install -r requirements.txt`.

## Como fazer um vídeo novo
1. Leia as regras de `regras/`: Regras do Formato, Regra de Retenção, Modelo de Vídeo, Erros Proibidos e Voz dos Vídeos.
2. Leia `src/cartoon/catalogo.json`, que lista os cenários, os personagens, as expressões, as poses e as ações que existem. **Use só peças que existem.** Uma peça nova precisa ser desenhada em `src/cartoon/` e registrada no catálogo.
3. Crie `src/videos/<nome>/roteiro.json` copiando o modelo `src/videos/cartoon_pedro_prisao/roteiro.json`. Os campos são `cenario`, `hora`, `clima`, `dur`, `narracao`, `elenco`, `camera`, `texto_tela`... No topo, use `"voz": "edge"`. O valor `"voicestudio"` pede um programa local que você não tem, mas, se ele aparecer, o motor cai sozinho no edge.
4. Crie `src/videos/<nome>/index.ts` igual ao do exemplo, trocando o nome.
5. `python tools/cartoon_audio.py <nome>` gera a voz, a trilha e `timeline.json`.
6. Registre o vídeo em `src/Root.tsx`, com um import e uma `<Composition>`, copiando a linha do `CartoonPedroPrisao`.
7. Confira as fotos com `node tools/cartoon_fotos.mjs <nome> <IdDaComposition> [cenas ex.: 1,5,9] 0.25` e olhe `out/<nome>_folha.jpg`.
8. Gere o vídeo com `npx remotion render src/index.ts <IdDaComposition> out/<nome>.mp4 --gl=angle --crf=20`.
9. Para conferir a pronúncia (opcional): `pip install faster-whisper` e depois `python tools/conferir_voz.py <nome>`.

## Ver as peças
`npm run estudio` abre o Remotion Studio. As composições `CatalogoCartoon` e `Vitrine*` mostram
todos os cenários e personagens. `npm run exemplo` gera o vídeo de exemplo, depois do passo 5 feito
para `cartoon_pedro_prisao`.
