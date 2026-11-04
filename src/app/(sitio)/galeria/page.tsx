import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { GaleriaFotos } from "@/components/secciones/GaleriaFotos";
import { PestanasGaleria } from "@/components/secciones/PestanasGaleria";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getGaleria, getNoticias, getTestimonios } from "@/lib/data";
import { fechaCorta } from "@/lib/formato";

export const metadata = crearMetadata({
  titulo: "Galería y noticias",
  descripcion: "Fotos, testimonios y noticias de C.I.L.M. Hechos.",
  ruta: "/galeria",
});

type ParametrosUrl = Promise<Record<string, string | string[] | undefined>>;

async function Contenido({ parametros }: { parametros: ParametrosUrl }) {
  const { pestana } = await parametros;
  const [fotos, testimonios, noticias] = await Promise.all([
    getGaleria(),
    getTestimonios(),
    getNoticias(),
  ]);

  const pestanas = [
    { id: "fotos", etiqueta: "Fotos", contenido: <GaleriaFotos fotos={fotos} /> },
    {
      id: "testimonios",
      etiqueta: "Testimonios",
      contenido: (
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonios.map((t) => (
            <li key={t.id}>
              <Card className="h-full p-6">
                <figure>
                  <blockquote className="font-titulos text-2xl text-negro">{t.texto}</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-oro-texto">
                    {t.nombre}
                  </figcaption>
                </figure>
              </Card>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "noticias",
      etiqueta: "Noticias",
      contenido: (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {noticias.map((n) => (
            <li key={n.id}>
              <Card className="group relative h-full overflow-hidden">
                <div className="relative aspect-[8/5]">
                  <Image
                    src={n.imagen.url}
                    alt={n.imagen.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm text-oro-texto">{fechaCorta(n.fecha)}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-negro">
                    <Link
                      href={`/noticias/${n.slug}`}
                      className="group-hover:text-lila-texto after:absolute after:inset-0"
                    >
                      {n.titulo}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm">{n.resumen}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  const activa = pestanas.some((p) => p.id === pestana) ? String(pestana) : "fotos";
  return <PestanasGaleria pestanas={pestanas} activa={activa} />;
}

export default function GaleriaPage({ searchParams }: { searchParams: ParametrosUrl }) {
  return (
    <>
      <EncabezadoPagina antetitulo="Lo que Dios está haciendo" titulo="Galería y noticias" />
      <Section compacta>
        <Container>
          <Suspense fallback={<p className="py-10 text-center">Cargando galería...</p>}>
            <Contenido parametros={searchParams} />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
