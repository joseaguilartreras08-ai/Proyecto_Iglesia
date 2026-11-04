import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tonos = {
  lila: "bg-lila-suave text-lila-texto",
  oro: "bg-negro text-oro",
  marcador: "border border-dashed border-bronce-texto bg-blanco text-bronce-texto",
} as const;

type BadgeProps = ComponentProps<"span"> & { tono?: keyof typeof tonos };

export function Badge({ tono = "lila", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-boton px-3 py-1 text-xs font-semibold",
        tonos[tono],
        className,
      )}
      {...props}
    />
  );
}
