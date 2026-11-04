import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { hora12, nombreDia } from "@/lib/formato";
import type { Sede } from "@/lib/types";

/** Resumen de una sede para la portada. */
export function TarjetaSede({ sede }: { sede: Sede }) {
  return (
    <Card className="h-full p-6">
      <h3 className="text-2xl font-semibold text-negro">{sede.nombre}</h3>
      <p className="mt-2 flex items-start gap-2 text-sm">
        <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-bronce" />
        <span>
          {sede.direccion}, {sede.ciudad}
        </span>
      </p>
      <ul className="mt-4 space-y-1 text-sm">
        {sede.horarios.map((h) => (
          <li key={`${h.dia}-${h.hora}`}>
            <span className="font-semibold text-oro-texto">{nombreDia(h.dia)}</span>,{" "}
            {hora12(h.hora)}
          </li>
        ))}
      </ul>
    </Card>
  );
}
