"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuPrincipal } from "@/lib/navegacion";
import { cn } from "@/lib/utils";

export function esRutaActiva(actual: string, href: string) {
  return href === "/" ? actual === "/" : actual === href || actual.startsWith(`${href}/`);
}

export function NavEscritorio() {
  const pathname = usePathname();
  return (
    <nav aria-label="Menú principal" className="hidden xl:block">
      <ul className="flex items-center gap-1">
        {menuPrincipal.map(({ href, etiqueta }) => {
          const activa = esRutaActiva(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={activa ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-amarillo",
                  activa ? "text-amarillo" : "text-blanco",
                )}
              >
                {etiqueta}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
