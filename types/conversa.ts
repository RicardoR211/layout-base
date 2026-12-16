import { Mensagem } from "./mensagem";
import type { ResultadoAnalise } from "./analise";

export interface Conversa {
    id: string;
    participanteA: string;
    participanteB: string;
    falanteAtual: "A" | "B";
    origem: "importada" | "digitada";
    mensagens: Mensagem[];
    resultadoAnalise?: ResultadoAnalise;
    analisadaEm?: string;
}
