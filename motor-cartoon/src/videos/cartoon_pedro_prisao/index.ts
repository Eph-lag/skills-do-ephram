import { criarVideo } from "../../cartoon/criarVideo";
import timeline from "./timeline.json";
import roteiro from "./roteiro.json";
export const { Video, DURACAO } = criarVideo({ nome: "cartoon_pedro_prisao", roteiro, timeline });
