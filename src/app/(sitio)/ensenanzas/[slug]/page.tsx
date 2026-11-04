import { BookOpen, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { YouTubeFacade } from "@/components/secciones/YouTubeFacade";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getEnsenanzaPorSlug, getPredicadores, getTemas, getTodasLasEnsenanzas } from "@/lib/data";
import { fechaLarga } from "@/lib/formato";
import { crearMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const ensenanzas = await getTodasLasEnsenanzas();
  return ensenanzas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ensenanza = await getEnsenanzaPorSlug(slug);
  if (!ensenanza) return { title: "Mensaje no encontrado" };
  return crearMetadata({
    titulo: ensenanza.titulo,
    descripcion: ensenanza.descripcion,
    ruta: `/ensenanzas/${ensenanza.slug}`,
  });
}

export default async function EnsenanzaPage({ params }: Props) {
  const { slug } = await params;
  const [ensenanza, predicadores, temas] = await Promise.all([
    getEnsenanzaPorSlug(slug),
    getPredicadores(),
    getTemas(),
  ]);
  if (!ensenanza) notFound();

  const predicador = predicadores.find((p) => p.id === ensenanza.predicadorId);
  const temasMensaje = temas.filter((t) => ensenanza.temaIds.includes(t.id));

  return (
    <>
      <Section tono="portada" compacta>
        <Container>
          <Heading nivel={1} antetitulo="Enseñanza">
            {ensenanza.titulo}
          </Heading>
          <p className="mt-5 text-blanco first-letter:uppercase">
            {predicador?.nombre} · {fechaLarga(ensenanza.fecha)}
          </p>
        </Container>
      </Section>

      <Section compacta>
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <YouTubeFacade
              youtubeId={ensenanza.youtubeId}
              titulo={ensenanza.titulo}
              miniatura={ensenanza.miniatura}
            />
          </div>
          <div className="space-y-5">
            {ensenanza.pasaje && (
              <p className="flex items-center gap-2 font-titulos text-2xl font-semibold text-oro-texto">
                <BookOpen aria-hidden className="size-5 shrink-0" />
                {ensenanza.pasaje}
              </p>
            )}
            {ensenanza.descripcion && <p>{ensenanza.descripcion}</p>}
            <div className="flex flex-wrap gap-2">
              {temasMensaje.map((t) => (
                <Badge key={t.id}>{t.nombre}</Badge>
              ))}
            </div>
            <div className="flex flex-col items-start gap-2">
              {ensenanza.youtubeId && (
                <Button
                  href={`https://www.youtube.com/watch?v=${ensenanza.youtubeId}`}
                  externo
                  variante="fantasma"
                >
                  <ExternalLink aria-hidden className="size-4" />
                  Ver en YouTube
                </Button>
              )}
              {ensenanza.audioUrl && (
                <Button href={ensenanza.audioUrl} externo variante="fantasma">
                  <ExternalLink aria-hidden className="size-4" />
                  Escuchar en Spotify
                </Button>
              )}
              <Button href="/ensenanzas" variante="secundario">
                Ver más mensajes
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
