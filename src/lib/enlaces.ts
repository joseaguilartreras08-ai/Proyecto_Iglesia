import { esMarcador } from "@/lib/utils";

/** Devuelve el enlace de WhatsApp, o null si el número sigue siendo un marcador. */
export function whatsappHref(numero: string | undefined, mensaje?: string): string | null {
  if (!numero || !/^\d{8,15}$/.test(numero)) return null;
  const texto = mensaje ? `?text=${encodeURIComponent(mensaje)}` : "";
  return `https://wa.me/${numero}${texto}`;
}

export function compartirWhatsappHref(texto: string): string {
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}

/** Las sedes de ejemplo tienen 0,0: sin coordenadas reales no se enlaza ningún mapa. */
export function tieneCoordenadas(lugar: { lat: number; lng: number }): boolean {
  return lugar.lat !== 0 || lugar.lng !== 0;
}

export function googleMapsHref({ lat, lng }: { lat: number; lng: number }): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function wazeHref({ lat, lng }: { lat: number; lng: number }): string {
  return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
}

export function googleMapsEmbedSrc({ lat, lng }: { lat: number; lng: number }): string {
  return `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
}

/** Una URL configurada solo se enlaza si ya no es un marcador. */
export function urlConfigurada(url: string | undefined): url is string {
  return !esMarcador(url);
}
