"use client";

import { Home, Menu } from "lucide-react";
import { useConversas } from "./conversas";

export default function Navegacao({ titulo }: { titulo: string }) {
    const { alternarMenuMobile, menuMobileAberto } = useConversas();

    return (
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4 md:h-[41px] md:px-6">
            <button
                type="button"
                aria-label="Abrir menu"
                aria-expanded={menuMobileAberto}
                onClick={alternarMenuMobile}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm md:hidden"
            >
                <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-white">
                    <Home className="h-4 w-4" />
                </span>
                <span className="text-base font-bold uppercase text-gray-900">
                    {titulo}
                </span>
            </div>
        </header>
    );
}