import {
  BookOpen,
  Camera,
  HandHeart,
  HeartHandshake,
  Megaphone,
  PersonStanding,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { FormularioVoluntariado } from "@/components/formularios/FormularioVoluntariado";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { getEquiposVoluntariado } from "@/lib/data";

export const metadata = crearMetadata({
  titulo: "Voluntariado",
  descripcion: "Únete a los equipos de servicio de C.I.L.M. Hechos.",
  ruta: "/voluntariado",
});

const iconos: Record<string, LucideIcon> = {
  users: Users,
  "hand-heart": HandHeart,
  camera: Camera,
  "book-open": BookOpen,
  "heart-handshake": HeartHandshake,
  megaphone: Megaphone,
  sparkles: Sparkles,
  "person-standing": PersonStanding,
};

export default async function VoluntariadoPage() {
  const equipos = await getEquiposVoluntariado();
  return (
    <>
      <EncabezadoPagina antetitulo="Sirve con nosotros" titulo="Voluntariado">
        Tus dones tienen un lugar aquí. Conoce los equipos y súmate al que te llame.
      </EncabezadoPagina>

      <Section>
        <Container>
          <Heading>Equipos de servicio</Heading>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipos.map((equipo) => {
              const Icono = iconos[equipo.icono] ?? Users;
              return (
                <li key={equipo.id}>
                  <Card className="h-full overflow-hidden p-0">
                    {equipo.imagen && (
                      <div className="relative aspect-[16/9]">
                        <Image
                          src={equipo.imagen.url}
                          alt={equipo.imagen.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <Icono aria-hidden className="size-8 text-bronce" />
                      <h3 className="mt-3 text-2xl font-semibold text-negro">{equipo.nombre}</h3>
                      <p className="mt-2">{equipo.descripcion}</p>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section tono="lila" id="unirme">
        <Container angosto>
          <Heading>Quiero unirme</Heading>
          <Card className="mt-8 p-6 sm:p-8">
            <FormularioVoluntariado equipos={equipos.map(({ id, nombre }) => ({ id, nombre }))} />
          </Card>
        </Container>
      </Section>
    </>
  );
}
