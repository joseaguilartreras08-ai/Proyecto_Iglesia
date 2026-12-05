# Materiales que debe entregar la iglesia

Mientras no lleguen, el sitio usa marcadores. Claude Code agrega aquí cada marcador nuevo que cree.

## Marca
- [x] Logo dorado sobre morado, recibido en PNG de 1066×1280 px (`docs/marca/logo-morado-original.png`). Ya está en la portada, el header, el footer, la página 404, el favicon y la imagen para compartir.
- [ ] Logo en **SVG** (versión para fondo oscuro y para fondo claro): el PNG se ve poco nítido en tamaños pequeños como el del header y no sirve sobre fondos claros
- [ ] Nombre de la tipografía del logo, o el archivo de la fuente con su licencia (punto abierto n.º 2)
- [x] Confirmar los códigos oficiales del morado y del lila (punto abierto n.º 3). Resuelto con los manuales: `morado` = `#450156` (morado institucional, manual Hechos p. 2) y `lila` = `#8E44AD` (morado claro oficial). El manual de Mujeres Corona trae `#4A0A73` para el morado; se usa `#450156` porque dos manuales de Hechos coinciden. Ver `docs/DESIGN_TOKENS.css`.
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
- [ ] Cuentas para ofrendas y versículo, o enlace al medio de pago (la página ya muestra el arte `versiculo-isaias.webp` del manual; falta el texto del versículo y las cuentas)
- [x] Equipos de voluntariado con su descripción. Los 9 equipos reales (Servidores, Intercesores, Multimedia, Maestras, Consolidaciones, Evangelismo, Grupo Élite, Danza Mujer y Danza Hombre) salen del manual C.I.L.M. Hechos p. 16–24, con su uniforme. Las descripciones las redactó el equipo de desarrollo y están en `src/lib/data/mock/contenido.ts`; conviene que las revise alguien del equipo.
- [ ] Primeros eventos, enseñanzas, fotos y testimonios (con autorización de las personas que aparecen). Ya entran Mujeres Corona y AVIVA 2027 con sus artes; **faltan las fechas reales** (hoy se calculan como ejemplo en `src/lib/data/mock/eventos.ts`)
- [ ] **Libros del apóstol**: títulos, portadas reales, precios y enlace de la tienda en línea (están publicados en una tienda de Brasil tipo Amazon; falta recuperar la URL). La página `/libros` muestra 3 libros de ejemplo con portadas SVG pendientes
- [ ] Texto de la política de tratamiento de datos (revisado por quien corresponda)

## Fotografías
- Mínimo 2000 px en el lado mayor, sin filtros ajenos a la paleta y con el mismo tratamiento de luz.
- Se suben en JPG de alta calidad; el sitio las convierte a WebP automáticamente.

## Materiales ya integrados de los manuales (2026-12)
De `manual de marca iglesia hechos (1).pdf`, `Marca iglesia Hechos CILM.pdf` y `Manual_de_marca_Mujeres_Corona.pdf`:

- **Paleta oficial aplicada** en `src/app/globals.css` y `docs/DESIGN_TOKENS.css`: morado `#450156`, dorado oscuro `#B8860B`, dorado claro `#FFD95A`, ámbar `#F2C230`, amarillo `#FFE680`, gris oscuro `#424242`, gris neutro `#F0F0F0` y la complementaria (fucsia, petróleo, naranja). Contraste WCAG medido y documentado en la tabla de `DESIGN_TOKENS.css`.
- **21 imágenes** extraídas de los PDF a `public/` (logos sobre negro/morado/blanco, banners, uniformes y artes). Todas son material oficial provisional: reemplazar por fotografía real cuando llegue.
- **Eventos reales**: Mujeres Corona (destacado) y AVIVA 2027 en `src/lib/data/mock/eventos.ts`, con sus artes; el banner "Eventos institucionales" encabeza `/eventos`.
- **9 equipos de voluntariado** con uniforme en `src/lib/data/mock/contenido.ts` y `/voluntariado`.
- **Galería** con 12 fotos reales (uniformes, camisetas, identidad) en `src/lib/data/mock/contenido.ts`.
- **Artes en sus páginas**: promesa en la portada (`BannerPromesa`), versículo en `/ofrendas`, identidad en `/quienes-somos`.

## Marcadores que hoy están en el sitio
Todo lo que aparece entre corchetes en pantalla está pendiente. Se cambia aquí:

