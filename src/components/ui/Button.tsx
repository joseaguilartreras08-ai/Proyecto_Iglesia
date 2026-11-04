import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variantes = {
  primario: "bg-ambar text-negro hover:bg-amarillo",
  secundario: "bg-lila text-blanco hover:bg-lila-texto",
  fantasma:
    "border border-current bg-transparent text-lila-texto hover:bg-lila-suave oscuro:text-blanco oscuro:hover:bg-negro-suave oscuro:hover:text-amarillo",
  "en-vivo": "bg-ambar text-negro hover:bg-amarillo font-bold tracking-wide",
} as const;

const tamanos = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-6 text-sm sm:text-base",
  lg: "min-h-13 px-8 text-base",
} as const;

export type ButtonVariant = keyof typeof variantes;

type BaseProps = {
  variante?: ButtonVariant;
  tamano?: keyof typeof tamanos;
  className?: string;
  children: ReactNode;
};

type ComoEnlace = BaseProps & { href: string; externo?: boolean; "aria-label"?: string };
type ComoBoton = BaseProps & Omit<ComponentProps<"button">, "children" | "className">;

function PuntoEnVivo() {
  return (
    <span aria-hidden className="relative flex size-2.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-rojo-en-vivo opacity-75 motion-reduce:animate-none" />
      <span className="relative inline-flex size-2.5 rounded-full bg-rojo-en-vivo" />
    </span>
  );
}

function clasesBoton({ variante = "primario", tamano = "md", className }: BaseProps) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-boton text-center font-semibold transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variantes[variante],
    tamanos[tamano],
    className,
  );
}

function esEnlace(props: ComoEnlace | ComoBoton): props is ComoEnlace {
  return "href" in props && typeof props.href === "string";
}

export function Button(props: ComoEnlace | ComoBoton) {
  const contenido = (
    <>
      {props.variante === "en-vivo" && <PuntoEnVivo />}
      {props.children}
    </>
  );

  if (esEnlace(props)) {
    const { href, externo, "aria-label": ariaLabel } = props;
    if (externo) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={clasesBoton(props)}
        >
          {contenido}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className={clasesBoton(props)}>
        {contenido}
      </Link>
    );
  }

  const { variante, tamano, className, children, ...resto } = props;
  return (
    <button
      type="button"
      {...resto}
      className={clasesBoton({ variante, tamano, className, children })}
    >
      {contenido}
    </button>
  );
}
