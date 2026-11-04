"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import type { FotoGaleria } from "@/lib/types";

/** Grilla de fotos con lightbox accesible (RF-18): teclado, foco atrapado y Esc para salir. */
export function GaleriaFotos({ fotos }: { fotos: FotoGaleria[] }) {
  const [indice, setIndice] = useState<number | null>(null);
  const foto = indice === null ? undefined : fotos[indice];

  const mover = (paso: number) =>
    setIndice((i) => (i === null ? i : (i + paso + fotos.length) % fotos.length));

  const alTecla = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {fotos.map((f, i) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => setIndice(i)}
              aria-label={`Ampliar: ${f.imagen.alt}`}
              className="relative block aspect-square w-full overflow-hidden rounded-xl"
            >
              <Image
                src={f.imagen.url}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-opacity hover:opacity-85"
              />
            </button>
          </li>
        ))}
      </ul>

      <Modal
        abierto={foto !== undefined}
        onCerrar={() => setIndice(null)}
        titulo={foto ? `Foto ${(indice ?? 0) + 1} de ${fotos.length}` : "Foto"}
        className="max-w-5xl"
      >
        {foto && (
          <div onKeyDown={alTecla}>
            <Image
              src={foto.imagen.url}
              alt={foto.imagen.alt}
              width={foto.imagen.width}
              height={foto.imagen.height}
              sizes="(min-width: 1024px) 960px, 100vw"
              className="mx-auto h-auto max-h-[65dvh] w-auto rounded-lg"
            />
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => mover(-1)}
                aria-label="Foto anterior"
                className="inline-flex size-11 items-center justify-center rounded-full bg-lila-suave text-lila-texto hover:bg-lila hover:text-blanco"
              >
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <p className="text-center text-sm">{foto.album}</p>
              <button
                type="button"
                onClick={() => mover(1)}
                aria-label="Foto siguiente"
                className="inline-flex size-11 items-center justify-center rounded-full bg-lila-suave text-lila-texto hover:bg-lila hover:text-blanco"
              >
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
