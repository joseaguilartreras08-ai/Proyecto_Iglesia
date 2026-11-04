"use client";

import { Play } from "lucide-react";
import { useVideoPlayer } from "./VideoPlayerProvider";

/** Reabre el reproductor a voluntad, aunque se haya cerrado en esta sesión. */
export function BotonVerVideo() {
  const { expandir } = useVideoPlayer();
  return (
    <button type="button" onClick={expandir} className="enlace inline-flex items-center gap-1.5">
      <Play aria-hidden className="size-4" />
      Ver video de bienvenida
    </button>
  );
}
