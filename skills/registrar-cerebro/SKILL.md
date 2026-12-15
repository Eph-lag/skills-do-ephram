---
name: registrar-cerebro
description: Registra a conversa no Cérebro do Claude (Obsidian). Faz a nota em Chats, a linha no topo da Lista de chats e atualiza Pendências, Lições Aprendidas e o Inventário quando algo mudou, e, se o trabalho foi da Omni, o diário no omni-cerebro. Use no fim de toda conversa com trabalho relevante, quando o usuário disser "registra no cérebro", ou antes de ele apagar um chat. Também serve para registrar chats antigos que ficaram sem nota.
---

# Registrar no cérebro

Cofre: `C:\Users\ephra\OneDrive\Desktop\cLAUDE\Cerebro Claude\`. Use links do Obsidian (`[[Nome da Nota]]`) e escreva em português simples.

## 1. Ver se já existe
Procure (Grep) em `Chats\` pelo assunto ou pela data. **Se já houver nota do assunto, atualize-a**, em vez de criar outra.

## 2. Nota do chat
`Chats\AAAA-MM-DD - Assunto.md`, seguindo `Modelos\Modelo de Chat.md`:
- frontmatter: `tipo: chat`, `data`, `id_sessao` (os 8 primeiros caracteres do arquivo .jsonl da conversa), `onde`, `status`;
- seções: Resumo (2–3 frases), O que foi pedido → o que aconteceu, Decisões, Não deu certo / ficou faltando, Aprendizados;
- caminhos completos e links publicados escritos por extenso. **Nunca escrever senha, token nem chave.**

## 3. Lista de chats
Uma linha no **topo** da lista, em `Chats\00 - Lista de chats.md` (logo abaixo do parágrafo de explicação):
`- AAAA-MM-DD · [[AAAA-MM-DD - Assunto]] · uma frase com o resultado`

## 4. O que mais atualizar (só se mudou)
- `Pendências.md`: o que ficou faltando vai em "Abertas" (`- [ ] **Assunto (data):** o que falta. Ver [[nota]]`). O que foi resolvido vira `[x]`.
- `Lições Aprendidas.md`: erro que não pode se repetir ou jeito que deu certo e vale para outras conversas.
- `Inventário\` (Skills, Plugins, MCPs, Codex): quando algo for instalado, criado ou removido.
- Nota de regra do assunto (Sites, Plantas 3D, Cartoons...): quando o usuário der uma regra nova.

## 5. Se foi trabalho da Omni
Siga o protocolo de `C:\Users\ephra\OneDrive\Desktop\omni-cerebro\CLAUDE.md`: diário do sócio de hoje (`Diário\<Nome>\AAAA-MM-DD <Nome>.md`), Quadro, nota do cliente ou processo, e **enviar** (commit + push), como o arquivo manda. O outro sócio não enxerga o cérebro pessoal.

## Registrar chats antigos
1. Liste as conversas em `C:\Users\ephra\.claude\projects\*\*.jsonl` (data, tamanho, nº de mensagens do usuário e a 1ª mensagem), com um script, sem abrir os arquivos inteiros.
2. Compare com as notas de `Chats\` e pule os testes e as conversas de uma linha.
3. Para cada uma que faltar, leia só as mensagens do usuário e as últimas respostas, e escreva a nota (passos 2 a 5) com a data em que ela aconteceu.
4. Avise que as notas foram escritas pelo começo e pelo fim de cada conversa, sem ler tudo.
