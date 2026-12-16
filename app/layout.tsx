import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Home } from "lucide-react";
import "./globals.css";

import BarraLateral from "./componentes/barra-lateral";
import { ConversasProvider } from "./componentes/conversas";

export const metadata: Metadata = {
  title: "Grooming Guard",
  description: "Projeto de pesquisa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
        <ConversasProvider>
          <Suspense
            fallback={
              <aside
                aria-hidden="true"
                className="hidden min-h-screen w-[264px] shrink-0 border-r border-gray-200 bg-gray-100 md:block"
              />
            }
          >
            <BarraLateral />
          </Suspense>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            

            <div className="min-h-0 min-w-0 flex-1">{children}</div>
          </div>
        </ConversasProvider>
      </body>
    </html>
  );
}
