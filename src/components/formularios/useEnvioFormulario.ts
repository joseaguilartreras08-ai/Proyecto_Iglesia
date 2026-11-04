"use client";

import { useLayoutEffect, useState } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { ResultadoFormulario } from "@/lib/schemas";

export type EstadoEnvio = "inicial" | "exito" | "error";

/**
 * Conecta un formulario de react-hook-form con su Server Action: estados de éxito y
 * error, y errores de validación devueltos por el servidor.
 */
export function useEnvioFormulario<TEntrada extends FieldValues, TSalida>(
  form: UseFormReturn<TEntrada, unknown, TSalida>,
  accion: (datos: unknown) => Promise<ResultadoFormulario>,
) {
  const [estado, setEstado] = useState<EstadoEnvio>("inicial");

  // Next.js conserva la página oculta al navegar. Tras un envío exitoso, al salir se
  // limpia el aviso para que no siga ahí cuando la persona vuelva.
  useLayoutEffect(() => {
    if (estado !== "exito") return;
    return () => setEstado("inicial");
  }, [estado]);

  const enviar = form.handleSubmit(async () => {
    setEstado("inicial");
    try {
      // Se envían los valores crudos: el servidor los valida y transforma con el mismo esquema.
      const resultado = await accion(form.getValues());
      if (resultado.ok) {
        form.reset();
        setEstado("exito");
        return;
      }
      for (const [campo, mensajes] of Object.entries(resultado.errores ?? {})) {
        const message = mensajes?.[0];
        if (message) form.setError(campo as Path<TEntrada>, { type: "server", message });
      }
      setEstado("error");
    } catch {
      setEstado("error");
    }
  });

  return { enviar, estado, enviando: form.formState.isSubmitting };
}
