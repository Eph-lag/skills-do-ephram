---
tipo: regras
atualizado: 2026-11-19
---

# Regras do Formato (Histórias Cartoons)

Fonte: pedidos do usuário. O texto completo do criador de roteiro está em `REGRAS` no `historias-cartoons.html` (só abra se precisar editar).

> ⭐ **Desde 2026-11-22 vale o [[Modelo de Vídeo (Paulo v2)]]** (**mínimo obrigatório 65 s**, alvo 65–80 s, máx. 90; gancho com laço aberto; sem "Veja como tudo aconteceu", sem "Resumindo", sem "comente amém"; clima e texto na tela em cada cena; voz VoiceStudio). Onde esta nota disser outra coisa (ex.: duração mínima 1:05, abertura em 3 partes, CTA "comente amém"), **vale o modelo**.

## Estilo
- Animação 2D chapada: personagem com cabeça grande e contorno escuro, cenário pintado com textura, luz sempre com fonte visível, sombras roxas. Estilo igual do início ao fim.
- Protagonista sempre humano. Duração mínima 1:05 (os vídeos de Daniel passam de 2 min porque a história é completa).

## Roteiro (regras de 2026-11-19)
1. **ABERTURA EM 3 PARTES (pedido de 2026-11-19, vale para todo vídeo):** **gancho forte → história resumida → vídeo (história completa).**
   - **Gancho forte:** UMA frase de impacto (pergunta, choque ou paradoxo) com a imagem mais forte. Ex.: "Imagine ser jogado numa cova de leões, só por orar."
   - **História resumida:** 2-4 frases curtas com problema, reação e desfecho, cada uma com imagem. Ex.: "Daniel foi proibido de orar, por uma lei armada pelos seus inimigos. Ele orou mesmo assim. Foi lançado aos leões. E Deus fechou a boca deles."
   - **Ponte:** "Veja como tudo aconteceu." e começa a história completa.
   - Motivo: prender o público com contexto antes do vídeo. A cena final repete o gancho como callback.
1b. **Chamada para ação NO FINAL (pedido de 2026-11-20, todo vídeo):** a ÚLTIMA cena (6–7 s, bloco "fim"), depois da pergunta final: "Se você acredita nessa história, comente amém. E curta o vídeo, para aparecer mais histórias assim." Texto na tela: "COMENTE AMÉM 🙏 · CURTA". **Nunca no meio do vídeo. Nunca dizer o nome de uma rede.**
1b2. **⛔ DURAÇÃO MÍNIMA OBRIGATÓRIA: 65 s** (pedido do usuário, 2026-11-22). Algumas plataformas só monetizam vídeo com MAIS de 1 minuto: nunca entregar com 60 s ou menos; o alvo é 65–80 s (máx. 90). Se o áudio der menos de 65 s, ANTES de renderizar, acrescentar 1–2 cenas fiéis ao texto bíblico (detalhe do versículo, reação de um personagem, um infográfico) ou alongar frases. Nunca deixar a voz lenta nem colocar silêncio para encher. Vídeos já entregues não são refeitos.
1b3. **⛔ TREMEDEIRA E BORDA VERMELHA SÓ EM CENA ESPECÍFICA** (pedido do usuário, 2026-11-23): o usuário achou que o efeito aparecia em todo vídeo e por muito tempo. Agora o motor só treme a tela e pinta a borda de vermelho na cena marcada com `"tremor": true`, e essa marca só vai em cena que PEDE isso no tema: terremoto, explosão, muralha caindo, raio, pedra/golpe que acerta, queda, tempestade batendo no barco. No máximo 1 ou 2 cenas por vídeo, curtas. Clima "tensao" e "impacto" sem `tremor` = só escurece as bordas, zoom lento e flash rápido (sem tremer, sem vermelho). Vídeos já entregues não são refeitos.
1c. **DURAÇÃO MÁXIMA 1:30 (pedido de 2026-11-20):** vídeo longo não segura o público no Shorts. Entre 1:05 e 1:30, 12 a 17 cenas, ~150–195 palavras de narração. Passou: cortar cenas e encurtar frases, nunca o desfecho.
2. **Começo, meio e fim** de verdade, com o **desfecho**. Nunca terminar na preparação (erro da Opção 1 antiga: faltou a cova dos leões).
3. **Bíblico:** estudar o capítulo inteiro e seguir **verso a verso**; não inventar evento nem fala. Conferir o texto (ex.: Daniel 6:1-28). Aplicação ao público só no fecho, dita como pergunta, nunca como cena da história.
4. **Infográficos** a cada 3-4 cenas narrativas, só com dado conferido (ex.: 3 vezes × 30 dias = 90 orações; 120 sátrapas + 3 presidentes; mapa Babilônia–Jerusalém). O usuário gostou muito disso.
5. Escada de progressão, causa e consequência, 1 dado por bloco, callback ao gancho, pergunta final.
6. Câmera diferente a cada cena, nunca tremida; cenas de 4-8 s (gancho 2-3 s).

