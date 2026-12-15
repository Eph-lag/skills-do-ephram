---
name: omni-perfil-cliente
description: Monta o Instagram de um cliente (real ou de demonstração) da Omni Marketing — posts 1080x1350 na identidade do cliente, legendas e a tela do perfil num celular (bio, destaques, grade com 6 posts). Use quando pedirem posts para um cliente, perfil de Instagram de cliente, ou material de portfólio/case.
---

# Perfil de Instagram de cliente

Feito pela primeira vez para a Solenne Dermatologia (cliente de demonstração,
2026-12-11). O exemplo completo está em `exemplo-solenne/`. Antes, leia no cérebro
`01 Clientes/<cliente>.md` (se existir) e `06 Processos/Produção de post.md`.

## Regras
- **A identidade é a do cliente, não a da Omni**: cores, fontes e fotos do site/marca
  dele (na Solenne: creme, terracota, Instrument Serif/Sans, fotos do site). A marca
  Omni não aparece nos posts do cliente.
- Pesquise antes 3–5 perfis de referência do mesmo ramo para pegar formato e assuntos.
- 6 posts (enche a grade de 2 linhas no celular), assuntos diferentes, úteis para o
  paciente/cliente final. Legenda pronta para cada um, com chamada no fim.
- Área de saúde: sem promessa de resultado, sem antes/depois, sem preço; linguagem
  dentro das regras do conselho da profissão.
- Cliente fictício: avisar na legenda que é demonstração.

## Passo a passo
1. Ler a marca do cliente (site, logo, fotos). Separar fotos em `posts/img/`.
2. Escrever os 6 posts em `posts/posts.html` (um `<section id="pN">` por post, 1080x1350)
   e as legendas em `posts/legendas.md`.
3. Exportar: na pasta `posts/`, `npm i playwright-core` (uma vez) e `node render.mjs`
   → `post-1.png … post-6.png`.
4. Perfil no celular: editar `perfil/perfil.html` (@usuário, nome, bio, link, destaques,
   foto de perfil) e rodar `node render.mjs` na pasta `perfil/` → `perfil-celular.png`.
5. Conferir as imagens (nada encostando, ortografia), entregar no chat e registrar no
   cérebro (nota do cliente + diário).

Depois, se for virar vídeo de case, use a skill `omni-video` (modelo "Essa clínica não
existe").

## Se a peça for virar anúncio
Antes de entregar algo que vai ser anunciado (Meta Ads / impulsionar), rode a skill `omni-revisao-anuncio` e só entregue com veredito APROVADO.
