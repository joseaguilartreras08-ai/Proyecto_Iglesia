import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MensajeError } from "./Campo";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  etiqueta: ReactNode;
  error?: string;
};

export function Checkbox({ etiqueta, error, className, id, ...props }: CheckboxProps) {
  const generado = useId();
  const campoId = id ?? generado;
  const errorId = `${campoId}-error`;
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={campoId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn("mt-0.5 size-5 shrink-0 accent-lila-texto", className)}
          {...props}
        />
        <label htmlFor={campoId} className="text-sm text-gris-texto oscuro:text-blanco">
          {etiqueta}
        </label>
      </div>
      {error && <MensajeError id={errorId}>{error}</MensajeError>}
    </div>
  );
}
