import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { FloatingVideoPlayer } from "@/components/video/FloatingVideoPlayer";
import { VideoPlayerProvider } from "@/components/video/VideoPlayerProvider";
import { fuenteTexto, fuenteTitulos } from "@/lib/fonts";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.nombreCorto, template: `%s | ${siteConfig.nombreCorto}` },
  description: siteConfig.descripcion,
  openGraph: {
    title: siteConfig.nombreCorto,
    description: siteConfig.descripcion,
    siteName: siteConfig.nombreCorto,
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={`${fuenteTitulos.variable} ${fuenteTexto.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <VideoPlayerProvider>
          <a
            href="#contenido"
            className="sr-only z-50 rounded-boton bg-ambar px-5 py-3 font-semibold text-negro focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Saltar al contenido
          </a>
          <Header />
          <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          {/* Fuera de {children}: React no lo desmonta al cambiar de ruta (RF-06). */}
          <FloatingVideoPlayer />
        </VideoPlayerProvider>
      </body>
    </html>
  );
}
