import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Campo, clasesControl, describedBy } from "./Campo";

type InputProps = ComponentProps<"input"> & {
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
};

export function Input({ etiqueta, error, ayuda, opcional, className, id, ...props }: InputProps) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} opcional={opcional}>
      <input
        id={campoId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={cn(clasesControl, className)}
        {...props}
      />
    </Campo>
  );
}
