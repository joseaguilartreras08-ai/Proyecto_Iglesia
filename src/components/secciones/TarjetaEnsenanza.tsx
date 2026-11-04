import { Headphones, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { fechaCorta } from "@/lib/formato";
import type { Ensenanza } from "@/lib/types";

export function TarjetaEnsenanza({
  ensenanza,
  predicador,
  temas,
}: {
  ensenanza: Ensenanza;
  predicador?: string;
  temas: string[];
}) {
  const esVideo = ensenanza.tipo === "video";
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-video">
        <Image
          src={ensenanza.miniatura.url}
          alt={ensenanza.miniatura.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <Badge tono="oro" className="absolute top-3 left-3">
          {esVideo ? (
            <Play aria-hidden className="size-3" />
          ) : (
            <Headphones aria-hidden className="size-3" />
          )}
          {esVideo ? "Video" : "Audio"}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-2xl font-semibold text-negro">
          <Link
            href={`/ensenanzas/${ensenanza.slug}`}
            className="group-hover:text-lila-texto after:absolute after:inset-0"
          >
            {ensenanza.titulo}
          </Link>
        </h3>
        <p className="text-sm">
          {predicador} · {fechaCorta(ensenanza.fecha)}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {temas.map((tema) => (
            <Badge key={tema}>{tema}</Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