## Roteiro de contador de histórias e palavras da época (pedido de 2026-11-20)
- **Não soar como tradutor automático:** escrever para ser FALADO (narrador caloroso); variar o começo das frases ("Mas", "De repente", "Foi aí que", "Enquanto isso"); evitar repetir "Então" e "Isso mostra que"; mostrar o sentimento dos personagens; aumentar a tensão antes da virada e dar um respiro depois do momento mais forte; evitar ordem de frase de tradução.
- **Palavras da época:** nada que leve o público a imaginar coisa moderna. **"Carro de guerra" virou "carruagem de guerra"** ("carroça rápida, puxada por cavalos") e a imagem **mostra o cavalo**. Nunca tanque, polícia, fábrica etc. Todo objeto antigo é explicado numa frase e mostrado certo. Teste: uma criança entenderia errado?
- **Voz:** ver [[Voz dos Vídeos]] (ElevenLabs, voz Mark).

## Texto da história na tela, na abertura (pedido de 2026-11-20, todo vídeo)
Nas cenas do bloco `gancho` (gancho + resumo) o texto no TOPO da tela é a própria narração, revelada frase a frase no ritmo da voz (caixa escura com borda amarela, frase atual em amarelo). Junto da história, não algo além dela: a pessoa ouve e lê o mesmo. A legenda de baixo e o selo amarelo ficam desligados nessas cenas. Feito no motor (`TextoHistoria` em `criarVideo.tsx`): automático quando `bloco === "gancho"` (exceto a ponte "Veja como..."); `texto_historia: true/false` na cena força ligar/desligar. Testado em still do Moisés v2 (cenas 1 e 3); o vídeo v2 já pronto NÃO foi refeito com isso.

## Gancho forte (pedido de 2026-11-20, vale para todo vídeo)
O gancho decide se a pessoa continua nos 3 primeiros segundos. Regras (no `REGRAS` do artefato, v12):
- **1 ou 2 frases de no máximo 10 palavras**, tom de curiosidade, 3-5 s, com a **imagem mais forte** do vídeo. Deixa uma **pergunta no ar** (o desfecho só aparece no resumo).
- Fórmulas: (a) pergunta direta ("O que você faria se o mar estivesse na sua frente e o exército atrás?"); (b) número/contraste ("Seiscentos carros de guerra atrás. O mar na frente. Sem saída."); (c) paradoxo ("Ele foi jogado aos leões. E saiu sem um arranhão."); (d) pergunta proibida ("E se orar fosse crime?"). Pode fechar com "Isso aconteceu de verdade. Está na Bíblia."
- **Proibido** abrir com saudação, apresentação, "hoje vamos contar" ou explicação. Texto de tela do gancho: 2 a 4 palavras em maiúsculas.
- Estrutura continua: **gancho → história resumida → "Veja como tudo aconteceu" → história completa**.

