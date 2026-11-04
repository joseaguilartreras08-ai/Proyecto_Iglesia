import type { Evento } from "@/lib/types";

const DIA = 24 * 60 * 60 * 1000;

const parrafos =
  "[Descripción del evento: qué va a pasar, a quién está dirigido y qué debe traer quien asista.]\n\n[Segundo párrafo con detalles prácticos, como inscripción o costo si aplica.]";

const plantillas: Array<{ dias: number; nombre: string; sedeId?: string; destacado?: boolean }> = [
  { dias: 5, nombre: "1", sedeId: "sede-principal", destacado: true },
  { dias: 12, nombre: "2", sedeId: "sede-2" },
  { dias: 19, nombre: "3" },
  { dias: 33, nombre: "4", sedeId: "sede-principal" },
  { dias: -14, nombre: "5", sedeId: "sede-principal" },
  { dias: -45, nombre: "6", sedeId: "sede-2" },
];

/**
 * Las fechas se calculan a partir de hoy para que siempre haya próximos y pasados
 * mientras el sitio funciona con datos de ejemplo.
 */
export function crearEventosMock(ahora: Date): Evento[] {
  return plantillas.map(({ dias, nombre, sedeId, destacado }, indice) => {
    // Medianoche UTC + 19:00 en Bogotá (UTC-5) = día siguiente a las 00:00 UTC.
    const base = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), ahora.getUTCDate());
    const inicio = new Date(base + dias * DIA + DIA);
    const fin = new Date(inicio.getTime() + 2 * 60 * 60 * 1000);
    return {
      id: `evento-${nombre}`,
      slug: `evento-de-ejemplo-${nombre}`,
      titulo: `[Evento de ejemplo ${nombre}]`,
      resumen: "[Resumen del evento en una o dos líneas.]",
      descripcion: parrafos,
      inicio: inicio.toISOString(),
      fin: fin.toISOString(),
      sedeId,
      lugarTexto: sedeId ? undefined : "[Lugar del evento]",
      destacado,
      imagen: {
        url: `/placeholders/evento-${indice + 1}.svg`,
        alt: `Imagen pendiente del evento de ejemplo ${nombre}`,
        width: 1200,
        height: 750,
      },
    };
  });
}
