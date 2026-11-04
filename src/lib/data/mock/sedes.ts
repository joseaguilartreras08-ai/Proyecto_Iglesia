import type { Sede } from "@/lib/types";

/**
 * Datos de ejemplo. Las coordenadas 0,0 indican que faltan las reales: la interfaz
 * desactiva los mapas hasta tenerlas.
 */
export const sedesMock: Sede[] = [
  {
    id: "sede-principal",
    slug: "sede-principal",
    nombre: "[Nombre sede principal]",
    direccion: "[Dirección sede principal]",
    ciudad: "[Ciudad]",
    lat: 0,
    lng: 0,
    whatsapp: "[WhatsApp sede principal]",
    telefono: "[Teléfono sede principal]",
    horarios: [
      { dia: "domingo", hora: "09:00", nombre: "[Servicio de ejemplo 1]" },
      { dia: "domingo", hora: "11:00", nombre: "[Servicio de ejemplo 2]" },
      { dia: "miercoles", hora: "19:00", nombre: "[Reunión entre semana de ejemplo]" },
    ],
  },
  {
    id: "sede-2",
    slug: "sede-2",
    nombre: "[Nombre sede 2]",
    direccion: "[Dirección sede 2]",
    ciudad: "[Ciudad]",
    lat: 0,
    lng: 0,
    whatsapp: "[WhatsApp sede 2]",
    telefono: "[Teléfono sede 2]",
    horarios: [
      { dia: "domingo", hora: "10:00", nombre: "[Servicio de ejemplo]" },
      { dia: "viernes", hora: "19:00", nombre: "[Reunión entre semana de ejemplo]" },
    ],
  },
];
