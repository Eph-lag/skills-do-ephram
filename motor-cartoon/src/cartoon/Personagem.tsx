// Personagem 2D plano (estilo cartoon narrativo): cabeça circular grande com contorno grosso, olhos redondos de esclera branca,
// boca mínima, cabelo em forma plana, torso tubular, braços finos, pernas de palito, sapatos ovais, roupa em cor chapada.
// viewBox 240x420. Pés em y=410, centro em x=120.
import { Internals } from "remotion";
import React from "react";

export const CONTORNO = "#1D1626";
export type Expr = "neutra" | "surpresa" | "serena" | "preocupada" | "alerta";
export type Pose = "em_pe" | "pergaminho" | "ajoelhado" | "costas" | "costas_ajoelhado" | "sentado" | "sentado_lendo" | "braco_erguido" | "estende";

export type Ficha = {
  plumas?: string;
  couracaEla?: "saul" | "escamas";
  saiote?: boolean;
  broquel?: string;
  hasteEla?: "soldado" | "gigante";
  marcasMaos?: boolean;
  armadura?: string;
  cabeloOndulado?: boolean;
  bolsa?: string;
  listras?: string[];
  colar?: string;
  feridas?: boolean;
  trancas?: number;
  turbante?: string;
  pele: string; cabelo: string; barba?: boolean; coroa?: boolean;
  roupa: string; roupa2: string; cinto: string; manto?: string; chapeu?: boolean; silh?: boolean; capacete?: boolean; coroaCor?: string; alforje?: boolean; lanca?: boolean; escudo?: boolean; calvo?: boolean; crista?: boolean; corrente?: boolean;
  // roupa moderna (vídeos da Omni, 2026-12-14): calça colorida, gravata, jaleco aberto, óculos escuros, maleta/prancheta/garrafa na mão
  calca?: string; gravata?: string; jaleco?: boolean; oculosEscuros?: boolean; maleta?: string; prancheta?: boolean; garrafa?: string; rabo?: boolean;
  cabeloLongo?: boolean; olhos?: string; tunicaLonga?: boolean; faixa?: string; sandalia?: boolean; barra?: string; veu?: string;
};
const rostoJose = { pele: "#B98157", cabelo: "#3B2A1E", olhos: "#674326" };
const rostoJo = { pele: "#AC7954", cabelo: "#A29A94", barba: true, olhos: "#62422D" };
export const FICHAS: Record<string, Ficha> = {
  // --- Omni "Seu negócio existe, mas não aparece" (modernos) ---
  dra_marina: { pele: "#C99572", cabelo: "#3A2620", olhos: "#5B3A28", cabeloLongo: true, roupa: "#F4F8FA", roupa2: "#E2EBEF", cinto: "#F4F8FA", tunicaLonga: true, jaleco: true, calca: "#4C8FB0", prancheta: true },
  dr_paulo: { pele: "#A66E4C", cabelo: "#231B1A", olhos: "#4E3222", roupa: "#2F3D5C", roupa2: "#273352", cinto: "#2F3D5C", gravata: "#B23A48", calca: "#2A3550", maleta: "#6B4226" },
  bia: { pele: "#E0B08A", cabelo: "#B8562F", olhos: "#5E4030", rabo: true, roupa: "#E85D8A", roupa2: "#C94A74", cinto: "#E85D8A", calca: "#2E2A3A", garrafa: "#5BC0EB" },
  vendedor: { pele: "#D3A27C", cabelo: "#151214", olhos: "#3A2A20", oculosEscuros: true, roupa: "#E2B33C", roupa2: "#C99B2E", cinto: "#E2B33C", gravata: "#7A2BB0", calca: "#3B2F4F", maleta: "#2B2B33" },
  cliente_novo: { pele: "#8E5A3C", cabelo: "#1A1414", olhos: "#3E281C", cabeloOndulado: true, roupa: "#3FA37A", roupa2: "#33896A", cinto: "#3FA37A", calca: "#3A5A8C" },
  amiga: { pele: "#F0C9A6", cabelo: "#E2BE6A", olhos: "#4A6A8A", cabeloLongo: true, roupa: "#F29E4C", roupa2: "#DA8A3A", cinto: "#F29E4C", calca: "#4B4F6B" },
  abraao: { pele: "#AC7756", cabelo: "#F3EEE3", olhos: "#685039", barba: true, cabeloLongo: true, veu: "#CFBA9D", turbante: "#EEDEC3",
    roupa: "#CD9D7B", roupa2: "#B18164", manto: "#79533E", cinto: "#694435", tunicaLonga: true, sandalia: true },
  isaque: { pele: "#BA8158", cabelo: "#372728", olhos: "#61402D", cabeloOndulado: true,
    roupa: "#A6CBD1", roupa2: "#769FAA", cinto: "#98704A", faixa: "#668C9D", sandalia: true },
  samaritano: { pele: "#A87250", cabelo: "#2C2326", olhos: "#573E2D", barba: true, turbante: "url(#jerico-listras) #A14C42",
    roupa: "#D0A04F", roupa2: "#B18140", manto: "#873E50", cinto: "#664438", tunicaLonga: true, sandalia: true },
  homem_ferido: { pele: "#B38164", cabelo: "#5D4032", olhos: "#684D3A", barba: true, feridas: true,
    roupa: "url(#jerico-linho) #DAD6C9", roupa2: "url(#jerico-bainha) #BBB5A9", cinto: "#A59D8F", sandalia: false },
  levita: { pele: "#B1825F", cabelo: "#4C352B", olhos: "#604635", barba: true, turbante: "#F6F0E4",
    roupa: "#F3EEDF", roupa2: "#DFD8C9", faixa: "#537DA1", cinto: "#435F80", tunicaLonga: true, sandalia: true },
  ladrao: { pele: "#AA7855", cabelo: "#392C29", olhos: "#514033", barba: true, veu: "#403941",
    roupa: "#624B3D", roupa2: "#493931", cinto: "#855D3C", sandalia: true },
  filho_prodigo: { pele: "#BA825B", cabelo: "#422B23", olhos: "#64412E", cabeloOndulado: true,
    roupa: "#315499", roupa2: "#263D78", cinto: "#D9AB50", faixa: "#E7C16C", barra: "#BE934C", manto: "#A53E40", tunicaLonga: true, sandalia: true },
  filho_trapos: { pele: "#BA825B", cabelo: "#422B23", olhos: "#64412E", cabeloOndulado: true,
    roupa: "url(#prodigo-linho) #C3AB87", roupa2: "url(#prodigo-barra) #A18A69", cinto: "#8A7154", sandalia: true },
  pai_prodigo: { pele: "#AC7858", cabelo: "#F0E9DA", barba: true, olhos: "#694831",
    roupa: "#F1DFB7", roupa2: "#D1B992", cinto: "#88623E", faixa: "#BC9259", manto: "#94543F", tunicaLonga: true, sandalia: true },
  mulher_acusada: { pele: "#BB8767", cabelo: "#382921", olhos: "#51382C", veu: "#DBCAA8", roupa: "#8095A2", roupa2: "#708493", cinto: "#796551", cabeloLongo: true, tunicaLonga: true, sandalia: true },
  zaqueu: { pele: "#AA714B", cabelo: "#292023", barba: true, olhos: "#593923", turbante: "#F4E5C1",
    roupa: "#244F44", roupa2: "#1F423B", listras: ["none","none","none","none","none","none","none","none","none","#C39A50","none","#C39A50"],
    cinto: "#D2A24C", barra: "#B48C50", manto: "#77374A", tunicaLonga: true, sandalia: true },
  pobre: { pele: "#AF7E59", cabelo: "#807872", barba: true, olhos: "#65462F", roupa: "#CCB895",
    roupa2: "#AD9778", cinto: "#8B7559", manto: "#81644F", sandalia: false },
  maria_madalena: { pele: "#BD8967", cabelo: "#39251E", olhos: "#64412D", veu: "#833448", roupa: "#DEBBA8", roupa2: "#C79B86", cinto: "#875E4B", cabeloLongo: true, tunicaLonga: true, sandalia: true },
  maria_tiago: { pele: "#AF805C", cabelo: "#54423B", olhos: "#624531", veu: "#748999", roupa: "#BC9A78", roupa2: "#A88A70", cinto: "#705345", cabeloLongo: true, tunicaLonga: true, sandalia: true },
  salome: { pele: "#BA8860", cabelo: "#50402F", olhos: "#57402F", veu: "#72764B", roupa: "#E9DAB9", roupa2: "#D8C6A0", cinto: "#968355", cabeloLongo: true, tunicaLonga: true, sandalia: true },
  joao_apostolo: { pele: "#C08A61", cabelo: "#583B2B", cabeloOndulado: true, olhos: "#63422F", roupa: "#5F778B", roupa2: "#51677A", manto: "#C39754", cinto: "#795A39", tunicaLonga: true, sandalia: true },
  tome: { pele: "#AC7954", cabelo: "#523626", barba: true, olhos: "#60422D", roupa: "#69734E", roupa2: "#5C6240", manto: "#825C44", cinto: "#604633", tunicaLonga: true, sandalia: true },
  cleopas: { pele: "#B6835D", cabelo: "#81766C", barba: true, olhos: "#624630", roupa: "#DAC4A0", roupa2: "#C3AB85", manto: "#B56B51", cinto: "#795641", tunicaLonga: true, sandalia: true },
  anjo: { pele: "#DDB38A", cabelo: "#DFC181", cabeloOndulado: true, olhos: "#84623D", roupa: "#FFFEF8", roupa2: "#F0EADB", barra: "#E6CA80", cinto: "#EBDAA4", tunicaLonga: true, sandalia: true },
  soldado_romano: { pele: "#B57E59", cabelo: "#3B2925", roupa: "#AC3C39", roupa2: "#853238", armadura: "#B78C55", cinto: "#674635", capacete: true, crista: true, escudo: true, lanca: true, sandalia: true },
  soldado_romano2: { pele: "#936545", cabelo: "#302522", roupa: "#963538", roupa2: "#7D3035", armadura: "#879197", cinto: "#5B4436", capacete: true, crista: true, escudo: true, lanca: true, sandalia: true },
  elias: { pele: "#A8724A", cabelo: "#392719", cabeloLongo: true, barba: true, olhos: "#654027", roupa: "#B9A88C", roupa2: "#A18A6D", faixa: "#5A3A22", cinto: "#3A2418", tunicaLonga: true, sandalia: true },
  acabe: { pele: "#B68054", cabelo: "#201A19", barba: true, coroa: true, coroaCor: "#E0B23A", roupa: "#7A1E2E", roupa2: "#7A1E2E", barra: "#E0B23A", manto: "#AC5944", cinto: "#C9952F", tunicaLonga: true, sandalia: true },
  jezabel: { pele: "#C08B63", cabelo: "#302126", cabeloLongo: true, veu: "#5A2D6B", roupa: "#C9952F", roupa2: "#AF792E", cinto: "#71513E", tunicaLonga: true, sandalia: true },
  judas: { pele: "#B07A52", cabelo: "#211A18", barba: true, olhos: "#563923", roupa: "#4A3322", roupa2: "#4A3322", faixa: "#B8962F", cinto: "#36271E", bolsa: "#A96F3A", tunicaLonga: true, sandalia: true },
  sumo_sacerdote: { pele: "#AE7B57", cabelo: "#A39C94", barba: true, turbante: "#FFFCF2", roupa: "#2E3A6E", roupa2: "#2E3A6E", listras: ["#C99D43", "#DCB858", "#C99D43", "#DCB858"], colar: "#E0B23A", cinto: "#BE9440", tunicaLonga: true, sandalia: true },
  sacerdote_templo: { pele: "#B5855F", cabelo: "#201A19", barba: true, turbante: "#FFFCF2", roupa: "#F1ECDD", roupa2: "#DDD6C7", faixa: "#355C88", cinto: "#355C88", tunicaLonga: true, sandalia: true },
  guarda_templo: { pele: "#AD784E", cabelo: "#34251E", roupa: "#6E6A62", roupa2: "#55534F", cinto: "#47392E", capacete: true },
  jose: { ...rostoJose, roupa: "#D59950", roupa2: "#9F5739", cinto: "#775034", tunicaLonga: true, sandalia: true,
    listras: ["#BC4140", "#F1C349", "#3876A2", "#65874A", "#80538F"] },
  // José sem a túnica colorida (tirada pelos irmãos, Gn 37:23): túnica simples bege
  jose_simples: { ...rostoJose, roupa: "#C9B48E", roupa2: "#A8916A", cinto: "#775034", tunicaLonga: true, sandalia: true },
  jose_egito: { ...rostoJose, roupa: "#F4EFE3", roupa2: "#DBD0BD", cinto: "#AD8133", tunicaLonga: true, sandalia: true, colar: "#E0B23A", faixa: "#2E5FA8" },
  jaco: { pele: "#A8754F", cabelo: "#EEE8DF", barba: true, cabeloLongo: true, roupa: "#6B4A2E", roupa2: "#805C3B", cinto: "#51372B", manto: "#D9C7A3", tunicaLonga: true, sandalia: true },
  irmao_jose: { pele: "#B88259", cabelo: "#593822", barba: true, roupa: "#B8862F", roupa2: "#956828", cinto: "#64452D", sandalia: true },
  irmao_jose2: { pele: "#A97451", cabelo: "#211C1B", barba: true, roupa: "#6B7040", roupa2: "#505835", cinto: "#543A2A", sandalia: true },
  comerciante: { pele: "#AB754F", cabelo: "#211C1B", barba: true, turbante: "#FFFAF0", roupa: "#D6C3A1", roupa2: "#916A49", cinto: "#63452F", listras: ["#A4825F", "#DFCCAA", "#896545", "#E6D3AD"], tunicaLonga: true, sandalia: true },
  jo: { ...rostoJo, roupa: "#5A2D6B", roupa2: "#DCB24F", cinto: "#AF813D", barra: "#DCB24F", manto: "#A08A67", tunicaLonga: true, sandalia: true },
  jo_feridas: { ...rostoJo, roupa: "#6E6A62", roupa2: "#5D5851", cinto: "#62503F", feridas: true },
  esposa_jo: { pele: "#AB7956", cabelo: "#51423C", cabeloLongo: true, veu: "#768C9E", roupa: "#79543C", roupa2: "#664936", cinto: "#AA916E", tunicaLonga: true, sandalia: true },
  mensageiro: { pele: "#BB845D", cabelo: "#483325", roupa: "#8C7A5A", roupa2: "#786447", cinto: "#65513C", sandalia: false },
  sansao: { pele: "#B07A52", cabelo: "#3B2A1E", cabeloLongo: true, trancas: 7, barba: true, olhos: "#634028", roupa: "#8E4A2A", roupa2: "#773D26", cinto: "#5A3A22", sandalia: true },
  sansao_raspado: { pele: "#B07A52", cabelo: "#3B2A1E", calvo: true, barba: true, olhos: "#634028", roupa: "#6E6A62", roupa2: "#565249", cinto: "#5A3A22", sandalia: true },
  dalila: { pele: "#C79A6B", cabelo: "#201B20", cabeloLongo: true, veu: "#6B2D7A", olhos: "#563825", roupa: "#A8476A", roupa2: "#D7AE52", barra: "#D7AE52", cinto: "#B88942", tunicaLonga: true, sandalia: true },
  noe: { pele: "#B07A52", cabelo: "#EDEDED", barba: true, cabeloLongo: true, olhos: "#65412B", roupa: "#7A4E2D", roupa2: "#7A4E2D", barra: "#D8C3A0", cinto: "#583923", faixa: "#D8C3A0", tunicaLonga: true, sandalia: true },
  filho_noe: { pele: "#B78359", cabelo: "#593923", barba: true, roupa: "#6B7040", roupa2: "#6B7040", cinto: "#5C422F", tunicaLonga: true, sandalia: true },
  filho_noe2: { pele: "#AA754F", cabelo: "#201C20", barba: true, roupa: "#5D6F86", roupa2: "#5D6F86", cinto: "#453A36", tunicaLonga: true, sandalia: true },
  esposa_noe: { pele: "#AC7854", cabelo: "#A6A19F", cabeloLongo: true, olhos: "#61412F", veu: "#D9C7A3", roupa: "#7A3A4A", roupa2: "#7A3A4A", cinto: "#CAA886", tunicaLonga: true, sandalia: true },
  // Josué 6 — as muralhas de Jericó
  josue: { pele: "#B07A52", cabelo: "#3B2A1E", barba: true, olhos: "#634028", roupa: "#B8862F", roupa2: "#AF782C", cinto: "#654126", faixa: "#8E2A2A", tunicaLonga: true, sandalia: true },
  sacerdote: { pele: "#BA845A", cabelo: "#442E20", barba: true, roupa: "#F1ECDD", roupa2: "#F1ECDD", barra: "#2E5FA8", cinto: "#2E5FA8", turbante: "#FFFCF2", tunicaLonga: true, sandalia: true },
  raabe: { pele: "#C08A5E", cabelo: "#42291F", cabeloLongo: true, olhos: "#5C3926", veu: "#9E2A2B", roupa: "#D9C08A", roupa2: "#D9C08A", cinto: "#935B43", tunicaLonga: true, sandalia: true },
  // Daniel: pele morena-oliva, cabelo e barba grisalhos, túnica índigo, barra e cinto dourados
  daniel: { pele: "#C98F5E", cabelo: "#8C8794", barba: true, roupa: "#2F4B8F", roupa2: "#F0C45A", cinto: "#E0A33A" },
  // Dario: pele oliva clara, cabelo e barba pretos, coroa dourada, manto púrpura
  dario: { pele: "#D9A877", cabelo: "#241A24", barba: true, coroa: true, roupa: "#6B2D7A", roupa2: "#F2B632", cinto: "#F2B632" },
  // Figurante em silhueta (conspiradores / presidentes)
  sil: { pele: "#2B1F3D", cabelo: "#2B1F3D", roupa: "#2B1F3D", roupa2: "#2B1F3D", cinto: "#2B1F3D", silh: true },
  // --- roteiro "A Janela Aberta" ---
  // Daniel idoso: cabelo e barba brancos, pele morena-oliva, túnica índigo, faixa ocre, manto bege nos ombros
  daniel2: { pele: "#A8754F", cabelo: "#EDEDED", barba: true, roupa: "#2E3A6E", roupa2: "#C8962E", cinto: "#C8962E", manto: "#D9C7A3" },
  // Rei Dario: barba grisalha, coroa dourada, manto carmim com barra dourada
  dario2: { pele: "#C9926A", cabelo: "#6E6E6E", barba: true, coroa: true, roupa: "#9E1B2F", roupa2: "#E0B23A", cinto: "#E0B23A" },
  escriba: { pele: "#B88358", cabelo: "#3A2A22", roupa: "#BDB8AE", roupa2: "#8E887C", cinto: "#8E887C" },
  // Sátrapas acusadores: silhueta roxo-escura com chapéu cônico
  sil2: { pele: "#3B2A4A", cabelo: "#3B2A4A", roupa: "#3B2A4A", roupa2: "#3B2A4A", cinto: "#3B2A4A", chapeu: true, silh: true },
  // --- roteiro "40 dias de medo, uma pedra" (Davi e Golias) ---
  davi: { pele: "#D9A877", cabelo: "#B5532A", roupa: "#D8C39A", roupa2: "#7A4B2A", cinto: "#7A4B2A", alforje: true },
  saul: { pele: "#C79A6B", cabelo: "#3B2A1E", barba: true, coroa: true, coroaCor: "#B07A3A", roupa: "#1F2E5A", roupa2: "#B07A3A", cinto: "#B07A3A" },
  golias: { pele: "#C79A6B", cabelo: "#141414", barba: true, capacete: true, lanca: true, roupa: "#9C6A30", roupa2: "#B07A3A", cinto: "#B07A3A" },
  jesse: { pele: "#C9926A", cabelo: "#EDEDED", barba: true, roupa: "#7A6A4A", roupa2: "#4A3322", cinto: "#4A3322" },
  eliabe: { pele: "#D2A070", cabelo: "#4A3322", barba: true, roupa: "#6B7040", roupa2: "#4A3322", cinto: "#4A3322" },
  soldado: { pele: "#2E3A55", cabelo: "#2E3A55", roupa: "#2E3A55", roupa2: "#2E3A55", cinto: "#2E3A55", silh: true, lanca: true },
  filisteu: { pele: "#5A2420", cabelo: "#5A2420", roupa: "#5A2420", roupa2: "#5A2420", cinto: "#5A2420", silh: true },
  // --- Êxodo 14 ---
  // Moisés: idoso, barba e cabelo brancos, pele morena, túnica marrom, manto bege, cajado de madeira
  moises: { pele: "#B07A50", cabelo: "#E6E2DA", barba: true, roupa: "#6B4A2E", roupa2: "#C8962E", cinto: "#C8962E", manto: "#D9C7A3" },
  arao: { pele: "#9E6E48", cabelo: "#A7A099", barba: true, roupa: "#5B6F8C", roupa2: "#51647E", faixa: "#C8962E", cinto: "#C8962E", manto: "#EFE3C8", tunicaLonga: true, sandalia: true },
  // Jonas: meia-idade, cabelo e barba castanho-escuros, pele oliva, túnica verde-musgo com faixa marrom
  jonas: { pele: "#B5835A", cabelo: "#4A2E1C", barba: true, roupa: "#5E6B3A", roupa2: "#8A5A32", cinto: "#8A5A32" },
  // marinheiro: túnica azul-acinzentada, faixa vermelha
  // --- roteiro "14 Dias Sem Sol" (Paulo no navio, Atos 27) ---
  paulo: { pele: "#B07A52", cabelo: "#3B2A1E", barba: true, calvo: true, corrente: true, roupa: "#7A4E2D", roupa2: "#C9952F", cinto: "#C9952F", manto: "#D8C3A0" },
  // Paulo livre (sem corrente), antes da prisão: Trôade, Atos 20
  paulo_livre: { pele: "#B07A52", cabelo: "#3B2A1E", barba: true, calvo: true, roupa: "#7A4E2D", roupa2: "#C9952F", cinto: "#C9952F", manto: "#D8C3A0" },
  // Ester (livro de Ester): rainha jovem, coroa de ouro, veste real roxa; Mardoqueu de pano de saco; rei Assuero; Hamã
  ester: { pele: "#C08A62", cabelo: "#2A1A14", olhos: "#5A3A22", cabeloLongo: true, coroa: true, tunicaLonga: true, sandalia: true, colar: "#F2B632", roupa: "#6A2C82", roupa2: "#6A2C82", barra: "#F2B632", cinto: "#F2B632" },
  mardoqueu: { pele: "#B88358", cabelo: "#9A948C", barba: true, olhos: "#4A3322", tunicaLonga: true, sandalia: true, roupa: "#7D6B4E", roupa2: "#6B5B40", barra: "#5A4B34", cinto: "#4A3B28" },
  assuero: { pele: "#C9926A", cabelo: "#161012", barba: true, coroa: true, olhos: "#3A2418", tunicaLonga: true, sandalia: true, roupa: "#8E1B2C", roupa2: "#8E1B2C", barra: "#F2B632", cinto: "#F2B632", manto: "#E0B23A" },
  hama: { pele: "#C79A6B", cabelo: "#1A1416", barba: true, olhos: "#2A1A12", turbante: "#2B2B3A", tunicaLonga: true, sandalia: true, roupa: "#26223A", roupa2: "#26223A", barra: "#9E1B2F", cinto: "#9E1B2F", manto: "#4A1F2E" },
  julio: { pele: "#D9A577", cabelo: "#141414", capacete: true, crista: true, roupa: "#A3242B", roupa2: "#6B4226", cinto: "#6B4226" },
  maltes: { pele: "#4A2E4E", cabelo: "#4A2E4E", roupa: "#4A2E4E", roupa2: "#4A2E4E", cinto: "#4A2E4E", silh: true },
  // --- roteiro "Madrugada no mar" (Mateus 14): Jesus, Pedro e discípulos ---
  // Jesus (refeito em 2026-11-22 pela pesquisa: arte bíblica tradicional + judeu da Galileia do séc. I):
  // pele morena cor de mel, olhos castanhos, cabelo castanho-escuro longo até os ombros com risca no meio, barba cheia aparada,
  // túnica longa off-white até os pés com barra dourada, cinto de corda marrom, manto vermelho atravessado do ombro ao quadril, sandálias.
  jesus: { pele: "#B98157", cabelo: "#3E2716", barba: true, olhos: "#6B4226", cabeloLongo: true, tunicaLonga: true, sandalia: true, roupa: "#F4EFE3", roupa2: "#F4EFE3", barra: "#C9A44A", cinto: "#7A4E2C", faixa: "#B3262E" },
  pedro: { pele: "#B07A52", cabelo: "#8A8A8A", barba: true, roupa: "#8A5A32", roupa2: "#C9952F", cinto: "#C9952F" },
  discipulo: { pele: "#A8724A", cabelo: "#2A1B12", barba: true, roupa: "#6B7040", roupa2: "#4A3322", cinto: "#4A3322" },
  discipulo2: { pele: "#C79A6B", cabelo: "#3B2A1E", barba: true, roupa: "#7A5C8A", roupa2: "#C9952F", cinto: "#C9952F" },
  // --- "A mulher que tocou na roupa de Jesus" (Marcos 5) ---
  // mulher doente há 12 anos: véu azul-acinzentado, túnica longa bege gasta, olhos castanhos
  mulher: { pele: "#A8724A", cabelo: "#2E1E14", veu: "#6F87A0", olhos: "#5A3A22", cabeloLongo: true, tunicaLonga: true, sandalia: true, roupa: "#B9A88C", roupa2: "#B9A88C", barra: "#8A7558", cinto: "#7A5A3A" },
  // mulher da multidão: véu terracota, túnica verde-oliva
  mulher2: { pele: "#C79A6B", cabelo: "#3B2A1E", veu: "#B0574A", olhos: "#4A3322", cabeloLongo: true, tunicaLonga: true, sandalia: true, roupa: "#6B7040", roupa2: "#6B7040", barra: "#C9952F", cinto: "#4A3322" },
  // Jairo, chefe da sinagoga: barba grisalha, túnica longa azul-escura com barra dourada, manto claro nos ombros
  jairo: { pele: "#C79A6B", cabelo: "#6E6E6E", barba: true, olhos: "#4A3322", tunicaLonga: true, sandalia: true, roupa: "#2F3F7A", roupa2: "#2F3F7A", barra: "#E0B23A", cinto: "#E0B23A", manto: "#ECE4D0" },
  // --- "Quatro dias depois" (João 11) ---
  // Lázaro saindo do túmulo: pano branco enrolado na cabeça (veu) e corpo todo em faixas claras
  lazaro: { pele: "#B07A52", cabelo: "#3B2A1E", veu: "#EFE9DC", olhos: "#4A3322", cabeloLongo: true, tunicaLonga: true, roupa: "#EFE9DC", roupa2: "#EFE9DC", barra: "#D9D2C2", cinto: "#D9D2C2", faixa: "#E2DACB" },
  // Marta: véu verde-oliva, túnica longa terracota
  marta: { pele: "#B98157", cabelo: "#2E1E14", veu: "#6B7040", olhos: "#4A3322", cabeloLongo: true, tunicaLonga: true, sandalia: true, roupa: "#A8553A", roupa2: "#A8553A", barra: "#C9952F", cinto: "#5A3A22" },
  // Maria de Betânia: véu azul, túnica longa bege
  maria_betania: { pele: "#C08A5E", cabelo: "#3B2A1E", veu: "#2E5FA8", olhos: "#4A3322", cabeloLongo: true, tunicaLonga: true, sandalia: true, roupa: "#D9C7A3", roupa2: "#D9C7A3", barra: "#8A7558", cinto: "#7A5A3A" },
  marinheiro: { pele: "#A8724A", cabelo: "#2A1B12", barba: true, roupa: "#5D6F86", roupa2: "#A33A2A", cinto: "#A33A2A" },
  // Faraó: coroa azul e dourada, manto azul, barba preta curta
  // Daniel 3: três jovens hebreus (túnicas azul, verde e vinho, cabelo preto curto, sem barba) e o rei Nabucodonosor
  sadraque: { pele: "#C9926A", cabelo: "#1E1410", roupa: "#2F5DA8", roupa2: "#E0B23A", cinto: "#E0B23A" },
  mesaque: { pele: "#C08660", cabelo: "#1E1410", roupa: "#3E8A4E", roupa2: "#E0B23A", cinto: "#E0B23A" },
  abednego: { pele: "#C9926A", cabelo: "#1E1410", roupa: "#8A2A3A", roupa2: "#E0B23A", cinto: "#E0B23A" },
  nabuco: { pele: "#D9A877", cabelo: "#141414", barba: true, coroa: true, roupa: "#5A2370", roupa2: "#F2B632", cinto: "#F2B632", manto: "#F2B632" },
  farao: { pele: "#C9926A", cabelo: "#141414", barba: true, coroa: true, coroaCor: "#2A5DA8", roupa: "#2A5DA8", roupa2: "#E0B23A", cinto: "#E0B23A" },
  escudeiro: { pele: "#141414", cabelo: "#141414", roupa: "#141414", roupa2: "#141414", cinto: "#141414", silh: true, escudo: true },
};

