---
name: omni-revisao-anuncio
description: Revisa post, vídeo, Reels, capa, carrossel, texto de anúncio ou página de destino antes de anunciar no Meta Ads / Facebook Ads / Instagram (Omni ou cliente da Omni) e dá o veredito APROVADO, APROVADO COM AJUSTES ou REPROVADO, para o anúncio não cair e a conta não ser bloqueada. Também tira dúvidas sobre o que pode ou não pode em anúncio na Meta. Use quando pedirem "revisa para anúncio", "pode anunciar isso?", "isso cai na Meta?", "vou impulsionar", "tráfego pago", ou antes de entregar qualquer peça que vai virar anúncio.
---

# Revisão de anúncio (Meta)

O checklist completo mora no cérebro: `06 Processos/Cuidados com anúncios na Meta.md`.
**Leia a nota inteira antes de revisar.** Se algo aqui divergir, vale a nota. Regras da
Meta mudam: se um ponto parecer duvidoso ou novo, confira na Central de Transparência da
Meta (Padrões de Publicidade) antes de decidir.

## Modo dúvida
Pergunta solta ("posso usar antes e depois?", "posso falar o preço do advogado?"):
responda direto, em linguagem simples, dizendo **pode / não pode / pode com cuidado**,
o porquê em uma linha, e um exemplo de jeito certo de escrever. Cite o item do checklist.

## Modo revisão (peça pronta)

### 1. Juntar tudo o que vai para o anúncio
Peça só o que faltar. A revisão cobre **a peça inteira**, não só o vídeo:
- O arquivo (imagem, vídeo, carrossel) e a capa.
- O texto principal, título e descrição do anúncio (ou a legenda que vai virar texto).
- O link de destino (site, WhatsApp, formulário).
- Quem é o anunciante (Omni ou cliente; se cliente, qual área: saúde, advocacia etc.).
- Se vai usar formulário de cadastro da Meta, quais perguntas.

### 2. Olhar de verdade (não revisar de memória)
- **Vídeo:** folha de quadros para ver tudo, e um quadro grande nos pontos com texto:
  `ffmpeg -v error -i "<video>" -vf "fps=1/2,scale=270:-1,tile=6x5" -frames:v 1 folha.jpg`
  Leia todo texto que aparece na tela, inclusive o pequeno (interfaces, posts dentro do
  vídeo, rodapés).
- **Fala:** use o roteiro/legenda se existir; senão transcreva o áudio. Confira cada frase.
- **Música:** descubra de onde veio e se a Omni tem licença comercial.
- **Imagens:** pessoas reais? autorizadas? geradas por IA? logos de terceiros? selo de
  verificado? botões ou notificações falsos?
- **Página de destino:** abra o link (no celular, se der): carrega, tem https, mesma
  oferta e preço, política de privacidade, contato.

### 3. Passar o checklist
Percorra **todas** as 18 seções da nota, nesta ordem de risco:
1. Proibidos e restritos (seções 2 e 3) e atributos pessoais (4).
2. Corpo/antes e depois (5), promessas e números (6), iscas de engajamento (7).
3. Elementos falsos e imitação da Meta (8), direitos autorais e imagem (9), IA (10).
4. Página de destino (11), dados e LGPD (12), segmentação (13).
5. Leis e conselho profissional do cliente (15): OAB, CFM, CRO, CFN, CFP, CDC, CONAR.
6. Criativo (16) e campanha (17): não reprovam, mas avise se estiver ruim.

### 4. Classificar cada problema
- 🔴 **Bloqueia:** reprova o anúncio ou arrisca a conta (proibido, atributo pessoal,
  antes e depois, selo/botão falso, promessa garantida, música sem licença, pessoa real
  sem autorização, cloaking, dado sensível no formulário, regra do conselho violada).
- 🟡 **Ajustar:** pode passar, mas é risco ou desperdício (texto demais na imagem, aviso
  de fictício/IA faltando no texto, página lenta, licença duvidosa).
- ⚪ **Sugestão:** melhora resultado, não é risco.

### 5. Veredito (sempre neste formato)

```
VEREDITO: ✅ APROVADO  |  ⚠️ APROVADO COM AJUSTES  |  ⛔ REPROVADO

Peça: <nome do arquivo>   Anunciante: <Omni / cliente e área>

🔴 Bloqueia
- <o que é> — <onde está: tempo do vídeo, slide, frase> — <por que> — <como corrigir>

🟡 Ajustar
- ...

⚪ Sugestões
- ...

Conferido e ok: <lista curta do que foi checado e passou>
Não deu para conferir: <o que ficou de fora e por quê>
```

- **APROVADO:** nenhum 🔴 e nenhum 🟡. Só aqui a skill autoriza anunciar.
- **APROVADO COM AJUSTES:** nenhum 🔴, mas há 🟡. Autoriza depois de ajustar (ou se o
  Ephram aceitar o risco por escrito).
- **REPROVADO:** qualquer 🔴. Não autoriza.
- Nunca dê APROVADO sem ter olhado o arquivo de verdade. Se faltou algo (link, texto do
  anúncio, origem da música), diga o que faltou e não aprove.

### 6. Corrigir (quando pedirem)
Se o sócio pedir para corrigir: guarde a versão antiga numa pasta `Antes - <motivo>`,
corrija na fonte (HTML, Remotion, texto), refaça a peça e **revise de novo** até dar
APROVADO. Avise o que mudou.

### 7. Registrar
- Problema novo que não estava no checklist → acrescente na nota
  `06 Processos/Cuidados com anúncios na Meta.md`.
- Anote a revisão no diário do sócio (protocolo do `CLAUDE.md` do cérebro).