| Marcador | Dónde se cambia |
|---|---|
| `[Mensaje principal de bienvenida]`, `[Subtítulo de la portada]` | `src/lib/site-config.ts` (`bienvenida`) |
| `[Teléfono WhatsApp]`, `[Teléfono]`, `[Correo de contacto]` | `src/lib/site-config.ts` (`contacto`) |
| `[URL Facebook]`, `[URL Instagram]`, `[URL YouTube]`, `[URL TikTok]` | `src/lib/site-config.ts` (`redes`) |
| `[Versículo por definir]`, `[Banco]`, `[Tipo de cuenta]`, `[Número de cuenta]`, `[Titular]`, `[URL de PayPal]`, `[URL de la pasarela]` | `src/lib/site-config.ts` (`ofrendas`) |
| `[Plataforma de transmisión]`, ID del último servicio grabado | `src/lib/site-config.ts` (`enVivo`) |
| Nombres, direcciones, ciudades, coordenadas (hoy 0,0), teléfonos, WhatsApp y horarios de las sedes | `src/lib/data/mock/sedes.ts` |
| `[Nombre del pastor]`, `[Cargo]`, reseña y foto | `src/lib/data/mock/pastores.ts` |
| Eventos: fechas y textos de Mujeres Corona y AVIVA 2027 (los arte y las descripciones ya están) | `src/lib/data/mock/eventos.ts` |
| Mensajes, `[Predicador]`, `[Tema]`, `[Pasaje bíblico]` e ID de YouTube | `src/lib/data/mock/ensenanzas.ts` |
| Noticias, testimonios y fotos de la vida de la iglesia (la galería hoy muestra arte del manual) | `src/lib/data/mock/contenido.ts` |
| `[Título del libro]`, `[Nombre del apóstol]`, resumen y enlace de la tienda | `src/lib/data/mock/libros.ts` |
| `[Visión]`, `[Misión]`, historia (`[Año]`) y `[Valor]` | `src/app/(sitio)/quienes-somos/page.tsx` |
| `[Dirección del responsable]`, `[NIT]`, finalidades, procedimiento y vigencia | `src/app/(sitio)/politica-de-datos/page.tsx` |

## Recursos provisionales que hay que reemplazar
No son material oficial. Los genera `scripts/generar-placeholders.mjs`. El logo, el favicon y la imagen para compartir sí salen del logo entregado: los genera `scripts/procesar-marca.mjs` a partir de `docs/marca/`.

- [ ] `public/video/*`: video de ejemplo de 15 s, póster y subtítulos, marcados como "VIDEO DE EJEMPLO". Todavía muestran el emblema provisional, no el logo real.
- [ ] `public/placeholders/*`: fotos de mensajes, noticias y pastores (eventos y galería ya usan arte real del manual; siguen los SVG `evento-1.svg` y `evento-2.svg` de los dos eventos de ejemplo)

## Textos redactados por el equipo de desarrollo, para aprobar
No son datos de la iglesia, pero hablan en su nombre. Conviene que los revise alguien del equipo:

- [ ] Bloque "¿Eres nuevo?" de la portada: dice que alguien recibe al visitante y que al final del servicio hay acompañamiento (`src/components/secciones/portada.tsx`)
- [ ] Descripciones de los 9 equipos de voluntariado y de los eventos Mujeres Corona y AVIVA 2027 (`src/lib/data/mock/contenido.ts`, `src/lib/data/mock/eventos.ts`)
- [ ] Texto "Tu donación sostiene la obra social, la obra misional…" de `/ofrendas` (`src/app/(sitio)/ofrendas/page.tsx`)
- [ ] Bloque "Siguiente paso" de oración, incluidos los mensajes prellenados de WhatsApp (`src/app/(sitio)/oracion/page.tsx`)
- [ ] Mensajes de confirmación de los formularios (`src/components/formularios/`)
- [ ] Descripción general del sitio para buscadores (`src/lib/site-config.ts`, `descripcion`)

## Decisiones técnicas pendientes
- [ ] Dominio definitivo: se define con la variable `NEXT_PUBLIC_SITE_URL` al publicar. Sin ella, el sitemap, el JSON-LD y los enlaces para compartir apuntan a `localhost`.
- [ ] Color exacto del punto de "EN VIVO": `DESIGN_TOKENS.css` pide un punto rojo pero la paleta no trae rojo, así que se agregó el token `rojo-en-vivo` (#C8102E), solo para ese punto.
