import type { Conversa } from "@/types/conversa";




/* Regex montadas com ajuda de pesquisa e IA.
   INICIO reconhece o começo de uma mensagem: [data, hora] Autor: texto
   e captura hora, minuto, AM/PM, autor e texto. */
const INICIO = /^\[[\d/]+,? (\d{1,2}):(\d{2})(?::\d{2})?\s?([AP]M)?\] ([^:]+): (.*)$/;
/* Reconhece avisos de mídia, como "<áudio omitido>" ou "<imagem ocultada>" */
const MIDIA = /^<[^>]*(omitid|ocultad)[^>]*>/;

/* Converte o .txt exportado do WhatsApp em uma Conversa.
   Aceita 1 ou 2 participantes; o primeiro a falar fica à esquerda. */
export function importarWhats(id: string, conteudo: string): Conversa {
    const lidas: { autor: string; texto: string; hora: string }[] = [];

    /* Remove caracteres invisíveis do WhatsApp e lê o arquivo linha por linha,
   separando os dados de cada mensagem */
    for (const linha of conteudo.replace(/[\u200e\u200f]/g, "").split(/\r?\n/)) {
        const partes = linha.match(INICIO);

        if (partes) {
            const [, h, min, periodo, autor, texto] = partes;
            let hora = Number(h);
            /* Converte de 12h (AM/PM) para 24h */
            if (periodo) hora = (hora % 12) + (periodo === "PM" ? 12 : 0);
            lidas.push({ autor, texto, hora: `${String(hora).padStart(2, "0")}:${min}` });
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
        mensagens: validas.map((m, i) => ({
            id: i + 1,
            nome: m.autor,
            texto: m.texto.trim(),
            hora: m.hora,
            lado: m.autor === participanteA ? "esquerdo" : "direito",
        })),
    };
}