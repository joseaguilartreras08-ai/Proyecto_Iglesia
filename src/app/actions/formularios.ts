"use server";

import { z } from "zod";
import {
  mensajeContactoSchema,
  peticionOracionSchema,
  solicitudVoluntarioSchema,
  suscripcionBoletinSchema,
  type ResultadoFormulario,
} from "@/lib/schemas";

/**
 * Validación común en servidor. Nunca registra el contenido de los formularios:
 * las peticiones de oración son confidenciales (RNF-06).
 */
function validar<T extends z.ZodType<{ website?: string }>>(
  esquema: T,
  datos: unknown,
): { respuesta: ResultadoFormulario; datos?: z.output<T> } {
  const resultado = esquema.safeParse(datos);
  if (!resultado.success) {
    return {
      respuesta: { ok: false, errores: z.flattenError(resultado.error).fieldErrors },
    };
  }
  // Honeypot lleno: responde éxito sin procesar, para no darle pistas al bot.
  if (resultado.data.website) return { respuesta: { ok: true } };
  return { respuesta: { ok: true }, datos: resultado.data };
}

export async function enviarPeticionOracion(datos: unknown): Promise<ResultadoFormulario> {
  const { respuesta, datos: validos } = validar(peticionOracionSchema, datos);
  if (validos) {
    // TODO(backend): crear el registro en la collection de Payload. Si `confidencial`
    // es true, solo debe poder leerlo el rol pastoral (RNF-06). Avisar con Resend.
  }
  return respuesta;
}

export async function enviarMensajeContacto(datos: unknown): Promise<ResultadoFormulario> {
  const { respuesta, datos: validos } = validar(mensajeContactoSchema, datos);
  if (validos) {
    // TODO(backend): guardar en Payload (RF-22) y avisar al equipo con Resend.
  }
  return respuesta;
}

export async function enviarSolicitudVoluntario(datos: unknown): Promise<ResultadoFormulario> {
  const { respuesta, datos: validos } = validar(solicitudVoluntarioSchema, datos);
  if (validos) {
    // TODO(backend): guardar en Payload y avisar al líder del equipo elegido.
  }
  return respuesta;
}

export async function suscribirBoletin(datos: unknown): Promise<ResultadoFormulario> {
  const { respuesta, datos: validos } = validar(suscripcionBoletinSchema, datos);
  if (validos) {
    // TODO(backend): registrar el correo en Brevo o Mailchimp (herramienta por definir).
  }
  return respuesta;
}
