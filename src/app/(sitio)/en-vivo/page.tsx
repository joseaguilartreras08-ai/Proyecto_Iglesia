import { CuentaRegresiva } from "@/components/secciones/CuentaRegresiva";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { YouTubeFacade } from "@/components/secciones/YouTubeFacade";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getSedes, getTodasLasEnsenanzas } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "En vivo",
  descripcion: "Conéctate a la transmisión de los servicios de C.I.L.M. Hechos.",
  ruta: "/en-vivo",
});

const miniaturaTransmision = {
  url: "/video/hero-poster.webp",
  alt: `Transmisión en vivo de ${siteConfig.nombreCorto}`,
  width: 1280,
  height: 720,
};

/** RF-23. La plataforma está por definir: se configura en site-config.ts. */
export default async function EnVivoPage() {
  const { transmitiendoAhora, youtubeIdTransmision, youtubeIdUltimoServicio, plataforma } =
    siteConfig.enVivo;
  const [sedes, ensenanzas] = await Promise.all([getSedes(), getTodasLasEnsenanzas()]);
  const horarios = sedes.flatMap((sede) => sede.horarios);
  const miniaturaUltimo = ensenanzas[0]?.miniatura ?? miniaturaTransmision;

  if (transmitiendoAhora) {
    return (
      <>
        <EncabezadoPagina antetitulo="Ahora mismo" titulo="Estamos en vivo" />
        <Section tono="negro" compacta>
          <Container>
            <YouTubeFacade
              youtubeId={youtubeIdTransmision}
              titulo="Transmisión en vivo"
              miniatura={miniaturaTransmision}
            />
          </Container>
        </Section>
      </>
    );
  }

  return (
    <>
      <EncabezadoPagina antetitulo="En vivo" titulo="Próximo servicio en línea">
        Transmitimos por {plataforma}. Esto es lo que falta para volver a conectarnos.
      </EncabezadoPagina>
      <Section tono="negro" compacta className="pt-0 md:pt-0">
        <Container>
          <CuentaRegresiva horarios={horarios} />
        </Container>
      </Section>
      <Section compacta>
        <Container className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <YouTubeFacade
              youtubeId={youtubeIdUltimoServicio}
              titulo="Último servicio grabado"
              miniatura={miniaturaUltimo}
            />
          </div>
          <div>
            <Heading como={3}>Último servicio grabado</Heading>
            <p className="mt-5">
              Mientras llega el próximo servicio, puedes ver el último o buscar otros mensajes.
            </p>
            <div className="mt-5">
              <Button href="/ensenanzas" variante="secundario">
                Ver enseñanzas
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
