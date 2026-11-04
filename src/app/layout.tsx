import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fuenteTexto, fuenteTitulos } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "C.I.L.M. Hechos", template: "%s | C.I.L.M. Hechos" },
  description: "Centro Internacional de Liberación y Milagros Casa Hechos",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={`${fuenteTitulos.variable} ${fuenteTexto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
