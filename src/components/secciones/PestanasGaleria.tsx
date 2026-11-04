"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Pestana = { id: string; etiqueta: string; contenido: ReactNode };

/** Pestañas accesibles (flechas, Inicio y Fin). La activa queda en la URL. */
export function PestanasGaleria({
  pestanas,
  activa: activaUrl,
}: {
  pestanas: Pestana[];
  activa: string;
}) {
  const [activa, setActiva] = useState(activaUrl);
  const [urlPrevia, setUrlPrevia] = useState(activaUrl);
  if (activaUrl !== urlPrevia) {
    setUrlPrevia(activaUrl);
    setActiva(activaUrl);
  }
  const botones = useRef<Record<string, HTMLButtonElement | null>>({});

  const elegir = (id: string, foco = false) => {
    // Todo el contenido ya está en la página: cambia al instante, sin ir al servidor.
    setActiva(id);
    window.history.replaceState(null, "", `/galeria?pestana=${id}`);
    if (foco) botones.current[id]?.focus();
  };

  const alTecla = (e: KeyboardEvent) => {
    const i = pestanas.findIndex((p) => p.id === activa);
    const destinos: Record<string, number> = {
      ArrowRight: (i + 1) % pestanas.length,
      ArrowLeft: (i - 1 + pestanas.length) % pestanas.length,
      Home: 0,
      End: pestanas.length - 1,
    };
    const destino = pestanas[destinos[e.key] ?? -1];
    if (!destino) return;
    e.preventDefault();
    elegir(destino.id, true);
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Contenido de la galería"
        onKeyDown={alTecla}
        className="flex flex-wrap gap-2 border-b border-lila-claro"
      >
        {pestanas.map((p) => {
          const seleccionada = p.id === activa;
          return (
            <button
              key={p.id}
              ref={(el) => {
                botones.current[p.id] = el;
              }}
              type="button"
              role="tab"
              id={`pestana-${p.id}`}
              aria-selected={seleccionada}
              aria-controls={`panel-${p.id}`}
              tabIndex={seleccionada ? 0 : -1}
              onClick={() => elegir(p.id)}
              className={cn(
                "-mb-px border-b-2 px-4 py-3 font-semibold transition-colors",
                seleccionada
                  ? "border-lila-texto text-lila-texto"
                  : "border-transparent text-gris-texto hover:text-lila-texto",
              )}
            >
              {p.etiqueta}
            </button>
          );
        })}
      </div>
      {pestanas.map((p) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`panel-${p.id}`}
          aria-labelledby={`pestana-${p.id}`}
          tabIndex={0}
          hidden={p.id !== activa}
          className="pt-8"
        >
          {p.contenido}
        </div>
      ))}
    </>
  );
}
