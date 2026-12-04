import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { ModalDemo } from "@/components/ui/ModalDemo";
import { Section } from "@/components/ui/Section";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export const metadata: Metadata = {
  title: "Guía de estilo",
  description: "Referencia interna de la identidad visual de C.I.L.M. Hechos.",
  robots: { index: false, follow: false },
};

const colores = [
  { nombre: "oro", clase: "bg-oro", valor: "#FFD95A", uso: "Marca, títulos sobre negro, líneas" },
  { nombre: "ambar", clase: "bg-ambar", valor: "#F2C230", uso: "Botones y llamados a la acción" },
  {
    nombre: "amarillo",
    clase: "bg-amarillo",
    valor: "#FFE680",
    uso: "Acentos puntuales, estado activo",
  },
  { nombre: "negro", clase: "bg-negro", valor: "#000000", uso: "Portada, video, fondos oscuros" },
  {
    nombre: "bronce",
    clase: "bg-bronce",
    valor: "#B8860B",
    uso: "Bordes, íconos, sombras cálidas",
  },
  { nombre: "blanco", clase: "bg-blanco", valor: "#FFFFFF", uso: "Fondos de lectura, tarjetas" },
  {
    nombre: "lila",
    clase: "bg-lila",
    valor: "#8E44AD",
    uso: "Acentos, botones secundarios (morado claro)",
  },
  {
    nombre: "lila-claro",
    clase: "bg-lila-claro",
    valor: "#C9A0DC",
    uso: "Bordes, texto sobre negro",
  },
  {
    nombre: "lila-suave",
    clase: "bg-lila-suave",
    valor: "#F3E9F7",
    uso: "Fondo de secciones y formularios",
  },
  {
    nombre: "gris-neutro",
    clase: "bg-gris-neutro",
    valor: "#F0F0F0",
    uso: "Fondos y bordes sutiles",
  },
];

const complementarios = [
  { nombre: "fucsia", clase: "bg-fucsia", valor: "#E20A9B", uso: "Ministerios y comunicaciones" },
  {
    nombre: "fucsia-claro",
    clase: "bg-fucsia-claro",
    valor: "#FF8AD4",
    uso: "Ministerios y comunicaciones",
  },
  { nombre: "petroleo", clase: "bg-petroleo", valor: "#00566B", uso: "Ministerios" },
  { nombre: "petroleo-claro", clase: "bg-petroleo-claro", valor: "#67BBCB", uso: "Ministerios" },
  { nombre: "naranja", clase: "bg-naranja", valor: "#FC4C19", uso: "Acentos puntuales" },
  {
    nombre: "naranja-claro",
    clase: "bg-naranja-claro",
    valor: "#FFA56B",
    uso: "Acentos puntuales",
  },
];

const derivados = [
  {
    nombre: "oro-texto",
    clase: "bg-oro-texto",
    valor: "#7A5C0F",
    uso: "Texto dorado sobre fondo claro",
  },
  {
    nombre: "lila-texto",
    clase: "bg-lila-texto",
    valor: "#6D2E8C",
    uso: "Texto lila sobre fondo claro",
  },
  {
    nombre: "bronce-texto",
    clase: "bg-bronce-texto",
    valor: "#8C5523",
    uso: "Texto cálido y errores de formulario",
  },
  {
    nombre: "gris-texto",
    clase: "bg-gris-texto",
    valor: "#424242",
    uso: "Párrafos sobre fondo claro",
  },
  { nombre: "negro-suave", clase: "bg-negro-suave", valor: "#111111", uso: "Tarjetas sobre negro" },
  {
    nombre: "morado",
    clase: "bg-morado",
    valor: "#450156",
    uso: "Fondo de la portada y de los encabezados",
  },
  {
    nombre: "rojo-en-vivo",
    clase: "bg-rojo-en-vivo",
    valor: "#C8102E",
    uso: "Solo el punto del botón EN VIVO",
  },
];

const contraste = [
  { fondo: "bg-negro", texto: "text-oro", etiqueta: "oro sobre negro", ratio: "15.3" },
  { fondo: "bg-negro", texto: "text-ambar", etiqueta: "ámbar sobre negro", ratio: "12.5" },
  { fondo: "bg-negro", texto: "text-lila-claro", etiqueta: "lila-claro sobre negro", ratio: "9.5" },
  { fondo: "bg-negro", texto: "text-blanco", etiqueta: "blanco sobre negro", ratio: "21.0" },
  { fondo: "bg-ambar", texto: "text-negro", etiqueta: "negro sobre ámbar", ratio: "12.5" },
  { fondo: "bg-lila", texto: "text-blanco", etiqueta: "blanco sobre lila", ratio: "5.9" },
  { fondo: "bg-blanco", texto: "text-lila", etiqueta: "lila sobre blanco", ratio: "5.9" },
  {
    fondo: "bg-lila-suave",
    texto: "text-lila-texto",
    etiqueta: "lila-texto sobre lila-suave",
    ratio: "7.4",
  },
  { fondo: "bg-blanco", texto: "text-oro-texto", etiqueta: "oro-texto sobre blanco", ratio: "6.2" },
  {
    fondo: "bg-lila-suave",
    texto: "text-oro-texto",
    etiqueta: "oro-texto sobre lila-suave",
    ratio: "5.3",
  },
  {
    fondo: "bg-blanco",
    texto: "text-gris-texto",
    etiqueta: "gris-texto sobre blanco",
    ratio: "10.0",
  },
];

