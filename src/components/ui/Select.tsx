import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Campo, clasesControl, describedBy } from "./Campo";

type SelectProps = ComponentProps<"select"> & {
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
};

export function Select({
  etiqueta,
  error,
  ayuda,
  opcional,
  className,
  id,
  children,
  ...props
}: SelectProps) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} etiqueta={etiqueta} error={error} ayuda={ayuda} opcional={opcional}>
      <select
        id={campoId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={cn(clasesControl, className)}
        {...props}
      >
        {children}
      </select>
    </Campo>
  );
}
