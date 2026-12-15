import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CasaZaqueu, Coletoria, MesaCobranca, RuaJerico } from "./Cenarios16";
import { Personagem } from "./Personagem";

const Atores = ({ children }: React.PropsWithChildren) =>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;

const horas = ["dia", "manha", "tarde"];
const itens = [
  ...horas.flatMap(hora => [true, false].map(arvore => <React.Fragment key={`rua-${hora}-${arvore}`}>
    <RuaJerico hora={hora} arvore={arvore}/>
    <Atores>
      <Personagem quem="zaqueu" x={arvore ? 740 : 786} y={arvore ? 1010 : 1650} alt={330}
        maoE={arvore ? [63,201] : undefined} olhar={-.85} olharY={arvore ? .9 : -.65}/>
      <Personagem quem="jesus" x={440} y={1720} alt={640} olhar={.9} olharY={arvore ? -1 : .25}
        maoD={arvore ? [204,124] : [203,210]}/>
    </Atores>
  </React.Fragment>)),
  ...horas.flatMap(hora => [true, false].map(moedas => <React.Fragment key={`posto-${hora}-${moedas}`}>
    <Coletoria hora={hora} moedas={moedas}/>
    <Atores>
      <Personagem quem="zaqueu" x={321} y={1643} alt={495} olhar={-.7} olharY={.8} pose="pergaminho"/>
      <g clipPath="url(#frente-do-cobrador)"><MesaCobranca moedas={moedas}/></g>
      <defs><clipPath id="frente-do-cobrador"><rect x={200} y={1320} width={245} height={326}/></clipPath></defs>
    </Atores>
  </React.Fragment>)),
  ...[true,false].map(banquete => <React.Fragment key={`casa-${banquete}`}>
    <CasaZaqueu banquete={banquete}/>
    <Atores>
      <Personagem quem="zaqueu" x={393} y={1682} alt={440} olhar={.95} olharY={-.5} pose="estende"/>
      <Personagem quem="pobre" x={744} y={1716} alt={535} olhar={-.9} olharY={.48} maoE={[47,214]}/>
    </Atores>
  </React.Fragment>),
];

export const N_VITRINE_ZAQUEU = itens.length;
export const VitrineZaqueu: React.FC = () => <AbsoluteFill>{itens[useCurrentFrame()]}</AbsoluteFill>;
