/**
 * Modelos de docs/MODELOS_DE_DATOS.md. Más adelante serán las collections de
 * Payload CMS: mantén estables los nombres de los campos.
 */
export type ID = string;

export interface Imagen {
  url: string; // ruta local o URL del CMS
  alt: string; // obligatorio (RNF-04)
  width: number;
  height: number;
}

export interface VideoSource {
  mp4_1080?: string;
  mp4_720: string; // versión ligera, obligatoria (RM-02, RM-04)
  webm?: string;
  vertical_9x16?: string;
  poster: string; // RF-05
  subtitulos?: string; // .vtt (RNF-04)
}

export interface Horario {
  dia: "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado" | "domingo";
  hora: string; // "10:00"
  nombre: string; // "Servicio dominical"
}

export interface Sede {
  id: ID;
  slug: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  lat: number;
  lng: number;
  whatsapp?: string; // formato internacional sin "+", ej. 57300...
  telefono?: string;
  horarios: Horario[];
  imagen?: Imagen;
}

export interface Pastor {
  id: ID;
  nombre: string;
  cargo: string;
  resena: string;
  foto: Imagen;
}

export interface Evento {
  id: ID;
  slug: string;
  titulo: string;
  resumen: string;
  descripcion: string; // rich text simple (markdown) por ahora
  inicio: string; // ISO 8601 con zona America/Bogota
  fin?: string;
  sedeId?: ID;
  lugarTexto?: string; // si no es en una sede
  imagen: Imagen;
  destacado?: boolean;
}

export interface Predicador {
  id: ID;
  nombre: string;
  slug: string;
}

export interface Tema {
  id: ID;
  nombre: string;
  slug: string;
}

export interface Ensenanza {
  id: ID;
  slug: string;
  titulo: string;
  fecha: string;
  predicadorId: ID;
  temaIds: ID[];
  tipo: "video" | "audio";
  youtubeId?: string;
  audioUrl?: string; // Spotify u otro
  pasaje?: string; // "Hechos 2:1-4"
  descripcion?: string;
  miniatura: Imagen;
}

export interface Noticia {
  id: ID;
  slug: string;
  titulo: string;
  fecha: string;
  resumen: string;
  contenido: string;
  imagen: Imagen;
}

export interface Testimonio {
  id: ID;
  nombre: string;
  texto: string;
  foto?: Imagen;
}

export interface FotoGaleria {
  id: ID;
  imagen: Imagen;
  album?: string;
  fecha?: string;
}

export interface Libro {
  id: ID;
  slug: string;
  titulo: string;
  autor: string;
  resumen: string;
  imagen: Imagen; // portada
  enlace?: string; // URL de la tienda en línea
}

export interface EquipoVoluntariado {
  id: ID;
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  imagen?: Imagen; // foto del uniforme del equipo
}

// Formularios (envíos). Esquemas zod equivalentes en src/lib/schemas/
export interface PeticionOracion {
  nombre?: string; // opcional: puede ser anónima
  email?: string;
  telefono?: string;
  peticion: string;
  confidencial: boolean; // solo la ve el equipo pastoral (RNF-06)
  autorizaDatos: true; // Ley 1581
}

export interface MensajeContacto {
  nombre: string;
  email: string;
  telefono?: string;
  asunto: string;
  mensaje: string;
  autorizaDatos: true;
}

export interface SolicitudVoluntario {
  nombre: string;
  email: string;
  telefono: string;
  equipoId: ID;
  mensaje?: string;
  autorizaDatos: true;
}

export interface SuscripcionBoletin {
  email: string;
  autorizaDatos: true;
}
