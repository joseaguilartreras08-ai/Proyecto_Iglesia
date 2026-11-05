"use client";

import {
  Captions,
  CaptionsOff,
  Maximize2,
  Minus,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { siteConfig } from "@/lib/site-config";
import type { VideoSource } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useVideoPlayer, type Esquina } from "./VideoPlayerProvider";

/** Si el video no llega a `canplay` en este tiempo, se muestra el póster (RF-05). */
const LIMITE_CARGA_MS = 4000;

const posicionPorEsquina: Record<Esquina, string> = {
  "bottom-right": "right-4 bottom-4 md:right-6 md:bottom-6",
  // Abajo a la izquierda sube por encima del botón de WhatsApp.
  "bottom-left": "bottom-20 left-4 md:bottom-24 md:left-6",
  // Arriba baja por debajo del header para no tapar el menú.
  "top-right": "top-20 right-4 md:top-24 md:right-6",
  "top-left": "top-20 left-4 md:top-24 md:left-6",
};

const nombreEsquina: Record<Esquina, string> = {
  "bottom-right": "esquina inferior derecha",
  "bottom-left": "esquina inferior izquierda",
  "top-right": "esquina superior derecha",
  "top-left": "esquina superior izquierda",
};

const suscribirNada = () => () => {};

/** false en el servidor y durante la hidratación; true después. */
function useHidratado() {
  return useSyncExternalStore(
    suscribirNada,
    () => true,
    () => false,
  );
}

