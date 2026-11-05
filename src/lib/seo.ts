import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { esMarcador } from "@/lib/utils";

/**
 * Metadata de cada página. Next.js reemplaza el objeto openGraph completo en vez de
 * combinarlo con el del layout, así que aquí se repiten siempre todos sus campos.
 */
export function crearMetadata({
  titulo,
  descripcion,
  ruta,
  tipo = "website",
}: {
  titulo?: string;
  descripcion?: string;
  ruta: string;
  tipo?: "website" | "article";
}): Metadata {
  const description = descripcion ?? siteConfig.descripcion;
  return {
    ...(titulo ? { title: titulo } : {}),
    description,
    alternates: { canonical: ruta },
    openGraph: {
      title: titulo ? `${titulo} | ${siteConfig.nombreCorto}` : siteConfig.nombreCorto,
      description,
      url: ruta,
      siteName: siteConfig.nombreCorto,
      locale: "es_CO",
      type: tipo,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: siteConfig.nombreCompleto,
        },
      ],
    },
  };
}

/** JSON-LD de la portada. Solo incluye datos reales: omite lo que siga siendo un marcador. */
export function jsonLdIglesia(sedes: { direccion: string; ciudad: string }[]) {
  const { contacto, redes, nombreCompleto, nombreCorto, url, descripcion } = siteConfig;
  const direccion = sedes.find((s) => !esMarcador(s.direccion) && !esMarcador(s.ciudad));
  return {
    "@context": "https://schema.org",
    "@type": "Church",
    name: nombreCompleto,
    alternateName: nombreCorto,
    url,
    logo: `${url}/brand/logo-dorado.webp`,
    description: descripcion,
    ...(esMarcador(contacto.telefono) ? {} : { telephone: contacto.telefono }),
    ...(esMarcador(contacto.correo) ? {} : { email: contacto.correo }),
    ...(direccion
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: direccion.direccion,
            addressLocality: direccion.ciudad,
            addressCountry: "CO",
          },
        }
      : {}),
    sameAs: Object.values(redes).filter((red) => !esMarcador(red)),
  };
}
