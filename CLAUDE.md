# CLAUDE.md — Frontend C.I.L.M. Hechos

Sitio web de **C.I.L.M. Hechos** (Centro Internacional de Liberación y Milagros Casa Hechos), una iglesia en Colombia.
Desarrolla: AdaMar Soluciones de Software. Fuente de verdad: `docs/Requerimientos_CILM_Hechos.pdf` (v1.0, 29/10/2026), resumido para el frontend en `docs/REQUERIMIENTOS_FRONTEND.md`.

## Stack
- Next.js (App Router) + TypeScript estricto + Tailwind CSS v4 (tokens con `@theme` en `src/app/globals.css`)
- next/font para las fuentes, next/image para las imágenes
- zod + react-hook-form para formularios; Server Actions en `src/app/actions/`
- lucide-react para íconos
- pnpm
- Backend futuro: Payload CMS + PostgreSQL dentro del mismo proyecto Next.js. Hoy NO existe: usa `src/lib/data/` con mocks.

## Comandos
- `pnpm dev`: desarrollo
- `pnpm lint`, `pnpm typecheck`, `pnpm build`: deben pasar antes de cada commit

## Estructura esperada
```
src/
  app/
    (sitio)/              rutas públicas (ver docs/MAPA_DEL_SITIO.md)
    actions/              server actions de formularios
    layout.tsx            layout raíz: Header, Footer, FloatingVideoPlayer, WhatsAppButton
    globals.css           tokens de diseño
  components/
    ui/                   componentes base (Button, Card, Input...)
    layout/               Header, Footer, MobileMenu
    video/                FloatingVideoPlayer y su contexto
    secciones/            bloques de cada página (HeroPortada, ProximosEventos...)
    formularios/
  lib/
    data/                 funciones async tipadas: getEventos(), getSedes()...
    data/mock/            datos de ejemplo (marcadores, nunca datos inventados como reales)
    schemas/              esquemas zod compartidos cliente/servidor
    types.ts              modelos de docs/MODELOS_DE_DATOS.md
    site-config.ts        nombre, redes, WhatsApp, videos por sección
public/
  brand/                  logo (SVG) y variantes
  video/                  hero-1080.mp4, hero-720.mp4, hero.webm, hero-poster.webp, hero.vtt
```

## Reglas de identidad (RNF-08, no negociables)
- Solo colores y fuentes definidos en `docs/DESIGN_TOKENS.css`. Prohibido escribir hex sueltos en componentes.
- Oro, ámbar y amarillo **no** se usan como texto sobre fondo claro. Para texto dorado sobre fondo claro usa `oro-texto`.
- Degradado de morado (`.fondo-portada`, token `morado`) con texto blanco o dorado: portada y encabezados de página. Fondo negro: header, footer y video. Fondo blanco o lila suave: secciones de lectura, eventos y formularios.
- Amarillo brillante solo para acentos puntuales (brillos, estado activo).
- Los títulos usan `font-titulos` (serif clásica, como el logo) y los párrafos `font-texto`. La fuente definitiva está por confirmar: cambiarla debe requerir tocar un solo archivo.
- No copies textos, imágenes ni código de casadedios.org (solo es referencia de organización).

## Convenciones
- Componentes de servidor por defecto; `"use client"` solo donde haya interactividad.
- Texto visible en español de Colombia, trato de "tú". Código e identificadores en inglés o español, pero de forma consistente dentro de cada archivo.
- Datos reales de la iglesia que no tengas: marcador entre corchetes, `"[Teléfono WhatsApp]"`, y regístralo en `docs/MATERIALES_PENDIENTES.md`.
- Cada commit cita los requerimientos que cubre (RF-xx, RNF-xx, RM-xx), según la sección 8 del documento de requerimientos.
- Deja `// TODO(backend): ...` donde se conectará Payload.

## Puntos abiertos (no los decidas tú; déjalos configurables)
1. Nombre en pantallas pequeñas: "C.I.L.M. Hechos" o nombre completo → `site-config.ts`
2. Tipografía oficial (la del logo) → variable de fuente
3. Códigos exactos del lila → tokens
4. Mismo video en todas las secciones o uno por sección → `site-config.ts` (`videosPorSeccion`)
5. Contenido final de la portada
6. Módulos de la v1 (ofrendas en línea, en vivo) → flags en `site-config.ts`
