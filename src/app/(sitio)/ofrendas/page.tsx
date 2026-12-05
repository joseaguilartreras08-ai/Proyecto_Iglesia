import { Banknote, Gift, Landmark } from "lucide-react";
import Image from "next/image";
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
  titulo: "Ofrendas y donaciones",
  descripcion: "Información para ofrendar y donar a la obra de C.I.L.M. Hechos.",
  ruta: "/ofrendas",
});

export default function OfrendasPage() {
  const { versiculo, cuentas, pasarelas } = siteConfig.ofrendas;
  return (
    <>
      <EncabezadoPagina antetitulo="Generosidad" titulo="Ofrendas y donaciones">
        <p className="font-titulos text-2xl">{versiculo}</p>
      </EncabezadoPagina>

      <Section>
        <Container angosto>
          <Image
            src="/img/ofrendas/versiculo-isaias.webp"
            alt="Versículo de Isaías sobre la ofrenda"
            width={1600}
            height={900}
            className="mb-10 w-full rounded-tarjeta"
          />
          <Heading antetitulo="Donaciones">¿Cómo quieres donar?</Heading>
          <ul className="mt-8 grid gap-4">
            <li>
              <Card className="flex gap-4 p-6">
                <Gift aria-hidden className="mt-1 size-7 shrink-0 text-bronce" />
                <div>
                  <h3 className="font-semibold text-negro">En línea</h3>
                  <p className="mt-1">
                    Desde cualquier país: cada pasarela muestra su moneda y sus métodos de pago
                    locales.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {pasarelas.map((pasarela) =>
                      urlConfigurada(pasarela.enlace) ? (
                        <Button
                          key={pasarela.nombre}
                          href={pasarela.enlace}
                          externo
                          tamano="sm"
                        >{`Donar con ${pasarela.nombre}`}</Button>
                      ) : (
                        <span
                          key={pasarela.nombre}
                          className="inline-flex items-center rounded-boton border border-bronce/40 px-3 py-1 text-sm text-bronce-texto"
                        >
                          {pasarela.nombre}: [enlace pendiente]
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </Card>
            </li>
            <li>
              <Card className="flex gap-4 p-6">
                <Landmark aria-hidden className="mt-1 size-7 shrink-0 text-bronce" />
                <div>
                  <h3 className="font-semibold text-negro">Transferencia o depósito</h3>
                  <p className="mt-1">A cualquiera de las cuentas oficiales de la iglesia.</p>
                  <p className="mt-3">
                    <a className="enlace" href="#cuentas">
                      Ver cuentas
                    </a>
                  </p>
                </div>
              </Card>
            </li>
            <li>
              <Card className="flex gap-4 p-6">
                <Banknote aria-hidden className="mt-1 size-7 shrink-0 text-bronce" />
                <div>
                  <h3 className="font-semibold text-negro">Efectivo</h3>
                  <p className="mt-1">
                    En cada servicio dominical, en el punto designado para ofrendas.
                  </p>
                </div>
              </Card>
            </li>
          </ul>
          <p className="mt-6 text-sm">
            Tu donación sostiene la obra social, la obra misional y el funcionamiento de la casa.
          </p>
        </Container>
      </Section>

      <Section tono="lila" id="cuentas">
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
        </Container>
      </Section>
    </>
  );
}
