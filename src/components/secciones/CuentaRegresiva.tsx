"use client";

import { useSyncExternalStore } from "react";
import { proximaOcurrencia } from "@/lib/formato";
import type { Horario } from "@/lib/types";

function suscribirSegundo(avisar: () => void) {
  const id = setInterval(avisar, 1000);
  return () => clearInterval(id);
}

const segundoActual = () => Math.floor(Date.now() / 1000);

/** Cuenta regresiva al próximo servicio. En el servidor no se calcula (depende de la hora). */
export function CuentaRegresiva({ horarios }: { horarios: Horario[] }) {
  const ahora = useSyncExternalStore(suscribirSegundo, segundoActual, () => null);
  const objetivo = ahora === null ? null : proximaOcurrencia(horarios, new Date(ahora * 1000));
  const resto = objetivo && ahora !== null ? Math.max(0, objetivo.getTime() / 1000 - ahora) : null;

  const partes = [
    { etiqueta: "días", valor: resto === null ? null : Math.floor(resto / 86400) },
    { etiqueta: "horas", valor: resto === null ? null : Math.floor((resto % 86400) / 3600) },
    { etiqueta: "minutos", valor: resto === null ? null : Math.floor((resto % 3600) / 60) },
    { etiqueta: "segundos", valor: resto === null ? null : Math.floor(resto % 60) },
  ];

  return (
    // role="timer" no se anuncia en cada cambio: no interrumpe a los lectores de pantalla.
    <div role="timer" aria-label="Tiempo para el próximo servicio" className="flex flex-wrap gap-3">
      {partes.map(({ etiqueta, valor }) => (
        <div
          key={etiqueta}
          className="min-w-20 rounded-tarjeta border border-oro/40 bg-negro-suave px-4 py-3 text-center"
        >
          <p className="font-titulos text-4xl font-semibold text-oro tabular-nums">
            {valor === null ? "--" : String(valor).padStart(2, "0")}
          </p>
          <p className="text-xs text-blanco">{etiqueta}</p>
        </div>
      ))}
    </div>
  );
}
