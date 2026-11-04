"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useForm } from "react-hook-form";
import { suscribirBoletin } from "@/app/actions/formularios";
import { Input } from "@/components/ui/Input";
import { suscripcionBoletinSchema, type SuscripcionBoletinEntrada } from "@/lib/schemas";
import { AvisoEnvio, BotonEnviar, CampoHoneypot, CasillaAutorizacion } from "./partes";
import { useEnvioFormulario } from "./useEnvioFormulario";

/** RF-25: suscripción al boletín. Se usa en la portada y en el pie de página. */
export function FormularioBoletin() {
  const form = useForm<
    SuscripcionBoletinEntrada,
    unknown,
    z.output<typeof suscripcionBoletinSchema>
  >({
    resolver: zodResolver(suscripcionBoletinSchema),
    defaultValues: { email: "", autorizaDatos: false, website: "" },
  });
  const { enviar, estado, enviando } = useEnvioFormulario(form, suscribirBoletin);
  const { errors } = form.formState;

  return (
    <form onSubmit={enviar} noValidate className="relative space-y-4">
      <Input
        etiqueta="Tu correo"
        type="email"
        autoComplete="email"
        placeholder="nombre@correo.com"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <CampoHoneypot {...form.register("website")} />
      <CasillaAutorizacion
        error={errors.autorizaDatos?.message}
        {...form.register("autorizaDatos")}
      />
      <BotonEnviar enviando={enviando}>Suscribirme</BotonEnviar>
      <AvisoEnvio estado={estado} exito="¡Listo! Te suscribiste al boletín de C.I.L.M. Hechos." />
    </form>
  );
}