function Muestra({ nombre, clase, valor, uso }: (typeof colores)[number]) {
  return (
    <Card className="overflow-hidden">
      <div className={`${clase} h-20 border-b border-lila-suave`} />
      <div className="p-4">
        <p className="font-semibold text-negro">{nombre}</p>
        <p className="text-sm">{valor}</p>
        <p className="mt-1 text-sm">{uso}</p>
      </div>
    </Card>
  );
}

export default function GuiaDeEstiloPage() {
  return (
    <>
      <Section tono="portada" compacta>
        <Container>
          <Heading nivel={1} antetitulo="Uso interno">
            Guía de estilo
          </Heading>
          <p className="mt-6 max-w-2xl">
            Paleta, tipografía y componentes de C.I.L.M. Hechos para revisar la identidad visual con
            el equipo. Los valores salen de docs/DESIGN_TOKENS.css (RNF-08).
          </p>
        </Container>
      </Section>

      <Section compacta>
        <Container className="space-y-8">
          <Heading>Paleta oficial</Heading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {colores.map((c) => (
              <Muestra key={c.nombre} {...c} />
            ))}
          </div>
          <Heading nivel={3}>Paleta complementaria</Heading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {complementarios.map((c) => (
              <Muestra key={c.nombre} {...c} />
            ))}
          </div>
          <Heading nivel={3}>Derivados para contraste</Heading>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {derivados.map((c) => (
              <Muestra key={c.nombre} {...c} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tono="lila" compacta>
        <Container className="space-y-8">
          <Heading>Contraste permitido</Heading>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contraste.map((c) => (
              <li key={c.etiqueta} className={`${c.fondo} ${c.texto} rounded-lg p-4 font-medium`}>
                {c.etiqueta} · {c.ratio}:1
              </li>
            ))}
          </ul>
          <p>
            Oro, ámbar y amarillo nunca van como texto sobre blanco o lila suave: para eso existe
            oro-texto. Fucsia (4.4:1) y naranja (3.4:1) solo van en texto grande o acentos, nunca
            en párrafos.
          </p>
        </Container>
      </Section>

      <Section compacta>
        <Container className="space-y-6">
          <Heading>Tipografía</Heading>
          <p className="font-titulos text-5xl font-semibold text-negro">Títulos: serif clásica</p>
          <p className="max-w-2xl">
            Párrafos: sans legible. La fuente definitiva está por confirmar (punto abierto n.º 2) y
            se cambia en un solo archivo, src/lib/fonts.ts.
          </p>
          <Heading nivel={2} como={1}>
            Título de nivel 1
          </Heading>
          <Heading nivel={2} antetitulo="Antetítulo">
            Título de nivel 2
          </Heading>
          <Heading nivel={3}>Título de nivel 3</Heading>
          <Heading nivel={4}>Título de nivel 4</Heading>
        </Container>
      </Section>

      <Section tono="lila" compacta>
        <Container className="space-y-6">
          <Heading>Botones sobre fondo claro</Heading>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primario</Button>
            <Button variante="secundario">Secundario</Button>
            <Button variante="fantasma">Fantasma</Button>
            <Button variante="en-vivo">EN VIVO</Button>
            <Button disabled>Deshabilitado</Button>
            <ModalDemo />
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge>Lila</Badge>
            <Badge tono="oro">Oro</Badge>
            <Badge tono="marcador">Marcador pendiente</Badge>
          </div>
        </Container>
      </Section>

      <Section tono="negro" compacta>
        <Container className="space-y-6">
          <Heading>Sobre fondo negro</Heading>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primario</Button>
            <Button variante="secundario">Secundario</Button>
            <Button variante="fantasma">Fantasma</Button>
            <Button variante="en-vivo">EN VIVO</Button>
          </div>
          <Card className="max-w-md p-6">
            <p>
              Tarjeta sobre negro con un{" "}
              <a className="enlace" href="#formularios">
                enlace
              </a>
              .
            </p>
          </Card>
        </Container>
      </Section>

      <Section compacta id="formularios">
        <Container angosto className="space-y-6">
          <Heading>Formularios</Heading>
          <Input etiqueta="Nombre" placeholder="Tu nombre" />
          <Input etiqueta="Correo" opcional ayuda="Solo lo usamos para responderte." type="email" />
          <Input etiqueta="Teléfono" error="Escribe entre 7 y 15 dígitos" defaultValue="123" />
          <Select etiqueta="Equipo" defaultValue="">
            <option value="" disabled>
              Elige una opción
            </option>
            <option>Opción de ejemplo</option>
          </Select>
          <Textarea etiqueta="Mensaje" />
          <Checkbox etiqueta="Casilla de ejemplo" />
          <Checkbox
            etiqueta="Casilla con error"
            error="Debes autorizar el tratamiento de tus datos para continuar"
          />
        </Container>
      </Section>
    </>
  );
}
