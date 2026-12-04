import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { TarjetaEvento, lugarDeEvento } from "@/components/secciones/TarjetaEvento";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getAhora, getEventos, getSedes } from "@/lib/data";

export const metadata = crearMetadata({
  titulo: "Eventos",
  descripcion: "Próximos eventos de C.I.L.M. Hechos: fecha, hora, lugar y detalle.",
  ruta: "/eventos",
});

export default async function EventosPage() {
  const ahora = new Date(await getAhora());
  const [proximos, pasados, sedes] = await Promise.all([
    getEventos({ desde: ahora }),
    getEventos({ hasta: ahora }),
    getSedes(),
  ]);

  return (
    <>
      <EncabezadoPagina antetitulo="Agenda" titulo="Eventos">
        Separa la fecha: esto es lo que viene en la iglesia.
      </EncabezadoPagina>

      <Section>
        <Container>
          <Image
            src="/img/eventos/banner-eventos.webp"
            alt="Eventos institucionales de C.I.L.M. Hechos"
            width={1600}
            height={900}
            className="mb-12 w-full rounded-tarjeta"
          />
          <Heading>Próximos eventos</Heading>
          {proximos.length ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {proximos.map((evento) => (
                <li key={evento.id}>
                  <TarjetaEvento evento={evento} lugar={lugarDeEvento(evento, sedes)} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8">Por ahora no hay eventos programados. Vuelve pronto.</p>
          )}
        </Container>
      </Section>

      {pasados.length > 0 && (
        <Section tono="lila" compacta>
          <Container>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-titulos text-3xl font-semibold text-negro [&::-webkit-details-marker]:hidden">
                Eventos pasados
                <ChevronDown
                  aria-hidden
                  className="size-6 shrink-0 text-lila-texto transition-transform group-open:rotate-180"
                />
              </summary>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {pasados.map((evento) => (
                  <li key={evento.id}>
                    <TarjetaEvento evento={evento} lugar={lugarDeEvento(evento, sedes)} />
                  </li>
                ))}
              </ul>
            </details>
          </Container>
        </Section>
      )}
    </>
  );
}
