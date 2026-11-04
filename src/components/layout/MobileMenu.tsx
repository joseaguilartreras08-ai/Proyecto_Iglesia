"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { menuPrincipal, menuSecundario } from "@/lib/navegacion";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Marca } from "./Marca";
import { esRutaActiva } from "./NavEscritorio";

/**
 * Menú móvil a pantalla completa sobre fondo negro. Usa <dialog> nativo: atrapa el
 * foco, cierra con Esc y devuelve el foco al botón de abrir.
 */
export function MobileMenu() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const cerrar = () => dialogo.current?.close();

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => dialogo.current?.showModal()}
        aria-label="Abrir menú"
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-md text-blanco hover:text-amarillo"
      >
        <Menu aria-hidden className="size-6" />
      </button>

      <dialog
        ref={dialogo}
        aria-label="Menú principal"
        className="tema-oscuro fondo-portada m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto text-blanco"
      >
        <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
          <Marca onNavigate={cerrar} />
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar menú"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-blanco hover:text-amarillo"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <nav aria-label="Menú móvil" className="px-4 pt-4 pb-10 sm:px-6">
          {siteConfig.modulos.enVivo && (
            <div onClick={cerrar}>
              <Button href="/en-vivo" variante="en-vivo" tamano="lg" className="w-full">
                EN VIVO
              </Button>
            </div>
          )}
          <ul className="mt-6">
            {menuPrincipal.map(({ href, etiqueta }) => {
              const activa = esRutaActiva(pathname, href);
              return (
                <li key={href} className="border-b border-oro/25">
                  <Link
                    href={href}
                    onClick={cerrar}
                    aria-current={activa ? "page" : undefined}
                    className={cn(
                      "block py-3 font-titulos text-2xl font-semibold hover:text-amarillo",
                      activa ? "text-amarillo" : "text-blanco",
                    )}
                  >
                    {etiqueta}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 space-y-1">
            {menuSecundario.map(({ href, etiqueta }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={cerrar}
                  className="block py-2 text-base text-oro hover:text-amarillo"
                >
                  {etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
