---
name: video-motion-vendas
description: Cria vídeos verticais (9:16, ~40 s) de motion design para vender serviços, no estilo do criativo "atendimento lento = venda perdida" (tipografia animada, mãozinha clicando, contadores, botões, dinheiro caindo, CTA "Saiba mais"). Use quando pedirem um vídeo em motion, criativo animado, anúncio animado ou "vídeo igual àquele do natan.works" para um cliente ou para a agência.
---

# Vídeo motion de vendas (estilo natan.works)

Esta skill traz um projeto Remotion pronto em `template/`. Ele reproduz o vídeo de referência
com os mesmos tempos, quadro a quadro. Para um vídeo novo você **copia o template, troca o
roteiro em `src/config.ts` e renderiza**. Não reescreva as animações do zero: os componentes
já fazem o motion certo.

A análise completa do vídeo original (cena a cena, cores, cursor, padrões de motion) está em
`references/analise-quadro-a-quadro.md`. Leia quando precisar decidir algo de estilo.

## Vídeo da própria Omni (marca)

Copie `template/` e depois copie a pasta `omni/` **por cima** dele (mesmos caminhos). Ela troca
a fonte para Kanit (textos) e Michroma (assinatura, `title: true` no trecho do `statement`),
troca o azul pelo verde/preto da Omni e traz em `src/config.ts` o roteiro do 1º anúncio
("Você sabe o que acontece quando seu site demora", 2026-12-12). O verde de texto é `#00B828`
porque o neon `#00FF00` some no fundo claro. Final sempre com "Chama no direct" e @the.omni.mkt.

Se o `npx remotion` não conseguir baixar o Chrome, use o do Hyperframes: em
`remotion.config.ts`, `Config.setBrowserExecutable('<caminho do chrome-headless-shell.exe>')`
e `node scripts/stills.mjs ... --browser <mesmo caminho>`.

## Passo a passo

1. **Coletar o briefing.** Se faltar algo, pergunte uma vez só, tudo junto:
   - cliente/marca e nicho (ex.: Omni Marketing, agência);
   - o que ele vende e qual dor resolve (o roteiro de referência é sobre atendimento lento);
   - texto do CTA e da assinatura (@ ou nome), e a frase final ("Link na bio…");
   - cores da marca (se não tiver, mantenha a paleta padrão);
   - foto para o card "faz tudo" (opcional), música e efeitos (opcionais).
   Se o usuário já mandou um roteiro, use o roteiro dele.

2. **Criar o projeto.** Copie a pasta `template/` inteira para uma pasta nova com o nome do
   vídeo (ex.: `video-omni-atendimento/`), **sem** `node_modules` e `out`. Dentro dela:
   ```
   npm install
   ```
   Precisa de Node.js 18 ou mais novo. Na primeira vez o Remotion baixa um Chrome próprio (precisa de internet).

3. **Escrever o roteiro em `src/config.ts`.** É o único arquivo que muda em um vídeo normal.
   - Mantenha a estrutura de 11 blocos de copy (seção "Estrutura de copy" abaixo).
   - Troque só textos, números, cores e a lista de cenas. Respeite os limites de caracteres da tabela.
   - Mantenha as durações (`dur`) do template. Elas são o ritmo do original. Só mude se o
     usuário pedir outro ritmo, e então mude em passos pequenos (±6 a 12 quadros).
   - Cada cena é um objeto `{type, dur, ...}`. Pode remover, repetir ou reordenar cenas.
     A duração total é calculada sozinha.
   - Foto: coloque o arquivo em `public/` e escreva o nome em `photo` (ex.: `'foto.jpg'`).
   - Música/efeitos: arquivos em `public/`, depois `music: 'musica.mp3'` e
     `sfx: [{file: 'whoosh.mp3', frame: 42}]`. Bons pontos para whoosh/pop: o início de cada cena.

4. **Conferir antes de renderizar** (obrigatório):
   ```
   npm run check
   npm run stills
   ```
   `check` confere o TypeScript. `stills` gera um quadro a cada 0,5 s em `out/stills/`.
   Abra os quadros e confira: nenhum texto cortado na borda (margem mínima de 60 px),
   nada sobrepondo, cores certas. Para ver quadros específicos:
   `node scripts/stills.mjs 120 300 640 --scale 0.5`.

5. **Mostrar para o usuário:** `npm run dev` abre o Remotion Studio no navegador com
   prévia, linha do tempo e as cenas com nome. Ajuste o que ele pedir.