FICHAS.jesus_ressuscitado = { ...FICHAS.jesus, roupa: "#FFFFFF", roupa2: "#FFFFFF", faixa: "#E9C873", marcasMaos: true };

// O filisteu dos cartoons verticais conserva a silhueta de sua ficha original.
const filisteuAntigo = FICHAS.filisteu;
FICHAS.davi_pastor = { ...FICHAS.davi, roupa: "#DFCFAE", roupa2: "#B99D78", sandalia: true };
FICHAS.davi_armadura = { ...FICHAS.davi_pastor, alforje: false, couracaEla: "saul" };
FICHAS.golias_filme = { ...FICHAS.golias, pele: "#9C6546", cabelo: "#241D20", roupa: "#795247", roupa2: "#473B43", cinto: "#684632", capacete: false, couracaEla: "escamas", plumas: "#784843", saiote: true, hasteEla: "gigante", sandalia: true };
FICHAS.escudeiro_filme = { pele: "#B88059", cabelo: "#382720", roupa: "#718C92", roupa2: "#D6B794", cinto: "#694534", plumas: "#677E82", saiote: true, escudo: true, broquel: "#4A7378", sandalia: true };
FICHAS.filisteu = { pele: "#A26C4D", cabelo: "#352524", barba: true, roupa: "#A35643", roupa2: "#D8BA92", cinto: "#644431", escudo: true, broquel: "#8B5044", plumas: "#9D6955", saiote: true, lanca: true, hasteEla: "soldado", sandalia: true };
FICHAS.filisteu2 = { ...FICHAS.filisteu, pele: "#C18A63", barba: false, roupa: "#607D81", roupa2: "#C2AD87", broquel: "#5F717C", plumas: "#59717A" };
FICHAS.soldado_israel = { pele: "#AC7451", cabelo: "#362720", barba: true, roupa: "#AA9069", roupa2: "#765E4F", manto: "#667664", cinto: "#5B4235", lanca: true, hasteEla: "soldado", sandalia: true };
FICHAS.soldado_israel2 = { ...FICHAS.soldado_israel, pele: "#CE996C", cabelo: "#513624", barba: false, roupa: "#B5A783", manto: "#765448" };
FICHAS.abinadabe = { ...FICHAS.eliabe, roupa: "#8F7150", roupa2: "#73543F", faixa: "#596C67", sandalia: true };
FICHAS.sama = { ...FICHAS.eliabe, barba: false, cabelo: "#714B34", roupa: "#A6A17C", roupa2: "#6C6C52", manto: "#7F5747", sandalia: true };

