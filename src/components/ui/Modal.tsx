"use client";

import { X } from "lucide-react";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ModalProps = {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  ocultarTitulo?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Modal sobre <dialog> nativo: atrapa el foco, cierra con Esc y devuelve el foco
 * al elemento que lo abrió. Se cierra también cuando Next.js oculta la página al
 * navegar (Activity), para no reaparecer abierto al volver.
 */
export function Modal({
  abierto,
  onCerrar,
  titulo,
  ocultarTitulo,
  className,
  children,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
    return () => {
      if (dialogo.open) dialogo.close();
    };
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      onClose={onCerrar}
      onClick={(e) => {
        if (e.target === ref.current) onCerrar();
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-xl rounded-tarjeta bg-blanco p-0 text-gris-texto shadow-video",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 p-5 pb-0">
        <h2
          className={cn(
            "font-titulos text-2xl font-semibold text-negro",
            ocultarTitulo && "sr-only",
          )}
        >
          {titulo}
        </h2>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar"
          className="ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-full text-negro hover:bg-lila-suave"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
