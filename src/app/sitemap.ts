import type { MetadataRoute } from "next";
import { getEventos, getNoticias, getTodasLasEnsenanzas } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

const rutasFijas = [
  "",
  "/quienes-somos",
  "/servicios-y-sedes",
  "/eventos",
  "/ensenanzas",
  "/libros",
  "/oracion",
  "/ofrendas",
  "/contacto",
  "/galeria",
  "/voluntariado",
  "/en-vivo",
  "/politica-de-datos",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [eventos, ensenanzas, noticias] = await Promise.all([
    getEventos(),
    getTodasLasEnsenanzas(),
    getNoticias(),
  ]);
  const rutas = [
    ...rutasFijas,
    ...eventos.map((e) => `/eventos/${e.slug}`),
    ...ensenanzas.map((e) => `/ensenanzas/${e.slug}`),
    ...noticias.map((n) => `/noticias/${n.slug}`),
  ];
  return rutas.map((ruta) => ({ url: `${siteConfig.url}${ruta}` }));
}
