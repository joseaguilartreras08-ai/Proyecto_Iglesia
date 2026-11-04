import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { EncabezadoPagina } from "@/components/secciones/comunes";
import { UltimoMensaje } from "@/components/secciones/portada";
import { TarjetaEnsenanza } from "@/components/secciones/TarjetaEnsenanza";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { crearMetadata } from "@/lib/seo";
import { Select } from "@/components/ui/Select";
import {
  ENSENANZAS_POR_PAGINA,
  getEnsenanzas,
  getPredicadores,
  getTemas,
  getUltimaEnsenanza,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = crearMetadata({
  titulo: "Enseñanzas",
  descripcion: "Mensajes en video y audio de C.I.L.M. Hechos, por predicador y por tema.",
  ruta: "/ensenanzas",
});

type ParametrosUrl = Promise<Record<string, string | string[] | undefined>>;

function texto(valor: string | string[] | undefined): string | undefined {
  return typeof valor === "string" && valor !== "" ? valor : undefined;
}

/** Lee los filtros de la URL. Va dentro de Suspense porque depende de cada solicitud. */
async function Listado({ parametros }: { parametros: ParametrosUrl }) {
  const url = await parametros;
  const predicador = texto(url.predicador);
  const tema = texto(url.tema);
  const tipo = texto(url.tipo);
  const pagina = Math.max(1, Math.floor(Number(texto(url.pagina)) || 1));

  const [{ items, total }, predicadores, temas] = await Promise.all([
    getEnsenanzas({ predicador, tema, tipo, pagina }),
    getPredicadores(),
    getTemas(),
  ]);
  const paginas = Math.ceil(total / ENSENANZAS_POR_PAGINA);

  const hrefPagina = (n: number) => {
    const q = new URLSearchParams();
    if (predicador) q.set("predicador", predicador);
    if (tema) q.set("tema", tema);
    if (tipo) q.set("tipo", tipo);
    if (n > 1) q.set("pagina", String(n));
    const cadena = q.toString();
    return cadena ? `/ensenanzas?${cadena}` : "/ensenanzas";
  };

  return (
    <>
      {/* La key reinicia los selectores si la URL cambia, por ejemplo con "Limpiar filtros". */}
      <Form
        key={`${predicador}-${tema}-${tipo}`}
        action="/ensenanzas"
        className="grid items-end gap-4 rounded-tarjeta bg-lila-suave p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Select etiqueta="Predicador" name="predicador" defaultValue={predicador ?? ""}>
          <option value="">Todos</option>
          {predicadores.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.nombre}
            </option>
          ))}
        </Select>
        <Select etiqueta="Tema" name="tema" defaultValue={tema ?? ""}>
          <option value="">Todos</option>
          {temas.map((t) => (
            <option key={t.id} value={t.slug}>
              {t.nombre}
            </option>
          ))}
        </Select>
        <Select etiqueta="Tipo" name="tipo" defaultValue={tipo ?? ""}>
          <option value="">Video y audio</option>
          <option value="video">Video</option>
          <option value="audio">Audio</option>
        </Select>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" variante="secundario">
            Filtrar
          </Button>
          {(predicador || tema || tipo) && (
            <Link href="/ensenanzas" className="enlace text-sm">
              Limpiar filtros
            </Link>
          )}
        </div>
      </Form>

      <p role="status" className="mt-6 text-sm">
        {total === 1 ? "1 mensaje" : `${total} mensajes`}
      </p>

      {items.length ? (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((e) => (
            <li key={e.id}>
              <TarjetaEnsenanza
                ensenanza={e}
                predicador={predicadores.find((p) => p.id === e.predicadorId)?.nombre}
                temas={temas.filter((t) => e.temaIds.includes(t.id)).map((t) => t.nombre)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6">No encontramos mensajes con esos filtros. Prueba con otros.</p>
      )}

      {paginas > 1 && (
        <nav aria-label="Paginación" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-2">
            {Array.from({ length: paginas }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <Link
                  href={hrefPagina(n)}
                  aria-label={`Página ${n}`}
                  aria-current={n === pagina ? "page" : undefined}
                  className={cn(
                    "inline-flex size-11 items-center justify-center rounded-full font-semibold transition-colors",
                    n === pagina
                      ? "bg-lila-texto text-blanco"
                      : "bg-lila-suave text-lila-texto hover:bg-lila hover:text-blanco",
                  )}
                >
                  {n}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

function ListadoCargando() {
  return <p className="py-10 text-center">Cargando mensajes...</p>;
}

export default async function EnsenanzasPage({ searchParams }: { searchParams: ParametrosUrl }) {
  const [ultima, predicadores] = await Promise.all([getUltimaEnsenanza(), getPredicadores()]);
  return (
    <>
      <EncabezadoPagina antetitulo="Multimedia" titulo="Enseñanzas" />
      {ultima && (
        <UltimoMensaje
          ensenanza={ultima}
          predicador={predicadores.find((p) => p.id === ultima.predicadorId)}
        />
      )}
      <Section compacta>
        <Container>
          <Heading>Todos los mensajes</Heading>
          <div className="mt-8">
            <Suspense fallback={<ListadoCargando />}>
              <Listado parametros={searchParams} />
            </Suspense>
          </div>
        </Container>
      </Section>
    </>
  );
}
