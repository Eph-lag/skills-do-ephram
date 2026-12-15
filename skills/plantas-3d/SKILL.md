---
name: plantas-3d
description: Transforma a planta baixa (2D) de uma casa ou apartamento em 3D interativo (vista de cima, andar dentro, tour) com o motor próprio em Desktop\cLAUDE\Plantas 3D, para vender a corretores e imobiliárias. Use quando o usuário pedir planta 3D, casa nova no motor, mudar móvel, câmera, visual ou tour de uma planta, ou mexer no site plantas-3d.
---

# Plantas 3D

As regras completas ficam no cérebro, e **se algo aqui divergir, vale o cérebro**. Leia antes de mexer:
- `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Claude\Plantas 3D\Plantas 3D - Guia (como fazer).md`
- `...\Plantas 3D\Plantas 3D - Preferências do usuário.md`
- `...\Plantas 3D\Plantas 3D - Estilo e materiais (referência).md`
- `...\Plantas 3D\Motor 3D - Formato da planta.md` (quando for escrever o `planta.js`)

## Passo a passo (casa nova)
1. **Receber a planta:** foto ou PDF da planta humanizada, ou só as medidas.
2. **Copiar a pasta** `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Plantas 3D\Casa 3 Quartos` para `Plantas 3D\<Nome da casa>\`. O `index.html` não muda.
3. **Reescrever o `planta.js`** seguindo o Guia: escala pelas áreas em m² da planta, `rooms`, `walls` com portas e janelas em `open`, `furniture` com `costas`, e `tour` passando pelo centro das portas.
4. **Testar** com servidor local e o Edge sem janela, como está no Guia. Uma foto por vez, cada uma com o seu `--user-data-dir`. O `msedge` não está no PATH deste PC: use `& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`.
5. **Verificador obrigatório:** `index.html#checar` precisa mostrar **"✔ Portas e janelas livres"**. Se aparecer a lista vermelha, mover os móveis e repetir. **Nunca entregar sem isso verde.**
6. **Conferir nas fotos:** porta abrindo no caminho do tour, móvel atravessando parede, tijolo do lado de dentro, luz estourada, e se o visual bate com a nota de Estilo e materiais.
7. **Entregar** a pasta inteira (motor + casa) ou um link publicado.

## Móveis e 3D novos
Para criar móvel realista ou coisa 3D, usar a skill `img2threejs` (regra do usuário), como foi feito em `motor\moveis\`.

## Regra do usuário: tudo vira nota
Depois de **cada pedido novo** (visual, câmera, móvel, formato), atualizar a nota certa da pasta `Cerebro Claude\Plantas 3D\` no mesmo chat. Assim, da próxima vez, o resultado sai igual sem ele repetir.

## No fim
Registrar o chat no cérebro (skill `registrar-cerebro`). Se o site do Plantas mudar, ver também a skill `site-cliente` (prints do portfólio em `Portfolio\plantas`).
