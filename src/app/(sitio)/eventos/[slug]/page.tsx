import { CalendarDays, CalendarPlus, Clock, MapPin, Share2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BotonesComoLlegar } from "@/components/secciones/BotonesComoLlegar";
import { Parrafos } from "@/components/secciones/comunes";
import { MapaSede } from "@/components/secciones/MapaSede";
import { lugarDeEvento } from "@/components/secciones/TarjetaEvento";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getEventoPorSlug, getEventos, getSedes } from "@/lib/data";
import { compartirWhatsappHref } from "@/lib/enlaces";
import { fechaLarga, horaDe } from "@/lib/formato";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const eventos = await getEventos();
  return eventos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const evento = await getEventoPorSlug(slug);
  if (!evento) return { title: "Evento no encontrado" };
  return crearMetadata({
    titulo: evento.titulo,
    descripcion: evento.resumen,
    ruta: `/eventos/${evento.slug}`,
  });
}

const claseAccion =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-boton px-6 text-sm font-semibold transition-colors sm:text-base";

export default async function EventoPage({ params }: Props) {
  const { slug } = await params;
  const [evento, sedes] = await Promise.all([getEventoPorSlug(slug), getSedes()]);
  if (!evento) notFound();

  const sede = sedes.find((s) => s.id === evento.sedeId);
  const lugar = lugarDeEvento(evento, sedes);
  const urlEvento = `${siteConfig.url}/eventos/${evento.slug}`;

  return (
    <>
      <Section tono="portada" compacta>
        <Container>
          <Heading nivel={1} antetitulo="Evento">
            {evento.titulo}
          </Heading>
        </Container>
      </Section>

      <Section compacta>
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Image
              src={evento.imagen.url}
              alt={evento.imagen.alt}
              width={evento.imagen.width}
              height={evento.imagen.height}
              sizes="(min-width: 1024px) 66vw, 100vw"
              preload
              className="h-auto w-full rounded-tarjeta"
            />
            <div className="mt-8">
              <Parrafos texto={evento.descripcion} />
            </div>
          </div>

          <aside className="space-y-6">
            <Card className="space-y-3 p-6">
              <p className="flex items-start gap-3">
                <CalendarDays aria-hidden className="mt-1 size-5 shrink-0 text-bronce" />
                <span className="first-letter:uppercase">{fechaLarga(evento.inicio)}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock aria-hidden className="mt-1 size-5 shrink-0 text-bronce" />
                <span>
                  {horaDe(evento.inicio)}
                  {evento.fin && ` a ${horaDe(evento.fin)}`}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-bronce" />
                <span>
                  {lugar}
                  {sede && `, ${sede.direccion}`}
                </span>
              </p>
              <div className="flex flex-col gap-2 pt-3">
                {/* Enlace normal, no next/link: el navegador descarga el archivo .ics. */}
                <a
                  href={`/eventos/${evento.slug}/calendario`}
                  download={`${evento.slug}.ics`}
                  className={`${claseAccion} bg-ambar text-negro hover:bg-amarillo`}
                >
                  <CalendarPlus aria-hidden className="size-4" />
                  Agregar al calendario
                </a>
                <a
                  href={compartirWhatsappHref(`${evento.titulo}: ${urlEvento}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${claseAccion} border border-current text-lila-texto hover:bg-lila-suave`}
                >
                  <Share2 aria-hidden className="size-4" />
                  Compartir por WhatsApp
                </a>
              </div>
            </Card>

            {sede && (
              <div className="space-y-3">
                <MapaSede lat={sede.lat} lng={sede.lng} titulo={sede.nombre} />
                <BotonesComoLlegar lat={sede.lat} lng={sede.lng} />
              </div>
            )}
          </aside>
        </Container>
      </Section>
    </>
  );
}
