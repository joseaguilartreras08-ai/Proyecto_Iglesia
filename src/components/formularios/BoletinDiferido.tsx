"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const FormularioBoletin = dynamic(
  () => import("./FormularioBoletin").then((m) => m.FormularioBoletin),
  { ssr: false },
);

/**
 * El boletín está en el pie de todas las páginas. Para no cargar react-hook-form y zod
 * en cada visita (RNF-01), el formulario se descarga cuando se acerca a la pantalla.
 * La altura reservada evita que la página salte al aparecer.
 */
export function BoletinDiferido() {
  const contenedor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = contenedor.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={contenedor} className="min-h-64">
      {visible && <FormularioBoletin />}
    </div>
  );
}
