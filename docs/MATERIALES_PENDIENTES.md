# Materiales que debe entregar la iglesia

Mientras no lleguen, el sitio usa marcadores. Claude Code agrega aquí cada marcador nuevo que cree.

## Marca
- [ ] Logo en **SVG** (versión para fondo oscuro y para fondo claro) y favicon
- [ ] Nombre de la tipografía del logo, o el archivo de la fuente con su licencia (punto abierto n.º 2)
- [ ] Foto original de la pared lila para medir el color exacto (punto abierto n.º 3)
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