6. **Renderizar o MP4 final** (1080x1920, 30 fps, H.264):
   ```
   npm run render
   ```
   Sai em `out/video.mp4`. Para uma prévia rápida em metade do tamanho: `npm run render:preview`.

## Voz e trilha (obrigatório em anúncio)

1. **Narração** escrita em 6 a 8 frases, uma por bloco de cenas, curtas o bastante para caber
   na janela da cena (a 1ª do roteiro Omni: 7 frases em 40 s). Voz: a clonada do Ephram
   (VoiceStudio, `localhost:3900`, ver skill `omni-video`); se estiver desligado, ElevenLabs
   voz "Márcio Duarte" (`cXmaMIwfUQ3FpdM3KmoB`, eleven_v4), **1 take** só (~550 créditos). Sem crédito: voz grátis
   `python -m edge_tts --voice pt-BR-AntonioNeural --rate=+12% --text "..." --write-media audio/voz.mp3`.
   Salve em `audio/voz.mp3`. Na lista `FRASES` do `mixar.py`, a 1ª palavra de cada frase não pode aparecer antes, em frase anterior.
2. **Trilha alegre**, nunca triste (a calma do case Solenne foi reprovada para anúncio).
   ElevenLabs Music custa ~900 créditos; sem crédito, `python audio/trilha.py` gera uma
   trilha em Dó maior a 112 BPM. Salve em `audio/musica.mp3`.
3. `python audio/mixar.py` (pasta `omni/audio/`): acha cada frase com o whisper, **corta
   no silêncio** entre frases (o whisper marca algumas palavras atrasadas e cortava o "Om"
   de "Omni"), encaixa cada frase no início da cena dela (ajuste a lista `FRASES` com a
   1ª palavra de cada frase e o início/fim da cena em segundos), põe a música ~8 dB abaixo
   da voz e fecha em -14 LUFS → `out/video_com_voz.mp4`.
4. **Capa** (1080x1920): molde `capa-reels.html` da skill `omni-post` (fundo do ChatGPT + título Michroma + pílula verde). Vídeo de case usa o celular recortado do próprio vídeo (item `cel`).
5. Confira transcrevendo o áudio final: nenhuma frase pode começar ou terminar cortada.

**Não use** a cena `split` com palavra quebrada ("auto / maticamente!"): lida parece erro
de digitação. Use duas partes inteiras ("tudo no" / "automático!").

## Estrutura de copy (roteiro de referência → tipo de cena)

| # | Bloco | Cena (`type`) | Texto de referência | Limite |
|---|---|---|---|---|
| 1 | Gancho em pergunta | `hook` | "Você sabe" / "o que acontece" | linha 2 ≤ 16 caracteres |
| 2 | Gatilho | `delay` | "quando você" / "demora" (os "..." são automáticos) | linha 2 ≤ 8 |
| 3 | Dor com número | `clockCounter` | 10 "mins" "para responder" + notificações | número ≤ 3 dígitos, legenda ≤ 18 |
| 4 | Consequência | `loss` | "cliente foi com" / "concorrente" + prejuízo subindo | linha 2 ≤ 12 |
| 5 | Agitação | `meanwhile` | "Enquanto 👊" / "você" "tenta..." | linha 2 ≤ 14 no total |
| 6 | Agitação | `photoCard` | "ser o" / "faz tudo" | ≤ 12 por linha |
| 7 | Virada (produto) | `search` | "Responda por mim meu nobre" | livre (rola sozinho) |
| 8 | Prova | `chat` | 4 balões + "CHECKS" | ≤ 22 por balão, até 5 balões |
| 9 | Benefício | `hours` | 24 "horas por dia" → 7 "dias por semana" | rótulos ≤ 16 |
| 10 | Solução | `idea` | "Com uma" / "operação inteligente" / "você" "consegue..." | linha 2 ≤ 22 |
| 11 | Solução | `buttons` | Filtrar, Organizar, Conversar → Fechar | ≤ 10 por botão, 2 a 4 botões |
| 12 | Solução | `split` | "tudo no" / "automático!" (duas partes inteiras, nunca palavra quebrada) | ≤ 12 por parte |
| 13 | Objeção | `orbit` | "Sem precisar:" / "contratar equipe" | linha 2 ≤ 18 |
| 14 | Promessa | `win` | "sem perder" / "nenhuma" "venda!" | ≤ 9 por palavra verde |
| 15 | Reforço | `statement` | "Pare de **perder dinheiro**" | 1 linha ≤ 26 |
| 16 | Reforço | `statement` (`anim: 'drop'`) | "por demora no" / "**atendimento!**" | linha 2 ≤ 14 |
| 17 | CTA | `cta` | "Saiba mais" | ≤ 14 |
| 18 | Assinatura | `statement` | "natan.works" → @ do cliente | ≤ 20 |
| 19 | Final | `statement` | "Link na bio / para orçamentos." + versão em inglês | ≤ 20 por linha |

