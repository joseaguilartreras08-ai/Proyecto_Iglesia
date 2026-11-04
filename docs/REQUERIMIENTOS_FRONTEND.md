# Requerimientos que tocan el frontend

Extraído del *Documento de Requerimientos de Software v1.0* (29/10/2026, AdaMar Soluciones de Software). El original completo está en `docs/Requerimientos_CILM_Hechos.pdf`.

## Contexto
- Nombre oficial: **Centro Internacional de Liberación y Milagros Casa Hechos**. En el sitio: **C.I.L.M. Hechos**.
- Objetivo: ser el punto de entrada digital de la iglesia, con una experiencia visual propia, moderna y coherente con la marca, que abre con un video de bienvenida.
- Referencia de organización: casadedios.org. Se toma solo la lógica de secciones y llamados a la acción; todo lo demás será original.
- Hechos debe tener identidad propia: la letra no cambia cada rato.

## Identidad visual (sección 2) → ver DESIGN_TOKENS.css
- Paleta: oro #DAA520, ámbar #FFBF00, amarillo #FFE600, negro #000000, bronce #CD7F32, blanco #FFFFFF, lila #5C5FD9 (claro #A9ABF5, suave #E8E9FC; valores aproximados).
- Una familia serif clásica (la del logo) para títulos y una sans legible para párrafos. Definitiva por confirmar.
- Logo: ave fénix, globo terráqueo y silueta de ciudad con el nombre de la iglesia. En SVG, con variantes para fondo oscuro y claro.
- Prohibido: imágenes pixeladas, estiradas o con colores fuera de la paleta.

## Video de bienvenida → ver VIDEO_FLOTANTE.md
| ID | Requerimiento |
|---|---|
| RF-01 | Al abrir la página, el visitante ve de inmediato el video de bienvenida |
| RF-02 | Autoplay sin sonido, con botones de audio y pausa |
| RF-03 | Ventana flotante sobre el contenido, sin ocupar toda la pantalla |
| RF-04 | Botones de minimizar, mover y cerrar; el sitio se navega mientras el video se reproduce |
| RF-05 | Póster con logo y mensaje principal si el video no carga o la conexión es lenta |
| RF-06 | Presente en todas las secciones, cada una puede tener su video; si se cierra, no reaparece en la sesión |
| RM-01 | Duración de 15 a 30 s |
| RM-02 | Máximo 1920×1080; versión 1280×720 para móvil y conexiones lentas |
| RM-03 | MP4 (H.264) principal, WebM alternativo |
| RM-04 | 5 a 10 MB la principal, menos de 4 MB la móvil |
| RM-05 | 16:9, con versión vertical 9:16 opcional para móvil |
| RM-06 | Carga diferida del resto de videos; los largos se incrustan desde YouTube |
| RM-07 | Imágenes WebP o JPG optimizado, con tamaños por pantalla |
| Nota sec. 4 | La ventana flotante usa la versión ligera, se carga una sola vez y se reutiliza al cambiar de sección sin reiniciarse ni volver a descargarse. Los videos propios de cada sección se cargan solo al entrar a ella |

## Página principal
| ID | Requerimiento |
|---|---|
| RF-07 | Logo, mensaje de bienvenida y accesos rápidos a las secciones clave |
| RF-08 | Resumen de próximos servicios y eventos |
| RF-09 | Último mensaje o contenido multimedia destacado |
| RF-10 | Llamados a la acción visibles: visitarnos, petición de oración, contactar |

## Secciones → ver MAPA_DEL_SITIO.md
RF-11 Quiénes somos y pastores · RF-12 Servicios, horarios y sedes (Waze y Google Maps) · RF-13 Eventos · RF-14 Enseñanzas con filtros por predicador y tema · RF-15 Oración y siguiente paso · RF-16 Ofrendas · RF-17 Contacto · RF-18 Galería, noticias y redes · RF-23 Servicio en vivo (botón destacado en el menú) · RF-24 Voluntariado · RF-25 Boletín

## Panel administrativo (RF-19 a RF-22)
Fuera de esta tarea: lo genera Payload CMS. El frontend solo debe dejar la capa de datos lista para conectarse.

## No funcionales
| ID | Requerimiento | Qué implica en el frontend |
|---|---|---|
| RNF-01 | Utilizable en <3 s en conexión móvil, aun con el video cargando | SSR, video diferido, next/image, fuentes optimizadas, poco JS en cliente |
| RNF-02 | Responsive | Mobile-first; probar en 360, 768 y 1440 px |
| RNF-03 | Chrome, Edge, Firefox, Safari | Incluido Safari en iOS (`playsInline`) |
| RNF-04 | Contraste, alt, subtítulos, teclado | WCAG AA, `.vtt`, foco visible, skip link |
| RNF-05 | HTTPS, panel protegido, validación | Validación zod en cliente y servidor, honeypot |
| RNF-06 | Ley 1581 de 2012 | Casilla de autorización y página de política de datos |
| RNF-07 | Código organizado y documentado | Estructura de CLAUDE.md, README |
| RNF-08 | Paleta y tipografía obligatorias | Solo tokens |
