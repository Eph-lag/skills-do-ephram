---
name: paleta-aurea
description: Monta uma paleta de 4 cores (principal, destaque, tom claro, tom escuro) a partir de UMA cor, usando os números da proporção áurea (137,5°, 61,8%, 38,2%) em HSB. Use sempre que for escolher, criar ou revisar as cores de um site, página, arte, identidade visual ou marca (da Omni ou de cliente), quando alguém disser "paleta", "combinação de cores", "cor de destaque", "tom claro/escuro", "quais cores usar com essa", ou passar só a cor principal de uma marca e pedir o resto.
---

# Paleta áurea

Método para tirar 4 cores que combinam a partir de uma só. Os três números vêm da
proporção áurea (φ ≈ 1,618): 1/φ = 0,618, 1/φ² = 0,382 e 360° ÷ φ² = 137,5° (o ângulo
áureo). Fonte: vídeo de referência guardado pelo Rodrigo em
`C:\Users\Rodrigo\Desktop\OMNI\referencias\conhecimento_cor.mp4` (2026-12-11).

## O método (sempre em HSB/HSV: matiz, saturação, brilho)

Parta da cor principal em HSB: `H, S, B`.

| Cor | Matiz | Saturação | Brilho |
|---|---|---|---|
| **Principal** | H | S | B |
| **Destaque** | H − 137,5° (se negativo, + 360°) | S | **95%** |
| **Tom claro** | H | S − 61,8 pontos (= S × 0,382 quando S = 100) | **81%** |
| **Tom escuro** | H | S | B × 0,382 |

Atenção: é HSB (o do Figma, Photoshop e Canva), não HSL. Converter errado estraga tudo.

Quando a saturação da principal é menor que 100, use `S × 0,382` no tom claro (com S =
100 dá o mesmo 38,2% do vídeo; com S baixo, subtrair 61,8 daria negativo). Essa
generalização é nossa, não do vídeo.

## Calcule com o script, não de cabeça

```
python -I scripts/paleta.py "#00FF00"
```

Ele imprime as 4 cores em HEX e HSB e o contraste de cada uma contra `#0D0D0D`, preto e
branco. Para outro fundo: `--fundo "#FFFFFF"`.

## Paletas já calculadas

- **Omni** (`#00FF00`, 120° 100% 100%): principal `#00FF00`, destaque `#F20047`,
  claro `#80CF80`, escuro `#006100`. O escuro bate quase com o `#006400` que já estava
  na [[Identidade visual]].
- **Exemplo do vídeo** (`#003BB2`, 220° 100% 70%): `#003BB2`, `#97F200`, `#809ACF`,
  `#001744`. Serve de teste: se o script não devolver isso, algo quebrou.

## Como aplicar (papéis)

- **Principal:** ação (botões, links). Na Omni o verde neon é só para ação: segue a
  regra 70/25/5 da [[Identidade visual]].
- **Destaque:** raro e pontual (selo, aviso, um número que precisa saltar). Se aparece
  em todo lugar, perde o efeito.
- **Tom claro:** ícones, gráficos, etiquetas, textos de apoio coloridos.
- **Tom escuro:** faixas, fundos de seção, bordas, sombras.
- Fundo e texto continuam neutros (na Omni: `#0D0D0D`, `#1A1A1A`, `#F2F2F2`, `#888`).

## Regras de conferência

1. **Contraste:** texto pequeno precisa de pelo menos 4,5:1 contra o fundo; texto
   grande e ícones, 3:1. O script mostra a conta. Se não passar, ajuste só o brilho, e
   pouco.
2. **Texto em cima de uma cor da paleta:** preto ou branco, o que der mais contraste.
   Nunca uma cor da paleta sobre a outra para texto.
3. **Principal com brilho 100%** (como o verde da Omni): o tom claro sai com brilho
   81%, menos brilhante que a principal. É esperado: ele fica mais suave, não mais
   luminoso.
4. O método dá o ponto de partida. Ajuste fino de 1 a 3 pontos para o fundo real é
   escolha de design; diga ao sócio o que ajustou e por quê.
5. Sempre mostre a paleta com os HEX e os papéis quando entregar.

## Material de apoio

- Site explicando o método, com gerador interativo:
  `C:\Users\Rodrigo\Desktop\OMNI\paleta-aurea\index.html` (ver [[Skills]]).
