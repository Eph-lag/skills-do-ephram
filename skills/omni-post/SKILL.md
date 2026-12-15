---
name: omni-post
description: Cria posts, carrosséis, stories, capas de destaque e capas de Reels para o Instagram da Omni Marketing (@the.omni.mkt), no padrão aprovado (fundo preto, verde #00FF00, Michroma/Kanit, imagem-conceito, chamada para o direct). Use quando pedirem post, carrossel, story, destaque, arte ou capa da Omni.
---

# Post da Omni (Instagram)

Regras completas e atualizadas no cérebro: `06 Processos/Produção de post.md` e
`00 Empresa/Identidade visual.md`. **Leia as duas antes de começar**; se algo aqui
divergir, vale o cérebro. Veja também `03 Social media/Conteúdos do Instagram.md` para
não repetir assunto.

## Passo a passo
1. **Pauta e texto.** Assunto novo. Título até 8 palavras, 1 palavra-chave para a
   pílula verde, texto de apoio curto, legenda com chamada no fim e hashtags. Dado
   numérico só com fonte conferida na origem; se não confere, muda o texto.
2. **Imagem-conceito.** Foto realista, fundo #0D0D0D, verde só como luz/material,
   **sem texto**. A biblioteca (`imagens/materiais/conceitos/obj-*.png`, 41 MB) fica no
   PC do Ephram, fora do cofre; peça a ele ou gere nova no ChatGPT com a "Base da marca"
   de [prompts-chatgpt.md](prompts-chatgpt.md).
3. **Montagem em HTML** com as fontes reais (nunca texto escrito pela IA) e exporta PNG
   com o Chrome sem janela (ver "Moldes").
4. **Conferência.** Folha de prévia: alinhamento, nada encostando, nenhum texto sobre
   outro, ortografia, fonte do dado no canto superior esquerdo.
5. **Entrega:** PNGs + legenda pronta no chat (título, legenda, hashtags). Registrar em
   `Conteúdos do Instagram` e no diário do sócio.

## Padrão aprovado (resumo)
- Post/carrossel 1080x1350. Imagem-conceito em **todas** as telas, no alto com máscara
  suave; título Michroma logo abaixo; texto Kanit 300 34 px centralizado.
- Topo: só a logo (nome) no centro. Nada de contagem 01/10, bolinhas, linhas verdes.
- Rodapé: "@the.omni.mkt" à esquerda, "Arraste →" à direita (última: "Comenta ↓").
- Pílula verde em no máximo 2 telas. Lista longa em duas colunas.
- Stories 1080x1920: título Michroma 66–84 px, texto Kanit 46 px, zona segura de 250 px
  em cima e embaixo. Foto de pessoa com cor natural (verde só no contorno).
- Capa de destaque 1080x1080, fundo preto, ícone verde fino com brilho.
- **Todo** conteúdo termina com "Chama no direct" (na arte e na última linha da legenda).

## Moldes (nesta pasta)
- `moldes/carrossel-foto.html`: carrossel/post. Cada carrossel é uma lista (`SA`, `SB`…)
  de telas `[imagem, [y, largura], [título], texto ou lista, fonte]`; `?c=<letra>&s=<n>`.
- `moldes/destaques.html`: stories e capas de destaque (time, serviços, como funciona).
- `moldes/capa-reels.html`: capa de Reels 1080x1920.
- `moldes/render.sh`: exporta PNG (`bash render.sh <letra> [n telas]`).
- `materiais/logo-nome.png`, `materiais/logo-atual.png`: logos oficiais.

Para usar: crie uma pasta de trabalho com `linha/` (os moldes) e
`imagens/materiais/` (as logos + `conceitos/`), porque os moldes procuram
`../imagens/materiais/`. O render usa o Chrome em
`C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Se a peça for virar anúncio
Antes de entregar algo que vai ser anunciado (Meta Ads / impulsionar), rode a skill `omni-revisao-anuncio` e só entregue com veredito APROVADO.
