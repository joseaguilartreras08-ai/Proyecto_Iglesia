import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tamanos = {
  1: "text-4xl sm:text-5xl lg:text-6xl",
  2: "text-3xl sm:text-4xl lg:text-5xl",
  3: "text-2xl sm:text-3xl",
  4: "text-xl sm:text-2xl",
} as const;

type HeadingProps = {
  nivel?: keyof typeof tamanos;
  /** Permite separar el nivel semántico (h2) del tamaño visual. */
  como?: keyof typeof tamanos;
  antetitulo?: string;
  centrado?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Heading({
  nivel = 2,
  como,
  antetitulo,
  centrado,
  id,
  className,
  children,
}: HeadingProps) {
  const Etiqueta = `h${nivel}` as const;
  return (
    <div className={cn(centrado && "text-center")}>
      {antetitulo && (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-oro-texto uppercase oscuro:text-oro">
          {antetitulo}
        </p>
      )}
      <Etiqueta
        id={id}
        className={cn(
          "font-titulos font-semibold text-negro oscuro:text-oro",
          tamanos[como ?? nivel],
          className,
        )}
      >
        {children}
      </Etiqueta>
      <span
        aria-hidden
        className={cn("mt-4 block h-0.5 w-14 rounded-full bg-oro", centrado && "mx-auto")}
      />
    </div>
  );
}
