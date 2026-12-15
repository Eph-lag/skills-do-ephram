# Análise quadro a quadro: criativo em motion "Atendimento lento = venda perdida"

Referência: post de @natan.works no Instagram ("Versão completa do último criativo em Motion"), áudio original.
Analisado em intervalos de 1 s, 0,5 s e 0,2 s, com quadros-chave em tamanho cheio.

## 1. Ficha técnica

| Item | Valor |
|---|---|
| Duração | 40,17 s |
| Formato | Vertical 9:16 (publicado em 360x640; refazer em **1080x1920**) |
| FPS sugerido | 30 |
| Legenda separada | **Não tem.** Todo o texto é tipografia animada (kinetic typography); o texto já faz o papel de legenda |
| Áudio | Áudio original (trilha + efeitos sincronizados com os cortes; cada palavra/elemento entra "no beat") |
| Ritmo | Uma ideia nova a cada ~1,5 a 3 s; nenhuma cena parada por mais de 3 s, exceto o final |

## 2. Sistema visual (design)

**Fundo padrão:** cinza-claro quase branco (#F2F2F2 → #E6E6E6) com **vinheta** suave nas bordas e textura de pontinhos/grão muito leve. Parece papel/estúdio.

**Paleta**
- Azul principal: #1E6FD9 / #2B7DE9 (números, palavras de destaque, botões)
- Azul-marinho: #0A1A4A → #020B2E (fundo das cenas "escuras azuis" e texto "atendimento!")
- Preto/grafite: #111 (texto de apoio)
- Vermelho alerta: #E01515 (demora, concorrente, perder dinheiro)
- Verde dinheiro/sucesso: #22C55E com glow (Fechar, nenhuma venda, clique final)

**Tipografia**
- Sans-serif geométrica/grotesca pesada (estilo **Inter Tight / SF Pro Display / Helvetica Now**), tracking apertado.
- Hierarquia de 2 linhas em quase todas as cenas: linha 1 pequena e regular ("Você sabe", "quando você", "cliente foi com", "sem perder") + linha 2 **grande e bold** colorida ("o que acontece", "demora...", "concorrente", "nenhuma venda!").
- Itálico bold nos botões e na barra de busca ("Filtrar", "Responda por mim...").
- Números gigantes 3D-ish em azul com sombra projetada ("10", "24", "7").

**Profundidade:** tudo tem **sombra projetada macia** (drop shadow grande, baixa opacidade), dando cara de objeto 3D sobre o fundo. Muito uso de **motion blur** e **desfoque de profundidade (DOF)** nas entradas e saídas.

## 3. O cursor (mãozinha) e os cliques

- Cursor = **mão de link (pointer)** branca com contorno preto, estilo macOS, tamanho ~4% da largura da tela.
- Aparece em: 0,2–1,0 s (seguindo o texto), 8,8–9,4 s (pega o card da foto), 9,4–9,8 s (clica na barra de busca), 21,8–22,4 s (clica em "Fechar").
- **Movimento:** entra de baixo/esquerda com curva suave (ease-in-out), desacelera perto do alvo, faz um "press" (escala 1 → 0,85 → 1 em ~4 quadros) e sai.
- **Clique:** o alvo reage com escala (1 → 0,95 → 1,05 → 1) e às vezes uma **onda circular** (ripple) que se expande e some (cena final do "Saiba mais").
- No final (32,5–34 s) o cursor vira um **ponto verde com glow** (cursor "de toque"), que vai até o botão e dispara o ripple.

## 4. Linha do tempo cena a cena

| Tempo | Cena | O que acontece (motion) |
|---|---|---|
| 0,0–0,2 | Abertura | Fundo cinza vazio. |
| 0,2–1,2 | "Você sabe / o que acontece" | "Você sabe" entra grande e com blur e encolhe até o tamanho final (zoom-out). A mãozinha sobe de baixo e "escreve" a 2ª linha: "o", "o que", "o que acontece" aparece palavra por palavra **onde o cursor passa**. Um **"?" azul 3D gigante** entra rolando do canto inferior direito. |
| 1,2–1,4 | Transição | Flash ciano/azul-claro com blur forte: o texto e o "?" se dissolvem (whip/flash). |
| 1,4–2,0 | "quando você / demora..." | "quando você" (preto) + "demora..." (vermelho, bold, com sombra) + **despertador** 3D tremendo ao lado. Uma **seta curva** desenhada à mão (stroke animado) gira embaixo. Os "..." aparecem um a um. |
| 2,0–2,4 | Transição relógio | Zoom violento para dentro de um **mostrador de relógio** (ponteiros pretos, arco azul com marcações). Os ponteiros giram rápido. |
| 2,2–3,4 | "10 mins para responder" | Contador de número sobe (5 → 8 → 10) em azul, enorme. "mins" pequeno com nuvenzinha; "para" e "responder" entram palavra por palavra. O relógio continua girando embaixo (ponteiros em fast-forward). |
| 3,4–4,4 | Notificação WhatsApp | Ícone do WhatsApp 3D (verde, cantos arredondados) **pula** em cima do "10" com badge vermelho cujo número sobe (70 → 112 → 154 → 196). Um "?" azul balança acima. O ícone treme (shake) como notificação. |
| 4,4–4,8 | Transição | O ícone do WhatsApp dá **zoom gigante na câmera** e cobre a tela (verde escuro desfocado) = transição por elemento. |
| 4,8–6,6 | "cliente foi com / concorrente" | Muda tudo para **fundo preto com glow vermelho** e **gráfico de queda** (linha vermelha em zigue-zague). "concorrente" é escrito letra por letra (typewriter) em vermelho bold, com cantoneiras de "seleção" em volta. Contadores de prejuízo sobem nos cantos: "-50$ → -207$ → -290$", "-143$ → -501$ → -686$". |
| 6,6–6,8 | Transição | Corte para branco, com um ponto amarelo (emoji) aparecendo no centro. |
| 6,8–7,7 | "Enquanto 👊 / você tenta..." | "Enquanto" + emoji de soco/mão; "você" aparece com blur e o "tenta..." é digitado. Leve zoom-out da cena toda. |
| 7,7–9,2 | Card da foto "ser o 'faz tudo'" | Card com **foto real** (homem estressado no notebook), cantos arredondados, sombra grande, borda **tracejada vermelha** (moldura de seleção). Texto branco "ser o "faz tudo"" sobre a foto, com a 2ª linha sendo revelada. O card **encolhe** em etapas (zoom-out) e a mãozinha vem de cima e **segura o card**. |
| 9,2–9,4 | Transição | O card gira (tilt 3D) e é "arremessado"/encolhe, com overlay azul. |
| 9,4–12,2 | Barra de busca "Responda por mim meu nobre" | Barra azul em pílula com ícone de lupa nasce pequena; a mão clica nela; ela **cresce até ocupar a largura** e o texto é **digitado** com cursor de texto piscando ("Responda \|", "Responda por \|"...). Quando o texto passa da largura, a barra **rola o texto para a esquerda** (como um campo real). Atrás, um círculo azul-claro fica pulsando. No fim, a barra encolhe de volta. |
| 12,2–14,2 | Tela de chat | Um card cinza-claro (estilo celular, sem moldura) surge com pop. Header com seta, avatar azul e ícone de chamada; selo "HOJE". Balões aparecem um de cada vez com "pop" (escala 0 → 1,1 → 1): "Oi, alguém?" (esquerda) → "Olá!" → "Tudo bem?" (direita, azul-marinho) → "Quero comprar agora!" → balão com **✅✅✅**. A câmera faz leve zoom-out e tilt. |
| 14,2–15,2 | Contador "24 horas por dia" | Branco e entra **relógio desfocado** com número girando muito rápido (5 → 11 → 17 → 23 → 24) dentro de um círculo fino. "horas" → "horas por dia". |
| 15,2–16,2 | Transição "24" → "7" | Uma **linha tracejada curva** sai do "24" e desenha um caminho; a câmera faz **pan para a direita** seguindo a linha até um ícone de **calendário** 3D. |
| 16,0–17,2 | "7 dias por semana" | Calendário com número **7** azul gigante sobreposto (contador 6 → 7), pílula azul "dias por semana". Leve zoom-in. |
| 17,2–19,2 | "Com uma operação inteligente você consegue..." | **Lâmpada com cérebro** (3D realista) entra por cima à direita com balanço. "Com uma" → "operação inteligente" (azul, bold) digitado com cursor → "você" → "você consegue...". Embaixo, uma **onda azul-marinho** começa a subir. |
| 19,2–19,4 | Transição por onda | A onda azul-marinho **sobe e cobre a tela** (wipe líquido de baixo para cima). |
| 19,4–22,6 | Botões "Filtrar / Organizar / Conversar / Fechar" | Fundo azul-marinho com glow central e grid. Botões em pílula azul-claro **empilham um por um** (cada um nasce pequeno embaixo e cresce até o lugar = efeito "pop + slide"). Ao mesmo tempo, **notas de dólar 3D caem** pela tela em primeiro plano, com motion blur. "Fechar" entra **verde neon** pela direita, a mão clica nele e aparecem cifrões "$" verdes saltando. |
| 22,6–23,0 | Transição | Uma nota de dinheiro passa **colada na câmera** e cobre a tela (wipe por objeto). |
| 23,0–24,4 | "auto / maticamente!" | Tela dividida: metade de cima azul-marinho com "auto" (branco), metade de baixo cinza com "maticamente!" (azul-marinho). A **divisão desliza para cima** e o texto acompanha; no fim a metade azul sai por cima. |
| 24,4–26,6 | "Sem precisar: contratar equipe" | "Sem" → "Sem precisar:" digitado; "contratar equipe" (azul, bold) entra com blur da esquerda. Um **círculo fino** se desenha em volta do texto com **4 ícones de pessoa** (bolinhas azuis) que **giram em órbita** e o círculo encolhe. No fim, tudo fica transparente (fade). |
| 26,6–29,6 | "sem perder nenhuma venda!" | Maços de **dólares 3D** entram dos cantos (sup. direito e inf. esquerdo) com flutuação. "sem perder" (preto) + "nenhuma venda!" (verde, bold, com contorno/glow), aparecendo palavra por palavra. Um sublinhado rabiscado sob "venda!". Zoom-in lento; no fim os dólares saem pelos cantos. |
| 29,6–30,6 | "Pare de perder dinheiro" | Branco limpo. "Pare de" → "perder dinheiro" em vermelho. Fade out. |
| 30,6–32,4 | "por demora no / atendimento!" | "por demora no" (preto) + "atendimento!" (azul-marinho, bold). Entra de cima com blur e assenta; leve zoom-in contínuo. |
| 32,4–35,8 | CTA "Saiba mais" | Botão azul em pílula com contorno tracejado. Um **ponto verde com glow** (cursor) entra de baixo, vai até o botão; o botão **cresce** no hover (escala ~1,25) e no clique solta um **ripple** cinza-claro que se expande e some. O botão volta ao tamanho normal e fica parado. |
| 35,8–37,4 | Assinatura | Texto simples "natan.works" no centro (fade in/out). |
| 37,4–40,2 | Encerramento | "Link na bio / para orçamentos." (preto) + "Link in bio for quotes." (azul, itálico). Estático até o fim. |

## 5. Padrões de motion que se repetem (a "receita")

1. **Revelação de texto palavra por palavra / letra por letra** sincronizada com o áudio. Linhas curtas (1 a 3 palavras), nunca frase inteira de uma vez.
2. **Entrada com blur + escala**: elemento nasce com escala 1,2–1,5, desfocado (blur 10–20 px) e opacidade 0, e assenta em 0,25–0,4 s com ease-out forte (tipo `cubic-bezier(0.16, 1, 0.3, 1)`), com um leve overshoot.
3. **Pop dos elementos de UI** (balões, botões, ícones): escala 0 → 1,1 → 1 em ~8 quadros.
4. **Contadores numéricos** que sobem rápido (10 mins, badge do WhatsApp, prejuízo em $, 24 horas, 7 dias).
5. **Câmera sempre viva**: zoom-in ou zoom-out lento contínuo (1,00 → 1,08) em toda cena, mais um leve tilt/rotação.
6. **Transições "por objeto"**: o próprio elemento vira a transição (ícone do WhatsApp dá zoom na câmera, a nota de dinheiro passa na frente, a onda azul sobe, o card é arremessado, a linha tracejada leva a câmera ao próximo elemento).
7. **Flashes e whips** curtos (2–4 quadros) entre mudanças de cor de fundo.
8. **Cursor de mão** que "faz a ação" (escreve, pega, clica) = sensação de tutorial/produto.
9. **Troca de clima por cor**: branco (neutro/problema) → preto-vermelho (perda) → branco → azul-marinho (solução/automação) → branco com verde (ganho) → CTA.
10. **Motion blur** em tudo que se move rápido e **sombra projetada** em tudo.

## 6. Estrutura de copy (roteiro)

1. Gancho em pergunta: "Você sabe o que acontece quando você demora..."
2. Dor concreta: "10 mins para responder" + notificações acumulando
3. Consequência: "cliente foi com concorrente" + prejuízo subindo
4. Agitação: "Enquanto você tenta... ser o 'faz tudo'"
5. Virada (produto): "Responda por mim meu nobre" (IA respondendo) + chat fechando venda
6. Benefícios: "24 horas por dia, 7 dias por semana"
7. Solução: "Com uma operação inteligente você consegue... Filtrar, Organizar, Conversar, Fechar automaticamente!"
8. Objeção eliminada: "Sem precisar: contratar equipe"
9. Promessa: "sem perder nenhuma venda!"
10. Reforço da dor: "Pare de perder dinheiro por demora no atendimento!"
11. CTA: "Saiba mais" → assinatura → "Link na bio para orçamentos."

## 7. Como refazer no VS Code

Stack recomendada: **Remotion** (React) em 1080x1920, 30 fps, ~1205 quadros. Cada cena vira um componente `<Sequence>` com os tempos da tabela acima; use `spring()` e `interpolate()` com `Easing.bezier(0.16, 1, 0.3, 1)`, e `filter: blur()` para as entradas desfocadas.

Componentes reutilizáveis a criar:
- `KineticText` (revela palavras/letras em tempos definidos, com blur + escala)
- `HandCursor` (caminho por keyframes de posição + animação de clique)
- `Counter` (número que sobe de A até B)
- `PillButton` (pílula azul/verde com glow, pop e estado de clique)
- `ChatCard` + `Bubble` (balões com pop em sequência)
- `SearchBar` (barra que cresce, digita e rola o texto)
- `CameraWrap` (zoom/tilt lento contínuo aplicado à cena)
- `Transitions`: flash, wipe de onda, objeto cobrindo a câmera, split que desliza
- `Background`: cinza com vinheta + grão; variantes preto-vermelho e azul-marinho com grid

Elementos 3D (despertador, WhatsApp, lâmpada com cérebro, notas de dólar, calendário, "?") podem ser imagens PNG com fundo transparente animadas em 2,5D (escala, rotação, sombra, blur).

### Prompt pronto para colar no Claude Code

> Crie em Remotion (1080x1920, 30 fps, ~40 s) um vídeo de motion design seguindo a análise em `analise-motion-natan-works.md`. Mantenha o mesmo sistema visual (fundo cinza com vinheta, azul #1E6FD9, azul-marinho #020B2E, vermelho #E01515, verde #22C55E, tipografia sans bold com tracking apertado, sombras macias, entradas com blur + escala, câmera em zoom lento contínuo, cursor de mão que clica, contadores, transições por objeto). Use a mesma estrutura de cenas e tempos, mas troque: [ESCREVA AQUI AS MUDANÇAS: novo texto, nicho, cores, logo, CTA].
