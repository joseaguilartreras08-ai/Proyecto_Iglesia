/**
 * Único archivo que define las fuentes del sitio (punto abierto n.º 2).
 * Cuando se confirme la tipografía del logo, cámbiala aquí: los componentes
 * solo usan las utilidades `font-titulos` y `font-texto`.
 */
import { Cormorant_Garamond, Inter } from "next/font/google";

export const fuenteTitulos = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-titulos-src",
});

export const fuenteTexto = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-texto-src",
});
