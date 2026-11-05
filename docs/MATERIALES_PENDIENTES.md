# Materiales que debe entregar la iglesia

Mientras no lleguen, el sitio usa marcadores. Claude Code agrega aquí cada marcador nuevo que cree.

## Marca
- [x] Logo dorado sobre morado, recibido en PNG de 1066×1280 px (`docs/marca/logo-morado-original.png`). Ya está en la portada, el header, el footer, la página 404, el favicon y la imagen para compartir.
- [ ] Logo en **SVG** (versión para fondo oscuro y para fondo claro): el PNG se ve poco nítido en tamaños pequeños como el del header y no sirve sobre fondos claros
- [ ] Nombre de la tipografía del logo, o el archivo de la fuente con su licencia (punto abierto n.º 2)
- [ ] Confirmar los códigos oficiales del morado y del lila (punto abierto n.º 3). Se usó `#30016B`, medido en el fondo del logo, como `morado`; el token `lila` (`#5C5FD9`) no se cambió.
- [ ] Decisión: "C.I.L.M. Hechos" o el nombre completo en pantallas pequeñas (punto abierto n.º 1)

## Video de bienvenida (RM-01 a RM-08)
Coloca los archivos en `public/video/` con estos nombres:

| Archivo | Especificación |
|---|---|
| `hero-1080.mp4` | 1920×1080, H.264, 15 a 30 s, 5 a 10 MB |
| `hero-720.mp4` | 1280×720, H.264, <4 MB (la usa la ventana flotante) |
| `hero.webm` | VP9, 720p |
| `hero-vertical.mp4` | 1080×1920 (opcional) |
| `hero-poster.webp` | 1280×720, con logo y mensaje principal, <150 KB |
| `hero.vtt` | Subtítulos en español |

Comandos de referencia (FFmpeg) a partir del video editado `master.mov`:
```bash
ffmpeg -i master.mov -vf scale=1920:-2 -c:v libx264 -preset slow -crf 26 -movflags +faststart -an hero-1080.mp4
ffmpeg -i master.mov -vf scale=1280:-2 -c:v libx264 -preset slow -crf 28 -movflags +faststart -an hero-720.mp4
ffmpeg -i master.mov -vf scale=1280:-2 -c:v libvpx-vp9 -crf 36 -b:v 0 -an hero.webm
ffmpeg -ss 2 -i master.mov -frames:v 1 -vf scale=1280:-2 hero-poster.webp
```
Si el video tiene audio y se va a poder activar, quita el `-an` y agrega `-c:a aac -b:a 96k`. Si el archivo supera el peso objetivo, sube el `-crf` de 2 en 2.

## Contenido
- [ ] Mensaje principal de bienvenida y subtítulo de la portada
- [ ] Visión, misión, historia y valores
- [ ] Pastores: nombre, cargo, reseña corta y foto vertical en alta calidad
- [ ] Sedes: nombre, dirección exacta, coordenadas o enlace de Google Maps, horarios, WhatsApp
- [ ] Teléfono, correo y WhatsApp general
- [ ] Redes sociales (URLs)
- [ ] Canal de YouTube y plataforma de transmisión en vivo
- [ ] Cuentas para ofrendas y versículo, o enlace al medio de pago
- [ ] Equipos de voluntariado con su descripción
- [ ] Primeros eventos, enseñanzas, fotos y testimonios (con autorización de las personas que aparecen)
- [ ] Texto de la política de tratamiento de datos (revisado por quien corresponda)

## Fotografías
- Mínimo 2000 px en el lado mayor, sin filtros ajenos a la paleta y con el mismo tratamiento de luz.
- Se suben en JPG de alta calidad; el sitio las convierte a WebP automáticamente.

## Marcadores que hoy están en el sitio
Todo lo que aparece entre corchetes en pantalla está pendiente. Se cambia aquí:

| Marcador | Dónde se cambia |
|---|---|
| `[Mensaje principal de bienvenida]`, `[Subtítulo de la portada]` | `src/lib/site-config.ts` (`bienvenida`) |
| `[Teléfono WhatsApp]`, `[Teléfono]`, `[Correo de contacto]` | `src/lib/site-config.ts` (`contacto`) |
| `[URL Facebook]`, `[URL Instagram]`, `[URL YouTube]`, `[URL TikTok]` | `src/lib/site-config.ts` (`redes`) |
| `[Versículo por definir]`, `[Banco]`, `[Tipo de cuenta]`, `[Número de cuenta]`, `[Titular]`, `[Enlace al medio de pago]` | `src/lib/site-config.ts` (`ofrendas`) |
| `[Plataforma de transmisión]`, ID del último servicio grabado | `src/lib/site-config.ts` (`enVivo`) |
| Nombres, direcciones, ciudades, coordenadas (hoy 0,0), teléfonos, WhatsApp y horarios de las sedes | `src/lib/data/mock/sedes.ts` |
| `[Nombre del pastor]`, `[Cargo]`, reseña y foto | `src/lib/data/mock/pastores.ts` |
| Eventos de ejemplo | `src/lib/data/mock/eventos.ts` |
| Mensajes, `[Predicador]`, `[Tema]`, `[Pasaje bíblico]` e ID de YouTube | `src/lib/data/mock/ensenanzas.ts` |
| Noticias, testimonios, fotos y `[Equipo de servicio]` | `src/lib/data/mock/contenido.ts` |
| `[Visión]`, `[Misión]`, historia (`[Año]`) y `[Valor]` | `src/app/(sitio)/quienes-somos/page.tsx` |
| `[Dirección del responsable]`, `[NIT]`, finalidades, procedimiento y vigencia | `src/app/(sitio)/politica-de-datos/page.tsx` |

## Recursos provisionales que hay que reemplazar
No son material oficial. Los genera `scripts/generar-placeholders.mjs`. El logo, el favicon y la imagen para compartir sí salen del logo entregado: los genera `scripts/procesar-marca.mjs` a partir de `docs/marca/`.

- [ ] `public/video/*`: video de ejemplo de 15 s, póster y subtítulos, marcados como "VIDEO DE EJEMPLO". Todavía muestran el emblema provisional, no el logo real.
- [ ] `public/placeholders/*`: fotos de eventos, mensajes, noticias, galería y pastores

## Textos redactados por el equipo de desarrollo, para aprobar
No son datos de la iglesia, pero hablan en su nombre. Conviene que los revise alguien del equipo:

- [ ] Bloque "¿Eres nuevo?" de la portada: dice que alguien recibe al visitante y que al final del servicio hay acompañamiento (`src/components/secciones/portada.tsx`)
- [ ] Bloque "Siguiente paso" de oración, incluidos los mensajes prellenados de WhatsApp (`src/app/(sitio)/oracion/page.tsx`)
- [ ] Mensajes de confirmación de los formularios (`src/components/formularios/`)
- [ ] Descripción general del sitio para buscadores (`src/lib/site-config.ts`, `descripcion`)

## Decisiones técnicas pendientes
- [ ] Dominio definitivo: se define con la variable `NEXT_PUBLIC_SITE_URL` al publicar. Sin ella, el sitemap, el JSON-LD y los enlaces para compartir apuntan a `localhost`.
- [ ] Color exacto del punto de "EN VIVO": `DESIGN_TOKENS.css` pide un punto rojo pero la paleta no trae rojo, así que se agregó el token `rojo-en-vivo` (#C8102E), solo para ese punto.
