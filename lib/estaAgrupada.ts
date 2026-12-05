import type { Mensagem } from "@/types/mensagem";


const MINUTOS_PARA_AGRUPAR = 10;
const INTERVALO = MINUTOS_PARA_AGRUPAR * 60 * 1000;

export function estaAgrupada(atual: Mensagem, anterior?: Mensagem) {
    if (!anterior || atual.criadaEm === undefined || anterior.criadaEm === undefined) {
        return false;
    }

    const diferenca = atual.criadaEm - anterior.criadaEm;

    return atual.nome === anterior.nome && diferenca >= 0 && diferenca <= INTERVALO;
}