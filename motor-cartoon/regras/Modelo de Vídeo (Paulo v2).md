---
tipo: regra
atualizado: 2026-11-22
---

# ⭐ Modelo de Vídeo: Paulo "14 Dias Sem Sol" v2

**Aprovado pelo usuário em 2026-11-22: "ficou perfeito".** Todo vídeo do Histórias Cartoons segue esta receita.
Vídeo: `Desktop/cLAUDE/Vídeos de IA/Cartoon - Paulo - 14 Dias Sem Sol - v2 com climas e VoiceStudio (1 minuto e 11).mp4`
Direção: `Videos 3D/src/videos/cartoon_paulo_naufragio/roteiro.json` (copiar a forma). Roteiro rico: `historias/mwp6ho7ktyejw`.
Base: [[Estudo de Viralização (Shorts, Reels, TikTok)]] (no Cérebro Claude).

> ⚠️ **Atualizado em 2026-11-30 pela [[Regra de Retenção]]**: gancho ≤ 4 s com movimento no 1º segundo; cena 2 já é ação (sem contexto cheio de nomes); fechamento numa ÚNICA cena ≤ 4 s ("E você, …? Comente amém."), sem "Manda pra quem precisa ouvir isso"; alvo 65–75 s. Onde este modelo disser outra coisa, vale a regra nova.

## Roteiro
- **11 a 14 cenas, 65 a 80 s** (nunca passar de 90 s).
- **⛔ DURAÇÃO MÍNIMA OBRIGATÓRIA: 65 s** (pedido do usuário, 2026-11-22). Algumas plataformas só monetizam vídeo com MAIS de 1 minuto: nunca entregar com 60 s ou menos; o alvo é 65–80 s (máx. 90). Se o áudio der menos de 65 s, ANTES de renderizar, acrescentar 1–2 cenas fiéis ao texto bíblico (detalhe do versículo, reação de um personagem, um infográfico) ou alongar frases. Nunca deixar a voz lenta nem colocar silêncio para encher. Vídeos já entregues não são refeitos. Uma ideia por cena, 1 a 2 frases curtas.
- **Cena 1 = gancho com laço aberto:** a situação mais forte + uma promessa que só se resolve no fim ("Catorze dias perdido no mar… E só um homem dizia: ninguém vai morrer."). Texto da narração aparece no topo da tela (automático no bloco gancho).
- **Cena 2:** contexto em 1 frase + referência bíblica no `texto_tela` ("ATOS 27"). Nada de "Aconteceu de verdade" nem "Veja como tudo aconteceu".
- **Texto na tela em quase toda cena** (11 de 13 no Paulo): marcadores de tempo ("PRIMEIRAS HORAS", "MUITOS DIAS DEPOIS", "DE MANHÃ"), números ("276 VIVOS", "4 ÂNCORAS", "DIA 2 · DIA 3") ou a frase-chave ("NINGUÉM VAI MORRER"). Curto, 1 a 4 palavras.
- **1 infográfico** no meio da escalada (ex.: 14ª noite → 20 braças → 15 braças), escuro.
- **Final:** recompensa + mesmo enquadramento do gancho (callback) + pergunta de opinião + "Manda pra quem precisa ouvir isso." Sem "Resumindo". A referência aparece no fim (fade com o versículo).
- **Cena extra "comente amém" (pedido do usuário, 2026-11-22):** DEPOIS do final, sem mexer nele, 1 cena curta (3–4 s, clima calma, mesma imagem do final): narração "Se você acredita nessa história, comente amém." + texto na tela "COMENTE AMÉM". Já aplicada nos 11 roteiros da fila e no gerador (v19). Não pedir "curta".

## Clima por cena (campo `clima`)
**⛔ TREMEDEIRA E BORDA VERMELHA SÓ EM CENA ESPECÍFICA** (pedido do usuário, 2026-11-23): o usuário achou que o efeito aparecia em todo vídeo e por muito tempo. Agora o motor só treme a tela e pinta a borda de vermelho na cena marcada com `"tremor": true`, e essa marca só vai em cena que PEDE isso no tema: terremoto, explosão, muralha caindo, raio, pedra/golpe que acerta, queda, tempestade batendo no barco. No máximo 1 ou 2 cenas por vídeo, curtas. Clima "tensao" e "impacto" sem `tremor` = só escurece as bordas, zoom lento e flash rápido (sem tremer, sem vermelho). Vídeos já entregues não são refeitos.

Sequência do Paulo: suspense → neutro → tensão → impacto → tensão → suspense → **alegria** (a promessa) → suspense → suspense → impacto → **alegria** (276 vivos) → tensão (víbora) → calma.
Regra: abrir em suspense ou impacto; alternar tensão/suspense na escalada; impacto no ponto de virada; alegria na promessa e na vitória; fechar em calma.

## Voz
**🎙️ VOZ NOVA (2026-11-23):** o usuário achou o "Narrador Cartoons" robotizado (ele foi clonado de uma voz de computador, o edge-tts). A voz padrão agora é o perfil **"Narrador Mark (expressivo)"** (VoiceStudio, id 1c288915), clonado de uma amostra de 20 s do ElevenLabs "Mark — Emotional & Expressive" com trechos calmos, tensos e empolgados (`Videos 3D/ia/vozes/ref_mark.mp3`). Pronúncia no teste: 0,99 (antiga 0,94). O `cartoon_audio.py` já usa esse perfil (PERFIL). Para comparar vozes: `python tools/testar_vozes.py <perfil> <perfil>`; amostras em `Vídeos de IA/Testes de voz/`. Se o usuário preferir a antiga, voltar PERFIL para "Narrador Cartoons".
`"voz": "voicestudio"`, perfil **Narrador Cartoons** (PT-BR), velocidade pelo clima (automático). Depois de gerar: `python tools/conferir_voz.py --roteiro <nome>` e `python tools/refazer_voz.py <nome> <cenas ruins>` até todas ≥ 0,9. Ver [[Voz dos Vídeos]].

## Cenas (imagem)
- Personagem no convés/chão certo (conferir na folha de contato: nada "flutuando na água").
- Câmera com push-in leve em toda cena; tempestade com chuva + trovão no relâmpago.
- Cena final no mesmo lugar e tamanho do personagem da cena 1.
- Folha de contato antes do render: `node tools/cartoon_fotos.mjs <nome> <Comp> "" 0.25`.

## Passo a passo de produção
1. `historias/<id>` (já no formato modelo) → `roteiro.json` do motor (cenário, elenco, câmera por cena + narração, texto_tela, clima).
2. `python tools/cartoon_audio.py <nome>` → conferir voz → refazer se preciso → `cartoon_audio.py` de novo.
3. Folha de contato → corrigir → `npx remotion render src/index.ts <Comp> out/<nome>.mp4 --gl=angle --crf=20 --log=error`.
4. Copiar para `Vídeos de IA` com nome único; pedido → `pronto` + `video`.