type P = {
  quem: string; pose?: Pose; expr?: Expr | "sereno"; olhar?: number; olharY?: number; piscar?: boolean;
  x: number; y: number; alt: number; flip?: boolean;
  tinta?: [number, number, number]; respira?: number; silhueta?: boolean; rot?: number; capacete?: boolean; pedra?: boolean; lanca?: boolean; cajado?: boolean;
  /** Ações (filmes longos): posição da mão direita/esquerda em coordenadas locais (pés em 120,410; altura 420). */
  maoD?: [number, number]; maoE?: [number, number];
  /** alcance máximo do braço nesta cena (padrão ALCANCE_MAO; só passa disso para pegar do chão ajoelhado) */
  alcance?: number;
};

/** Braço tem tamanho fixo: a mão nunca passa de ALCANCE_MAO a partir do ombro (evita braço esticado/bugado). */
export const ALCANCE_MAO = 140;
/** Ajoelhado pegando do chão: o braço pode ir um pouco além (o corpo só se inclina 18°). */
export const ALCANCE_CHAO = 176;
export const alcancaMao = (o: [number, number], m: [number, number], max = ALCANCE_MAO): [number, number] => {
  const dx = m[0] - o[0], dy = m[1] - o[1], d = Math.hypot(dx, dy) || 1;
  const L = Math.max(45, Math.min(max, d));
  return [o[0] + dx / d * L, o[1] + dy / d * L];
};
/** Ombros e mãos em repouso (em pé / ajoelhado ou sentado), usados pelas ações. */
export const GEO_BRACO = {
  ombro: { em_pe: { D: [166, 168], E: [74, 168] }, ajo: { D: [162, 214], E: [78, 214] } },
  repouso: { em_pe: { D: [184, 262], E: [56, 262] }, ajo: { D: [127, 272], E: [113, 272] } },
} as const;

