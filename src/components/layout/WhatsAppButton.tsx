import Link from "next/link";
import { IconoWhatsApp } from "@/components/ui/IconosMarca";
import { whatsappHref } from "@/lib/enlaces";
import { siteConfig } from "@/lib/site-config";

const clases =
  "tema-oscuro fixed bottom-4 left-4 z-30 inline-flex size-14 items-center justify-center rounded-full border border-oro/60 bg-negro text-oro shadow-video transition-colors hover:text-amarillo md:bottom-6 md:left-6 print:hidden";

/** Abajo a la izquierda. Mientras falte el número real, lleva a la página de contacto. */
export function WhatsAppButton() {
  const href = whatsappHref(siteConfig.contacto.whatsapp, siteConfig.contacto.mensajeWhatsapp);
  if (!href) {
    return (
      <Link href="/contacto" aria-label="Contáctanos" className={clases}>
        <IconoWhatsApp className="size-7" />
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={clases}
    >
      <IconoWhatsApp className="size-7" />
    </a>
  );
}
