"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { SubmitEvent as ReactSubmitEvent } from "react";
import { iniciais } from "@/lib/iniciais";
import {
  BarChart3,
  Home,
  MessageSquare,
  Plus,
  Search,
  X
} from "lucide-react";

//Dados
import { useConversas } from "./conversas";
import { LIMITE_NOME } from "@/lib/limites";
import BotaoNovaConversa from "./botao-nova-conversa";

type Origem = "importada" | "digitada";


const FILTROS = [
  { id: "todas", label: "Todas" },
  { id: "importada", label: "Importadas" },
  { id: "digitada", label: "Digitadas" },
] as const;

type Filtro = "todas" | "importada" | "digitada";

export default function BarraLateral() {
  //Criacao de Conversas
  const { conversas, criarConversa, menuMobileAberto, fecharMenuMobile, formNovaConversaAberto, abrirFormNovaConversa, fecharFormNovaConversa
  } = useConversas();
  const router = useRouter();

  const [participanteA, setParticipanteA] = useState("");
  const [participanteB, setParticipanteB] = useState("");

  //Variáveis
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [busca, setBusca] = useState("");

  //Filtros
  const pathname = usePathname();
  const idAtivo = pathname.split("/").pop();
  const emConversa = pathname.startsWith("/conversas/");
  const emAnalises = pathname.startsWith("/analises");



  const lista = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return conversas.filter((c) => {
      const correspondeOrigem =
        filtro === "todas" || c.origem === filtro;

      const correspondeBusca =
        !termo ||
        c.participanteA.toLowerCase().includes(termo) ||
        c.participanteB.toLowerCase().includes(termo) ||
        c.mensagens.some((m) =>
          m.texto.toLowerCase().includes(termo)
        );

      return correspondeOrigem && correspondeBusca;
    });
  }, [conversas, filtro, busca]);

  function handleCriarConversa(event: ReactSubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const nomeA = participanteA.trim();
    const nomeB = participanteB.trim();

    if (!nomeA || !nomeB) return;

    const id = criarConversa(nomeA, nomeB);

    setParticipanteA("");
    setParticipanteB("");
    fecharFormNovaConversa();
    fecharMenuMobile();

    router.push(`/conversas/${id}`);
  }

  return (
    <>
      <aside className={
        "relative min-h-screen shrink-0 flex-col border-r border-gray-200 bg-gray-100 px-3 py-4 " +
        (menuMobileAberto
          ? "fixed inset-0 z-50 flex w-full md:static md:inset-auto md:z-auto md:w-[264px]"
          : "hidden w-[264px] md:flex")
      }>
        {/* Botão para fechar o menu lateral */}
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={fecharMenuMobile}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-200 md:hidden"
        >
          <X className="h-5 w-5" />
        </button>
        {/* Logo */}
        <Link href="/" onClick={fecharMenuMobile} className="flex items-center gap-2.5 px-1.5 pb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-white">
            <Home className="h-4 w-4" />
          </span>
          <span className="text-[17px] text-base font-bold uppercase text-gray-900">Início</span>
        </Link>

        {/* Navegação */}
        <nav className="flex flex-col gap-1">
          {/* Removido pois não combina com o fluxo, estava funcionando mais como um contador de conversas criadas
        Deixei pois caso, futuramente, precisemos de uma pagina somente da lista de conversas a implementação
        já estará quase pronta. */}
          {/* <Link
          href="/conversas/1"
          aria-current={emConversa ? "page" : undefined}
          className={
            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors " +
            (emConversa
              ? "bg-gray-200/80 font-medium text-gray-900"
              : "text-gray-600 hover:bg-gray-200/60")
          }
        >
          <MessageSquare className="h-4 w-4" />
          <span className="flex-1">Conversas</span>
          <span className="text-xs font-normal text-gray-500">{conversas.length}</span>
        </Link> */}
          <Link
            href="/analises"
            onClick={fecharMenuMobile}
            aria-current={emAnalises ? "page" : undefined}
            className={
              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors " +
              (emAnalises
                ? "bg-gray-200/80 font-medium text-gray-900"
                : "text-gray-600 hover:bg-gray-200/60")
            }
          >
            <BarChart3 className="h-4 w-4" />
            <span>Análises</span>
          </Link>
        </nav>

        <div className="my-4 border-t border-gray-200" />

        {/* Cabeçalho da lista */}
        <div className="flex items-center justify-between px-1.5 pb-3">
          <h2 className="text-sm font-semibold text-gray-900">Suas conversas</h2>
          {/* Botão para abrir formulário de criar conversa */}
          <BotaoNovaConversa
            ariaLabel="Nova conversa"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-900 shadow-sm transition-colors hover:bg-gray-50"
          >
            <Plus className="h-4 w-4" />
          </BotaoNovaConversa>
        </div>

        {/* Busca */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar conversa"
            className="h-9 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-gray-400"
          />
        </div>

        {/* Filtros */}
        <div className="flex gap-1.5 pb-3 pt-3">
          {FILTROS.map((f) => {
            const on = filtro === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFiltro(f.id)}
                className={
                  "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors " +
                  (on
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50")
                }
              >
                {f.label}
              </button>
            );
          })}
        </div>


        {/* Arrumar em casa */}
        {/* Lista de conversas */}
        <ul className="-mx-1 flex-1 space-y-0.5 overflow-y-auto px-1">
          {lista.map((c) => {
            const on = c.id === idAtivo;

            const ultimaMensagem = c.mensagens[c.mensagens.length - 1]



            return (
              <li key={c.id}>
                <Link
                  href={`/conversas/${c.id}`}
                  onClick={fecharMenuMobile}
                  aria-current={on ? "page" : undefined}
                  className={
                    "flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors " +
                    (on ? "bg-gray-200/80" : "hover:bg-gray-200/50")
                  }
                >
                  <span
                    className={
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-semibold " +
                      (on ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-600")
                    }
                  >
                    {iniciais(c.participanteA)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium text-gray-900">{c.participanteA}</span>
                      <span className="shrink-0 text-[11px] text-gray-400">{ultimaMensagem?.hora}</span>
                    </span>
                    <span className="block truncate text-xs text-gray-500">{ultimaMensagem?.texto ?? "Nenhuma mensagem"}</span>
                  </span>
                </Link>
              </li>
            );
          })}
          {lista.length === 0 && (
            <li className="px-2 py-6 text-center text-xs text-gray-500">Nenhuma conversa encontrada.</li>
          )}
        </ul>
      </aside>

      {/* Formulario de adicao de chat novo */}
      {formNovaConversaAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCriarConversa}
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-lg"
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Nova conversa
            </h2>

            <label className="mb-1 block text-sm text-gray-700">
              Participante A
            </label>
            <input
              maxLength={LIMITE_NOME}
              required
              autoFocus
              value={participanteA}
              onChange={(event) => setParticipanteA(event.target.value)}
              className="mb-3 h-10 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-gray-500"
            />

            <label className="mb-1 block text-sm text-gray-700">
              Participante B
            </label>
            <input
              maxLength={LIMITE_NOME}
              required
              value={participanteB}
              onChange={(event) => setParticipanteB(event.target.value)}
              className="mb-5 h-10 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-gray-500"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={fecharFormNovaConversa}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gray-900 px-3 py-2 text-sm text-white"
              >
                Criar conversa
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
