import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ReactNode } from "react";

/** Encabezado negro de las páginas internas. */
export function EncabezadoPagina({
  antetitulo,
  titulo,
  children,
}: {
  antetitulo?: string;
  titulo: string;
  children?: ReactNode;
}) {
  return (
    <Section tono="portada" compacta>
      <Container>
        <Heading nivel={1} antetitulo={antetitulo}>
          {titulo}
        </Heading>
        {children && <div className="mt-6 max-w-2xl text-lg text-blanco">{children}</div>}
      </Container>
    </Section>
  );
}

/** Texto simple del CMS: un párrafo por cada bloque separado con una línea en blanco. */
export function Parrafos({ texto }: { texto: string }) {
  return (
    <div className="texto-lectura">
      {texto.split(/\n{2,}/).map((parrafo, i) => (
        <p key={i}>{parrafo}</p>
      ))}
    </div>
  );
}