function BronzeEla({id}: {id: string}) {
  return <linearGradient id={id} x2=".91" y2=".45">
    {["#6E5140","#C5965A","#E6C18A","#AD7948","#77533F"].map((cor,i) =>
      <stop key={cor} offset={i/4} stopColor={cor}/>)}</linearGradient>;
}

function ElmoEla({cy,plumas,sil}: {cy:number; plumas?:string; sil:boolean}) {
  const id = React.useId();
  const bronze = sil ? "#141414" : `url(#${id})`;
  return <g transform={`translate(120 ${cy}) rotate(${plumas ? 0 : 7})`} stroke={sil ? "none" : CONTORNO} strokeWidth="4.5" strokeLinejoin="round">
    <defs><BronzeEla id={id}/></defs>
    {plumas ? <>
      {[-3,-2,-1,0,1,2,3].map(i => <g key={i} transform={`translate(${i*11} -58) rotate(${i*9})`}>
        <path d="M-5 8Q-13-14-6-40l8-14q12 16 9 33L5 9Z" fill={sil ? bronze : plumas} strokeWidth="2.8"/>
        {!sil && <path d="M-1 5q3-16 4-43" fill="none" stroke="#E4CBA3" strokeWidth="2"/>}
      </g>)}
      <path d="M-64-18q-1-47 35-55 27 6 56-1 38 7 39 55l-12-9q-52-25-107 0z" fill={bronze}/>
      {!sil && <path d="M-58-37q57-31 116-1m-104-12 5-4m80 0 6 4" fill="none" stroke="#F8DB9B" strokeWidth="3"/>}
    </> : <>
      <path d="M-75 5q-7-76 58-88 62-11 85 49l11 47-15-9-5 24-12-6-1-29Q-1-25-54-5l-7 26-10-8z" fill={bronze}/>
      {!sil && <path d="M-68-6q65-24 139 4M-55-34q7-23 28-31" fill="none" stroke="#F9D9A2" strokeWidth="4"/>}
    </>}
  </g>;
}

function CouracaEla({tipo,ajo,sil}: {tipo:"saul"|"escamas"; ajo:boolean; sil:boolean}) {
  const id = React.useId(), saul = tipo === "saul";
  const forma = saul ? "M59 148l29-9q31 18 63 0l31 8 16 40-16 9 4 67q-65 26-130 0l3-66-18-11z"
    : "M70 149l21-7q28 13 57 0l24 8 12 27-12 10 3 53q-55 15-112-1l4-52-11-11z";
  return <g transform={ajo ? "translate(0 45)" : undefined} stroke={sil ? "none" : CONTORNO}>
    <defs><BronzeEla id={id}/><clipPath id={id+"c"}><path d={forma}/></clipPath></defs>
    <path d={forma} fill={sil ? "#141414" : `url(#${id})`} strokeWidth="5"/>
    {!sil && <g clipPath={`url(#${id}c)`}>
      {saul ? <g fill="none"><path d="M55 161l-8 20 17 9m116-32 10 27-13 8M60 247q57 20 121 0" stroke="#78543A" strokeWidth="4"/>
        <path d="M73 164l-6 13m11 23q14-11 32-7m14 1q22-6 39 4m-99 57q57 20 114-1" stroke="#F4D6A1" strokeWidth="4"/></g> :
        Array.from({length:7},(_,linha) => Array.from({length:10},(_,col) =>
          <g key={linha+"-"+col} transform={`translate(${43+col*17+(linha%2)*8.5} ${149+linha*13})`}>
            <path d="M0 0q9 3 17 0v6q-1 8-9 12-7-3-8-12z" fill={`url(#${id})`} stroke="#77513A" strokeWidth="1.8"/>
            <path d="M3 4q0 7 4 9" fill="none" stroke="#F6DDA3" strokeWidth="1.4"/>
          </g>))}
    </g>}
  </g>;
}

function HasteEla({gigante,mao,sil,pele}: {gigante:boolean; mao:[number,number]; sil:boolean; pele:string}) {
  const topo = gigante ? -487 : -345;
  return <g transform={`translate(${mao[0]+3} ${mao[1]}) rotate(${gigante ? 4 : 3})`} strokeLinecap="round">
    <path d={`M0 138V${topo}`} stroke={CONTORNO} strokeWidth={gigante ? 13 : 8}/>
    <path d={`M0 138V${topo}`} stroke={sil ? "#141414" : "#83583B"} strokeWidth={gigante ? 7 : 4}/>
    <g transform={`translate(0 ${topo}) scale(${gigante ? 1.15 : .8})`}>
      <path d="M-4 9l-9-13L0-62 12-5 4 9z" fill={sil ? "#141414" : "#8C9493"} stroke={CONTORNO} strokeWidth="3"/>
      {!sil && <path d="M0-53L-1 0l-8-5z" fill="#DDE0D2"/>}
    </g>
    <ellipse cx="-2" rx="8" ry="9" fill={sil ? "#141414" : pele} stroke={CONTORNO} strokeWidth="3"/>
  </g>;
}

function EscudoEla({cor,sil,grande,ajo}: {cor:string; sil:boolean; grande:boolean; ajo:boolean}) {
  const id=React.useId();
  return <g transform={`translate(46 ${ajo ? 283 : 247}) scale(${grande ? 1.08 : .78})`} stroke={sil ? "none" : CONTORNO}>
    <defs><BronzeEla id={id}/></defs>
    <circle r="80" fill={sil ? "#141414" : `url(#${id})`} strokeWidth="5"/>
    {!sil && <><circle r="69" fill={cor} strokeWidth="3"/>
      <path d="M-57-31q23-29 56-31m26 6 12 7M54 29Q34 63-2 64" fill="none" stroke="#E3C48D" strokeWidth="3"/>
      {Array.from({length:8},(_,i)=><circle key={i} transform={`rotate(${i*45})`} cy="-74" r="2.2" fill="#5A463A" stroke="none"/>)}
      <circle r="20" fill={`url(#${id})`} strokeWidth="3"/><path d="M-11-6q5-8 13-7" fill="none" stroke="#F9DEAA" strokeWidth="3"/>
    </>}
  </g>;
}

const sw = 6;
const Braco = ({ x1, y1, x2, y2, cor, mao, peleMarcada }: { x1: number; y1: number; x2: number; y2: number; cor: string; mao?: string; peleMarcada?: string }) => (
  <g strokeLinecap="round">
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CONTORNO} strokeWidth={21} />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={cor} strokeWidth={13} />
    {peleMarcada && <g>
      <line x1={x2 + (x1 - x2) * 0.46} y1={y2 + (y1 - y2) * 0.46} x2={x2} y2={y2} stroke={peleMarcada} strokeWidth={13} />
      {[0.21, 0.36].map(t => <ellipse key={t} cx={x2 + (x1 - x2) * t} cy={y2 + (y1 - y2) * t}
        rx={3} ry={2.4} fill="#9C5E52" />)}
    </g>}
    {mao && <circle cx={x2} cy={y2} r={11} fill={mao} stroke={CONTORNO} strokeWidth={4} />}
  </g>
);

