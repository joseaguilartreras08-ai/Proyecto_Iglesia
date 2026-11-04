import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { diaYMes, horaDe } from "@/lib/formato";
import type { Evento, Sede } from "@/lib/types";

export function lugarDeEvento(evento: Evento, sedes: Sede[]): string {
  const sede = sedes.find((s) => s.id === evento.sedeId);
  return sede ? sede.nombre : (evento.lugarTexto ?? "[Lugar por confirmar]");
}

export function TarjetaEvento({ evento, lugar }: { evento: Evento; lugar: string }) {
  const { dia, mes } = diaYMes(evento.inicio);
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[8/5]">
        <Image
          src={evento.imagen.url}
          alt={evento.imagen.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <p className="absolute top-3 left-3 flex size-16 flex-col items-center justify-center rounded-xl border border-oro/50 bg-negro text-oro">
          <span className="font-titulos text-3xl leading-none font-semibold">{dia}</span>
          <span className="text-xs font-semibold uppercase">{mes}</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-2xl font-semibold text-negro">
          <Link
            href={`/eventos/${evento.slug}`}
            className="group-hover:text-lila-texto after:absolute after:inset-0"
          >
            {evento.titulo}
          </Link>
        </h3>
        <p className="text-sm">{evento.resumen}</p>
        <ul className="mt-auto space-y-1 text-sm text-bronce-texto">
          <li className="flex items-center gap-2">
            <Clock aria-hidden className="size-4 shrink-0" />
            {horaDe(evento.inicio)}
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 shrink-0" />
            {lugar}
          </li>
        </ul>
      </div>
    </Card>
  );
}
