import { Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { googleMapsHref, tieneCoordenadas, wazeHref } from "@/lib/enlaces";

/** Enlaces a Google Maps y Waze (RF-12). Desactivados hasta tener coordenadas reales. */
export function BotonesComoLlegar({ lat, lng }: { lat: number; lng: number }) {
  if (!tieneCoordenadas({ lat, lng })) {
    return (
      <div className="flex flex-wrap gap-2">
        <Button variante="secundario" disabled title="Falta la dirección de la sede">
          <Navigation aria-hidden className="size-4" />
          Abrir en Google Maps
        </Button>
        <Button variante="fantasma" disabled title="Falta la dirección de la sede">
          <Navigation aria-hidden className="size-4" />
          Abrir en Waze
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Button href={googleMapsHref({ lat, lng })} externo variante="secundario">
        <Navigation aria-hidden className="size-4" />
        Abrir en Google Maps
      </Button>
      <Button href={wazeHref({ lat, lng })} externo variante="fantasma">
        <Navigation aria-hidden className="size-4" />
        Abrir en Waze
      </Button>
    </div>
  );
}