Se um texto passar do limite, encurte a frase (de preferência) ou diminua o `fontSize` daquela
cena no componente. Nunca deixe texto encostando na borda.

## Regras do estilo (não quebrar)

- **Fundo** cinza quase branco com vinheta e grão (`LightBg`). Cenas escuras só em dois
  momentos: perda (preto + vermelho, `LossBg`) e solução/automação (azul-marinho, `NavyBg`).
- **Paleta**: azul principal, azul-marinho, vermelho só para perda, verde só para dinheiro/sucesso,
  quase preto para texto de apoio. Cores da marca entram em `theme`, nunca soltas no código.
- **Tipografia**: Inter Tight (vem em `public/fonts`, funciona offline), tracking `-0.035em`.
  Sempre 2 linhas: apoio pequeno e regular + destaque grande, bold e colorido.
- **Texto nunca aparece de uma vez**: palavra por palavra (`Reveal`), letra por letra
  (`mode="char"`) ou digitado com cursor (`Typewriter`).
- **Entrada padrão** (`blurIn`): nasce maior (1,3–1,8x), desfocada (14–24 px) e transparente,
  e assenta em 8–12 quadros com `EASE_OUT` = `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Elementos de UI** (balões, botões, ícones) entram com `pop` (mola com leve overshoot).
- **Câmera sempre viva**: toda cena dentro de `<Camera>` com zoom lento (≈ 1,00 → 1,06–1,12).
- **Transições por objeto**: o ícone dá zoom na câmera, a nota cobre a tela, a onda azul sobe,
  o card é arremessado, a câmera segue uma linha tracejada. Entre cenas claras: corte seco,
  flash ou `ExitBlur`.
- **Mãozinha** (`HandCursor`) faz as ações: escreve no gancho, pega o card, clica na busca e no
  "Fechar". No CTA o cursor vira o ponto verde (`DotCursor`) + `Ripple`.
- **Ritmo**: ideia nova a cada 1,5–3 s; nenhuma cena parada mais de 3 s, exceto o final.
- **Sombra macia** em tudo que é objeto; números gigantes com `extrude()`.

## Criar um tipo de cena novo (só se o roteiro pedir algo que não existe)

1. Adicione o tipo em `src/scenes/types.ts`.
2. Crie o componente em um dos arquivos `src/scenes/Scenes*.tsx` usando só as peças prontas:
   `LightBg/NavyBg/LossBg`, `Camera`, `At`, `Reveal`, `Typewriter`, `SegLine`, `HandCursor`,
   `DotCursor`, `Ripple`, `Flash`, `ExitBlur`, ícones de `Icons.tsx`, e os helpers
   `tween`, `tweenMulti`, `blurIn`, `pop`, `counter`.
3. Ligue o tipo no `switch` de `src/Video.tsx`.
4. Rode `npm run check` e `npm run stills` de novo.

Regras de código: tudo animado por `useCurrentFrame()` (nunca CSS transition, `setTimeout`
ou `Math.random()`: use `random('semente')` do Remotion); quadros locais da cena
(0 = início da cena); coordenadas na tela de 1080x1920.

## Problemas comuns

- **"delayRender() was called but not cleared"**: a fonte não carregou. Confira se
  `public/fonts/` tem os 10 arquivos `.woff2`. O carregamento tem trava de 8 s, então isso
  só acontece se a pasta estiver faltando.
- **Texto saindo da tela**: encurte o texto (tabela de limites acima).
- **Render lento**: use `npm run render:preview` para revisar e só no fim o `npm run render`.
- **Emoji aparecendo como quadrado**: o sistema não tem fonte de emoji; troque o `emoji`
  da cena `meanwhile` por texto ou deixe vazio.
- **Ícone do app de mensagens**: é genérico de propósito. Se o cliente quiser o ícone real,
  coloque o PNG em `public/` e troque o `<ChatAppIcon>` por `<Img src={staticFile('...')} />`.
