import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Campo, clasesControl, describedBy } from "./Campo";

type TextareaProps = ComponentProps<"textarea"> & {
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
};

export function Textarea({
  etiqueta,
  error,
  ayuda,
  opcional,
  className,
  id,
  rows = 5,
  ...props
}: TextareaProps) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} opcional={opcional}>
      <textarea
        id={campoId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={cn(clasesControl, className)}
        {...props}
      />
    </Campo>
  );
}
