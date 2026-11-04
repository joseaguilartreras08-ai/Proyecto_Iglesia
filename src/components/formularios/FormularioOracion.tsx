"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { enviarPeticionOracion } from "@/app/actions/formularios";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { peticionOracionSchema, type PeticionOracionEntrada } from "@/lib/schemas";
import { AvisoEnvio, BotonEnviar, CampoHoneypot, CasillaAutorizacion } from "./partes";
import { useEnvioFormulario } from "./useEnvioFormulario";

/** RF-15. Puede enviarse sin nombre y marcarse como confidencial (RNF-06). */
export function FormularioOracion() {
  const form = useForm<PeticionOracionEntrada, unknown, z.output<typeof peticionOracionSchema>>({
    resolver: zodResolver(peticionOracionSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      peticion: "",
      confidencial: false,
      autorizaDatos: false,
      website: "",
    },
  });
  const { enviar, estado, enviando } = useEnvioFormulario(form, enviarPeticionOracion);
  const { errors } = form.formState;

  return (
    <form onSubmit={enviar} noValidate className="relative space-y-5">
      <Textarea
        etiqueta="Tu petición"
        rows={6}
        maxLength={2000}
        error={errors.peticion?.message}
        {...form.register("peticion")}
      />
      <Input
        etiqueta="Tu nombre"
        opcional
        ayuda="Si prefieres, puedes enviarla de forma anónima."
        autoComplete="name"
        error={errors.nombre?.message}
        {...form.register("nombre")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          etiqueta="Tu correo"
          opcional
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
      <CampoHoneypot {...form.register("website")} />
      <Checkbox
        etiqueta="Es confidencial: quiero que solo la conozca el equipo pastoral."
        {...form.register("confidencial")}
      />
      <CasillaAutorizacion
        error={errors.autorizaDatos?.message}
        {...form.register("autorizaDatos")}
      />
      <BotonEnviar enviando={enviando}>Enviar petición</BotonEnviar>
      <AvisoEnvio
        estado={estado}
        exito="Recibimos tu petición. Gracias por confiarnos este momento: estaremos orando."
      />
    </form>
  );
}
