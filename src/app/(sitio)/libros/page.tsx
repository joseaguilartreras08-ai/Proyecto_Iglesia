import Image from "next/image";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getLibros } from "@/lib/data";

export const metadata = crearMetadata({
  titulo: "Libros",
  descripcion: "Libros escritos por el apóstol de C.I.L.M. Hechos.",
  ruta: "/libros",
});

export default async function LibrosPage() {
  const libros = await getLibros();
  return (
    <>
      <EncabezadoPagina antetitulo="Publicaciones" titulo="Libros">
        Libros escritos por el apóstol de la casa, publicados en una tienda en línea.
      </EncabezadoPagina>

      <Section>
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {libros.map((libro) => (
              <li key={libro.id}>
                <Card className="flex h-full flex-col overflow-hidden p-0">
                  <div className="relative aspect-[2/3]">
                    <Image
                      src={libro.imagen.url}
                      alt={libro.imagen.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-2xl font-semibold text-negro">{libro.titulo}</h2>
                    <p className="mt-1 text-sm font-semibold text-oro-texto">{libro.autor}</p>
                    <p className="mt-3">{libro.resumen}</p>
                    <div className="mt-auto pt-4">
                      {libro.enlace ? (
                        <Button href={libro.enlace} externo>
                          Comprar
                        </Button>
                      ) : (
                        <p className="text-sm text-bronce-texto">[Enlace de la tienda pendiente]</p>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
