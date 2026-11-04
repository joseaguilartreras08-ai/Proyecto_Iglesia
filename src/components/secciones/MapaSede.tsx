"use client";

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { googleMapsEmbedSrc, tieneCoordenadas } from "@/lib/enlaces";

/**
 * Mapa de Google con carga diferida: el iframe solo se crea cuando se acerca a la
 * pantalla. Sin coordenadas reales muestra un marcador y no contacta a Google.
 */
export function MapaSede({ lat, lng, titulo }: { lat: number; lng: number; titulo: string }) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const conCoordenadas = tieneCoordenadas({ lat, lng });

  useEffect(() => {
    const el = contenedor.current;
    if (!el || !conCoordenadas) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [conCoordenadas]);

  return (
    <div
      ref={contenedor}
      className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-lila-suave"
    >
      {conCoordenadas ? (
        visible && (
          <iframe
            src={googleMapsEmbedSrc({ lat, lng })}
            title={`Mapa de ${titulo}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        )
      ) : (
        <p className="flex items-center gap-2 p-4 text-center text-sm text-lila-texto">
          <MapPin aria-hidden className="size-5 shrink-0" />
          [Mapa disponible al confirmar la dirección]
        </p>
      )}
    </div>
  );
}
