"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { enviarMensajeContacto } from "@/app/actions/formularios";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { mensajeContactoSchema, type MensajeContactoEntrada } from "@/lib/schemas";
import { AvisoEnvio, BotonEnviar, CampoHoneypot, CasillaAutorizacion } from "./partes";
import { useEnvioFormulario } from "./useEnvioFormulario";

/** RF-17. */
export function FormularioContacto() {
  const form = useForm<MensajeContactoEntrada, unknown, z.output<typeof mensajeContactoSchema>>({
    resolver: zodResolver(mensajeContactoSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      asunto: "",
      mensaje: "",
      autorizaDatos: false,
      website: "",
    },
  });
  const { enviar, estado, enviando } = useEnvioFormulario(form, enviarMensajeContacto);
  const { errors } = form.formState;

  return (
    <form onSubmit={enviar} noValidate className="relative space-y-5">
      <Input
        etiqueta="Tu nombre"
        autoComplete="name"
        error={errors.nombre?.message}
        {...form.register("nombre")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          etiqueta="Tu correo"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...form.register("email")}
        />
        <Input
          etiqueta="Tu teléfono"
          opcional
          type="tel"
          autoComplete="tel"
          error={errors.telefono?.message}
          {...form.register("telefono")}
        />
      </div>
      <Input etiqueta="Asunto" error={errors.asunto?.message} {...form.register("asunto")} />
      <Textarea
        etiqueta="Tu mensaje"
        maxLength={2000}
        error={errors.mensaje?.message}
        {...form.register("mensaje")}
      />
      <CampoHoneypot {...form.register("website")} />
      <CasillaAutorizacion
        error={errors.autorizaDatos?.message}
        {...form.register("autorizaDatos")}
      />
      <BotonEnviar enviando={enviando}>Enviar mensaje</BotonEnviar>
      <AvisoEnvio estado={estado} exito="Recibimos tu mensaje. Te responderemos pronto." />
    </form>
  );
}
