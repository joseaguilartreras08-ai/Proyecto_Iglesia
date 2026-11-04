import { getEventoPorSlug, getEventos, getSedes } from "@/lib/data";
import { siteConfig } from "@/lib/site-config";

type Contexto = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const eventos = await getEventos();
  return eventos.map(({ slug }) => ({ slug }));
}

/** Formato de fecha de iCalendar en UTC: 20261109T000000Z */
function fechaIcs(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function escaparIcs(texto: string): string {
  return texto
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Archivo .ics del botón "Agregar al calendario" (RF-13). */
export async function GET(_solicitud: Request, { params }: Contexto) {
  const { slug } = await params;
  const [evento, sedes] = await Promise.all([getEventoPorSlug(slug), getSedes()]);
  if (!evento) return new Response("Evento no encontrado", { status: 404 });

  const sede = sedes.find((s) => s.id === evento.sedeId);
  const lugar = sede ? `${sede.nombre}, ${sede.direccion}` : (evento.lugarTexto ?? "");
  const fin = evento.fin ?? new Date(new Date(evento.inicio).getTime() + 7200000).toISOString();

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CILM Hechos//Eventos//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${evento.id}@cilm-hechos`,
    `DTSTAMP:${fechaIcs(evento.inicio)}`,
    `DTSTART:${fechaIcs(evento.inicio)}`,
    `DTEND:${fechaIcs(fin)}`,
    `SUMMARY:${escaparIcs(evento.titulo)}`,
    `DESCRIPTION:${escaparIcs(`${evento.resumen} ${siteConfig.url}/eventos/${evento.slug}`)}`,
    `LOCATION:${escaparIcs(lugar)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${evento.slug}.ics"`,
    },
  });
}
