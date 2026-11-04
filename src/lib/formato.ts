import type { Horario } from "@/lib/types";

const ZONA = "America/Bogota";
const IDIOMA = "es-CO";

const nombresDia: Record<Horario["dia"], string> = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
  domingo: "Domingo",
};

export const ordenDias: Horario["dia"][] = [
  "domingo",
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
];

export function nombreDia(dia: Horario["dia"]): string {
  return nombresDia[dia];
}

export function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat(IDIOMA, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: ZONA,
  }).format(new Date(iso));
}

export function fechaCorta(iso: string): string {
  return new Intl.DateTimeFormat(IDIOMA, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: ZONA,
  }).format(new Date(iso));
}

export function horaDe(iso: string): string {
  return new Intl.DateTimeFormat(IDIOMA, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: ZONA,
  }).format(new Date(iso));
}

/** Partes para la fecha destacada de las tarjetas de evento. */
export function diaYMes(iso: string): { dia: string; mes: string } {
  const fecha = new Date(iso);
  return {
    dia: new Intl.DateTimeFormat(IDIOMA, { day: "numeric", timeZone: ZONA }).format(fecha),
    mes: new Intl.DateTimeFormat(IDIOMA, { month: "short", timeZone: ZONA })
      .format(fecha)
      .replace(".", ""),
  };
}

/** Convierte "19:00" en "7:00 p. m.". */
export function hora12(hora: string): string {
  const [h = 0, m = 0] = hora.split(":").map(Number);
  // Bogotá es UTC-5 todo el año, así que esta fecha fija conserva la hora escrita.
  const fecha = new Date(Date.UTC(2026, 0, 4, h + 5, m));
  return horaDe(fecha.toISOString());
}

/**
 * Próxima ocurrencia de un horario semanal a partir de `ahora`.
 * Colombia no cambia de hora: UTC-5 fijo.
 */
export function proximaOcurrencia(horarios: Horario[], ahora: Date): Date | null {
  const OFFSET = 5 * 60 * 60 * 1000;
  const SEMANA = 7 * 24 * 60 * 60 * 1000;
  const local = new Date(ahora.getTime() - OFFSET);
  let mejor: Date | null = null;

  for (const horario of horarios) {
    const [h = 0, m = 0] = horario.hora.split(":").map(Number);
    const objetivo = ordenDias.indexOf(horario.dia);
    const dias = (objetivo - local.getUTCDay() + 7) % 7;
    let instante =
      Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + dias, h, m) +
      OFFSET;
    if (instante <= ahora.getTime()) instante += SEMANA;
    if (!mejor || instante < mejor.getTime()) mejor = new Date(instante);
  }
  return mejor;
}
