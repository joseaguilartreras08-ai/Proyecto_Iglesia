"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useState } from "react";
import type { Imagen } from "@/lib/types";

/**
 * YouTube con carga diferida (RM-06): muestra la miniatura y crea el iframe solo al
 * hacer clic. Next.js oculta la página al navegar sin desmontarla, y un iframe oculto
 * seguiría sonando, por eso se quita al salir de la página.
 */
export function YouTubeFacade({
  youtubeId,
  titulo,
  miniatura,
}: {
  youtubeId?: string;
  titulo: string;
  miniatura: Imagen;
}) {
  const [activo, setActivo] = useState(false);

  useLayoutEffect(() => () => setActivo(false), []);

  return (
    <div className="relative aspect-video overflow-hidden rounded-tarjeta border border-oro/40 bg-negro">
      {activo && youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <>
          <Image
            src={miniatura.url}
            alt={miniatura.alt}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            preload
            className="object-cover"
          />
          {youtubeId ? (
            <button
              type="button"
              onClick={() => setActivo(true)}
              aria-label={`Reproducir: ${titulo}`}
              className="absolute inset-0 m-auto inline-flex size-20 items-center justify-center rounded-full bg-ambar text-negro transition-colors hover:bg-amarillo"
            >
              <Play aria-hidden className="ml-1 size-9" />
            </button>
          ) : (
            <p className="absolute inset-x-3 bottom-3 rounded-lg bg-negro px-3 py-2 text-center text-sm text-blanco">
              [Video de YouTube pendiente]
            </p>
          )}
        </>
      )}
    </div>
  );
}
