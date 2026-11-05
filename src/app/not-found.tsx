import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Section tono="portada" className="flex min-h-[70dvh] items-center">
      <Container className="flex flex-col items-center text-center">
        <Image
          src="/brand/emblema-dorado.webp"
          alt={`Emblema de ${siteConfig.nombreCorto}`}
          width={96}
          height={96}
        />
        <p className="mt-6 font-titulos text-6xl font-semibold text-oro">404</p>
        <h1 className="mt-2 font-titulos text-3xl font-semibold text-blanco sm:text-4xl">
          No encontramos esta página
        </h1>
        <p className="mt-4 max-w-xl text-blanco">
          Puede que el enlace haya cambiado. Estos caminos te pueden servir:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Ir al inicio</Button>
          <Button href="/servicios-y-sedes" variante="secundario">
            Servicios y sedes
          </Button>
          <Button href="/eventos" variante="fantasma">
            Eventos
          </Button>
          <Button href="/contacto" variante="fantasma">
            Contacto
          </Button>
        </div>
      </Container>
    </Section>
  );
}
