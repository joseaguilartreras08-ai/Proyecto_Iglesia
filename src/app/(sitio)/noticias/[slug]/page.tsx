import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Parrafos } from "@/components/secciones/comunes";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getNoticiaPorSlug, getNoticias } from "@/lib/data";
import { fechaLarga } from "@/lib/formato";
import { crearMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const noticias = await getNoticias();
  return noticias.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await getNoticiaPorSlug(slug);
  if (!noticia) return { title: "Noticia no encontrada" };
  return crearMetadata({
    titulo: noticia.titulo,
    descripcion: noticia.resumen,
    ruta: `/noticias/${noticia.slug}`,
    tipo: "article",
  });
}

export default async function NoticiaPage({ params }: Props) {
  const { slug } = await params;
  const noticia = await getNoticiaPorSlug(slug);
  if (!noticia) notFound();

  return (
    <article>
      <Section tono="portada" compacta>
        <Container angosto>
          <Heading nivel={1} antetitulo="Noticia">
            {noticia.titulo}
          </Heading>
          <p className="mt-5 text-blanco first-letter:uppercase">{fechaLarga(noticia.fecha)}</p>
        </Container>
      </Section>
      <Section compacta>
        <Container angosto>
          <Image
            src={noticia.imagen.url}
            alt={noticia.imagen.alt}
            width={noticia.imagen.width}
            height={noticia.imagen.height}
            sizes="(min-width: 768px) 720px, 100vw"
            preload
            className="h-auto w-full rounded-tarjeta"
          />
          <div className="mt-8">
            <Parrafos texto={noticia.contenido} />
          </div>
          <p className="mt-8">
            <Link href="/galeria?pestana=noticias" className="enlace">
              Ver todas las noticias
            </Link>
          </p>
        </Container>
      </Section>
    </article>
  );
}
