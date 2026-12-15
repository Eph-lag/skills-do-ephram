---
tipo: biblioteca
atualizado: 2026-11-19
---

# Biblioteca Cartoon 2D

Peças que o motor já tem. **Reusar em vez de recriar.** Três lugares guardam a mesma lista:
1. `Videos 3D/src/cartoon/catalogo.json` (para o Claude ao produzir),
2. aba **Biblioteca** do artefato (coleção `biblioteca`, 30 peças semeadas em 2026-11-19; peça nova entra sozinha como `a_criar` ao gerar roteiro),
3. esta nota (resumo).

## Personagens (`FICHAS` em `Personagem.tsx`)
daniel, **daniel2** (idoso, branco/índigo), dario, **dario2** (rei, manto carmim), escriba, sil, **sil2** (silhueta com chapéu cônico).
Poses: em_pe, pergaminho, ajoelhado, costas, costas_ajoelhado, sentado, sentado_lendo. Expressões: neutra, surpresa, serena/sereno, preocupada, alerta.
Humano novo = +1 ficha `{pele, cabelo, barba?, coroa?, roupa, roupa2, cinto, manto?, chapeu?}`.

## Cenários
quarto, rua, palacio, mural, sala, mesa_topo, tapete_topo (`Cenarios.tsx`) · sala_lamp, trono, escada, mapa, organograma, cova_topo, pedra_topo, entrada_cova, cova_dentro, sala_dia, mapa_imperio (`Cenarios2.tsx`) · **info** (`Info.tsx`).

