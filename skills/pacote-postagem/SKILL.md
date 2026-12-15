---
name: pacote-postagem
description: Fecha a entrega de um vídeo pronto para postar. Título, descrição e exatamente 5 hashtags no chat, e, nos shorts do Histórias Cartoons, também o .txt em Vídeos de IA e a capa vertical feita no ChatGPT pelo Codex. Use sempre que terminar um vídeo (Histórias Cartoons, bíblico ou outro) ou quando o usuário pedir título, descrição, hashtags, bloco de notas ou capa de um vídeo. Vídeos da Omni seguem a skill omni-video.
---

# Pacote de postagem do vídeo

Regras completas no cérebro, e **se algo aqui divergir, vale o cérebro**:
- `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Historias Cartoons\Regra das Hashtags.md`
- `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Historias Cartoons\00 - Início.md`, Regra nº 7

Vídeo da Omni Marketing **não** usa esta skill: siga a `omni-video`.

## 1. Texto no chat (todo vídeo)
No fim da resposta, escrever:
- **Título:** curto e com gancho. No Histórias Cartoons, começa com "E se…" ligando o espectador ao personagem.
- **Descrição:** 2 a 4 linhas, com a referência bíblica (nos bíblicos) e **uma pergunta para os comentários**, que volta para o espectador.
- **Hashtags:** **exatamente 5**, num bloco só, nesta ordem:
  1. `#jesus` ou `#deus`
  2. `#biblia`
  3. o personagem ou a história (`#noe`, `#elias`, `#torredebabel`...)
  4. `#historiasbiblicas`
  5. o tema da lição (`#fe`, `#perdao`, `#humildade`...)

  Sem acento. Nada de `#fyp`, `#viral`, `#foryou`, `#amem` nem hashtag fora do tema. Não citar o nome de nenhuma rede social no texto.

Em vídeo que não é bíblico, mantenha o mesmo formato: título com gancho, 2 a 4 linhas com uma pergunta e 5 hashtags do maior para o mais específico, ligadas ao tema.

## 2. Bloco de notas (shorts do Histórias Cartoons)
Criar `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Vídeos de IA\<mesmo nome do vídeo>.txt` com 3 partes separadas por uma linha em branco: título, descrição e as 5 hashtags. Modelo real: `Vídeos de IA\Cartoon - A confusão das línguas.txt`.

## 3. Capa (shorts do Histórias Cartoons)
1. Tirar 3 quadros do vídeo (ffmpeg).
2. Escrever o `prompt.txt` copiando o modelo `Vídeos de IA\Miniaturas\Pedro - Tres vezes nao\prompt.txt`. Trocar a cena e a frase principal, manter "E SE FOSSE VOCÊ?" (com acento), o formato vertical 9:16 e a conferência letra por letra.
3. Gerar com a skill `imagem-chatgpt`, rodando dentro de `Vídeos de IA\Miniaturas\<Personagem - Título>\` e anexando os 3 quadros com `-i` no fim do comando, como está na skill, e o prompt pela entrada padrão.
4. Abrir a capa e conferir a ortografia (acentos incluídos). Se estiver errada, gerar de novo.
5. Copiar a capa final para `Vídeos de IA\<nome do vídeo> - Capa.jpg`.

## Depois que o usuário postar
O vídeo e o .txt vão para `Vídeos de IA\Vídeos já postados\Biblicos\`, e a capa para `Biblicos\Capas\`. **Só mover quando ele disser que postou.**
