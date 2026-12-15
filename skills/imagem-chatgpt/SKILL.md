---
name: imagem-chatgpt
description: Gera ou edita imagens pelo ChatGPT usando o Codex CLI (codex exec com a ferramenta de imagem embutida), com o login do ChatGPT, sem API paga, escolhendo antes a conta do Codex com cota. Use quando o usuário pedir "crie a imagem pelo ChatGPT", capas, imagens para sites, posts ou artefatos, ou antes/depois de uma imagem.
---

# Imagem pelo ChatGPT (via Codex)

Fontes no cérebro, e **se algo aqui divergir, vale o cérebro**: `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Claude\Inventário\Codex - Duas contas.md`.

## 1. Escolher a conta (sempre, antes de cada tarefa no Codex)
```powershell
python "$env:APPDATA\Alethe\codex-conta.py" --aplicar
```
- A **última linha** é `CODEX_HOME=<pasta>`. Use essa pasta em `$env:CODEX_HOME` **no mesmo comando** do `codex exec`.
- Se a última linha não começar com `CODEX_HOME=` ("Nenhuma conta com cota..."), pare e avise o usuário a hora da próxima renovação.
- Se o Codex responder `rate_limited` ou "usage limit", rode de novo com `--pular N` (N = a conta que falhou) e tente na outra.

## 2. Gerar
Rodar **dentro da pasta de destino**, com o prompt num arquivo `prompt.txt` (evita problema de aspas e acentos):
```powershell
$env:CODEX_HOME = "<pasta da última linha>"; Get-Content -Raw -Encoding utf8 prompt.txt | codex exec --skip-git-repo-check --sandbox workspace-write - 2>&1 | Tee-Object codex.log
```
- Com imagens de referência (quadros de vídeo, foto original): `... --sandbox workspace-write -i quadro1.png -i quadro2.png - 2>&1 ...`. É a forma testada (ver `Lições Aprendidas.md`).
- **Nunca** escrever o texto do pedido na linha de comando depois do `-i`: ele aceita vários arquivos e "come" o pedido. O pedido vai sempre pelo `prompt.txt` na entrada padrão.
- O prompt sempre pede: "Use your built-in image generation tool ... Do not use any API key or paid service; do not write code to draw the image ... save as `<nome>.png` in the current working directory."
- Texto na imagem: escrever no prompt EXATAMENTE como deve sair (com acentos) e pedir para conferir letra por letra e gerar de novo se errar.
- **Várias imagens no mesmo prompt** saem com estilo coerente.
- **Antes/depois:** gere a primeira e mande **editar** essa mesma imagem (`-i`) para a segunda.

## 3. Conferir e entregar
- Confirmar que o PNG existe na pasta e abrir a imagem para ver se saiu certa (texto, rosto, formato).
- Para usar em site, converter o PNG para JPG leve antes (ffmpeg ou Pillow).
- Guardar o `prompt.txt` ao lado da imagem, para poder repetir.

## Cuidados
- Não copiar nem mostrar os arquivos `auth.json` das pastas do Codex.
- Esta regra de usar até 100% vale só para o Codex. Para Claude e Antigravity, 80% continua sendo "baixo".