const Listras = ({ cores, ajo, longa }: { cores: string[]; ajo: boolean; longa?: boolean }) => {
  const topo = ajo ? 196 : 152;
  const altura = ajo ? 200 : longa ? 236 : 154;
  const inicio = ajo ? 70 : 72;
  const fim = ajo ? 34 : longa ? 50 : 58;
  const borda = (y: number) => inicio + (fim - inicio) * (y - topo) / altura + 3;
  return <g>{cores.map((cor, i) => {
    const passo = (altura - 46) / cores.length;
    const y = topo + 13 + i * passo;
    const base = y + passo * 0.78;
    return <path key={i} fill={cor} d={`M${borda(y)} ${y} Q120 ${y + 8} ${240 - borda(y)} ${y}
      L${240 - borda(base)} ${base} Q120 ${base + 8} ${borda(base)} ${base}Z`} />;
  })}</g>;
};

const Trancas = ({ total, cy, cor, stroke }: { total: number; cy: number; cor: string; stroke: string }) => (
  <g fill={cor} stroke={stroke} strokeWidth={3.5} strokeLinejoin="round">
    {Array.from({ length: total }, (_, i) => {
      const lado = i - (total - 1) / 2;
      const xRaiz = 120 + lado * 15;
      const xPonta = 120 + lado * 28;
      const comprimento = 224 - Math.abs(lado) * 9;
      return <g key={i}>
        <path d={`M${xPonta - 6} ${cy + comprimento - 10} q-4 15 3 26 q10 -7 10 -25Z`} />
        {Array.from({ length: 11 }, (_, elo) => {
          const t = elo / 10;
          const xElo = xRaiz + (xPonta - xRaiz) * t + (elo % 2 ? 2 : -2);
          return <path key={elo} transform={`translate(${xElo} ${cy + comprimento * t}) scale(${1 - 0.32 * t})`}
            d="M-4 -19 Q14 -12 13 0 Q15 10 3 17 Q-14 9 -13 -2 Q-13 -12 -4 -19Z" />;
        })}
      </g>;
    })}
  </g>
);

