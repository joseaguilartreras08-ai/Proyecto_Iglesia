import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina clases de Tailwind resolviendo los conflictos. */
export function cn(...clases: ClassValue[]) {
  return twMerge(clsx(clases));
}

/** Un marcador es un dato pendiente de la iglesia, escrito entre corchetes. */
export function esMarcador(valor: string | undefined | null): boolean {
  return !valor || valor.trim().startsWith("[");
}
