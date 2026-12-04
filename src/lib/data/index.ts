/**
 * Capa de datos del sitio. Los componentes solo importan desde aquí, nunca desde
 * ./mock. TODO(backend): reemplazar la implementación interna de cada función por
 * consultas a Payload CMS, sin cambiar sus firmas.
 */
import { cacheLife } from "next/cache";
import type {
  Ensenanza,
  EquipoVoluntariado,
  Evento,
  FotoGaleria,
  Libro,
  Noticia,
  Pastor,
  Predicador,
  Sede,
  Tema,
  Testimonio,
} from "@/lib/types";
import { crearNoticiasMock, equiposMock, galeriaMock, testimoniosMock } from "./mock/contenido";
import { crearEnsenanzasMock, predicadoresMock, temasMock } from "./mock/ensenanzas";
import { crearEventosMock } from "./mock/eventos";
import { librosMock } from "./mock/libros";
import { pastoresMock } from "./mock/pastores";
import { sedesMock } from "./mock/sedes";

export const ENSENANZAS_POR_PAGINA = 6;

/** Fecha de referencia para "próximos" y el año del pie. Se actualiza cada hora. */
export async function getAhora(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString();
}

export async function getSedes(): Promise<Sede[]> {
  "use cache";
  cacheLife("hours");
  return sedesMock;
}

export async function getPastores(): Promise<Pastor[]> {
  "use cache";
  cacheLife("hours");
  return pastoresMock;
}

/**
 * Con `desde`, próximos eventos del más cercano al más lejano. Con `hasta`, eventos
 * pasados del más reciente al más antiguo.
 */
export async function getEventos(opts?: {
  desde?: Date;
  hasta?: Date;
  limite?: number;
}): Promise<Evento[]> {
  "use cache";
  cacheLife("hours");
  const { desde, hasta, limite } = opts ?? {};
  const eventos = crearEventosMock(new Date())
    .filter((e) => {
      const inicio = new Date(e.inicio).getTime();
      if (desde && inicio < desde.getTime()) return false;
      if (hasta && inicio >= hasta.getTime()) return false;
      return true;
    })
    .sort((a, b) => {
      const orden = new Date(a.inicio).getTime() - new Date(b.inicio).getTime();
      return hasta && !desde ? -orden : orden;
    });
  return limite ? eventos.slice(0, limite) : eventos;
}

export async function getEventoPorSlug(slug: string): Promise<Evento | null> {
  "use cache";
  cacheLife("hours");
  return crearEventosMock(new Date()).find((e) => e.slug === slug) ?? null;
}

export async function getEnsenanzas(opts?: {
  predicador?: string;
  tema?: string;
  tipo?: string;
  pagina?: number;
}): Promise<{ items: Ensenanza[]; total: number }> {
  "use cache";
  cacheLife("hours");
  const { predicador, tema, tipo, pagina = 1 } = opts ?? {};
  const predicadorId = predicadoresMock.find((p) => p.slug === predicador)?.id;
  const temaId = temasMock.find((t) => t.slug === tema)?.id;
  const filtradas = crearEnsenanzasMock(new Date()).filter(
    (e) =>
      (!predicador || e.predicadorId === predicadorId) &&
      (!tema || (temaId !== undefined && e.temaIds.includes(temaId))) &&
      (!tipo || e.tipo === tipo),
  );
  const inicio = (pagina - 1) * ENSENANZAS_POR_PAGINA;
  return {
    items: filtradas.slice(inicio, inicio + ENSENANZAS_POR_PAGINA),
    total: filtradas.length,
  };
}

export async function getEnsenanzaPorSlug(slug: string): Promise<Ensenanza | null> {
  "use cache";
  cacheLife("hours");
  return crearEnsenanzasMock(new Date()).find((e) => e.slug === slug) ?? null;
}

export async function getTodasLasEnsenanzas(): Promise<Ensenanza[]> {
  "use cache";
  cacheLife("hours");
  return crearEnsenanzasMock(new Date());
}

export async function getUltimaEnsenanza(): Promise<Ensenanza | null> {
  "use cache";
  cacheLife("hours");
  return crearEnsenanzasMock(new Date())[0] ?? null;
}

export async function getPredicadores(): Promise<Predicador[]> {
  "use cache";
  cacheLife("hours");
  return predicadoresMock;
}

export async function getTemas(): Promise<Tema[]> {
  "use cache";
  cacheLife("hours");
  return temasMock;
}

export async function getNoticias(): Promise<Noticia[]> {
  "use cache";
  cacheLife("hours");
  return crearNoticiasMock(new Date());
}

export async function getNoticiaPorSlug(slug: string): Promise<Noticia | null> {
  "use cache";
  cacheLife("hours");
  return crearNoticiasMock(new Date()).find((n) => n.slug === slug) ?? null;
}

export async function getTestimonios(): Promise<Testimonio[]> {
  "use cache";
  cacheLife("hours");
  return testimoniosMock;
}

export async function getGaleria(): Promise<FotoGaleria[]> {
  "use cache";
  cacheLife("hours");
  return galeriaMock;
}

export async function getEquiposVoluntariado(): Promise<EquipoVoluntariado[]> {
  "use cache";
  cacheLife("hours");
  return equiposMock;
}

export async function getLibros(): Promise<Libro[]> {
  "use cache";
  cacheLife("hours");
  return librosMock;
}
