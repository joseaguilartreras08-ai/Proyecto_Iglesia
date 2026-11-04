import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-tarjeta border border-lila-suave bg-blanco shadow-calida oscuro:border-oro/30 oscuro:bg-negro-suave",
        className,
      )}
      {...props}
    />
  );
}
