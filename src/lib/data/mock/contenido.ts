import type { EquipoVoluntariado, FotoGaleria, Noticia, Testimonio } from "@/lib/types";

const DIA = 24 * 60 * 60 * 1000;

export function crearNoticiasMock(ahora: Date): Noticia[] {
  return [1, 2, 3].map((n) => ({
    id: `noticia-${n}`,
    slug: `noticia-de-ejemplo-${n}`,
    titulo: `[Noticia de ejemplo ${n}]`,
    fecha: new Date(ahora.getTime() - n * 9 * DIA).toISOString(),
    resumen: "[Resumen de la noticia en una o dos líneas.]",
    contenido:
      "[Primer párrafo de la noticia.]\n\n[Segundo párrafo con el desarrollo de la noticia.]",
    imagen: {
      url: `/placeholders/noticia-${n}.svg`,
      alt: `Imagen pendiente de la noticia de ejemplo ${n}`,
      width: 1200,
      height: 750,
    },
  }));
}

export const testimoniosMock: Testimonio[] = [1, 2, 3].map((n) => ({
  id: `testimonio-${n}`,
  nombre: `[Nombre de la persona ${n}]`,
  texto: "[Testimonio real, publicado con la autorización de la persona.]",
}));

export const galeriaMock: FotoGaleria[] = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1;
  const vertical = n % 3 === 0;
  return {
    id: `foto-${n}`,
    album: "[Álbum de ejemplo]",
    imagen: {
      url: `/placeholders/foto-${n}.svg`,
      alt: `Foto pendiente número ${n} de la galería`,
      width: vertical ? 900 : 1200,
      height: vertical ? 1125 : 800,
    },
  };
});

export const equiposMock: EquipoVoluntariado[] = [
  { icono: "music", n: 1 },
  { icono: "hand-heart", n: 2 },
  { icono: "baby", n: 3 },
  { icono: "camera", n: 4 },
  { icono: "users", n: 5 },
  { icono: "sparkles", n: 6 },
].map(({ icono, n }) => ({
  id: `equipo-${n}`,
  slug: `equipo-${n}`,
  nombre: `[Equipo de servicio ${n}]`,
  descripcion: "[Qué hace este equipo y a quién busca.]",
  icono,
}));
