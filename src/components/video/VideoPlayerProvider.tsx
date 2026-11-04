"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useState, type ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import type { VideoSource } from "@/lib/types";

export type EstadoVentana = "open" | "minimized" | "closed";
export type Esquina = "bottom-right" | "bottom-left" | "top-right" | "top-left";

const CLAVE_CERRADO = "cilm-video-cerrado";
const CLAVE_MINIMIZADO = "cilm-video-minimizado";
const CLAVE_ESQUINA = "cilm-video-esquina";

const esquinas: Esquina[] = ["bottom-right", "bottom-left", "top-right", "top-left"];

/** sessionStorage puede fallar (modo privado, sitio bloqueado): todo acceso va protegido. */
function leer(clave: string): string | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage.getItem(clave);
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: string | null) {
  try {
    if (valor === null) window.sessionStorage.removeItem(clave);
    else window.sessionStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento el reproductor funciona igual, solo que sin recordar el estado.
  }
}

function ventanaInicial(): EstadoVentana {
  if (leer(CLAVE_CERRADO) === "1") return "closed";
  return leer(CLAVE_MINIMIZADO) === "1" ? "minimized" : "open";
}

function esquinaInicial(): Esquina {
  const guardada = leer(CLAVE_ESQUINA) as Esquina | null;
  return guardada && esquinas.includes(guardada) ? guardada : "bottom-right";
}

function videoDeRuta(pathname: string): VideoSource | undefined {
  const seccion = pathname.split("/")[1] ?? "";
  return siteConfig.videosPorSeccion[seccion];
}

type VideoPlayerContexto = {
  ventana: EstadoVentana;
  muted: boolean;
  corner: Esquina;
  currentSrc: VideoSource;
  setMuted: (valor: boolean) => void;
  setCorner: (esquina: Esquina) => void;
  minimizar: () => void;
  expandir: () => void;
  cerrar: () => void;
};

const Contexto = createContext<VideoPlayerContexto | null>(null);

export function useVideoPlayer() {
  const valor = use(Contexto);
  if (!valor) throw new Error("useVideoPlayer debe usarse dentro de VideoPlayerProvider");
  return valor;
}

/**
 * Estado del reproductor flotante (docs/VIDEO_FLOTANTE.md). Vive en el layout raíz,
 * fuera de {children}, para que el video no se reinicie al cambiar de ruta (RF-06).
 *
 * El estado inicial sale de sessionStorage en el cliente. No hay desajuste de
 * hidratación porque FloatingVideoPlayer no pinta nada hasta terminar de hidratar.
 */
export function VideoPlayerProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [ventana, setVentana] = useState<EstadoVentana>(ventanaInicial);
  const [corner, setCornerEstado] = useState<Esquina>(esquinaInicial);
  const [muted, setMuted] = useState(true);
  const [currentSrc, setCurrentSrc] = useState<VideoSource>(
    () => videoDeRuta(pathname) ?? siteConfig.videoBienvenida,
  );

  // Punto abierto n.º 4: cambia la fuente solo al entrar a una sección con video propio.
  // En las demás conserva el actual, sin recargarlo.
  const videoSeccion = videoDeRuta(pathname);
  if (videoSeccion && videoSeccion !== currentSrc) setCurrentSrc(videoSeccion);

  const setCorner = useCallback((esquina: Esquina) => {
    setCornerEstado(esquina);
    guardar(CLAVE_ESQUINA, esquina);
  }, []);

  const minimizar = useCallback(() => {
    setVentana("minimized");
    guardar(CLAVE_MINIMIZADO, "1");
  }, []);

  /** Expande la píldora o reabre el reproductor cerrado (botón del pie de página). */
  const expandir = useCallback(() => {
    setVentana("open");
    guardar(CLAVE_MINIMIZADO, null);
    guardar(CLAVE_CERRADO, null);
  }, []);

  const cerrar = useCallback(() => {
    setVentana("closed");
    guardar(CLAVE_CERRADO, "1");
    guardar(CLAVE_MINIMIZADO, null);
  }, []);

  const valor = useMemo(
    () => ({
      ventana,
      muted,
      corner,
      currentSrc,
      setMuted,
      setCorner,
      minimizar,
      expandir,
      cerrar,
    }),
    [ventana, muted, corner, currentSrc, setCorner, minimizar, expandir, cerrar],
  );

  return <Contexto value={valor}>{children}</Contexto>;
}