## História fácil de entender (pedido de 2026-11-20, vale para todo vídeo)
1. **Orientação** logo depois da ponte: 1-2 cenas dizendo QUEM, ONDE, QUANDO e qual o PROBLEMA (com mapa quando ajudar). Ex. Moisés: "Muito tempo atrás, o povo de Israel vivia como escravo no Egito."
2. Cada personagem novo é **apresentado uma vez** (nome + quem é + o que quer). No máximo 4 com nome.
3. **Motivo claro** para cada ação; nada sem causa.
4. Lugar e tempo marcados na fala e na tela ("No Egito", "Naquela noite", "De manhã").
5. Cada cena responde: o que acontece? por quê? o que muda? Ligar com porque/então/mas/depois.
6. **Uma ideia nova por cena.** Cortar detalhe que não ajuda.
7. **Resumo de 1 frase** antes da pergunta final ("Resumindo: ..."), e teste mental da criança de 10 anos.
- **1º vídeo feito com tudo isso:** `cartoon_moises_mar` (Êxodo 14), 23 cenas, ~2:35. Os outros 12 roteiros da fila ainda têm o gancho/estrutura da reescrita de 2026-11-20 (clareza das frases) e **ainda NÃO receberam o gancho forte e a orientação**; **RESOLVIDO em 2026-11-20 (noite): os 12 foram reescritos com gancho forte, orientação, contador de histórias e palavras da época.** Falta só produzir (quando o usuário mandar) e conferir a voz do ElevenLabs.

## Clareza da narração e das falas (pedido de 2026-11-20, vale para todo vídeo)
O usuário e um amigo acharam as falas pouco claras ao ler e ao ouvir. Regras (estão no `REGRAS` do artefato, v10):
1. **Frases curtas:** até 12 palavras, uma ideia por frase, ordem direta (quem + fez o quê + onde/por quê). Sem frases longas cheias de vírgulas.
2. **Linguagem simples.** Palavra difícil (sátrapa, côvado, nazireu, holocausto, Ceia, fluxo de sangue) é **explicada na hora** ("sátrapas, que eram governadores"; "côvado, uma medida do tamanho de um antebraço") ou trocada.
3. **Dizer quem age e quem fala:** usar o NOME, não "ele/eles", quando há mais de um personagem ou a cena mudou. Fala direta sempre com **"Fulano disse:"**, uma fala por vez, curta.
4. **Explicar a história:** contexto antes do fato (quem, onde, por quê), cenas ligadas por "porque / então / mas / depois", e **1 frase por bloco dizendo o que aquilo significa** ("Isso mostra que...").
5. **Ritmo NATURAL, nunca lento** (o usuário não quer personagem falando "lentão"): ~2,7 palavras por segundo e **no máximo 22 palavras por cena**; cena com mais ideia vira duas cenas. A clareza vem de frases curtas, não de voz devagar.
6. Ideia-chave repetida curto no gancho, no resumo e no final. Números por extenso na fala. Texto de tela só 2 a 5 palavras.
7. Fiel à Bíblia; citar livro e capítulo na legenda.
- **Voz (`tools/cartoon_audio.py`):** velocidade **calma (2026-12-14: VoiceStudio 0,94–1,04; edge-tts padrão 0%)**, com ~1 s de respiro por cena (função `taxa()`); nunca abaixo de 0%. Vale só para vídeos novos. (Erro meu de 2026-11-20: cheguei a limitar entre −6% e −14%, o que deixaria a voz lenta; já corrigido.)
- **Os 13 roteiros da fila FORAM REESCRITOS em 2026-11-20 com estas regras** (19 a 21 cenas, ~2:00 a 2:20 cada, todos `na_fila`, nenhum iniciado). Campo `narracao_clara` no episódio.

## Feedback do usuário que vale sempre
- Gostou do roteiro mais completo (Opção 2 de Daniel).
- Quer **Opção 1 / Opção 2**: dá feedback de cada uma e o Claude junta tudo na Opção 1.
