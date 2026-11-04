import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

/** Clases compartidas por Input, Textarea y Select. */
export const clasesControl =
  "w-full rounded-lg border border-gris-texto/50 bg-blanco px-4 py-3 text-base text-negro placeholder:text-gris-texto/80 aria-invalid:border-2 aria-invalid:border-bronce-texto";

type CampoProps = {
  id: string;
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
  children: ReactNode;
};

/** Ids para enlazar el control con su ayuda y su error mediante aria-describedby. */
export function describedBy(id: string, error?: string, ayuda?: string) {
  const ids = [ayuda && `${id}-ayuda`, error && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function MensajeError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-bronce-texto oscuro:text-ambar"
    >
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function Campo({ id, etiqueta, error, ayuda, opcional, children }: CampoProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-negro oscuro:text-blanco"
      >
        {etiqueta}
        {opcional && <span className="font-normal"> (opcional)</span>}
      </label>
      {children}
      {ayuda && (
        <p id={`${id}-ayuda`} className="mt-1.5 text-sm oscuro:text-blanco">
          {ayuda}
        </p>
      )}
      {error && <MensajeError id={`${id}-error`}>{error}</MensajeError>}
    </div>
  );
}
