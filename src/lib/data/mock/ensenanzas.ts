import type { Ensenanza, Predicador, Tema } from "@/lib/types";

const DIA = 24 * 60 * 60 * 1000;

export const predicadoresMock: Predicador[] = [
  { id: "predicador-1", nombre: "[Predicador 1]", slug: "predicador-1" },
  { id: "predicador-2", nombre: "[Predicador 2]", slug: "predicador-2" },
];

export const temasMock: Tema[] = [
  { id: "tema-1", nombre: "[Tema 1]", slug: "tema-1" },
  { id: "tema-2", nombre: "[Tema 2]", slug: "tema-2" },
  { id: "tema-3", nombre: "[Tema 3]", slug: "tema-3" },
];

/** Sin youtubeId real: la ficha muestra el marcador hasta que lleguen los videos. */
export function crearEnsenanzasMock(ahora: Date): Ensenanza[] {
  return Array.from({ length: 8 }, (_, i) => {
    const n = i + 1;
    return {
      id: `ensenanza-${n}`,
      slug: `mensaje-de-ejemplo-${n}`,
      titulo: `[Mensaje de ejemplo ${n}]`,
      fecha: new Date(ahora.getTime() - (3 + i * 7) * DIA).toISOString(),
      predicadorId: `predicador-${(i % 2) + 1}`,
      temaIds: [`tema-${(i % 3) + 1}`],
      tipo: i % 4 === 3 ? ("audio" as const) : ("video" as const),
      pasaje: "[Pasaje bíblico]",
      descripcion: "[Descripción breve del mensaje.]",
      miniatura: {
        url: `/placeholders/mensaje-${n}.svg`,
        alt: `Miniatura pendiente del mensaje de ejemplo ${n}`,
        width: 1280,
        height: 720,
      },
    };
  });
}
