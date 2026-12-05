import type { VideoSource } from "@/lib/types";

/**
 * Configuración general del sitio. Aquí se cambian el nombre, los contactos, las
 * redes, los módulos y los videos. Lo que está entre corchetes es un marcador
 * pendiente de la iglesia (ver docs/MATERIALES_PENDIENTES.md).
 */

/** Video de bienvenida. Hoy apunta a un video de ejemplo en public/video/. */
const videoBienvenida: VideoSource = {
  mp4_1080: "/video/hero-1080.mp4",
  mp4_720: "/video/hero-720.mp4",
  webm: "/video/hero.webm",
  // vertical_9x16: "/video/hero-vertical.mp4", // RM-05: opcional, actívalo cuando exista
  poster: "/video/hero-poster.webp",
  subtitulos: "/video/hero.vtt",
};

export const siteConfig = {
  nombreCompleto: "Centro Internacional de Liberación y Milagros Casa Hechos",
  nombreCorto: "C.I.L.M. Hechos",
  /** Punto abierto n.º 1: nombre en pantallas pequeñas. */
  nombrePantallaPequena: "C.I.L.M. Hechos",
  descripcion:
    "C.I.L.M. Hechos es el Centro Internacional de Liberación y Milagros Casa Hechos, una iglesia en Colombia. Conoce nuestros servicios, sedes, eventos y enseñanzas.",
  /** Dominio por confirmar: se define con NEXT_PUBLIC_SITE_URL al publicar. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  bienvenida: {
    mensaje: "[Mensaje principal de bienvenida]",
    subtitulo: "[Subtítulo de la portada]",
  },

  contacto: {
    /** Formato internacional sin "+", por ejemplo 57300... */
    whatsapp: "[Teléfono WhatsApp]",
    mensajeWhatsapp: "Hola, quiero más información sobre Casa Hechos",
    telefono: "[Teléfono]",
    correo: "[Correo de contacto]",
  },

  /** Deja la URL real en cada una. Las que sigan con marcador se muestran sin enlace. */
  redes: {
    facebook: "[URL Facebook]",
    instagram: "[URL Instagram]",
    youtube: "[URL YouTube]",
    tiktok: "[URL TikTok]",
  },

  /** Punto abierto n.º 6: módulos de la primera versión. */
  modulos: {
    enVivo: true,
  },

  ofrendas: {
    /**
     * Pasarelas de pago internacionales. Pon la URL real de cada cuenta y su
     * botón aparece en /ofrendas; las que sigan con marcador se muestran como
     * pendientes. Cada pasarela resuelve moneda y métodos locales por sí sola.
     */
    pasarelas: [
      { nombre: "PayPal (internacional)", enlace: "[URL de PayPal]" },
      { nombre: "Tarjeta de crédito o débito", enlace: "[URL de la pasarela]" },
    ],
    versiculo: "[Versículo por definir]",
    cuentas: [
      {
        banco: "[Banco]",
        tipo: "[Tipo de cuenta]",
        numero: "[Número de cuenta]",
        titular: "[Titular]",
      },
    ],
  },

  /** RF-23: plataforma de transmisión por definir. */
  enVivo: {
    plataforma: "[Plataforma de transmisión]",
    /** TODO(backend): leerlo del CMS o de la API de la plataforma. */
    transmitiendoAhora: false,
    youtubeIdTransmision: undefined as string | undefined,
    youtubeIdUltimoServicio: undefined as string | undefined,
  },

  videoBienvenida,

  /**
   * Punto abierto n.º 4: video por sección, indexado por el primer segmento de la
   * ruta (por ejemplo "eventos"). Si una sección no tiene video propio, el
   * reproductor conserva el actual sin recargarlo.
   */
  videosPorSeccion: {} as Record<string, VideoSource | undefined>,
};