export const Personagem: React.FC<P> = ({ quem, pose = "em_pe", expr: exprIn = quem === "mensageiro" ? "alerta" : "neutra", olhar = 0, olharY = 0, piscar = false, x, y, alt, flip, tinta, respira = 0, silhueta, rot = 0, capacete, pedra, lanca, cajado, maoD, maoE, alcance }) => {
  const video = Internals.useUnsafeVideoConfig();
  const f0 = fichaDaCena();
  function fichaDaCena() {
    if (quem === "filisteu" && video && video.width <= video.height) return filisteuAntigo;
  const f0 = FICHAS[quem] || FICHAS.daniel;
    return f0;
  }
  const SC = "#141414";
  const f: Ficha = silhueta ? { ...f0, pele: SC, cabelo: SC, roupa: SC, roupa2: SC, cinto: SC, manto: f0.manto ? SC : undefined } : f0;
  const sil = !!(f.silh || silhueta);
  const costas = pose === "costas" || pose === "costas_ajoelhado";
  const sent = pose === "sentado" || pose === "sentado_lendo";
  const ajo = pose === "ajoelhado" || pose === "costas_ajoelhado" || sent;
  const olhosFechados = piscar || exprIn === "serena";
  const expr = (exprIn === "sereno" ? "serena" : exprIn) as Expr;
  const esc = alt / 420;
  const idc = `t_${quem}_${Math.round(x)}`;
  const stroke = sil ? "none" : CONTORNO;
  const [tr, tg, tb] = tinta || [1, 1, 1];
  const cy = ajo ? 124 : 80; // centro da cabeça
  const hy = cy - 80; // deslocamento vertical do rosto em relação ao padrão
  const sombra = sil ? f.roupa : null;
  const peleMarcada = f.feridas && !sil ? f.pele : undefined;
  const pontaBarba = quem === "jaco" ? 24 : 0;
  const barraCurta = quem === "jo_feridas" ? "L166 310 L157 298 L150 311 L132 314 L123 302 L116 313 L88 311 L79 300 L73 308 L58 306" : "Q120 318 58 306";
  // Mãos controladas por ação: só em pé, ajoelhado ou sentado simples (não de costas, nem lendo/pergaminho).
  const maos = !!(maoD || maoE) && !costas && pose !== "pergaminho" && pose !== "sentado_lendo";
  const geoK = ajo ? "ajo" : "em_pe";
  const ombD = GEO_BRACO.ombro[geoK].D as [number, number], ombE = GEO_BRACO.ombro[geoK].E as [number, number];
  const mD = maos ? alcancaMao(ombD, maoD ?? (GEO_BRACO.repouso[geoK].D as [number, number]), alcance) : null;
  const mE = maos ? alcancaMao(ombE, maoE ?? (GEO_BRACO.repouso[geoK].E as [number, number]), alcance) : null;
  // braço que cruza o tronco vai na frente da túnica; ajoelhado/sentado sempre na frente (como as mãos unidas)
  const naFrente = (m: [number, number] | null) => !!m && (ajo || (m[0] > 82 && m[0] < 158 && m[1] > 140));
  const bracoAcao = (m: [number, number] | null, o: [number, number]) => m &&
    <Braco x1={o[0]} y1={o[1]} x2={m[0]} y2={m[1]} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />;
  const marcaAcao = (m: [number, number] | null) => m && f.marcasMaos && !sil && <circle cx={m[0]} cy={m[1]} r={3} fill="#844754" />;
  const barraAjoelhada = quem === "jo_feridas" ? "L183 399 L174 386 L165 401 L135 405 L124 390 L115 404 L84 401 L74 389 L66 400 L34 396" : "Q120 414 34 396";
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -esc : esc},${esc}) translate(-120,-410)`} filter={tinta ? `url(#${idc})` : undefined}>
      {tinta && (
        <defs>
          <filter id={idc} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={`${tr} 0 0 0 0  0 ${tg} 0 0 0  0 0 ${tb} 0 0  0 0 0 1 0`} />
          </filter>
        </defs>
      )}
      <g transform={`translate(0,${respira})`}>
        {/* sombra de contato no chão */}
        <ellipse cx={120} cy={408} rx={ajo ? 88 : 56} ry={9} fill="#1D1626" opacity={0.22} />
        {/* pernas de palito + sapatos ovais */}
        {!ajo && (
          <g>
            <line x1={102} y1={300} x2={100} y2={396} stroke={CONTORNO} strokeWidth={9} strokeLinecap="round" />
            <line x1={138} y1={300} x2={140} y2={396} stroke={CONTORNO} strokeWidth={9} strokeLinecap="round" />
            <ellipse cx={96} cy={401} rx={22} ry={9} fill={sil ? sombra! : (f.sandalia || quem === "mensageiro") ? f.pele : "#3A2A2A"} stroke={stroke} strokeWidth={4} />
            <ellipse cx={144} cy={401} rx={22} ry={9} fill={sil ? sombra! : (f.sandalia || quem === "mensageiro") ? f.pele : "#3A2A2A"} stroke={stroke} strokeWidth={4} />
            {f.calca && !sil && <g fill={f.calca} stroke={stroke} strokeWidth={4} strokeLinejoin="round"><path d="M80 292 L118 292 L112 390 L86 390Z" /><path d="M122 292 L160 292 L154 390 L128 390Z" /></g>}
            {f.sandalia && !sil && <g stroke="#6B4226" strokeWidth={4.5} strokeLinecap="round"><line x1={78} y1={404} x2={114} y2={404} /><line x1={126} y1={404} x2={162} y2={404} /><line x1={92} y1={393} x2={100} y2={408} /><line x1={140} y1={408} x2={148} y2={393} /></g>}
          </g>
        )}
        {f.couracaEla === "escamas" && !ajo && <g fill={sil ? SC : "#B38B52"} stroke={stroke} strokeWidth="3.7">
          {[101,139].map(cx => <g key={cx} transform={`translate(${cx} 316)`}>
            <path d="M-11 3Q0-9 11 1L7 72Q0 80-7 72Z"/>
            {!sil && <path d="M-4 7L-1 64M-8 19l16-2m-15 39 12-2" stroke="#E6C689" fill="none" strokeWidth="2.6"/>}
          </g>)}</g>}
        {/* braços atrás do tronco (pose em pé) */}
        {!!f.trancas && !costas && <Trancas total={f.trancas} cy={cy} cor={f.cabelo} stroke={stroke} />}
        {maos && !naFrente(mE) && bracoAcao(mE, ombE)}
        {maos && !naFrente(mD) && bracoAcao(mD, ombD)}
        {!maos && !ajo && pose !== "pergaminho" && pose !== "braco_erguido" && pose !== "estende" && (
          <g>
            <Braco x1={74} y1={168} x2={56} y2={262} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
            {f.corrente && <g fill="none" stroke="#8D8D94" strokeWidth={5}><ellipse cx={56} cy={246} rx={10} ry={6} /><ellipse cx={46} cy={272} rx={6} ry={10} /><ellipse cx={58} cy={292} rx={6} ry={9} /></g>}
            <Braco x1={166} y1={168} x2={184} y2={262} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
          </g>
        )}
        {/* braço direito erguido (estende a mão sobre o mar); segura o cajado se houver */}
        {!maos && !ajo && pose === "braco_erguido" && (
          <g>
            <Braco x1={74} y1={168} x2={56} y2={262} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
            <Braco x1={166} y1={168} x2={222} y2={46} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
            {cajado && (<g><line x1={216} y1={420} x2={228} y2={-70} stroke={CONTORNO} strokeWidth={14} strokeLinecap="round" /><line x1={216} y1={420} x2={228} y2={-70} stroke="#6B3F2A" strokeWidth={8} strokeLinecap="round" /></g>)}
          </g>
        )}
        {/* braço direito esticado para a frente (tocar, abençoar) */}
        {!maos && !ajo && pose === "estende" && (
          <g>
            <Braco x1={74} y1={168} x2={56} y2={262} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
            <Braco x1={166} y1={168} x2={246} y2={196} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
          </g>
        )}
        {!maos && f.marcasMaos && !sil && !ajo && pose !== "pergaminho" && <g fill="#844754">
          <circle cx={56} cy={262} r={3} />
          <circle cx={pose === "estende" ? 246 : pose === "braco_erguido" ? 222 : 184}
            cy={pose === "estende" ? 196 : pose === "braco_erguido" ? 46 : 262} r={3} />
        </g>}
        {/* túnica */}
        {ajo ? (
          <g>
            <path d={`M70 196 Q120 182 170 196 L206 396 ${barraAjoelhada} Z`} fill={f.roupa} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
            <path d={`M40 372 Q120 392 200 372 L206 396 ${barraAjoelhada} Z`} fill={f.roupa2} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />
            {f.listras && !sil && <Listras cores={f.listras} ajo />}
            {!costas && <rect x={86} y={262} width={68} height={14} rx={7} fill={f.cinto} stroke={stroke} strokeWidth={4} />}
          </g>
        ) : (
          <g>
            {f.tunicaLonga ? (<>
              <path d="M72 152 Q120 138 168 152 L190 388 Q120 400 50 388 Z" fill={f.roupa} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
              <path d="M52 372 Q120 384 188 372 L190 388 Q120 400 50 388 Z" fill={f.barra || f.roupa2} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />
              {!sil && <g stroke={CONTORNO} strokeWidth={3} opacity={0.22} fill="none"><path d="M96 236 L86 370" /><path d="M146 236 L156 370" /><path d="M120 240 L120 376" /></g>}
            </>) : (<>
            <path d={`M72 152 Q120 138 168 152 L182 306 ${barraCurta} Z`} fill={f.roupa} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
            <path d={`M60 288 Q120 300 180 288 L182 306 ${barraCurta} Z`} fill={f.roupa2} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />
            </>)}
            {f.listras && !sil && <Listras cores={f.listras} ajo={false} longa={f.tunicaLonga} />}
            <rect x={72} y={216} width={96} height={16} rx={8} fill={f.cinto} stroke={stroke} strokeWidth={4} />
            {f.gravata && !costas && !sil && <path d="M120 156 L110 168 L116 176 L108 236 L120 250 L132 236 L124 176 L130 168Z" fill={f.gravata} stroke={stroke} strokeWidth={3.5} strokeLinejoin="round" />}
            {f.jaleco && !costas && !sil && <g stroke={stroke} strokeWidth={4} strokeLinejoin="round"><path d="M120 150 L104 200 L120 330" fill="none" /><path d="M96 150 L120 176 L144 150" fill="#EAF3F6" /><rect x={136} y={238} width={26} height={22} rx={4} fill="#EAF3F6" /><line x1={142} y1={232} x2={142} y2={246} stroke="#3B7BD6" strokeWidth={4} /></g>}
            {costas && <line x1={120} y1={158} x2={120} y2={214} stroke={sil ? "none" : CONTORNO} strokeWidth={3} opacity={0.35} />}
          </g>
        )}
        {f.saiote && <g transform={ajo ? "translate(0 63) scale(1 1.08)" : undefined} stroke={stroke} strokeWidth="3.5">
          <path d="M72 229q46 8 96-1l15 77q-67 20-126-1z" fill={f.roupa2}/>
          {!sil && <path d="M77 237l-10 59m29-58-6 68m26-66-2 68m23-69 7 67m12-71 11 63M64 294q57 14 116 0" fill="none" stroke={f.cinto} strokeWidth="2.7"/>}
        </g>}
        {f.couracaEla && <CouracaEla tipo={f.couracaEla} ajo={ajo} sil={sil}/>}
        {f.armadura && !sil && <g transform={ajo ? "translate(0 45)" : undefined} stroke={CONTORNO} strokeWidth={3.5}>
          <path d="M72 154 Q120 138 168 154 L176 169 L166 178 L167 211 Q119 227 73 211 L74 177 L64 170Z" fill={f.armadura} />
          <path d="M78 185 Q120 196 162 185 M78 197 Q120 208 162 197 M82 163 l-3 12 m77 -12 4 12" fill="none" opacity={0.65} />
        </g>}
        {quem === "mensageiro" && !sil && <g transform={`translate(0 ${ajo ? 84 : 0})`} fill="#69583F" opacity={0.66}>
          <path d="M69 278 l7 -6 9 2 4 -5 7 4 -4 7 -14 3 -9 -1Z M151 259 l7 -3 8 4 -3 4 -14 -1Z" />
          <ellipse cx={100} cy={278} rx={3.2} ry={2} />
        </g>}
        {/* manto atravessado: do ombro ao quadril oposto, com dobras e ponta caída no ombro */}
        {f.faixa && (ajo ? (
          <g><path d={costas ? "M170 196 L132 192 L56 330 L66 352 L92 346 Z" : "M70 196 L108 192 L184 330 L174 352 L148 346 Z"} fill={f.faixa} stroke={stroke} strokeWidth={5} strokeLinejoin="round" /></g>
        ) : (
          <g>
            <path d={costas ? "M170 150 L126 144 L60 286 L64 318 L96 304 Z" : "M70 150 L114 144 L180 286 L176 318 L144 304 Z"} fill={f.faixa} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
            {!sil && <g stroke={CONTORNO} strokeWidth={3} opacity={0.3} fill="none">{costas ? (<><path d="M150 152 L84 296" /><path d="M136 150 L74 284" /></>) : (<><path d="M90 152 L156 296" /><path d="M104 150 L166 284" /></>)}</g>}
            <path d={costas ? "M164 150 Q186 176 178 226 L166 222 Q170 182 150 156 Z" : "M76 150 Q54 176 62 226 L74 222 Q70 182 90 156 Z"} fill={f.faixa} stroke={stroke} strokeWidth={4.5} strokeLinejoin="round" />
          </g>
        ))}
        {f.bolsa && !costas && <g transform={ajo ? "translate(88 269)" : "translate(77 224)"} stroke={stroke} strokeWidth={3.5} strokeLinejoin="round">
          <path d="M-4 -4 Q-9 1 -6 9 L2 10 Q7 4 4 -4Z" fill={sil ? SC : f.cinto} />
          <path d="M-10 5 L7 5 L4 12 Q19 25 13 34 Q2 43 -14 35 Q-23 28 -8 13Z" fill={sil ? SC : f.bolsa} />
          {!sil && <path d="M-9 12 l14 -1" stroke="#DFC083" />}
        </g>}
        {/* manto sobre os ombros */}
        {f.manto && (
          <path d={ajo ? "M66 198 Q120 182 174 198 L182 262 Q120 246 58 262Z" : "M64 154 Q120 138 176 154 L172 214 Q120 200 68 214Z"} fill={f.manto} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
        )}
        {!maos && sent && pose === "sentado" && (
          <g>
            <Braco x1={76} y1={214} x2={64} y2={318} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
            <Braco x1={164} y1={214} x2={176} y2={318} cor={f.roupa} peleMarcada={peleMarcada} mao={sil ? sombra! : f.pele} />
          </g>
        )}
        {sent && pose === "sentado_lendo" && (
          <g>
            <Braco x1={76} y1={214} x2={96} y2={286} cor={f.roupa} peleMarcada={peleMarcada} />
            <Braco x1={164} y1={214} x2={144} y2={286} cor={f.roupa} peleMarcada={peleMarcada} />
            <rect x={78} y={248} width={84} height={56} rx={5} fill="#F1E3BD" stroke={CONTORNO} strokeWidth={4} />
            <rect x={70} y={244} width={100} height={11} rx={5.5} fill="#D9B97A" stroke={CONTORNO} strokeWidth={3.5} />
            {[268, 279, 290].map((yy) => <line key={yy} x1={90} y1={yy} x2={150} y2={yy} stroke="#8A6A40" strokeWidth={3} strokeLinecap="round" />)}
            <circle cx={96} cy={286} r={11} fill={f.pele} stroke={CONTORNO} strokeWidth={4} />
            <circle cx={144} cy={286} r={11} fill={f.pele} stroke={CONTORNO} strokeWidth={4} />
          </g>
        )}
        {/* braços (ajoelhado: mãos unidas; pergaminho: segurando) */}
        {!maos && ajo && !costas && !sent && (
          <g>
            <Braco x1={78} y1={214} x2={113} y2={272} cor={f.roupa} peleMarcada={peleMarcada} />
            <Braco x1={162} y1={214} x2={127} y2={272} cor={f.roupa} peleMarcada={peleMarcada} />
            <circle cx={120} cy={272} r={14} fill={f.pele} stroke={CONTORNO} strokeWidth={4} />
          </g>
        )}
        {ajo && costas && (
          <g>
            <Braco x1={76} y1={212} x2={92} y2={288} cor={f.roupa} peleMarcada={peleMarcada} />
            <Braco x1={164} y1={212} x2={148} y2={288} cor={f.roupa} peleMarcada={peleMarcada} />
          </g>
        )}
        {pose === "pergaminho" && (
          <g>
            <Braco x1={74} y1={168} x2={98} y2={250} cor={f.roupa} peleMarcada={peleMarcada} />
            <Braco x1={166} y1={168} x2={142} y2={250} cor={f.roupa} peleMarcada={peleMarcada} />
            <g>
              <rect x={78} y={216} width={84} height={58} rx={5} fill="#F1E3BD" stroke={CONTORNO} strokeWidth={4} />
              <rect x={70} y={212} width={100} height={11} rx={5.5} fill="#D9B97A" stroke={CONTORNO} strokeWidth={3.5} />
              <rect x={70} y={267} width={100} height={11} rx={5.5} fill="#D9B97A" stroke={CONTORNO} strokeWidth={3.5} />
              {[236, 247, 257].map((yy) => <line key={yy} x1={90} y1={yy} x2={150} y2={yy} stroke="#8A6A40" strokeWidth={3} strokeLinecap="round" />)}
              <circle cx={146} cy={262} r={7} fill="#B8322A" stroke={CONTORNO} strokeWidth={2.5} />
            </g>
            <circle cx={98} cy={250} r={11} fill={f.pele} stroke={CONTORNO} strokeWidth={4} />
            <circle cx={142} cy={250} r={11} fill={f.pele} stroke={CONTORNO} strokeWidth={4} />
          </g>
        )}
        {!maos && f.marcasMaos && !sil && (ajo || pose === "pergaminho") && !costas && <g fill="#844754">
          {(pose === "pergaminho" ? [[98, 250], [142, 250]] : pose === "sentado_lendo" ? [[96, 286], [144, 286]]
            : sent ? [[64, 318], [176, 318]] : [[115, 272], [125, 272]]).map(([cx, cy]) =>
            <circle key={cx} cx={cx} cy={cy} r={3} />)}
        </g>}
        {pedra && (ajo
          ? <circle cx={120} cy={262} r={16} fill="#A9A59B" stroke={CONTORNO} strokeWidth={4.5} />
          : <g><circle cx={182} cy={236} r={20} fill="#A9A59B" stroke={CONTORNO} strokeWidth={5} /><circle cx={176} cy={229} r={6} fill="#CFCBC0" /></g>)}
        {/* adereços: alforje, lança, escudo, cajado, pedra */}
        {f.alforje && !ajo && !costas && (
          <g>
            <line x1={80} y1={158} x2={176} y2={268} stroke={CONTORNO} strokeWidth={14} strokeLinecap="round" />
            <line x1={80} y1={158} x2={176} y2={268} stroke="#7A4B2A" strokeWidth={8} strokeLinecap="round" />
            <rect x={158} y={252} width={50} height={52} rx={9} fill="#7A4B2A" stroke={CONTORNO} strokeWidth={5} />
            <rect x={158} y={252} width={50} height={18} rx={9} fill="#5A3A22" stroke={CONTORNO} strokeWidth={4} />
          </g>
        )}
        {f.hasteEla && !ajo && <HasteEla gigante={f.hasteEla === "gigante"} sil={sil} pele={f.pele}
          mao={mD ?? (pose === "estende" ? [246,196] : pose === "braco_erguido" ? [222,46] : [184,262])}/>}
        {!f.hasteEla && <>
        {(lanca || f.lanca) && !ajo && (
          <g>
            <line x1={204} y1={432} x2={204} y2={-270} stroke={CONTORNO} strokeWidth={15} strokeLinecap="round" />
            <line x1={204} y1={432} x2={204} y2={-270} stroke={sil ? SC : "#5A3B22"} strokeWidth={9} strokeLinecap="round" />
            <polygon points="204,-360 188,-262 220,-262" fill={sil ? SC : "#5C5F63"} stroke={sil ? "none" : CONTORNO} strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
        </>}
        {f.broquel && f.escudo && <EscudoEla cor={f.broquel} sil={sil} grande={quem === "escudeiro_filme"} ajo={ajo}/>}
        {!f.broquel && <>
        {f.escudo && (
          <g>
            <circle cx={30} cy={250} r={96} fill={sil ? SC : "#B07A3A"} stroke={sil ? "none" : CONTORNO} strokeWidth={6} />
            {!sil && <circle cx={30} cy={250} r={62} fill="none" stroke="#9C6A30" strokeWidth={8} />}
          </g>
        )}
        </>}
        {cajado && !ajo && pose !== "braco_erguido" && (
          <g>
            <line x1={52} y1={430} x2={60} y2={30} stroke={CONTORNO} strokeWidth={14} strokeLinecap="round" />
            <line x1={52} y1={430} x2={60} y2={30} stroke="#6B3F2A" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
        {maos && naFrente(mE) && bracoAcao(mE, ombE)}
        {maos && naFrente(mD) && bracoAcao(mD, ombD)}
        {maos && marcaAcao(mE)}{maos && marcaAcao(mD)}
        {/* cabelo longo atrás da cabeça, caindo até os ombros */}
        {!!f.trancas && costas && <Trancas total={f.trancas} cy={cy} cor={f.cabelo} stroke={stroke} />}
        {f.cabeloLongo && !costas && <path d={`M60 ${cy - 20} Q50 ${cy + 60} 62 ${cy + 100} Q92 ${cy + 110} 120 ${cy + 96} Q148 ${cy + 110} 178 ${cy + 100} Q190 ${cy + 60} 180 ${cy - 20} Z`} fill={f.veu || f.cabelo} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />}
        {/* pescoço */}
        <rect x={104} y={cy + 52} width={32} height={26} fill={f.pele} stroke={stroke} strokeWidth={4} />
        {f.colar && !sil && <g transform={`translate(120 ${cy + 69})`} stroke={CONTORNO} strokeLinejoin="round">
          <path d="M-17 -2 Q0 8 17 -2 L45 6 Q43 32 0 46 Q-43 32 -45 6Z" fill={f.colar} strokeWidth={4} />
          <path d="M-36 7 Q0 49 36 7 M-24 2 Q0 26 24 2" fill="none" stroke="#9A722D" strokeWidth={3} />
          <path d="M-4 33 L0 39 L4 33 L0 28Z" fill="#397C8A" strokeWidth={1.5} />
        </g>}
        {/* cabeça */}
        <circle cx={120} cy={cy} r={60} fill={f.pele} stroke={stroke} strokeWidth={sw} />
        {!f.cabeloLongo && <circle cx={60} cy={cy + 6} r={10} fill={f.pele} stroke={stroke} strokeWidth={4} />}
        {!f.cabeloLongo && <circle cx={180} cy={cy + 6} r={10} fill={f.pele} stroke={stroke} strokeWidth={4} />}
        {peleMarcada && <g transform={`translate(120 ${cy})`} fill="#9C5E52">
          {costas ? <><ellipse cx={-63} cy={7} rx={3} ry={2} /><ellipse cx={63} cy={8} rx={2.7} ry={2} /></> :
            <><ellipse cx={-37} cy={18} rx={4.2} ry={2.8} /><ellipse cx={35} cy={19} rx={3.2} ry={2.4} /><ellipse cx={9} cy={-24} rx={3.5} ry={2.5} /></>}
        </g>}
        {costas ? (
          <g>
            <path d={`M60 ${cy + 6} Q58 ${cy - 52} 120 ${cy - 60} Q182 ${cy - 52} 180 ${cy + 6} Q176 ${cy + 52} 120 ${cy + 58} Q64 ${cy + 52} 60 ${cy + 6}Z`} fill={f.calvo ? f.pele : (f.veu || f.cabelo)} stroke={stroke} strokeWidth={sw} />
            {f.cabeloLongo && <path d={`M58 ${cy} Q54 ${cy + 80} 66 ${cy + 104} Q120 ${cy + 116} 174 ${cy + 104} Q186 ${cy + 80} 182 ${cy} Q170 ${cy + 50} 120 ${cy + 54} Q70 ${cy + 50} 58 ${cy}Z`} fill={f.veu || f.cabelo} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />}
            {(capacete || f.capacete) && <path d={`M56 ${cy + 4} Q52 ${cy - 78} 120 ${cy - 82} Q188 ${cy - 78} 184 ${cy + 4} L172 ${cy - 8} Q120 ${cy - 26} 68 ${cy - 8}Z`} fill={sil ? SC : "#B07A3A"} stroke={sil ? "none" : CONTORNO} strokeWidth={5} strokeLinejoin="round" />}
            {f.crista && <path d={`M96 ${cy - 76} Q120 ${cy - 118} 144 ${cy - 76} L132 ${cy - 74} Q120 ${cy - 100} 108 ${cy - 74}Z`} fill="#B8322A" stroke={CONTORNO} strokeWidth={4.5} strokeLinejoin="round" />}
            {f.chapeu && <path d={`M62 ${cy - 34} L120 ${cy - 150} L178 ${cy - 34} Q120 ${cy - 52} 62 ${cy - 34}Z`} fill={f.cabelo} />}
            {f.coroa && <path d={`M80 ${cy - 52} L86 ${cy - 82} L103 ${cy - 62} L120 ${cy - 90} L137 ${cy - 62} L154 ${cy - 82} L160 ${cy - 52} Z`} fill={f.coroaCor || "#F2B632"} stroke={CONTORNO} strokeWidth={4.5} strokeLinejoin="round" />}
          </g>
        ) : (
          <g>
            {/* cabelo (forma plana) */}
            {f.calvo ? (
              <g fill={f.cabelo} stroke={stroke} strokeWidth={4.5} strokeLinejoin="round">
                <path d={`M60 ${cy - 4} Q54 ${cy - 30} 66 ${cy - 44} Q76 ${cy - 26} 74 ${cy + 4}Z`} />
                <path d={`M180 ${cy - 4} Q186 ${cy - 30} 174 ${cy - 44} Q164 ${cy - 26} 166 ${cy + 4}Z`} />
              </g>
            ) : f.veu ? (
              <g>
                <path d={`M90 ${cy - 44} Q120 ${cy - 58} 150 ${cy - 44} Q136 ${cy - 34} 120 ${cy - 38} Q104 ${cy - 34} 90 ${cy - 44}Z`} fill={f.cabelo} />
                <path d={`M54 ${cy + 40} Q44 ${cy - 76} 120 ${cy - 78} Q196 ${cy - 76} 186 ${cy + 40} Q180 ${cy - 10} 164 ${cy - 34} Q142 ${cy - 52} 120 ${cy - 50} Q98 ${cy - 52} 76 ${cy - 34} Q60 ${cy - 10} 54 ${cy + 40}Z`} fill={f.veu} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
                {!sil && <path d={`M70 ${cy - 30} Q120 ${cy - 62} 170 ${cy - 30}`} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={3} />}
              </g>
            ) : f.cabeloLongo ? (
              <g>
                <path d={`M58 ${cy + 30} Q48 ${cy - 64} 120 ${cy - 66} Q192 ${cy - 64} 182 ${cy + 30} Q174 ${cy - 14} 154 ${cy - 32} Q134 ${cy - 44} 120 ${cy - 34} Q106 ${cy - 44} 86 ${cy - 32} Q66 ${cy - 14} 58 ${cy + 30}Z`} fill={f.cabelo} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
                {!sil && <g stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" strokeLinecap="round"><path d={`M120 ${cy - 62} L120 ${cy - 38}`} /><path d={`M100 ${cy - 56} Q78 ${cy - 40} 70 ${cy + 4}`} /><path d={`M140 ${cy - 56} Q162 ${cy - 40} 170 ${cy + 4}`} /></g>}
              </g>
            ) : (
              <path d={`M60 ${cy - 8} Q56 ${cy - 62} 120 ${cy - 64} Q184 ${cy - 62} 180 ${cy - 8} Q160 ${cy - 38} 120 ${cy - 36} Q80 ${cy - 38} 60 ${cy - 8}Z`} fill={f.cabelo} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
            )}
            {f.cabeloOndulado && <path transform={`translate(0 ${cy})`} d="M60 -9 Q53 -30 66 -43 Q70 -61 88 -58 Q98 -71 117 -64 Q138 -73 150 -59 Q173 -61 179 -39 Q186 -27 179 -9 Q170 -33 156 -33 Q146 -27 134 -37 Q124 -26 109 -34 Q99 -24 86 -32 Q71 -31 60 -9Z" fill={f.cabelo} stroke={stroke} strokeWidth={4} />}
            {(capacete || f.capacete) && <path d={`M56 ${cy - 6} Q52 ${cy - 78} 120 ${cy - 82} Q188 ${cy - 78} 184 ${cy - 6} L172 ${cy - 22} Q120 ${cy - 36} 68 ${cy - 22}Z`} fill={sil ? SC : "#B07A3A"} stroke={sil ? "none" : CONTORNO} strokeWidth={5} strokeLinejoin="round" />}
            {f.crista && <path d={`M96 ${cy - 76} Q120 ${cy - 118} 144 ${cy - 76} L132 ${cy - 74} Q120 ${cy - 100} 108 ${cy - 74}Z`} fill="#B8322A" stroke={CONTORNO} strokeWidth={4.5} strokeLinejoin="round" />}
            {f.chapeu && <path d={`M62 ${cy - 34} L120 ${cy - 150} L178 ${cy - 34} Q120 ${cy - 52} 62 ${cy - 34}Z`} fill={f.cabelo} />}
            {f.coroa && <path d={`M80 ${cy - 52} L86 ${cy - 82} L103 ${cy - 62} L120 ${cy - 90} L137 ${cy - 62} L154 ${cy - 82} L160 ${cy - 52} Z`} fill={f.coroaCor || "#F2B632"} stroke={CONTORNO} strokeWidth={4.5} strokeLinejoin="round" />}
            {!sil && (
              <g>
                {/* olhos redondos de esclera branca + pupila pequena */}
                {olhosFechados ? (
                  <g fill="none" stroke={CONTORNO} strokeWidth={5} strokeLinecap="round">
                    <path d={`M84 ${cy} Q96 ${cy + 9} 108 ${cy}`} />
                    <path d={`M132 ${cy} Q144 ${cy + 9} 156 ${cy}`} />
                  </g>
                ) : (
                  <g>
                    <circle cx={96} cy={cy} r={14} fill="#fff" stroke={CONTORNO} strokeWidth={4} />
                    <circle cx={144} cy={cy} r={14} fill="#fff" stroke={CONTORNO} strokeWidth={4} />
                    {f.olhos ? [96, 144].map((ex) => (
                      <g key={ex}>
                        <circle cx={ex + olhar * 4} cy={cy + 1 + olharY * 4} r={expr === "surpresa" ? 7 : 8.5} fill={f.olhos} />
                        <circle cx={ex + olhar * 4} cy={cy + 1 + olharY * 4} r={expr === "surpresa" ? 3.2 : 4} fill={CONTORNO} />
                        <circle cx={ex + olhar * 4 + 3} cy={cy - 2 + olharY * 4} r={2.2} fill="#fff" />
                      </g>
                    )) : (<>
                    <circle cx={96 + olhar * 5} cy={cy + 1 + olharY * 5} r={expr === "surpresa" ? 4 : 5.5} fill={CONTORNO} />
                    <circle cx={144 + olhar * 5} cy={cy + 1 + olharY * 5} r={expr === "surpresa" ? 4 : 5.5} fill={CONTORNO} />
                    </>)}
                  </g>
                )}
                {/* sobrancelhas finas */}
                <g stroke={f.cabeloLongo ? f.cabelo : f.barba ? (quem === "dario" ? "#241A24" : quem === "daniel2" ? "#F4F4F4" : "#6E6A72") : CONTORNO} strokeWidth={5} strokeLinecap="round" fill="none">
                  {expr === "surpresa" && (<><path d={`M82 ${cy - 26} Q96 ${cy - 36} 110 ${cy - 26}`} /><path d={`M130 ${cy - 26} Q144 ${cy - 36} 158 ${cy - 26}`} /></>)}
                  {expr === "preocupada" && (<><path d={`M82 ${cy - 22} L110 ${cy - 32}`} /><path d={`M158 ${cy - 22} L130 ${cy - 32}`} /></>)}
                  {expr === "alerta" && (<><path d={`M82 ${cy - 32} L110 ${cy - 22}`} /><path d={`M158 ${cy - 32} L130 ${cy - 22}`} /></>)}
                  {(expr === "serena" || expr === "neutra") && (<><path d={`M82 ${cy - 26} Q96 ${cy - 30} 110 ${cy - 26}`} /><path d={`M130 ${cy - 26} Q144 ${cy - 30} 158 ${cy - 26}`} /></>)}
                </g>
                {/* boca mínima */}
                <g stroke={CONTORNO} strokeWidth={4.5} strokeLinecap="round" fill="none">
                  {expr === "surpresa" && <ellipse cx={120} cy={cy + 38} rx={7} ry={9} fill="#7A2E2E" />}
                  {expr === "preocupada" && <path d={`M106 ${cy + 40} Q120 ${cy + 30} 134 ${cy + 40}`} />}
                  {expr === "serena" && <path d={`M108 ${cy + 34} Q120 ${cy + 42} 132 ${cy + 34}`} />}
                  {(expr === "neutra" || expr === "alerta") && <line x1={110} y1={cy + 36} x2={130} y2={cy + 36} />}
                </g>
                {f.barba && (
                  <path d={`M62 ${cy + 8} Q66 ${cy + 36} 96 ${cy + 52 + pontaBarba} Q120 ${cy + 62 + pontaBarba * 2} 144 ${cy + 52 + pontaBarba} Q174 ${cy + 36} 178 ${cy + 8} Q172 ${cy + 26} 152 ${cy + 28} Q136 ${cy + 26} 120 ${cy + 26} Q104 ${cy + 26} 88 ${cy + 28} Q68 ${cy + 26} 62 ${cy + 8}Z`}
                    fill={f.cabelo} stroke={CONTORNO} strokeWidth={4} strokeLinejoin="round" />
                )}
                {f.barba && (
                  <g>
                    {expr === "surpresa" && <ellipse cx={120} cy={cy + 38} rx={7} ry={9} fill="#7A2E2E" stroke={CONTORNO} strokeWidth={4} />}
                    {expr === "preocupada" && <path d={`M106 ${cy + 40} Q120 ${cy + 30} 134 ${cy + 40}`} stroke={CONTORNO} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
                    {expr === "serena" && <path d={`M108 ${cy + 34} Q120 ${cy + 42} 132 ${cy + 34}`} stroke={CONTORNO} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
                    {(expr === "neutra" || expr === "alerta") && <line x1={110} y1={cy + 36} x2={130} y2={cy + 36} stroke={CONTORNO} strokeWidth={4.5} strokeLinecap="round" />}
                  </g>
                )}
              </g>
            )}
          </g>
        )}
        {(f.plumas || f.couracaEla === "saul") && <ElmoEla cy={cy} plumas={f.plumas} sil={sil}/>}
        {f.couracaEla === "escamas" && !sil && !costas && !olhosFechados && expr !== "surpresa" &&
          <path transform={`translate(120 ${cy})`} d="M-42-29q12 0 32 10l-2 5q-20-4-31-9z M42-29q-12 0-32 10l2 5q20-4 31-9z" fill={f.cabelo}/>}
        {f.oculosEscuros && !costas && !sil && <g transform={`translate(0 ${cy + 1})`} stroke={CONTORNO} strokeWidth={4}><rect x={76} y={-12} width={40} height={24} rx={9} fill="#16131C" /><rect x={124} y={-12} width={40} height={24} rx={9} fill="#16131C" /><line x1={116} y1={-4} x2={124} y2={-4} /><line x1={84} y1={-6} x2={96} y2={-6} stroke="#7C7890" strokeWidth={3} /></g>}
        {f.maleta && !costas && !sil && pose === "em_pe" && !maos && <g stroke={CONTORNO} strokeWidth={4}><rect x={160} y={262} width={66} height={50} rx={7} fill={f.maleta} /><path d="M178 262 L178 252 L208 252 L208 262" fill="none" /></g>}
        {f.prancheta && !costas && !sil && pose === "em_pe" && !maos && <g stroke={CONTORNO} strokeWidth={4}><rect x={22} y={214} width={52} height={68} rx={5} fill="#C99A5C" /><rect x={30} y={226} width={36} height={50} fill="#FFFFFF" strokeWidth={2} /><rect x={38} y={208} width={20} height={10} rx={3} fill="#8D8D94" /></g>}
        {f.garrafa && !costas && !sil && pose === "em_pe" && !maos && <g stroke={CONTORNO} strokeWidth={4}><rect x={168} y={222} width={26} height={56} rx={8} fill={f.garrafa} /><rect x={173} y={212} width={16} height={12} rx={3} fill="#FFFFFF" /></g>}
        {f.rabo && !costas && <path d={`M176 ${cy - 30} Q214 ${cy - 10} 200 ${cy + 50} Q192 ${cy + 10} 172 ${cy - 4}Z`} fill={f.cabelo} stroke={stroke} strokeWidth={4.5} strokeLinejoin="round" />}
        {f.turbante && (
          <g transform={`translate(120,${cy})`} stroke={stroke} strokeLinejoin="round">
            <path d="M-63 -28 Q-70 -65 -39 -72 Q-8 -91 36 -75 Q67 -69 64 -33 L56 -19 Q2 -48 -55 -16Z" fill={sil ? SC : f.turbante} strokeWidth={5} />
            {!sil && <path d="M-56 -53 Q-12 -69 42 -57 M-45 -37 Q-5 -58 57 -48" fill="none" stroke="#BCB6AA" strokeWidth={4} strokeLinecap="round" />}
          </g>
        )}
      </g>
    </g>
  );
};
