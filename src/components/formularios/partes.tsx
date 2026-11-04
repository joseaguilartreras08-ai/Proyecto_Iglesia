"use client";

import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useId, type ComponentProps, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import type { EstadoEnvio } from "./useEnvioFormulario";

/** Campo trampa para bots: fuera de la vista, del tabulador y de los lectores de pantalla. */
export function CampoHoneypot(props: ComponentProps<"input">) {
  const id = useId();
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>No llenes este campo</label>
      <input id={id} type="text" tabIndex={-1} autoComplete="off" {...props} />
    </div>
  );
}

type CasillaProps = Omit<ComponentProps<"input">, "type"> & { error?: string };

/** Casilla obligatoria de la Ley 1581 de 2012 (RNF-06). */
export function CasillaAutorizacion({ error, ...props }: CasillaProps) {
  return (
    <Checkbox
      {...props}
      error={error}
      etiqueta={
        <>
          Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012 y la{" "}
          <Link href="/politica-de-datos" className="enlace">
            política de tratamiento de datos
          </Link>
          .
        </>
      }
    />
  );
}

export function BotonEnviar({ enviando, children }: { enviando: boolean; children: ReactNode }) {
  return (
    <Button type="submit" disabled={enviando} aria-busy={enviando}>
      {enviando && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {enviando ? "Enviando..." : children}
    </Button>
  );
}

type AvisoEnvioProps = {
  estado: EstadoEnvio;
  exito: string;
  error?: string;
};

/** Aviso anunciado a los lectores de pantalla. La región existe siempre para que se anuncie. */
export function AvisoEnvio({
  estado,
  exito,
  error = "No pudimos enviar tu información. Revisa los campos e inténtalo de nuevo.",
}: AvisoEnvioProps) {
  return (
    <div role="status" aria-live="polite">
      {estado === "exito" && (
        <p className="flex items-start gap-2 font-medium text-lila-texto oscuro:text-lila-claro">
          <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span>{exito}</span>
        </p>
      )}
      {estado === "error" && (
        <p className="flex items-start gap-2 font-medium text-bronce-texto oscuro:text-ambar">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
