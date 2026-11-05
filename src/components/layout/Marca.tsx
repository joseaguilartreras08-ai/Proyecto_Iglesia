import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Emblema y nombre del header. Solo se usa sobre fondo negro. */
export function Marca({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${siteConfig.nombreCorto}, ir al inicio`}
      className="flex min-w-0 items-center gap-2.5 text-oro hover:text-amarillo"
    >
      <Image
        src="/brand/emblema-dorado.webp"
        alt=""
        width={40}
        height={40}
        preload
        className="size-9 shrink-0 sm:size-10"
      />
      <span className="truncate font-titulos text-lg font-semibold sm:hidden">
        {siteConfig.nombrePantallaPequena}
      </span>
      <span className="hidden truncate font-titulos text-xl font-semibold sm:inline">
        {siteConfig.nombreCorto}
      </span>
    </Link>
  );
}
