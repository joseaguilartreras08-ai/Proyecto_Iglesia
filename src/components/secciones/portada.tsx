import {
  BookOpen,
  CalendarDays,
  Clock,
  Gift,
  HandHeart,
  Mail,
  MapPin,
  Quote,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BoletinDiferido } from "@/components/formularios/BoletinDiferido";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { fechaLarga, hora12, nombreDia, ordenDias } from "@/lib/formato";
import { siteConfig } from "@/lib/site-config";
import type { Ensenanza, Evento, Predicador, Sede, Testimonio } from "@/lib/types";
import { TarjetaEvento, lugarDeEvento } from "./TarjetaEvento";
import { TarjetaSede } from "./TarjetaSede";

/**
 * RF-07: logo, mensaje de bienvenida y botones principales. En móvil el logo va arriba,
 * compacto para que los botones queden por encima del video flotante; desde tablet va a
 * la derecha del texto.
 */
export function HeroPortada() {
  const { mensaje, subtitulo } = siteConfig.bienvenida;
  return (
    <Section tono="portada" className="pt-6 pb-48 sm:py-12 md:py-16">
      <Container className="flex flex-col items-center gap-5 text-center md:flex-row-reverse md:justify-between md:gap-12 md:text-left">
        <Image
          src="/brand/logo-dorado.webp"
          alt={`Logo de ${siteConfig.nombreCorto}`}
          width={800}
          height={933}
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 38vw, 176px"
          preload
          className="h-auto w-44 shrink-0 sm:w-56 md:w-[38%] lg:w-96"
        />
        <div className="flex flex-col items-center md:items-start">
          <h1 className="font-titulos text-4xl font-semibold text-blanco sm:text-5xl lg:text-6xl">
            {mensaje}
          </h1>
          <span aria-hidden className="mt-4 block h-0.5 w-20 rounded-full bg-oro sm:mt-6" />
          <p className="mt-4 text-blanco sm:mt-6 sm:text-lg">{subtitulo}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-8 md:justify-start">
            <Button href="/servicios-y-sedes" className="sm:min-h-13 sm:px-8">
              Planea tu visita
            </Button>
            <Button href="/en-vivo" variante="secundario" className="sm:min-h-13 sm:px-8">
              Ver en vivo
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

const accesos = [
  { href: "/servicios-y-sedes", etiqueta: "Horarios", Icono: Clock },
  { href: "/eventos", etiqueta: "Eventos", Icono: CalendarDays },
  { href: "/ensenanzas", etiqueta: "Enseñanzas", Icono: BookOpen },
  { href: "/oracion", etiqueta: "Oración", Icono: HandHeart },
  { href: "/ofrendas", etiqueta: "Ofrendas", Icono: Gift },
  { href: "/voluntariado", etiqueta: "Voluntariado", Icono: Users },
];

/** RF-07: accesos rápidos a las secciones clave. */
export function AccesosRapidos() {
  return (
    <nav aria-label="Accesos rápidos" className="bg-blanco py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {accesos.map(({ href, etiqueta, Icono }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full flex-col items-center gap-3 rounded-tarjeta border border-lila-suave bg-blanco p-5 text-center font-semibold text-negro shadow-calida transition-colors hover:border-bronce hover:text-lila-texto"
              >
                <Icono aria-hidden className="size-7 text-bronce" />
                {etiqueta}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

/** RF-08: horarios de reunión de la semana. */
export function ProximosServicios({ sedes }: { sedes: Sede[] }) {
  const servicios = sedes
    .flatMap((sede) => sede.horarios.map((horario) => ({ sede, horario })))
    .sort(
      (a, b) =>
        ordenDias.indexOf(a.horario.dia) - ordenDias.indexOf(b.horario.dia) ||
        a.horario.hora.localeCompare(b.horario.hora),
    );
  return (
    <Section tono="lila">
      <Container>
        <Heading antetitulo="Esta semana">Próximos servicios</Heading>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map(({ sede, horario }) => (
            <li key={`${sede.id}-${horario.dia}-${horario.hora}`}>
              <Card className="flex h-full gap-4 p-5">
                <Clock aria-hidden className="mt-1 size-6 shrink-0 text-bronce" />
                <div>
                  <p className="font-titulos text-2xl font-semibold text-negro">
                    {nombreDia(horario.dia)}, {hora12(horario.hora)}
                  </p>
                  <p className="mt-1 text-sm">{horario.nombre}</p>
                  <p className="text-sm font-medium text-oro-texto">{sede.nombre}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** RF-08: próximos eventos. */
export function ProximosEventos({ eventos, sedes }: { eventos: Evento[]; sedes: Sede[] }) {
  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading antetitulo="Agenda">Próximos eventos</Heading>
          <Button href="/eventos" variante="fantasma">
            Ver todos
          </Button>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eventos.map((evento) => (
            <li key={evento.id}>
              <TarjetaEvento evento={evento} lugar={lugarDeEvento(evento, sedes)} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** Arte de promesa de marca (manual C.I.L.M. Hechos, p. 9). */
export function BannerPromesa() {
  return (
    <Section compacta>
      <Container>
        <Image
          src="/img/portada/promesa-visible.webp"
          alt="Arte de la promesa de C.I.L.M. Hechos"
          width={1600}
          height={900}
          className="w-full rounded-tarjeta"
        />
      </Container>
    </Section>
  );
}

/** RF-09: último mensaje publicado. */
export function UltimoMensaje({
  ensenanza,
  predicador,
}: {
  ensenanza: Ensenanza;
  predicador?: Predicador;
}) {
  return (
    <Section tono="negro">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-video overflow-hidden rounded-tarjeta border border-oro/40">
          <Image
            src={ensenanza.miniatura.url}
            alt={ensenanza.miniatura.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <Heading antetitulo="Último mensaje">{ensenanza.titulo}</Heading>
          <p className="mt-6">
            {predicador?.nombre} · {fechaLarga(ensenanza.fecha)}
          </p>
          {ensenanza.descripcion && <p className="mt-3">{ensenanza.descripcion}</p>}
          <div className="mt-6">
            <Button href={`/ensenanzas/${ensenanza.slug}`}>Ver mensaje</Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

const queEsperar = [
  {
    titulo: "Un lugar para ti",
    texto: "Ven como eres. Alguien de nuestro equipo te recibe y te ayuda a ubicarte.",
  },
  {
    titulo: "Adoración y Palabra",
    texto: "Cantamos juntos y compartimos una enseñanza de la Biblia para tu vida diaria.",
  },
  {
    titulo: "Un siguiente paso",
    texto: "Si quieres oración o conocer más, al final del servicio estamos para acompañarte.",
  },
];

export function EresNuevo() {
  return (
    <Section tono="lila">
      <Container>
        <Heading antetitulo="¿Eres nuevo?" centrado>
          Qué esperar en tu visita
        </Heading>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {queEsperar.map(({ titulo, texto }, i) => (
            <li key={titulo} className="rounded-tarjeta bg-blanco p-6">
              <span aria-hidden className="font-titulos text-4xl font-semibold text-oro-texto">
                {i + 1}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-negro">{titulo}</h3>
              <p className="mt-2">{texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Button href="/servicios-y-sedes" tamano="lg">
            Planea tu visita
          </Button>
        </div>
      </Container>
    </Section>
  );
}

const llamados = [
  {
    Icono: MapPin,
    titulo: "Visítanos",
    texto: "Encuentra la sede más cercana y sus horarios.",
    href: "/servicios-y-sedes",
    boton: "Ver sedes",
  },
  {
    Icono: HandHeart,
    titulo: "Envía tu petición de oración",
    texto: "Cuéntanos por qué podemos orar. Puedes hacerlo de forma confidencial.",
    href: "/oracion",
    boton: "Pedir oración",
  },
  {
    Icono: Mail,
    titulo: "Contáctanos",
    texto: "Escríbenos: con gusto respondemos tus preguntas.",
    href: "/contacto",
    boton: "Escribirnos",
  },
];

/** RF-10: llamados a la acción. */
export function LlamadosAccion() {
  return (
    <Section>
      <Container className="grid gap-6 md:grid-cols-3">
        {llamados.map(({ Icono, titulo, texto, href, boton }) => (
          <Card key={href} className="flex flex-col items-start gap-3 p-6">
            <Icono aria-hidden className="size-8 text-bronce" />
            <h2 className="text-2xl font-semibold text-negro">{titulo}</h2>
            <p>{texto}</p>
            <div className="mt-auto pt-2">
              <Button href={href} variante="secundario">
                {boton}
              </Button>
            </div>
          </Card>
        ))}
      </Container>
    </Section>
  );
}

export function NuestrasSedes({ sedes }: { sedes: Sede[] }) {
  return (
    <Section tono="lila">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading antetitulo="Encuéntranos">Nuestras sedes</Heading>
          <Button href="/servicios-y-sedes" variante="fantasma">
            Ver mapas y cómo llegar
          </Button>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {sedes.map((sede) => (
            <li key={sede.id}>
              <TarjetaSede sede={sede} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function TestimonioDestacado({ testimonio }: { testimonio: Testimonio }) {
  return (
    <Section tono="negro">
      <Container angosto className="text-center">
        <Quote aria-hidden className="mx-auto size-10 text-oro" />
        <figure className="mt-4">
          <blockquote className="font-titulos text-3xl font-medium text-blanco sm:text-4xl">
            {testimonio.texto}
          </blockquote>
          <figcaption className="mt-5 text-oro">{testimonio.nombre}</figcaption>
        </figure>
        <div className="mt-8">
          <Button href="/galeria?pestana=testimonios" variante="fantasma">
            Ver más testimonios
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/** RF-25: suscripción al boletín. */
export function BoletinPortada() {
  return (
    <Section tono="lila">
      <Container className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <Heading antetitulo="Boletín">Enseñanzas, noticias y eventos en tu correo</Heading>
          <p className="mt-6">Déjanos tu correo y te contamos lo que viene en la iglesia.</p>
        </div>
        <Card className="p-6">
          <BoletinDiferido />
        </Card>
      </Container>
    </Section>
  );
}
