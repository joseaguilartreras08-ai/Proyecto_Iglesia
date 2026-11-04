import { Mail, Phone } from "lucide-react";
import { FormularioContacto } from "@/components/formularios/FormularioContacto";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { MapaSede } from "@/components/secciones/MapaSede";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getSedes } from "@/lib/data";
import { urlConfigurada, whatsappHref } from "@/lib/enlaces";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "Contacto",
  descripcion: "Escríbele a C.I.L.M. Hechos: formulario, teléfono, correo, WhatsApp y redes.",
  ruta: "/contacto",
});

export default async function ContactoPage() {
  const sedes = await getSedes();
  const principal = sedes[0];
  const { telefono, correo, whatsapp, mensajeWhatsapp } = siteConfig.contacto;
  const enlaceWhatsapp = whatsappHref(whatsapp, mensajeWhatsapp);
  const redes = Object.entries(siteConfig.redes);

  return (
    <>
      <EncabezadoPagina antetitulo="Hablemos" titulo="Contacto">
        Escríbenos: con gusto respondemos tus preguntas.
      </EncabezadoPagina>
      <Section tono="lila">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading como={3}>Envíanos un mensaje</Heading>
            <Card className="mt-8 p-6 sm:p-8">
              <FormularioContacto />
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="space-y-3 p-6">
              <p className="flex items-center gap-3">
                <Phone aria-hidden className="size-5 shrink-0 text-bronce" />
                {telefono}
              </p>
              <p className="flex items-center gap-3">
                <Mail aria-hidden className="size-5 shrink-0 text-bronce" />
                {correo}
              </p>
              <p className="flex items-center gap-3">
                <IconoWhatsApp className="size-5 shrink-0 text-bronce" />
                {enlaceWhatsapp ? (
                  <a href={enlaceWhatsapp} className="enlace">
                    Escríbenos por WhatsApp
                  </a>
                ) : (
                  whatsapp
                )}
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
                {redes.map(([nombre, url]) => (
                  <li key={nombre} className="capitalize">
                    {urlConfigurada(url) ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="enlace">
                        {nombre}
                      </a>
                    ) : (
                      url
                    )}
                  </li>
                ))}
              </ul>
            </Card>
            {principal && (
              <div>
                <h2 className="mb-3 text-2xl font-semibold text-negro">{principal.nombre}</h2>
                <MapaSede lat={principal.lat} lng={principal.lng} titulo={principal.nombre} />
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
