import type { Conversa } from "@/types/conversa";




/* Regex montadas com ajuda de pesquisa e IA.
   INICIO reconhece o começo de uma mensagem: [data, hora] Autor: texto
   e captura hora, minuto, AM/PM, autor e texto. */
const INICIO = /^\[([\d/]+),? (\d{1,2}):(\d{2})(?::\d{2})?\s?([AP]M)?\] ([^:]+): (.*)$/;
/* Reconhece avisos de mídia, como "<áudio omitido>" ou "<imagem ocultada>" */
const MIDIA = /^<[^>]*(omitid|ocultad)[^>]*>/;

/* Converte o .txt exportado do WhatsApp em uma Conversa.
   Aceita 1 ou 2 participantes; o primeiro a falar fica à esquerda. */
export function importarWhats(id: string, conteudo: string): Conversa {
    const lidas: { autor: string; texto: string; hora: string; criadaEm: number }[] = [];

    /* Remove caracteres invisíveis do WhatsApp e lê o arquivo linha por linha,
   separando os dados de cada mensagem */
    for (const linha of conteudo.replace(/[\u200e\u200f]/g, "").split(/\r?\n/)) {
        const partes = linha.match(INICIO);

        if (partes) {
            const [, data, horaLida, minuto, periodo, autor, texto] = partes;

            let hora = Number(horaLida);
            if (periodo) hora = (hora % 12) + (periodo === "PM" ? 12 : 0);

            const [mes, dia, ano] = data.split("/").map(Number);
            const criadaEm = new Date(ano < 100 ? 2000 + ano : ano, mes - 1, dia, hora, Number(minuto)).getTime();

            lidas.push({ autor, texto, hora: `${String(hora).padStart(2, "0")}:${minuto}`, criadaEm });
        } else if (lidas.length) {
            // linha sem data é continuação da mensagem anterior
            lidas[lidas.length - 1].texto += "\n" + linha;
        }
    }

    /* Descarta mensagens vazias ou que são só mídia, e lista os autores */
    const validas = lidas.filter((m) => m.texto.trim() && !MIDIA.test(m.texto));
    const autores = [...new Set(validas.map((m) => m.autor))];

    if (autores.length < 1 || autores.length > 2) {
        throw new Error("A conversa precisa ter 1 ou 2 participantes.");
    }

    const [participanteA, participanteB = "Contato"] = autores;

    return {
        id,
        participanteA,
        participanteB,
        falanteAtual: "A",
        origem: "importada",
        mensagens: validas.map((mensagem, indice) => ({
            id: indice + 1,
            nome: mensagem.autor,
            texto: mensagem.texto.trim(),
            hora: mensagem.hora,
            criadaEm: mensagem.criadaEm,
            lado: mensagem.autor === participanteA ? "esquerdo" : "direito",
        })),
    };
}