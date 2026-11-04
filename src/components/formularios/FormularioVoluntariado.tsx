"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { enviarSolicitudVoluntario } from "@/app/actions/formularios";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { solicitudVoluntarioSchema, type SolicitudVoluntarioEntrada } from "@/lib/schemas";
import { AvisoEnvio, BotonEnviar, CampoHoneypot, CasillaAutorizacion } from "./partes";
import { useEnvioFormulario } from "./useEnvioFormulario";

/** RF-24. */
export function FormularioVoluntariado({ equipos }: { equipos: { id: string; nombre: string }[] }) {
  const form = useForm<
    SolicitudVoluntarioEntrada,
    unknown,
    z.output<typeof solicitudVoluntarioSchema>
  >({
    resolver: zodResolver(solicitudVoluntarioSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      equipoId: "",
      mensaje: "",
      autorizaDatos: false,
      website: "",
    },
  });
  const { enviar, estado, enviando } = useEnvioFormulario(form, enviarSolicitudVoluntario);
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
          type="tel"
          autoComplete="tel"
          error={errors.telefono?.message}
          {...form.register("telefono")}
        />
      </div>
      <Select
        etiqueta="Equipo en el que quieres servir"
        error={errors.equipoId?.message}
        {...form.register("equipoId")}
      >
        <option value="">Elige un equipo</option>
        {equipos.map(({ id, nombre }) => (
          <option key={id} value={id}>
            {nombre}
          </option>
        ))}
      </Select>
      <Textarea
        etiqueta="Cuéntanos de ti"
        opcional
        maxLength={2000}
        error={errors.mensaje?.message}
        {...form.register("mensaje")}
      />
      <CampoHoneypot {...form.register("website")} />
      <CasillaAutorizacion
        error={errors.autorizaDatos?.message}
        {...form.register("autorizaDatos")}
      />
      <BotonEnviar enviando={enviando}>Quiero unirme</BotonEnviar>
      <AvisoEnvio
        estado={estado}
        exito="¡Gracias por querer servir! Pronto te contactaremos para contarte los siguientes pasos."
      />
    </form>
  );
}
