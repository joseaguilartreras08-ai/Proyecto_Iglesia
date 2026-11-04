import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tonos = {
  blanco: "bg-blanco text-gris-texto",
  lila: "bg-lila-suave text-gris-texto",
  negro: "tema-oscuro bg-negro text-blanco",
  portada: "tema-oscuro fondo-portada text-blanco",
} as const;

type SectionProps = ComponentProps<"section"> & {
  tono?: keyof typeof tonos;
  compacta?: boolean;
};

export function Section({ tono = "blanco", compacta, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(tonos[tono], compacta ? "py-10 md:py-14" : "py-14 md:py-24", className)}
      {...props}
    />
  );
}
