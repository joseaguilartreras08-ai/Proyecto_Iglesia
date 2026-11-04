/**
 * Esquemas zod compartidos por el cliente y el servidor (RNF-05).
 * Reglas tomadas de docs/MODELOS_DE_DATOS.md.
 */
import { z } from "zod";
import type {
  MensajeContacto,
  PeticionOracion,
  SolicitudVoluntario,
  SuscripcionBoletin,
} from "@/lib/types";

const nombre = z
  .string()
  .trim()
  .min(2, { error: "Tu nombre debe tener al menos 2 caracteres" })
  .max(80, { error: "Tu nombre no puede pasar de 80 caracteres" });

const email = z.email({ error: "Escribe un correo válido, por ejemplo nombre@correo.com" });

const telefono = z
  .string()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .pipe(
    z.string().regex(/^\+?\d{7,15}$/, { error: "Escribe entre 7 y 15 dígitos; puedes usar +57" }),
  );

const textoLargo = (campo: string) =>
  z
    .string()
    .trim()
    .min(10, { error: `Tu ${campo} debe tener al menos 10 caracteres` })
    .max(2000, { error: `Tu ${campo} no puede pasar de 2000 caracteres` });

/** Un campo opcional del formulario llega como texto vacío: se convierte en undefined. */
function opcional<T extends z.ZodType>(esquema: T) {
  return z.preprocess((v) => {
    if (typeof v !== "string") return v;
    return v.trim() === "" ? undefined : v.trim();
  }, esquema.optional());
}

/** Ley 1581 de 2012 (RNF-06). */
const autorizaDatos = z
  .boolean()
  .refine((v) => v === true, {
    error: "Debes autorizar el tratamiento de tus datos para continuar",
  })
  .transform(() => true as const);

/** Honeypot antispam: invisible para las personas. Si llega lleno, es un bot. */
const website = z.string().optional();

export const peticionOracionSchema = z.object({
  nombre: opcional(nombre),
  email: opcional(email),
  telefono: opcional(telefono),
  peticion: textoLargo("petición"),
  confidencial: z.boolean(),
  autorizaDatos,
  website,
});

export const mensajeContactoSchema = z.object({
  nombre,
  email,
  telefono: opcional(telefono),
  asunto: z
    .string()
    .trim()
    .min(2, { error: "Escribe el asunto de tu mensaje" })
    .max(120, { error: "El asunto no puede pasar de 120 caracteres" }),
  mensaje: textoLargo("mensaje"),
  autorizaDatos,
  website,
});

export const solicitudVoluntarioSchema = z.object({
  nombre,
  email,
  telefono,
  equipoId: z.string().min(1, { error: "Elige el equipo en el que quieres servir" }),
  mensaje: opcional(textoLargo("mensaje")),
  autorizaDatos,
  website,
});

export const suscripcionBoletinSchema = z.object({
  email,
  autorizaDatos,
  website,
});

export type PeticionOracionEntrada = z.input<typeof peticionOracionSchema>;
export type MensajeContactoEntrada = z.input<typeof mensajeContactoSchema>;
export type SolicitudVoluntarioEntrada = z.input<typeof solicitudVoluntarioSchema>;
export type SuscripcionBoletinEntrada = z.input<typeof suscripcionBoletinSchema>;

// Comprueba en compilación que los esquemas producen los modelos de types.ts.
type SinHoneypot<T> = Omit<T, "website">;
export type PeticionOracionSalida = SinHoneypot<z.output<typeof peticionOracionSchema>> &
  PeticionOracion;
export type MensajeContactoSalida = SinHoneypot<z.output<typeof mensajeContactoSchema>> &
  MensajeContacto;
export type SolicitudVoluntarioSalida = SinHoneypot<z.output<typeof solicitudVoluntarioSchema>> &
  SolicitudVoluntario;
export type SuscripcionBoletinSalida = SinHoneypot<z.output<typeof suscripcionBoletinSchema>> &
  SuscripcionBoletin;

/** Respuesta común de las Server Actions de formularios. */
export type ResultadoFormulario =
  { ok: true } | { ok: false; errores?: Record<string, string[] | undefined> };
