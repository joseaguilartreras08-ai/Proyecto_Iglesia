import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { FormularioBoletin } from "@/components/formularios/FormularioBoletin";
import {
  IconoFacebook,
  IconoInstagram,
  IconoTikTok,
  IconoWhatsApp,
  IconoYouTube,
} from "@/components/ui/IconosMarca";
import { Container } from "@/components/ui/Container";
import { BotonVerVideo } from "@/components/video/BotonVerVideo";
import { EspacioVideo } from "@/components/video/FloatingVideoPlayer";
import { getAhora, getSedes } from "@/lib/data";
import { urlConfigurada, whatsappHref } from "@/lib/enlaces";
import { hora12, nombreDia } from "@/lib/formato";
import { menuPrincipal, menuSecundario } from "@/lib/navegacion";
import { siteConfig } from "@/lib/site-config";

const redes: Array<{
  nombre: string;
  url: string;
  Icono: ComponentType<SVGProps<SVGSVGElement>>;
}> = [
  { nombre: "Facebook", url: siteConfig.redes.facebook, Icono: IconoFacebook },
  { nombre: "Instagram", url: siteConfig.redes.instagram, Icono: IconoInstagram },
  { nombre: "YouTube", url: siteConfig.redes.youtube, Icono: IconoYouTube },
  { nombre: "TikTok", url: siteConfig.redes.tiktok, Icono: IconoTikTok },
];

const clasesRed =
  "inline-flex size-11 items-center justify-center rounded-full border border-oro/40";

function TituloColumna({ children }: { children: string }) {
  return <h2 className="mb-4 font-titulos text-xl font-semibold text-oro">{children}</h2>;
}

export async function Footer() {
  const [sedes, ahora] = await Promise.all([getSedes(), getAhora()]);
  const anio = new Date(ahora).getFullYear();
  const whatsapp = whatsappHref(siteConfig.contacto.whatsapp, siteConfig.contacto.mensajeWhatsapp);

  return (
    <footer className="tema-oscuro border-t border-oro/30 bg-negro text-blanco print:hidden">
      <Container className="grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <Image
            src="/brand/logo-oscuro.svg"
            alt={`Logo de ${siteConfig.nombreCorto}`}
            width={200}
            height={150}
            className="h-auto w-44"
          />
          <p className="mt-4 text-sm">{siteConfig.nombreCompleto}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {redes.map(({ nombre, url, Icono }) => (
              <li key={nombre}>
                {urlConfigurada(url) ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={nombre}
                    className={`${clasesRed} text-oro hover:text-amarillo`}
                  >
                    <Icono className="size-5" />
                  </a>
                ) : (
                  <span title={`${nombre}: enlace pendiente`} className={`${clasesRed} text-oro`}>
                    <Icono className="size-5" />
                    <span className="sr-only">{nombre}: enlace pendiente</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm">
            {whatsapp ? (
              <a href={whatsapp} className="enlace inline-flex items-center gap-2">
                <IconoWhatsApp className="size-4" /> Escríbenos por WhatsApp
              </a>
            ) : (
              <span className="inline-flex items-center gap-2">
                <IconoWhatsApp className="size-4" /> {siteConfig.contacto.whatsapp}
              </span>
            )}
          </p>
        </div>

        <div>
          <TituloColumna>Sedes y horarios</TituloColumna>
          <ul className="space-y-5 text-sm">
            {sedes.map((sede) => (
              <li key={sede.id}>
                <p className="font-semibold text-blanco">{sede.nombre}</p>
                <p>
                  {sede.direccion}, {sede.ciudad}
                </p>
                <ul className="mt-1">
                  {sede.horarios.map((h) => (
                    <li key={`${h.dia}-${h.hora}`}>
                      {nombreDia(h.dia)}, {hora12(h.hora)}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Enlaces rápidos">
          <TituloColumna>Enlaces rápidos</TituloColumna>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm xl:grid-cols-1">
            {[...menuPrincipal, ...menuSecundario].map(({ href, etiqueta }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1 hover:text-amarillo">
                  {etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <TituloColumna>Boletín</TituloColumna>
          <p className="mb-4 text-sm">Recibe por correo enseñanzas, noticias y eventos.</p>
          <FormularioBoletin />
        </div>
      </Container>

      <div className="border-t border-oro/20">
        <Container className="flex flex-col items-start justify-between gap-3 py-6 pb-24 text-sm md:flex-row md:items-center md:pb-6">
          <p>
            © {anio} {siteConfig.nombreCorto}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <BotonVerVideo />
            <Link href="/politica-de-datos" className="enlace">
              Política de datos
            </Link>
          </div>
        </Container>
      </div>
      <EspacioVideo />
    </footer>
  );
}