## Peças novas do vídeo de Moisés (2026-11-20)
- **Personagens:** `moises` (idoso, cajado, poses em_pe/costas/**braco_erguido**) e `farao` (coroa azul).
- **Cenários (`Cenarios4.tsx`):** `margem_mar` (hora tarde/noite/dia/manha; `mar:false` vira deserto; `poeira`; `nuvem`), `mar_aberto` (muros de água; `fecha`; `carros`), `mapa_exodo`.
- Também existem as peças do vídeo de Davi e Golias (`Cenarios3.tsx`, feitas em outra conversa): ribeiro, vale, mapa_ela, encosta, acampamento, pasto, tenda_saul, e as fichas davi, saul, golias etc. Ver `catalogo.json`.

## Infográficos
`cenario: "info"` + `info.itens[{icone,label,texto}]` + `info.ops` (→ × =). Ícones: pergaminho, orar, leao, sol, calendario, numero.

## Efeitos
legenda palavra a palavra, faixa de texto (`texto_tela`), fases do dia (`fases`), selo com som (`selo_t`), movimento do personagem (`x1/y1/alt1`, `t0/t1`), câmera (`z0,z1,fx,fy,x0,x1`).

## Revisão geral (2026-11-22) — como revisar e o que foi consertado
- **Ver tudo de uma vez:** composição `CatalogoCartoon` (`src/cartoon/CatalogoCartoon.tsx`): 1 quadro por peça (cada ficha em 4 poses, peixe com boca 0/0,5/1, todos os cenários, todos os ícones). `node tools/catalogo_cartoon_fotos.mjs` → folhas em `out/catalogo_cartoon/`; só alguns itens: `node tools/catalogo_cartoon_itens.mjs 1,9,22`. **Peça nova entra também no catálogo.**
- Consertos: **GrandePeixe** (a "boca" era um triângulo-bico que não abria; agora abre de verdade com dentes e língua, fechada vira sorriso); **de costas** os personagens perdiam coroa/capacete/crista/chapéu (Dario, Saul, Faraó, Golias, Júlio); **fogueira** (chama única tipo cenoura → várias línguas de fogo + faíscas); **mapa_paulo** (Itália, Sicília, Grécia, Creta, Malta).
- Sem defeito encontrado nos demais cenários e fichas.

## Clima por cena (2026-11-22) — vídeo menos parado
Campo `clima` em cada cena do `roteiro.json`: `suspense | tensao | impacto | alegria | calma | neutro`.
- Imagem (`criarVideo.tsx`): suspense = aproxima devagar + flutua, tela azulada, faixas de cinema; tensão = câmera treme, borda vermelha pulsando, personagens tremem; impacto = corte seco, clarão, soco de zoom; alegria = luz dourada, raios girando, brilhos subindo, personagens pulam; calma = luz quente suave.
- Som (`cartoon_audio.py`): trilha muda por cena (batida de coração / pulso que sobe / estrondo / acorde maior com sininhos / fundo suave) + chuva e trovão sincronizados com o relâmpago do Navio.

## Registrar peça nova (só se nada servir)
1. Criar em `Cenarios3.tsx` (cenário) ou `FICHAS` (personagem), mesmo estilo (tinta `#1D1626` + `<Textura/>`).
2. `case` em `criarVideo.tsx` (cenários).
3. +1 entrada em `catalogo.json`.
4. No artefato: `ArtifactData update` na coleção `biblioteca`, doc da peça → `status: "pronta"`, `uso: "<como chamar>"`.
5. Atualizar esta nota.

## Novidades de 2026-11-22 ("Madrugada no mar")
- **Fichas:** `jesus` (túnica clara com manto azul), `pedro` (cabelo grisalho), `discipulo`, `discipulo2`.
- **Efeitos do ator** (campos no elenco):
  - `luz:true` → halo dourado atrás do personagem;
  - `pisa_agua:true` → ondinhas sob os pés (para andar sobre a água);
  - `afunda: 0..1` → água subindo pelo corpo. Use `afunda1` com `t0`/`t1` para animar.

### Jesus refeito (2026-11-22, pedido do usuário: "pesquise na internet como ele é")
Base: arte bíblica tradicional + pesquisa histórica (judeu da Galileia do séc. I: pele morena cor de mel, olhos e cabelo escuros). Ficha `jesus`:
- pele `#B98157`;
- olhos castanhos `#6B4226`, com íris;
- cabelo castanho-escuro `#3E2716`, longo até os ombros, com risca no meio;
- barba cheia;
- túnica off-white `#F4EFE3` até os pés, com barra dourada;
- cinto de corda marrom;
- manto vermelho `#B3262E` atravessado do ombro ao quadril;
- sandálias.

Campos novos da ficha, para qualquer personagem: `cabeloLongo`, `olhos` (cor da íris), `tunicaLonga`, `barra`, `faixa` (manto atravessado), `sandalia`. Backup do desenho antigo: `src/cartoon/Personagem.tsx.bak-antes-jesus`.

## Novidades de 2026-11-23 ("A mulher que tocou na roupa de Jesus")
- **Fichas:**
  - `mulher` (véu azul-acinzentado, túnica bege longa);
  - `mulher2` (véu terracota, túnica verde, usada na multidão);
  - `jairo` (chefe da sinagoga, túnica azul longa, manto claro).
- **Campo novo:** `veu` (cor), que faz um capuz liso com franja de cabelo. Use junto com `cabeloLongo`.
- **Pose:** `estende`, com o braço esticado para a frente (tocar, abençoar).
- **Cena:** `"multidao": {"y":1560,"alt":420,"n":9}` desenha duas fileiras de figurantes escurecidos atrás do elenco.
- **Ícones do infográfico:** `moedas` ("gastou tudo"), `piora` (gráfico caindo) e `proibido` (mão com sinal de proibido).
- **Infográfico:** no máximo 2 ícones quando houver `texto_tela`. Com 3, o primeiro fica atrás do texto e o último encosta na legenda.

## Êxodo e ações (2026-11-30)
- **Ações nos curtos:** o motor vertical usa o mesmo `src/cinema/Acoes.tsx` dos filmes. No elenco: `segura` (cajado, tabuas, pao, pedra, jarro, espada…) e `acao` (pegar, entregar, erguer com `mantem`/`continua`, apontar, ajoelhar, levantar, virar, quebrar, funda, cair…). Conferir antes do render: `node tools/conferir_acoes.mjs <nome>`; ver o movimento: `node tools/filme_momentos.mjs <nome> <Comp> <cenas>`. Cajado de Moisés: usar `segura: "cajado"` (não a prop antiga `cajado: true`) quando ele tiver ação.
- **Cenários novos** (`Cenarios15.tsx`, `Pragas.tsx`): sinai, sarca, rua_pascoa, deserto, bezerro, topo_sinai, nilo (sangue espalhando), campo_egito. `mar_aberto` ganhou `abre_t0/abre_t1` (o mar se abre).
- **Pragas animadas** por cima do elenco: `"praga": {"tipo": "ras|mosquitos|moscas|gafanhotos|granizo|escuridao", "t0", "t1", "densidade", "luz_x"}` (ou lista). Personagem novo: `arao`.
- Vídeo de referência: `cartoon_duas_tabuas` (Duas Tábuas Quebradas, 1:25).

## Vida no fundo e Zaqueu (2026-12-04)
- **Pedido do usuário: "mais coisas acontecendo no fundo, tipo pessoas andando".** Em toda cena de rua/cidade/acampamento, pôr `"vida": true` (ou `{"n": 9-15, "y0", "y1", "alt", "quem": [...], "escondido": [[x0,x1]]}`): gente pequena atravessando atrás do elenco, alguns com cesto/jarro na cabeça, alguns parados. `escondido` = faixas onde há algo mais perto (tronco, coluna) e as pessoas passam por trás (automático na `rua_jerico`).
- Cenários novos (`Cenarios16.tsx`, Codex): `rua_jerico` (sicômoro com galho em y 1010, x 641–895), `coletoria` (mesa de impostos desenhada na frente de quem está atrás dela), `casa_zaqueu`. Personagens: `zaqueu`, `pobre`.
- Vídeo: `cartoon_zaqueu` (1:07). Gancho com o Zaqueu já subindo na árvore no 1º segundo; o tom "impacto" na cena 1 dá um clarão branco no 1º quadro: na cena 1 usar "tensao".

## Três shorts "E se fosse você?" (2026-12-05)
- Cenários novos em `src/cartoon/Cenarios17.tsx` (Codex): `patio_templo` (props `hora`, `pedras`), `patio_sacerdote` (noite, fogueira x≈330, galo no muro x≈860 com `galo_t` = fração da cena em que ele canta, janela alta x≈700 para Jesus olhar), `barco_tempestade` (`tempestade`, `calmo_t` = fração em que o mar acalma; convés y≈1600, popa x≈820). O motor balança o elenco junto com o barco (`balancoBarco`).
- Ficha nova: `mulher_acusada`. Ação nova do motor: `largar` (o objeto cai no chão e fica lá).
- Vídeos: `cartoon_pedra` (Jo 8, 1:15), `cartoon_pedro` (Lc 22, 1:06), `cartoon_tempestade` (Mc 4, 1:05). Gancho de todos: "E se fosse você?" + pergunta pessoal no fim.
- Dica: a folha de contato completa a última linha repetindo uma cena; não é erro do vídeo.

## Filho Pródigo (2026-12-06)
- Cenários novos em `src/cartoon/Cenarios18.tsx` (Codex): `chiqueiro` (fome, porcos animados, cocho com alfarroba à esquerda, topo y≈1616–1653, x 120–420) e `casa_pai` (`hora`, `festa`; casa no alto à esquerda, porta x≈260 y≈1120, estrada que desce para a direita; festa = lanternas, mesa e bezerro).
- Fichas novas: `filho_prodigo` (rico), `filho_trapos` (mesmo rapaz em trapos), `pai_prodigo`.
- Vídeo `cartoon_prodigo` (Lc 15:11-24, 1:08), gancho "E se você gastasse toda a herança do seu pai?".
- Cenário `rua` deixa o personagem perdido no meio da vida no fundo; para rua com gente, usar `rua_jerico` com `arvore:false`.

## Abraão e Bom Samaritano (2026-12-11)
- `src/cartoon/Cenarios19.tsx` (Codex): `monte_moria` (`altar`, `carneiro`, `subida`; altar x≈563–854 topo y≈1520; carneiro preso à esquerda), `estrada_deserto` (`pedras`, `jumento` à direita x≈820), `hospedaria` (`jumento` amarrado à esquerda). Componente `Jumento({x,y,s,flip})` reaproveitável.
- Fichas novas: `abraao`, `isaque`, `samaritano`, `homem_ferido`, `levita`, `ladrao`.
- Vídeos: `cartoon_abraao` (Gn 22, 1:10) e `cartoon_samaritano` (Lc 10, 1:05).
- ⚠️ O cenário `deserto` (Êxodo) sempre mostra a coluna de nuvem/fogo de Moisés: não usar em outras histórias; para campo aberto usar `vale`.
- Conferente de voz: `python tools/conferir_voz.py --roteiro <nome>`; regravar fala: `python tools/refazer_voz.py <nome> <cenas>` e depois rodar `cartoon_audio.py` de novo.

## Peças novas da Torre de Babel (2026-12-12)
- **Cenário `torre`** (`src/cartoon/Cenarios20.tsx`): zigurate de tijolos em obra (base y≈1260, topo inacabado com andaimes e guindaste em y≈160–430), rampas com operários pequenos subindo, forno de tijolos com fumaça à esquerda, pilha de tijolos à direita, pote de betume (x≈790), casas da cidade. `hora` dia|tarde|por|noite; `luz: true` = raios do céu + nuvem no topo (o Senhor desce, Deus não aparece). Combina com `vida` (gente andando na frente da base).
- **Ícones do `info`:** `tijolo` (pilha de tijolos) e `betume` (pote de piche). O objeto de mão `segura: "tijolo"` já existia em `cinema/Acoes.tsx`.
- **Voz entregue em um único .wav** (narrador): cortar por cena com `faster_whisper` (modelo `small` local, `word_timestamps`; decodificar com ffmpeg para numpy porque o `av` instalado não aceita `metadata_errors`), cortar no meio da pausa entre a última palavra de uma cena e a primeira da outra, salvar `public/<nome>/voz/cNN.mp3`, `"voz_externa": true` e `dur: 1` nas cenas; aí `cartoon_audio.py` monta tudo.
- Info com 3 itens: tirar o `texto_tela` da cena e usar `info.dy: -60`, senão o 1º item bate na faixa e o 3º na legenda.
- Vídeo: `cartoon_babel` (Gn 11, 1:16).

## Êutico (2026-12-13)
- Personagem novo `paulo_livre`: o mesmo Paulo de Atos 27, **sem a corrente** (para Atos 13-21, antes da prisão). Uma linha em `FICHAS` do `Personagem.tsx`.
- Sem cenário novo: o "quarto alto" de Trôade foi feito com `sala_lamp` (`"janela": true`; o rapaz fica na janela com x 215, y 1030, alt 430) e a vista de fora ("3º andar", queda) com `rua` noite (`danielJanela: true` = vulto na janela; sem ele = janela vazia). Partir o pão: `ceia` com `segura: "pao"` + `acao: {tipo: "partir"}`.
- Voz em arquivo único do narrador: cortar o .wav no meio de cada pausa (ffmpeg `silencedetect`) em `public/<nome>/voz/cNN.mp3`, `voz_externa: true`, `entrada: 0`, `cauda: 0` (as pausas já vêm no áudio; a duração fica igual à do .wav). Conferir o corte com `conferir_voz.py --roteiro`.

## Ester (2026-12-14)
- Fichas novas (`Personagem.tsx`): `ester` (rainha jovem, coroa, túnica roxa longa, colar de ouro), `mardoqueu` (barba grisalha, túnica de pano de saco), `assuero` (rei, coroa, barba preta, túnica carmim, manto dourado), `hama` (turbante escuro, túnica azul-noite, manto vinho). Hataque = `escriba`.
- Objeto novo `segura: "cetro"` (cetro de ouro com bola na ponta) em `cinema/Acoes.tsx`.
- Câmera: `fx/fy` é o **ponto fixo do zoom**, não o centro da tela. Personagem longe de `fx` foge para a borda quando o zoom cresce (o rei em x 790 com fx 450 saía cortado). Em cena de 1 personagem, `fx` = x dele.
- `tools/refazer_voz.py` consertado: agora usa o perfil "Narrador Mark (expressivo)", o prefixo "Bem." e a mesma chave do `cartoon_audio.py` (antes o `cartoon_audio.py` regravava por cima). Backup: `refazer_voz.py.bak-antes-prefixo`.
- Nome difícil para a voz ("Mardoqueu pediu" saía "Mas do que eu pedi"): trocar a frase ("O pedido dele: ...") em vez de insistir na semente.
- Vídeo: `cartoon_ester` (Et 4-5, 1:13).
