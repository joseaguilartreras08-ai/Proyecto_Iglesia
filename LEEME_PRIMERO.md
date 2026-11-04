# Kit para construir el frontend de C.I.L.M. Hechos con Claude Code

## Qué trae
| Archivo | Para qué |
|---|---|
| `PROMPT.md` | El prompt que pegas en Claude Code |
| `CLAUDE.md` | Memoria del proyecto: Claude Code la lee automáticamente en cada sesión |
| `docs/REQUERIMIENTOS_FRONTEND.md` | RF, RNF y RM que tocan el frontend |
| `docs/DESIGN_TOKENS.css` | Paleta, tipografía y tabla de contraste medida (WCAG AA) |
| `docs/VIDEO_FLOTANTE.md` | Especificación del reproductor flotante persistente, con pruebas |
| `docs/MAPA_DEL_SITIO.md` | Rutas, menú y contenido de cada página |
| `docs/MODELOS_DE_DATOS.md` | Tipos TypeScript y capa de datos lista para Payload |
| `docs/MATERIALES_PENDIENTES.md` | Lo que debe entregar la iglesia, con comandos FFmpeg para el video |
| `docs/*.pdf / *.docx` | Requerimientos y propuesta de tecnologías originales |

## Requisitos en tu equipo
- Node.js 20 o superior y pnpm (`npm i -g pnpm`)
- Git
- Claude Code (`npm i -g @anthropic-ai/claude-code`), con sesión iniciada

## Pasos
1. Descomprime esta carpeta donde vayas a tener el proyecto, por ejemplo `cilm-hechos-web/`.
2. Ábrela en la terminal y ejecuta `git init`.
3. Ejecuta `claude`.
4. Copia el bloque de código de `PROMPT.md` y pégalo.
5. Cuando te pida permisos para instalar dependencias o ejecutar comandos, acéptalos. Va por fases y hace un commit al final de cada una.
6. Al terminar, ejecuta `pnpm dev` y abre `http://localhost:3000` y `http://localhost:3000/guia-de-estilo`.

Consejo: si la sesión se corta a mitad de camino, abre `claude` de nuevo y escribe: *"Revisa el git log y continúa desde la fase que quedó pendiente del PROMPT.md."*

## Prompts de seguimiento útiles
- **Cuando llegue el logo:** "Puse el logo en public/brand/logo-oscuro.svg y logo-claro.svg. Reemplaza los placeholders en header, footer, portada, póster y favicon."
- **Cuando confirmen la tipografía:** "La tipografía oficial es <Nombre>. Cámbiala en next/font sin tocar componentes y revisa que nada se descuadre."
- **Cuando llegue el video:** "Los videos ya están en public/video/. Verifica pesos contra RM-04 y ejecuta las pruebas manuales de docs/VIDEO_FLOTANTE.md con Playwright."
- **Auditoría:** "Haz una auditoría de accesibilidad y rendimiento: ejecuta Lighthouse en móvil sobre /, /eventos y /ensenanzas, corrige lo que baje de 90 y reporta."
- **Para el backend después:** "Integra Payload CMS en este mismo proyecto Next.js con PostgreSQL. Crea las collections a partir de src/lib/types.ts y reemplaza los mocks en src/lib/data/ (busca los TODO(backend)). Las peticiones de oración confidenciales solo las ve el rol pastoral."