function suscribirMovil(avisar: () => void) {
  const consulta = window.matchMedia("(max-width: 767px)");
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

function useEsMovil() {
  return useSyncExternalStore(
    suscribirMovil,
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

type MotivoPoster = "movimiento" | "conexion" | "lento" | "error" | "bloqueado";

function motivoPosterInicial(): MotivoPoster | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "movimiento";
  const conexion = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (conexion?.saveData || conexion?.effectiveType?.endsWith("2g")) return "conexion";
  return null;
}

/**
 * Fuentes por orden de preferencia. La ventana flotante usa siempre la versión ligera
 * (RM-02, RM-04). La elección se hace en JS porque `media` en <source> no es fiable.
 */
function fuentesPara(video: HTMLVideoElement, fuente: VideoSource, esMovil: boolean): string[] {
  if (esMovil && fuente.vertical_9x16) return [fuente.vertical_9x16];
  const urls: string[] = [];
  if (fuente.webm && video.canPlayType('video/webm; codecs="vp9"')) urls.push(fuente.webm);
  urls.push(fuente.mp4_720);
  return urls;
}

function programarInactivo(tarea: () => void): () => void {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(tarea, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = globalThis.setTimeout(tarea, 200);
  return () => globalThis.clearTimeout(id);
}

function aplicarSubtitulos(video: HTMLVideoElement, activos: boolean) {
  const pista = video.textTracks[0];
  if (pista) pista.mode = activos ? "showing" : "hidden";
}

function BotonControl({
  etiqueta,
  onClick,
  pressed,
  children,
}: {
  etiqueta: string;
  onClick: () => void;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      aria-pressed={pressed}
      title={etiqueta}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded text-blanco transition-colors hover:text-amarillo focus-visible:outline-offset-[-2px] md:size-8"
    >
      {children}
    </button>
  );
}

function VentanaVideo() {
  const { ventana, muted, corner, currentSrc, setMuted, setCorner, minimizar, expandir, cerrar } =
    useVideoPlayer();
  const esMovil = useEsMovil();
  const minimizada = ventana === "minimized";
  const vertical = esMovil && Boolean(currentSrc.vertical_9x16);

  const raiz = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progreso = useRef<HTMLDivElement>(null);
  const botonMinimizar = useRef<HTMLButtonElement>(null);
  const botonExpandir = useRef<HTMLButtonElement>(null);

  const [motivoPoster, setMotivoPoster] = useState<MotivoPoster | null>(motivoPosterInicial);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [subtitulos, setSubtitulos] = useState(true);
  const [anuncio, setAnuncio] = useState("");

  const pausadoPorUsuario = useRef(false);
  const fuenteCargada = useRef<VideoSource | null>(null);
  const pendientes = useRef<string[]>([]);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moverFoco = useRef(false);
  const arrastre = useRef<{ x: number; y: number; rect: DOMRect } | null>(null);
  const rectAnterior = useRef<DOMRect | null>(null);
  const [animarSalto, setAnimarSalto] = useState(0);

  const limpiarTemporizador = useCallback(() => {
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = null;
  }, []);

  const reproducir = useCallback(() => {
    videoRef.current?.play().catch((error: unknown) => {
      // El navegador bloqueó el autoplay (por ejemplo, ahorro de energía en iOS).
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setMotivoPoster("bloqueado");
      }
    });
  }, []);

  /** Carga la fuente una sola vez. Al navegar no se vuelve a llamar, así no se descarga de nuevo. */
  const cargarFuente = useCallback(
    (fuente: VideoSource, conLimite: boolean) => {
      const video = videoRef.current;
      if (!video) return;
      limpiarTemporizador();
      pendientes.current = fuentesPara(video, fuente, window.innerWidth < 768);
      const primera = pendientes.current.shift();
      if (!primera) return;
      fuenteCargada.current = fuente;
      video.src = primera;
      video.load();
      if (conLimite) {
        temporizador.current = setTimeout(() => {
          // Conexión lenta: se detiene la descarga y se deja el póster.
          video.removeAttribute("src");
          video.load();
          fuenteCargada.current = null;
          setMotivoPoster("lento");
        }, LIMITE_CARGA_MS);
      }
      if (!pausadoPorUsuario.current) reproducir();
    },
    [limpiarTemporizador, reproducir],
  );

  // Carga diferida: empieza tras el primer render, sin competir con el contenido (RNF-01).
  // Una ventana minimizada o en modo póster no descarga nada.
  const debeCargar = ventana === "open" && motivoPoster === null;
  useEffect(() => {
    if (!debeCargar || fuenteCargada.current === currentSrc) return;
    return programarInactivo(() => cargarFuente(currentSrc, true));
  }, [debeCargar, currentSrc, cargarFuente]);

  useEffect(() => limpiarTemporizador, [limpiarTemporizador]);

  // Pausa al minimizar y continúa en el mismo segundo al expandir (RF-04).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (minimizada) video.pause();
    else if (fuenteCargada.current && !pausadoPorUsuario.current) reproducir();
  }, [minimizada, reproducir]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (videoRef.current) aplicarSubtitulos(videoRef.current, subtitulos);
  }, [subtitulos, currentSrc]);

  useEffect(() => {
    if (!moverFoco.current) return;
    moverFoco.current = false;
    (minimizada ? botonExpandir : botonMinimizar).current?.focus();
  }, [minimizada]);

  // Animación FLIP del salto a la esquina: solo usa transform y dura menos de 250 ms.
  useLayoutEffect(() => {
    const el = raiz.current;
    const antes = rectAnterior.current;
    if (!el || !antes) return;
    rectAnterior.current = null;
    el.style.transition = "none";
    el.style.transform = "";
    const despues = el.getBoundingClientRect();
    el.style.transform = `translate3d(${antes.left - despues.left}px, ${antes.top - despues.top}px, 0)`;
    void el.offsetWidth;
    el.style.transition = "transform 200ms ease-out";
    el.style.transform = "";
    const limpiar = () => {
      el.style.transition = "";
    };
    el.addEventListener("transitionend", limpiar, { once: true });
    return () => el.removeEventListener("transitionend", limpiar);
  }, [corner, animarSalto]);

  const moverA = useCallback(
    (esquina: Esquina) => {
      rectAnterior.current = raiz.current?.getBoundingClientRect() ?? null;
      setCorner(esquina);
      setAnimarSalto((n) => n + 1);
      setAnuncio(`Ventana de video movida a la ${nombreEsquina[esquina]}`);
    },
    [setCorner],
  );

  const alternarReproduccion = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausadoPorUsuario.current = false;
      reproducir();
    } else {
      pausadoPorUsuario.current = true;
      video.pause();
    }
  };

  const verVideo = () => {
    pausadoPorUsuario.current = false;
    setMotivoPoster(null);
    // Se carga dentro del clic, sin límite de tiempo: la persona pidió verlo.
    cargarFuente(currentSrc, false);
  };

  const accionMinimizar = () => {
    moverFoco.current = true;
    minimizar();
  };

  const accionExpandir = () => {
    moverFoco.current = true;
    expandir();
  };

  const accionCerrar = () => {
    // El foco no se pierde al desaparecer la ventana: pasa al contenido principal.
    document.getElementById("contenido")?.focus({ preventScroll: true });
    cerrar();
  };

  /* ---------- Mover: arrastre con Pointer Events (mouse y táctil) ---------- */

  const alPresionar = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!raiz.current || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    arrastre.current = { x: e.clientX, y: e.clientY, rect: raiz.current.getBoundingClientRect() };
    raiz.current.style.transition = "none";
  };

  const alMover = (e: ReactPointerEvent<HTMLDivElement>) => {
    const inicio = arrastre.current;
    if (!inicio || !raiz.current) return;
    const { rect } = inicio;
    // No puede salirse de la pantalla.
    const dx = Math.min(Math.max(e.clientX - inicio.x, -rect.left), window.innerWidth - rect.right);
    const dy = Math.min(
      Math.max(e.clientY - inicio.y, -rect.top),
      window.innerHeight - rect.bottom,
    );
    raiz.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const alSoltar = () => {
    if (!arrastre.current || !raiz.current) return;
    arrastre.current = null;
    // Se pega a la esquina más cercana. La posición es CSS anclado a la esquina, así
    // que al redimensionar la ventana se recalcula sola.
    const rect = raiz.current.getBoundingClientRect();
    const izquierda = rect.left + rect.width / 2 < window.innerWidth / 2;
    const arriba = rect.top + rect.height / 2 < window.innerHeight / 2;
    moverA(`${arriba ? "top" : "bottom"}-${izquierda ? "left" : "right"}`);
  };

  /* ---------- Teclado: solo cuando el reproductor tiene el foco ---------- */

  const alTeclaBarra = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const [vertical_, horizontal] = corner.split("-") as ["top" | "bottom", "left" | "right"];
    const destinos: Record<string, Esquina> = {
      ArrowUp: `top-${horizontal}`,
      ArrowDown: `bottom-${horizontal}`,
      ArrowLeft: `${vertical_}-left`,
      ArrowRight: `${vertical_}-right`,
    };
    const destino = destinos[e.key];
    if (!destino) return;
    e.preventDefault();
    if (destino !== corner) moverA(destino);
  };

  const alTecla = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === " ") {
      // En un botón, Espacio activa ese botón.
      if ((e.target as HTMLElement).closest("button")) return;
      e.preventDefault();
      alternarReproduccion();
    } else if (e.key === "m" || e.key === "M") {
      setMuted(!muted);
    } else if (e.key === "Escape" && !minimizada) {
      accionMinimizar();
    }
  };

  const soloPoster = motivoPoster !== null;

  return (
    <div
      ref={raiz}
      role="region"
      aria-label="Video de bienvenida"
      onKeyDown={alTecla}
      className={cn(
        "tema-oscuro fixed z-40 border border-oro/40 bg-negro shadow-video motion-safe:animate-entrada-video print:hidden",
        posicionPorEsquina[corner],
        minimizada
          ? "flex items-center gap-1.5 rounded-boton p-1 pr-2"
          : cn("rounded-tarjeta", vertical ? "w-[38vw]" : "w-[60vw] md:w-90"),
      )}
    >
      <div role="status" aria-live="polite" className="sr-only">
        {anuncio}
      </div>

      {!minimizada && (
        <div
          role="group"
          tabIndex={0}
          aria-label="Barra del video. Usa las flechas para mover la ventana a otra esquina."
          onPointerDown={alPresionar}
          onPointerMove={alMover}
          onPointerUp={alSoltar}
          onPointerCancel={alSoltar}
          onKeyDown={alTeclaBarra}
          className="flex cursor-grab touch-none items-center justify-between gap-1 rounded-t-tarjeta px-1.5 py-0.5 select-none focus-visible:outline-offset-[-2px] active:cursor-grabbing"
        >
          <Image
            src="/brand/emblema-dorado.webp"
            alt=""
            width={20}
            height={20}
            draggable={false}
            className="size-5 shrink-0"
          />
          <div className="flex items-center">
            {!soloPoster && (
              <BotonControl
                etiqueta={reproduciendo ? "Pausar video" : "Reproducir video"}
                onClick={alternarReproduccion}
              >
                {reproduciendo ? (
                  <Pause aria-hidden className="size-4" />
                ) : (
                  <Play aria-hidden className="size-4" />
                )}
              </BotonControl>
            )}
            <BotonControl
              etiqueta="Silenciar video"
              pressed={muted}
              onClick={() => setMuted(!muted)}
            >
              {muted ? (
                <VolumeX aria-hidden className="size-4" />
              ) : (
                <Volume2 aria-hidden className="size-4" />
              )}
            </BotonControl>
            {currentSrc.subtitulos && (
              <BotonControl
                etiqueta="Subtítulos"
                pressed={subtitulos}
                onClick={() => setSubtitulos(!subtitulos)}
              >
                {subtitulos ? (
                  <Captions aria-hidden className="size-4" />
                ) : (
                  <CaptionsOff aria-hidden className="size-4" />
                )}
              </BotonControl>
            )}
            <button
              ref={botonMinimizar}
              type="button"
              onClick={accionMinimizar}
              aria-label="Minimizar video"
              title="Minimizar video"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded text-blanco transition-colors hover:text-amarillo focus-visible:outline-offset-[-2px] md:size-8"
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <BotonControl etiqueta="Cerrar video" onClick={accionCerrar}>
              <X aria-hidden className="size-4" />
            </BotonControl>
          </div>
        </div>
      )}

      {/*
        El mismo nodo <video> sirve para la ventana y para la miniatura de la píldora:
        nunca se desmonta, por eso conserva el segundo exacto y no se descarga de nuevo.
      */}
      <div
        className={cn(
          "relative overflow-hidden bg-negro",
          minimizada
            ? "h-10 w-16 shrink-0 rounded-boton"
            : cn("rounded-b-tarjeta", vertical ? "aspect-[9/16]" : "aspect-video"),
        )}
      >
        <video
          ref={videoRef}
          poster={currentSrc.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video de bienvenida de C.I.L.M. Hechos"
          onCanPlay={limpiarTemporizador}
          onPlay={() => setReproduciendo(true)}
          onPause={() => setReproduciendo(false)}
          onError={(e) => {
            // `error` también se dispara al quitar el src: solo cuenta si había una fuente.
            if (!e.currentTarget.getAttribute("src")) return;
            const siguiente = pendientes.current.shift();
            if (siguiente) {
              e.currentTarget.src = siguiente;
              e.currentTarget.load();
              if (!pausadoPorUsuario.current) reproducir();
              return;
            }
            limpiarTemporizador();
            fuenteCargada.current = null;
            setMotivoPoster("error");
          }}
          onTimeUpdate={(e) => {
            const { currentTime, duration } = e.currentTarget;
            if (progreso.current && duration) {
              progreso.current.style.transform = `scaleX(${currentTime / duration})`;
            }
          }}
          className="size-full object-cover"
        >
          {currentSrc.subtitulos && (
            <track
              kind="captions"
              src={currentSrc.subtitulos}
              srcLang="es"
              label="Español"
              default
            />
          )}
        </video>

        {/* Póster de respaldo con logo y mensaje principal (RF-05). */}
        {soloPoster && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-negro p-3 text-center">
            <p className="font-titulos text-lg leading-tight font-semibold text-oro">
              {siteConfig.nombreCorto}
            </p>
            <p className="mt-1 text-xs text-blanco">{siteConfig.bienvenida.mensaje}</p>
            <Image
              src={currentSrc.poster}
              alt={`${siteConfig.nombreCorto}: ${siteConfig.bienvenida.mensaje}`}
              fill
              sizes="(max-width: 767px) 60vw, 360px"
              unoptimized
              className="object-cover"
            />
            {!minimizada && (
              <button
                type="button"
                onClick={verVideo}
                className="absolute bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-boton bg-ambar px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-negro hover:bg-amarillo md:text-sm"
              >
                <Play aria-hidden className="size-3.5" />
                {motivoPoster === "movimiento" ? "Reproducir" : "Ver video"}
              </button>
            )}
          </div>
        )}
      </div>

      {minimizada && (
        <>
          <button
            ref={botonExpandir}
            type="button"
            onClick={accionExpandir}
            aria-label="Expandir video"
            title="Expandir video"
            className="inline-flex size-9 items-center justify-center rounded-full text-blanco transition-colors hover:text-amarillo"
          >
            <Maximize2 aria-hidden className="size-4" />
          </button>
          <BotonControl etiqueta="Cerrar video" onClick={accionCerrar}>
            <X aria-hidden className="size-4" />
          </BotonControl>
        </>
      )}

      {!minimizada && !soloPoster && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-b-tarjeta">
          <div
            ref={progreso}
            className="h-full w-full origin-left bg-ambar"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      )}
    </div>
  );
}

/**
 * Reproductor flotante persistente (docs/VIDEO_FLOTANTE.md). Se monta una sola vez
 * en el layout raíz. Solo se pinta en el cliente porque el estado guardado en
 * sessionStorage decide si aparece; si está cerrado, no se monta el <video>.
 */
export function FloatingVideoPlayer() {
  const hidratado = useHidratado();
  const { ventana } = useVideoPlayer();
  if (!hidratado || ventana === "closed") return null;
  return <VentanaVideo />;
}

/**
 * Espacio al final del pie: el video flotante no debe dejar contenido tapado sin
 * posibilidad de hacer más scroll. Se ajusta al tamaño de la ventana y desaparece al cerrarla.
 */
export function EspacioVideo() {
  const hidratado = useHidratado();
  const { ventana } = useVideoPlayer();
  if (!hidratado || ventana === "closed") return null;
  return <div aria-hidden className={ventana === "open" ? "h-44 md:h-68" : "h-16 md:h-20"} />;
}
