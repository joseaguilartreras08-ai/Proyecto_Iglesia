import { MapPin, Phone } from "lucide-react";
import { BotonesComoLlegar } from "@/components/secciones/BotonesComoLlegar";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { MapaSede } from "@/components/secciones/MapaSede";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getSedes } from "@/lib/data";
import { whatsappHref } from "@/lib/enlaces";
import { hora12, nombreDia, ordenDias } from "@/lib/formato";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "Servicios y sedes",
  descripcion: "Días y horas de reunión, direcciones y cómo llegar a cada sede de C.I.L.M. Hechos.",
  ruta: "/servicios-y-sedes",
});

export default async function ServiciosYSedesPage() {
  const sedes = await getSedes();
  const dias = ordenDias
    .map((dia) => ({
      dia,
      servicios: sedes
        .flatMap((sede) =>
          sede.horarios.filter((h) => h.dia === dia).map((horario) => ({ sede, horario })),
        )
        .sort((a, b) => a.horario.hora.localeCompare(b.horario.hora)),
    }))
    .filter(({ servicios }) => servicios.length > 0);

  return (
    <>
      <EncabezadoPagina antetitulo="Te esperamos" titulo="Servicios y sedes">
        Encuentra el horario y la sede que te queden mejor.
      </EncabezadoPagina>

      <Section tono="lila">
        <Container>
          <Heading antetitulo="Horarios">Días de reunión</Heading>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {dias.map(({ dia, servicios }) => (
              <li key={dia}>
                <Card className="h-full p-6">
                  <h3 className="text-3xl font-semibold text-oro-texto">{nombreDia(dia)}</h3>
                  <ul className="mt-4 space-y-3">
                    {servicios.map(({ sede, horario }) => (
                      <li key={`${sede.id}-${horario.hora}`} className="text-sm">
                        <p className="font-semibold text-negro">{hora12(horario.hora)}</p>
                        <p>
                          {horario.nombre} · {sede.nombre}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading antetitulo="Sedes">Dónde estamos</Heading>
          <ul className="mt-10 grid gap-8 lg:grid-cols-2">
            {sedes.map((sede) => {
              const whatsapp = whatsappHref(sede.whatsapp, siteConfig.contacto.mensajeWhatsapp);
              return (
                <li key={sede.id}>
                  <Card className="flex h-full flex-col gap-5 p-6">
                    <h3 className="text-3xl font-semibold text-negro">{sede.nombre}</h3>
                    <MapaSede lat={sede.lat} lng={sede.lng} titulo={sede.nombre} />
                    <p className="flex items-start gap-2">
                      <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-bronce" />
                      <span>
                        {sede.direccion}, {sede.ciudad}
                      </span>
                    </p>
                    {sede.telefono && (
                      <p className="flex items-start gap-2">
                        <Phone aria-hidden className="mt-1 size-4 shrink-0 text-bronce" />
                        <span>{sede.telefono}</span>
                      </p>
                    )}
                    <ul className="text-sm">
                      {sede.horarios.map((h) => (
                        <li key={`${h.dia}-${h.hora}`}>
                          <span className="font-semibold text-oro-texto">{nombreDia(h.dia)}</span>,{" "}
                          {hora12(h.hora)}: {h.nombre}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto space-y-2">
                      <BotonesComoLlegar lat={sede.lat} lng={sede.lng} />
                      {whatsapp ? (
                        <Button href={whatsapp} externo variante="fantasma">
                          <IconoWhatsApp className="size-4" />
                          WhatsApp de la sede
                        </Button>
                      ) : (
                        <p className="text-sm">
                          WhatsApp: <span className="font-medium">{sede.whatsapp}</span>
                        </p>
                      )}
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>
    </>
  );
}
