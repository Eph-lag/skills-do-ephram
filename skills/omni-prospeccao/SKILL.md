---
name: omni-prospeccao
description: Prospecção high ticket da Omni Marketing — busca no Google Maps a quantidade de empresas pedida (clínicas, médicos, advogados, corretores, arquitetos), acha Instagram, WhatsApp, site e e-mail, e entrega uma planilha .xlsx com o link do Maps e a copy aprovada (abertura, primeira mensagem, follow-up 1 e 2) em colunas separadas. Use quando pedirem para prospectar, achar leads ou clientes, montar planilha de prospecção ou falarem em "Método Ephram".
---

# Prospecção da Omni (high ticket)

A oferta é **site**: fazer do zero ou modernizar, com demonstração grátis. **A prospecção
acontece no CRM de prospecção** (https://crm-prospeccao-seven.vercel.app/), não no app
"Prospecção" antigo: a planilha é feita para ser importada lá, em "+ Nova prospecção". Contexto no
cérebro: `06 Processos/Método Ephram.md` e `07 Decisões/2026-12-12 Prospecção com copy fixa de site.md`.

## O que perguntar antes (só se faltar no pedido)
- **Quantos leads** (obrigatório: a planilha sai com exatamente esse número).
- Nicho e cidade(s). Se não disser: clínicas e médicos, começando pelas maiores capitais.

Depois disso, trabalhar sozinho, sem pedir permissão a cada passo.

## Quem entra
1. Negócio high ticket já estabelecido: clínicas e médicos, advogados, corretores e
   imobiliárias, arquitetos e engenharia. No Maps: **30 avaliações ou mais, nota 4,0 ou
   mais** e avaliação dos últimos 6 meses.
2. **Sem site** (só Instagram, Linktree ou nada) → entra, prioridade **Alta**.
3. **Site ruim** no visual OU no funcionamento → entra. Visual: antigo, modelo pronto,
   poluído, foto de banco, sem chamada clara. Funcionamento: lento (mais de 4 s), sem
   https, quebrado no celular, link/formulário quebrado, sem botão de WhatsApp, rodapé
   com ano antigo. 3 problemas ou mais, ou fora do ar → **Alta**. 1 ou 2 → **Média**.
4. **Site bonito e que funciona → fica fora.** Empresa fechada ou sem nenhum contato → fora.

## Como buscar (Claude in Chrome)
1. Google Maps: `<nicho> em <cidade>`. Em cada ficha, **esperar o painel com o nome da
   empresa** antes de ler (senão pega o contato da anterior). Anotar nome, nicho, cidade,
   estado, nota, avaliações, telefone, site e o **link da ficha** (Google Maps).
2. Abrir o site: julgar (regras acima) e procurar Instagram, WhatsApp (link wa.me ou
   botão) e e-mail. Sem site: procurar o Instagram pelo nome.
3. Instagram: abrir o perfil como pessoa normal. **Nunca usar a API interna** (o filtro
   bloqueia e arrisca a conta do Ephram).
4. WhatsApp: só celular (DDD + 9) ou número de link de WhatsApp. Só fixo → deixar vazio.
   **Nunca inventar.** O que não achar fica vazio (a planilha escreve "não encontrado").
5. Só dados públicos e comerciais.

Limites da extensão: resposta de JavaScript corta perto de 1.000 caracteres; leitura de
página até ~4 KB; espera acima de ~100 s estoura. Leia em pedaços.

## Planilha
Guardar os leads num `leads.json` (lista de objetos) **a cada 5 leads**, para não perder nada.
Chaves: `Prioridade, Clínica, Responsável, Especialidade, Cidade, Estado, Endereço, Nota Google, Avaliações,
Telefone, WhatsApp, Instagram (@usuario), Google Maps (link), Site próprio (Sim/Não),
Site (https://...), E-mail, Principal problema, Observações`. "Clínica" = nome da empresa
em qualquer nicho; "Principal problema" = o que está ruim no site (ou "Sem site").

Montar com o script desta pasta (ele põe a copy, o ID, o status e os links clicáveis):

```
python "<esta pasta>/montar_planilha.py" leads.json "<pasta>/Leads Omni - <nicho> - <cidade> - <AAAA-MM-DD>.xlsx"
```

Pasta: no PC do Ephram, `Desktop\cLAUDE\Omni Marketing\Prospecção high ticket\planilhas\`;
em outro PC, a Área de Trabalho. Todos os nomes de coluna são os que o CRM reconhece
(ele lê pelo nome, sem ligar para acento): **não renomear nem inventar coluna**, senão o
CRM ignora. Aba "Leads"; Status "A abordar" (os outros status do CRM: Contatado,
Follow-up 1, Follow-up 2, Respondeu, Reunião agendada, Proposta enviada, Fechado, Perdido).

## A copy (fixa: não personalizar, não reescrever)
Fica em `montar_planilha.py` (variável `COPY`). O CRM tem só 3 caixas de mensagem
(Primeira mensagem, Follow-up 1, Follow-up 2), então:
- **Mensagem de abertura** ("Olá, boa tarde!") vai na coluna **Abordagem personalizada**,
  que o CRM mostra no topo da aba Mensagens.
- **Primeira mensagem:** apresentação do Ephram/Omni, sites do zero ou modernizados,
  demonstração grátis, convite para reunião.
- **Follow-up 1** (2 a 3 dias sem resposta) e **Follow-up 2** (5 a 7 dias sem resposta).

Se o Ephram mudar a copy, mudar só no script e nesta lista.

## Entregar
- Conferir: número de linhas = número pedido, nenhum WhatsApp inventado, links do Maps abrindo.
- Dizer no chat: quantos entraram (Alta/Média), quantos ficaram de fora e por quê, e o
  caminho do arquivo.
- Registrar no cérebro: quantidade em `02 Prospecção/Prospecção.md` e no diário do dia.
- Parar no horário que o Ephram marcar ou com 80% do limite, salvando a planilha antes.
