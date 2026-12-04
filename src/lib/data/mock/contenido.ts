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

/**
 * Fotos reales extraídas del manual de marca C.I.L.M. Hechos. Con la fotografía
 * real de la iglesia se reemplazan (pendiente en docs/MATERIALES_PENDIENTES.md).
 */
export const galeriaMock: FotoGaleria[] = [
  {
    id: "foto-aviva-camisetas",
    album: "AVIVA 2027",
    imagen: {
      url: "/img/eventos/aviva-camisetas.webp",
      alt: "Camisetas del encuentro AVIVA 2027",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "foto-mujeres-camiseta",
    album: "Mujeres Corona",
    imagen: {
      url: "/img/eventos/mujeres-camiseta.webp",
      alt: "Camiseta del encuentro Mujeres Corona",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "foto-nueva-imagen",
    album: "Identidad",
    imagen: {
      url: "/img/quienes-somos/nueva-imagen.webp",
      alt: "Aplicación de la nueva imagen de C.I.L.M. Hechos",
      width: 1600,
      height: 900,
    },
  },
  ...(
    [
      ["servidores", "Servidores"],
      ["intercesores", "Intercesores"],
      ["multimedia", "Multimedia"],
      ["maestras", "Maestras"],
      ["consolidaciones", "Consolidaciones"],
      ["evangelismo", "Evangelismo"],
      ["elite", "Grupo Élite"],
      ["danza-mujer", "Danza Mujer"],
      ["danza-hombre", "Danza Hombre"],
    ] as const
  ).map(([slug, nombre]) => ({
    id: `foto-uniforme-${slug}`,
    album: "Uniformes de servicio",
    imagen: {
      url: `/img/voluntariado/uniforme-${slug}.webp`,
      alt: `Uniformes del equipo de ${nombre}`,
      width: 1600,
      height: 900,
    },
  })),
];

/** Equipos reales según el manual de marca C.I.L.M. Hechos (páginas 16–24: uniformes). */
export const equiposMock: EquipoVoluntariado[] = [
  {
    id: "equipo-servidores",
    slug: "servidores",
    nombre: "Servidores",
    descripcion:
      "Atienden la logística de los servicios: recepción, orden de los espacios y apoyo a las familias.",
    icono: "users",
    imagen: {
      url: "/img/voluntariado/uniforme-servidores.webp",
      alt: "Uniforme del equipo de Servidores",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-intercesores",
    slug: "intercesores",
    nombre: "Intercesores",
    descripcion:
      "Oran por la iglesia, los servicios y las peticiones de la comunidad antes y durante cada encuentro.",
    icono: "hand-heart",
    imagen: {
      url: "/img/voluntariado/uniforme-intercesores.webp",
      alt: "Uniforme del equipo de Intercesores",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-multimedia",
    slug: "multimedia",
    nombre: "Multimedia",
    descripcion:
      "Producen el video y el audio de los servicios: cámaras, transmisión, pantallas y sonido.",
    icono: "camera",
    imagen: {
      url: "/img/voluntariado/uniforme-multimedia.webp",
      alt: "Uniforme del equipo de Multimedia",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-maestras",
    slug: "maestras",
    nombre: "Maestras",
    descripcion:
      "Enseñan a los niños en Escuela Dominical con contenidos apropiados para cada edad.",
    icono: "book-open",
    imagen: {
      url: "/img/voluntariado/uniforme-maestras.webp",
      alt: "Uniforme del equipo de Maestras",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-consolidaciones",
    slug: "consolidaciones",
    nombre: "Consolidaciones",
    descripcion:
      "Acompañan a las personas nuevas en sus primeros pasos de fe después de decidir seguir a Jesús.",
    icono: "heart-handshake",
    imagen: {
      url: "/img/voluntariado/uniforme-consolidaciones.webp",
      alt: "Uniforme del equipo de Consolidaciones",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-evangelismo",
    slug: "evangelismo",
    nombre: "Evangelismo",
    descripcion:
      "Comparten el evangelio en la ciudad y invitan a las personas a conocer a Jesús.",
    icono: "megaphone",
    imagen: {
      url: "/img/voluntariado/uniforme-evangelismo.webp",
      alt: "Uniforme del equipo de Evangelismo",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-elite",
    slug: "elite",
    nombre: "Grupo Élite",
    descripcion:
      "Grupo de preparación espiritual y servicio avanzado para los momentos clave de la iglesia.",
    icono: "sparkles",
    imagen: {
      url: "/img/voluntariado/uniforme-elite.webp",
      alt: "Uniforme del grupo Élite",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-danza-mujer",
    slug: "danza-mujer",
    nombre: "Danza Mujer",
    descripcion:
      "Ministerio de danza femenina: expresa la Palabra a través de la danza en los servicios.",
    icono: "person-standing",
    imagen: {
      url: "/img/voluntariado/uniforme-danza-mujer.webp",
      alt: "Uniforme del ministerio de Danza Mujer",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "equipo-danza-hombre",
    slug: "danza-hombre",
    nombre: "Danza Hombre",
    descripcion:
      "Ministerio de danza masculina: expresa la Palabra a través de la danza en los servicios.",
    icono: "person-standing",
    imagen: {
      url: "/img/voluntariado/uniforme-danza-hombre.webp",
      alt: "Uniforme del ministerio de Danza Hombre",
      width: 1600,
      height: 900,
    },
  },
];
