// Registro dos vídeos. Vídeo novo: crie src/videos/<nome>/ e adicione um import + uma <Composition> aqui.
import { Composition } from "remotion";
import { CatalogoCartoon, N_CATALOGO } from "./cartoon/CatalogoCartoon";
import { VitrineExodo, N_VITRINE_EXODO } from "./cartoon/VitrineExodo";
import { VitrinePragas, N_VITRINE_PRAGAS } from "./cartoon/VitrinePragas";
import { VitrineZaqueu, N_VITRINE_ZAQUEU } from "./cartoon/VitrineZaqueu";
import { VitrineTres, N_VITRINE_TRES } from "./cartoon/VitrineTres";
import { VitrineProdigo, N_VITRINE_PRODIGO } from "./cartoon/VitrineProdigo";
import { VitrineDuas, N_VITRINE_DUAS } from "./cartoon/VitrineDuas";
import { Video as V_CartoonPedroPrisao, DURACAO as D_CartoonPedroPrisao } from "./videos/cartoon_pedro_prisao";

const V = { fps: 30, width: 1080, height: 1920 };

export const Root = () => (
  <>
    <Composition id="CartoonPedroPrisao" component={V_CartoonPedroPrisao} durationInFrames={D_CartoonPedroPrisao} {...V} />
    <Composition id="CatalogoCartoon" component={CatalogoCartoon} durationInFrames={N_CATALOGO} {...V} />
    <Composition id="VitrineExodo" component={VitrineExodo} durationInFrames={Math.max(1, N_VITRINE_EXODO)} {...V} />
    <Composition id="VitrinePragas" component={VitrinePragas} durationInFrames={Math.max(1, N_VITRINE_PRAGAS)} {...V} />
    <Composition id="VitrineZaqueu" component={VitrineZaqueu} durationInFrames={Math.max(1, N_VITRINE_ZAQUEU)} {...V} />
    <Composition id="VitrineTres" component={VitrineTres} durationInFrames={Math.max(1, N_VITRINE_TRES)} {...V} />
    <Composition id="VitrineProdigo" component={VitrineProdigo} durationInFrames={Math.max(1, N_VITRINE_PRODIGO)} {...V} />
    <Composition id="VitrineDuas" component={VitrineDuas} durationInFrames={Math.max(1, N_VITRINE_DUAS)} {...V} />
  </>
);
