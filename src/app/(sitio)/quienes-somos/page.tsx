import { Compass, Flame, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";
import Image from "next/image";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getPastores } from "@/lib/data";

export const metadata = crearMetadata({
  titulo: "Quiénes somos",
  descripcion:
    "Conoce la visión, la misión, la historia, los valores y los pastores de C.I.L.M. Hechos.",
  ruta: "/quienes-somos",
});

const historia = [
  { anio: "[Año]", hito: "[Cómo nació la iglesia]" },
  { anio: "[Año]", hito: "[Hito importante de la iglesia]" },
  { anio: "[Año]", hito: "[Apertura de una sede o un ministerio]" },
  { anio: "Hoy", hito: "[Dónde está la iglesia hoy]" },
];

const valores = [
  { Icono: Flame, nombre: "[Valor 1]" },
  { Icono: Heart, nombre: "[Valor 2]" },
  { Icono: Users, nombre: "[Valor 3]" },
  { Icono: ShieldCheck, nombre: "[Valor 4]" },
  { Icono: Sparkles, nombre: "[Valor 5]" },
  { Icono: Compass, nombre: "[Valor 6]" },
];

export default async function QuienesSomosPage() {
  const pastores = await getPastores();
  return (
    <>
      <EncabezadoPagina antetitulo="Nuestra casa" titulo="Quiénes somos">
        Centro Internacional de Liberación y Milagros Casa Hechos.
      </EncabezadoPagina>

      <Section>
        <Container>
          <Image
            src="/img/quienes-somos/identidad.webp"
            alt="Identidad visual de C.I.L.M. Hechos"
            width={1600}
            height={900}
            className="mb-10 w-full rounded-tarjeta"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-8">
              <Heading como={3}>Visión</Heading>
              <p className="mt-5">[Visión de la iglesia]</p>
            </Card>
            <Card className="p-8">
              <Heading como={3}>Misión</Heading>
              <p className="mt-5">[Misión de la iglesia]</p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section tono="lila">
        <Container angosto>
          <Heading antetitulo="Nuestra historia">Cómo hemos llegado hasta aquí</Heading>
          <ol className="mt-10 space-y-8 border-l-2 border-oro pl-6">
            {historia.map(({ anio, hito }, i) => (
              <li key={i} className="relative">
                <span
                  aria-hidden
                  className="absolute top-2 -left-[31px] size-3 rounded-full bg-oro"
                />
                <p className="font-titulos text-2xl font-semibold text-oro-texto">{anio}</p>
                <p className="mt-1">{hito}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading antetitulo="Lo que nos mueve">Nuestros valores</Heading>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {valores.map(({ Icono, nombre }) => (
              <li key={nombre}>
                <Card className="flex h-full flex-col items-center gap-3 p-6 text-center">
                  <Icono aria-hidden className="size-8 text-bronce" />
                  <p className="font-semibold text-negro">{nombre}</p>
                  <p className="text-sm">[Qué significa este valor]</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tono="negro">
        <Container>
          <Heading antetitulo="Equipo pastoral">Nuestros pastores</Heading>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pastores.map((pastor) => (
              <li key={pastor.id}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-tarjeta border border-oro/40">
                  <Image
                    src={pastor.foto.url}
                    alt={pastor.foto.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-oro">{pastor.nombre}</h3>
                <p className="text-sm font-medium text-lila-claro">{pastor.cargo}</p>
                <p className="mt-2">{pastor.resena}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
