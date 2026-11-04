import { Landmark } from "lucide-react";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { urlConfigurada } from "@/lib/enlaces";
import { siteConfig } from "@/lib/site-config";

export const metadata = crearMetadata({
  titulo: "Ofrendas",
  descripcion: "Información para ofrendar y apoyar la obra de C.I.L.M. Hechos.",
  ruta: "/ofrendas",
});

export default function OfrendasPage() {
  const { versiculo, cuentas, enlacePago } = siteConfig.ofrendas;
  const pagoEnLinea = siteConfig.modulos.ofrendasEnLinea && urlConfigurada(enlacePago);
  return (
    <>
      <EncabezadoPagina antetitulo="Generosidad" titulo="Ofrendas">
        <p className="font-titulos text-2xl">{versiculo}</p>
      </EncabezadoPagina>
      <Section tono="lila">
        <Container angosto>
          <Heading>Cuentas para ofrendar</Heading>
          <ul className="mt-8 space-y-4">
            {cuentas.map((cuenta) => (
              <li key={cuenta.numero}>
                <Card className="flex gap-4 p-6">
                  <Landmark aria-hidden className="mt-1 size-7 shrink-0 text-bronce" />
                  <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
                    <dt className="font-semibold text-negro">Banco</dt>
                    <dd>{cuenta.banco}</dd>
                    <dt className="font-semibold text-negro">Tipo</dt>
                    <dd>{cuenta.tipo}</dd>
                    <dt className="font-semibold text-negro">Número</dt>
                    <dd>{cuenta.numero}</dd>
                    <dt className="font-semibold text-negro">Titular</dt>
                    <dd>{cuenta.titular}</dd>
                  </dl>
                </Card>
              </li>
            ))}
          </ul>
          {pagoEnLinea && (
            <div className="mt-8">
              <Button href={enlacePago} externo tamano="lg">
                Ofrendar en línea
              </Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
