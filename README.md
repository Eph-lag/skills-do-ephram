# Skills do Ephram 🧠

São 391 skills para o Claude Code: vídeo, sites, 3D, copy, redes sociais, anúncios, SEO, vendas, programação e mais.
Vem junto o **motor das historinhas cartoon**, que faz vídeos 2D verticais por código.

- Lista completa por categoria: **[CATALOGO.md](CATALOGO.md)**
- Motor cartoon: pasta **[motor-cartoon/](motor-cartoon/)**

> A instalação **não substitui nada**. Se você já tem uma skill com o mesmo nome, ela fica como está. Só entram as que faltam.

## Jeito fácil: pedir para o seu Claude Code

Cole isto no Claude Code:

```
Baixa o repositório https://github.com/Eph-lag/skills-do-ephram numa pasta minha
(ex.: Documentos) e roda o instalador dele (instalar.ps1 no Windows, instalar.sh no Mac/Linux).
Não substitui nenhuma skill que eu já tenho. No fim, me diz quantas entraram.
```

## Jeito manual

```bash
git clone https://github.com/Eph-lag/skills-do-ephram
cd skills-do-ephram
# Windows (PowerShell):
powershell -ExecutionPolicy Bypass -File instalar.ps1
# Mac / Linux:
bash instalar.sh
```

Sem git: clique em **Code → Download ZIP**, descompacte e rode o instalador do mesmo jeito.
Depois, feche e abra o Claude Code.

## Motor das historinhas cartoon

Ele faz vídeos 2D verticais (1080x1920) com personagens, cenários, ações, narração (edge-tts, que é grátis), trilha e efeitos.
Não precisa de IA de imagem nem de API paga.

1. Instale o Node.js 18+, o Python 3.10+ e o ffmpeg.
2. Copie a pasta `motor-cartoon` para onde quiser e abra o Claude Code dentro dela.
3. Peça: *"instala o que precisa e faz uma historinha cartoon sobre ..."*.
   O `CLAUDE.md` da pasta ensina o passo a passo ao Claude, e `regras/` tem o formato que dá retenção.

Vem um vídeo de exemplo pronto para gerar: `cartoon_pedro_prisao` ("As correntes caíram", Atos 12).

## Observações
- Muitas skills foram baixadas de repositórios públicos de outros autores. Os créditos e licenças estão dentro da pasta de cada uma.
- Algumas skills (as `omni-*`, `site-cliente`, `plantas-3d`, `registrar-cerebro`...) foram feitas para o meu dia a dia e citam pastas e notas minhas. Use-as como modelo e adapte.
