import { iniciais } from "@/lib/iniciais";
import { Mensagem } from "@/types/mensagem";
import { Flag } from "lucide-react";

interface ChatBalaoProps {
  mensagem: Mensagem;
  sinalizada: boolean;
  agrupada: boolean;
}

export default function ChatBalao({ mensagem, sinalizada, agrupada }: ChatBalaoProps) {
  const esquerdo = mensagem.lado === "esquerdo";

  return (
    <div
      className={
        "flex w-full min-w-0 flex-col px-2 py-5 " +
        (agrupada ? "pt-1 " : "pt-6 ") +
        (esquerdo ? "items-start pl-2" : "items-end pr-2")
      }
    >
      {/* Cabeçalho da mensagem */}
      {!agrupada && (
        <div className={"flex items-center gap-2 " + (esquerdo ? "ml-1" : "mr-1")}>
          <span
            className={
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[14px] font-semibold " +
              (esquerdo
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-900 border-[2px] border-gray-300")
            }
          >
            {iniciais(mensagem.nome)}
          </span>
          <p className="text-[16px] font-[600]">{mensagem.nome.split(" ")[0]}</p>
          <p className="text-[14px] text-gray-600">{mensagem.hora}</p>
        </div>
      )}

      {/* Balão + sinalização, alinhados pelo mesmo lado */}
      <div className={"flex min-w-0 max-w-[620px] flex-col " + (agrupada ? "" : "mt-2 ") + (esquerdo ? "items-start" : "items-end")}>
        <p
          className={
            "w-fit max-w-full break-words rounded-2xl border-[2px] border-gray-300 px-5 py-5 shadow-sm " +
            (esquerdo ? "bg-white " : "bg-gray-100 ") +
            (sinalizada ? "border-red-600 " : "border-gray-300 ")
          }
          title={mensagem.hora}
        >
          {mensagem.texto}
        </p>

        {sinalizada && (
          <div className="mt-1 flex items-center gap-1 text-sm font-bold text-red-600">
            <Flag size={15} strokeWidth={3} />
            {/* Futuramente: tipo encontrado */}
            <span>Sinalizada · Mudança de caaa aaaaaaa aaaaaaa aaaaaaa aaaaaaaaaaaaaa</span>
          </div>
        )}
      </div>
    </div>
  );
}