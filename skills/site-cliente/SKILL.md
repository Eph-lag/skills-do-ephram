---
name: site-cliente
description: Roteiro completo para fazer um site do zero ou refazer o site de um negócio (portfólio do Ephram ou cliente). Inclui entrevista antes de codar, régua nível Awwwards, não repetir a cara dos sites anteriores, segurança e LGPD com checklist, prints de antes e depois, ficha no Portfolio e publicação na Vercel. Use sempre que o usuário pedir um site, landing page, redesign ou "refazer o site de X", ou quando alterar um site que já está no portfólio.
---

# Site para cliente (do zero ou refeito)

As regras completas ficam no cérebro, e **se algo aqui divergir, vale o cérebro**:
- `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Claude\Sites e Portfólio\Sites - Como o usuário quer.md`
- `...\Sites e Portfólio\Portfólio - Regras para cada site.md`
- `...\Sites e Portfólio\Sites - Segurança e LGPD.md` (obrigatória, ler inteira antes de planejar)

Leia as três antes de começar. Esta skill só junta a ordem dos passos, para nada ficar esquecido.

## Passo a passo

1. **Print do "antes" logo no começo** (só nos refeitos): página inteira no computador e no celular. Salvar em `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Portfolio\<nome-do-site>\antes-desktop.png` e `antes-celular.png`. Fazer isso antes de tudo, porque sites amadores saem do ar.
2. **Ver o que já foi usado:** abrir `Portfolio\*\depois-desktop.png` e listar paleta (clara ou escura), fontes, tipo de topo, ordem das seções, efeitos e componentes. A lista atualizada fica no item 5 de "Sites - Como o usuário quer".
3. **Entrevistar antes de codar** (AskUserQuestion), com as perguntas da nota: objetivo e público, site de referência, o que manter igual (textos, preços, links, logo), referências visuais, clima, cores e fontes, seções e ação principal, animação ou 3D, onde publicar. Mostrar o que já foi usado nos outros sites e propor direções diferentes.
4. **Construir** com as skills de design: `design-taste-frontend` / `ecc:taste`, e também `frontend-design`, `gsap` e `three` quando fizerem sentido. Régua: nível Awwwards, ousado mas premium e legível. Nos refeitos, manter textos, preços, links e logo originais. Variar paleta, fontes, topo, ordem e efeitos. Só repetir uma função (ex.: WhatsApp) quando o negócio precisa, e com outro visual.
5. **Segurança e LGPD:** aplicar os blocos A a F da nota (A só se houver upload; E se for app com login ou pagamento; F se for projeto conceitual, com o kit `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Sites\_seguranca`, `aplicar.py` + `medir.mjs`). Nunca inventar CNPJ, endereço, e-mail, depoimentos ou números: usar `[PREENCHER]`. Antes de entregar, rodar o "Teste de segurança antes de entregar" da nota.
6. **Prints do "depois":** página inteira em 1440px (`depois-desktop.png`) e 390px (`depois-celular.png`), na mesma pasta do Portfolio.
7. **`ficha.md`** na pasta do Portfolio: nome do negócio, nicho, cidade, tipo (do zero / refeito), link do site antigo, link do site novo, a frase do que melhorou (ou a ideia, se for do zero) e a data.
8. **Publicar na Vercel** (`vercel deploy --prod --yes` na pasta do site) e conferir que o link abre.
9. **Entrega no chat:**
   - o link;
   - o checklist de segurança item por item: aplicado / não se aplica / `[PREENCHER]`. Se não der para aplicar algum item, explicar o risco. Com upload, mostrar como testar os ataques (.exe renomeado para .jpg, SVG com script, imagem de 20.000 px, zip bomba);
   - aviso de que a ficha e os prints foram salvos.

## Alterando um site que já está no portfólio
Depois de cada alteração, sem o usuário pedir: refazer `depois-desktop.png`, `depois-celular.png` e os prints de destaque, publicar de novo na Vercel e ajustar a `ficha.md` se o que melhorou mudou. **Os prints do "antes" nunca são trocados.**

## No fim
Registrar o chat no cérebro (skill `registrar-cerebro`) e atualizar a tabela "Sites do portfólio" da nota de Portfólio.
