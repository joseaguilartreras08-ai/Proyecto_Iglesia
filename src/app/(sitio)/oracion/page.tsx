import { Cross, Droplets, Footprints } from "lucide-react";
import { FormularioOracion } from "@/components/formularios/FormularioOracion";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/enlaces";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "Oración y siguiente paso",
  descripcion: "Envía tu petición de oración y da tu siguiente paso en la fe con C.I.L.M. Hechos.",
  ruta: "/oracion",
});

const pasos = [
  {
    Icono: Footprints,
    titulo: "Soy nuevo",
    texto: "Queremos conocerte y ayudarte a dar tus primeros pasos con nosotros.",
    mensaje: "Hola, soy nuevo en Casa Hechos y quiero más información.",
  },
  {
    Icono: Cross,
    titulo: "Quiero aceptar a Jesús",
    texto: "Es la decisión más importante. Escríbenos y te acompañamos en este paso.",
    mensaje: "Hola, quiero aceptar a Jesús y me gustaría hablar con alguien.",
  },
  {
    Icono: Droplets,
    titulo: "Quiero bautizarme",
    texto: "Cuéntanos y te contamos cómo prepararte para tu bautismo.",
    mensaje: "Hola, quiero bautizarme y me gustaría recibir información.",
  },
];

export default function OracionPage() {
  return (
    <>
      <EncabezadoPagina antetitulo="Estamos contigo" titulo="Oración">
        Cuéntanos por qué podemos orar. Puedes hacerlo sin dar tu nombre.
      </EncabezadoPagina>

      <Section tono="lila" id="peticion">
        <Container angosto>
          <Heading>Envía tu petición</Heading>
          <Card className="mt-8 p-6 sm:p-8">
            <FormularioOracion />
          </Card>
        </Container>
      </Section>

      <Section id="siguiente-paso">
        <Container>
          <Heading antetitulo="Siguiente paso">¿Qué quieres hacer hoy?</Heading>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {pasos.map(({ Icono, titulo, texto, mensaje }) => {
              const whatsapp = whatsappHref(siteConfig.contacto.whatsapp, mensaje);
              return (
                <li key={titulo}>
                  <Card className="flex h-full flex-col items-start gap-3 p-6">
                    <Icono aria-hidden className="size-8 text-bronce" />
                    <h3 className="text-2xl font-semibold text-negro">{titulo}</h3>
                    <p>{texto}</p>
                    <div className="mt-auto pt-2">
                      {whatsapp ? (
                        <Button href={whatsapp} externo variante="secundario">
                          Escribir por WhatsApp
                        </Button>
                      ) : (
                        <Button href="/contacto" variante="secundario">
                          Contáctanos
                        </Button>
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
