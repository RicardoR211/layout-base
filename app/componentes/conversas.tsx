"use client";

import { createContext, useContext, useState } from "react";
import { conversasMock } from "../conversas/dados/conversas-mock";
import { LIMITE_NOME } from "@/lib/limites";
import type { ResultadoAnalise } from "@/types/analise";
import type { Conversa } from "@/types/conversa";
import type { Mensagem } from "@/types/mensagem";

interface ConversasContextoValor {
    //Compartilhamento do array das conversas
    conversas: Conversa[];
    adicionarMensagem: (id: string, texto: string) => void;
    selecionarFalante: (id: string, falante: "A" | "B") => void;
    criarConversa: (participanteA: string, participanteB: string) => string;
    removerConversa: (id: string) => void;
    salvarAnalise: (id: string, resultado: ResultadoAnalise, analisadaEm: string) => void;

    // Menu lateral do mobile
    menuMobileAberto: boolean;
    alternarMenuMobile: () => void;
    fecharMenuMobile: () => void;

    // Abertura do formulario de criação de chat
    formNovaConversaAberto: boolean;
    abrirFormNovaConversa: () => void;
    fecharFormNovaConversa: () => void;
}

const ConversasContexto = createContext<ConversasContextoValor | null>(null);

export function ConversasProvider({ children }: { children: React.ReactNode }) {
    //Parte do formulario
    const [formNovaConversaAberto, setFormNovaConversaAberto] = useState(false);

    function abrirFormNovaConversa() {
        setFormNovaConversaAberto(true);
    }

    function fecharFormNovaConversa() {
        setFormNovaConversaAberto(false);
    }

    //Parte do menu mobile
    const [menuMobileAberto, setMenuMobileAberto] = useState(false);

    function alternarMenuMobile() {
    setMenuMobileAberto((aberto) => !aberto);
    }

    function fecharMenuMobile() {
    setMenuMobileAberto(false);
    }

    //Parte das conversas
    const [conversas, setConversas] = useState<Conversa[]>(conversasMock);

    function removerConversa(id: string) {
        setConversas((atuais) => atuais.filter((conversa) => conversa.id !== id));
    }

    function criarConversa(participanteA: string, participanteB: string) {
        const novaConversa: Conversa = {
            id: crypto.randomUUID(),
            participanteA: participanteA.trim().slice(0, LIMITE_NOME),
            participanteB: participanteB.trim().slice(0, LIMITE_NOME),
            falanteAtual: "A",
            origem: "digitada",
            mensagens: [],
        };

        setConversas((atuais) => [...atuais, novaConversa]);

        return novaConversa.id;
    }


    function atualizarConversa(id: string, atualizar: (conversa: Conversa) => Conversa) {
        setConversas((atuais) =>
            atuais.map((conversa) => (conversa.id === id ? atualizar(conversa) : conversa))
        );
    }

    function salvarAnalise(id: string, resultado: ResultadoAnalise, analisadaEm: string) {
        atualizarConversa(id, (conversa) => ({ ...conversa, resultadoAnalise: resultado, analisadaEm }));
    }

    function adicionarMensagem(id: string, texto: string) {
        const agora = new Date();

        atualizarConversa(id, (conversa) => {
            const falandoComoA = conversa.falanteAtual === "A";

            const novaMensagem: Mensagem = {
                id: agora.getTime(),
                nome: falandoComoA ? conversa.participanteA : conversa.participanteB,
                texto,
                hora: agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
                criadaEm: agora.getTime(),
                lado: falandoComoA ? "esquerdo" : "direito",
            };

            return { ...conversa, mensagens: [...conversa.mensagens, novaMensagem] };
        });
    }

    function selecionarFalante(id: string, falante: "A" | "B") {
        atualizarConversa(id, (conversa) => ({ ...conversa, falanteAtual: falante }));
    }

    return (
        <ConversasContexto.Provider
        value={{
            conversas,
            adicionarMensagem,
            selecionarFalante,
            criarConversa,
            removerConversa,
            salvarAnalise,
            menuMobileAberto,
            alternarMenuMobile,
            fecharMenuMobile,
            formNovaConversaAberto,
            abrirFormNovaConversa,
            fecharFormNovaConversa
        }}
        >
        {children}
        </ConversasContexto.Provider>
    );
}


export function useConversas() {
    const contexto = useContext(ConversasContexto);

    if (!contexto) throw new Error("useConversas precisa estar dentro do ConversasProvider.");

    return contexto;
}
