"use client";

import type { ReactNode } from "react";
import { useConversas } from "./conversas";

interface BotaoNovaConversaProps {
  children: ReactNode;
  className: string;
  ariaLabel: string;
}

export default function BotaoNovaConversa({
  children,
  className,
  ariaLabel,
}: BotaoNovaConversaProps) {
  const { abrirFormNovaConversa } = useConversas();

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={abrirFormNovaConversa}
      className={className}
    >
      {children}
    </button>
  );
}