import type { Libro } from "@/lib/types";

/**
 * Libros del apóstol. Los títulos, portadas y el enlace de la tienda (publicados
 * en una tienda en línea de Brasil) están pendientes: hoy son marcadores.
 * Ver docs/MATERIALES_PENDIENTES.md.
 */
export const librosMock: Libro[] = [1, 2, 3].map((n) => ({
  id: `libro-${n}`,
  slug: `libro-${n}`,
  titulo: `[Título del libro ${n}]`,
  autor: "[Nombre del apóstol]",
  resumen:
    "[Resumen de una o dos líneas: de qué trata el libro y a quién está dirigido. La iglesia confirmará el texto y el enlace de compra.]",
  imagen: {
    url: `/placeholders/libro-${n}.svg`,
    alt: `Portada pendiente del libro ${n}`,
    width: 800,
    height: 1200,
  },
}));
