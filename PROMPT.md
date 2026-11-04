# Prompt para Claude Code — Frontend C.I.L.M. Hechos

> Cómo usarlo: copia esta carpeta completa como raíz del proyecto, abre una terminal ahí, ejecuta `claude` y pega todo el bloque de abajo.
> `CLAUDE.md` y la carpeta `docs/` ya traen el contexto. Claude Code lee `CLAUDE.md` solo.

---

```
Vas a construir el frontend completo de la aplicación web de C.I.L.M. Hechos (Centro Internacional de Liberación y Milagros Casa Hechos), una iglesia en Colombia.

ANTES DE ESCRIBIR CÓDIGO lee completos estos archivos, que son la fuente de verdad:
- CLAUDE.md (stack, reglas, convenciones)
- docs/REQUERIMIENTOS_FRONTEND.md (todos los RF/RNF/RM que tocan el frontend)
- docs/DESIGN_TOKENS.css (paleta, tipografía y reglas de contraste ya medidas)
- docs/MAPA_DEL_SITIO.md (rutas, secciones de cada página y contenido de ejemplo)
- docs/VIDEO_FLOTANTE.md (especificación del reproductor flotante, el componente más importante)
- docs/MODELOS_DE_DATOS.md (tipos TypeScript que debe usar la capa de datos)

ALCANCE DE ESTA TAREA: solo frontend. El backend (Payload CMS + PostgreSQL) se integrará después, así que:
- Toda la información sale de una capa de datos en src/lib/data/ con funciones async tipadas (getEventos(), getEnsenanzas(), etc.) que hoy devuelven datos de ejemplo desde src/lib/data/mock/. Los componentes nunca importan los mocks directamente.
- Los formularios validan con zod + react-hook-form y envían a Server Actions en src/app/actions/ que por ahora solo validan en servidor y devuelven éxito simulado. Deja un TODO(backend) donde se conectará Payload.

STACK OBLIGATORIO: Next.js en su última versión estable (App Router, crea el proyecto con create-next-app) + TypeScript estricto + Tailwind CSS v4 + next/font + next/image. Gestor: pnpm. Dependencias extra permitidas: zod, react-hook-form, @hookform/resolvers, lucide-react, clsx, tailwind-merge. Si necesitas otra, justifícala en el README.

TRABAJA EN ESTAS FASES, EN ORDEN. Al terminar cada fase ejecuta `pnpm lint`, `pnpm typecheck` y `pnpm build`; corrige todo error antes de seguir y haz un commit con el mensaje "fase N: <resumen>" que cite los requerimientos cubiertos (ej. "RF-01..RF-06").

Fase 1 — Base del proyecto
  Crea el proyecto, configura TypeScript estricto, ESLint, Prettier, alias @/, el script typecheck y los tokens de docs/DESIGN_TOKENS.css en src/app/globals.css con @theme. Configura las fuentes con next/font como variables (--font-titulos, --font-texto). Crea los componentes base de UI en src/components/ui/ (Button con variantes primario/secundario/fantasma/en-vivo, Card, Section, Container, Heading, Badge, Input, Textarea, Select, Checkbox, Modal). Crea una página interna /guia-de-estilo que muestre todos los colores, tipografías y componentes, para revisar la identidad visual con el equipo.

Fase 2 — Layout global y video flotante
  Header con logo, menú y botón destacado "EN VIVO" (RF-23); menú móvil accesible. Footer con redes, sedes resumidas, suscripción al boletín (RF-25) y enlace a la política de datos. Botón flotante de WhatsApp. Implementa el reproductor flotante EXACTAMENTE como dice docs/VIDEO_FLOTANTE.md, montado en el layout raíz para que no se reinicie al navegar (RF-01 a RF-06, RM-02 a RM-06, RNF-01, RNF-04).

Fase 3 — Página principal (RF-07 a RF-10)
  Portada oscura con logo, mensaje de bienvenida y accesos rápidos; próximos servicios y eventos; último mensaje destacado; llamados a la acción (Visítanos, Petición de oración, Contáctanos); bloque "¿Eres nuevo?"; vista previa de sedes.

Fase 4 — Secciones internas
  Todas las rutas de docs/MAPA_DEL_SITIO.md: quiénes somos y pastores, servicios y sedes con enlaces a Google Maps y Waze, eventos con detalle por slug, enseñanzas con filtros por predicador y tema (en la URL con searchParams) y YouTube con carga diferida, oración y siguiente paso, ofrendas, contacto, galería/noticias/testimonios, voluntariado, en vivo, política de tratamiento de datos y página 404 con la marca.

Fase 5 — Formularios
  Petición de oración, contacto, voluntariado y boletín. Validación en cliente y servidor con el mismo esquema zod; mensajes de error en español; estados de envío, éxito y error; casilla obligatoria de autorización de tratamiento de datos (Ley 1581 de 2012) con enlace a la política; campo honeypot antispam. La petición de oración permite marcarla como confidencial.

Fase 6 — Calidad
  SEO: metadata por página, Open Graph, sitemap.ts, robots.ts, JSON-LD de tipo Church en la portada. Accesibilidad: navegación completa por teclado, foco visible, skip link, alt en todas las imágenes, aria en el reproductor, respeto de prefers-reduced-motion. Rendimiento: imágenes con next/image y sizes correctos, video sin bloquear la carga, fuentes con display swap. Revisa cada combinación de texto y fondo contra la tabla de contraste de DESIGN_TOKENS.css. Prueba visualmente en 360px, 768px y 1440px de ancho.

Fase 7 — Documentación
  README.md en español: cómo instalar y correr, estructura de carpetas, dónde cambiar textos, colores, fuentes y videos, cómo está hecho el video flotante, qué TODO(backend) quedan y la lista de materiales pendientes de la iglesia (docs/MATERIALES_PENDIENTES.md).

REGLAS QUE NO PUEDES ROMPER
- Nunca uses colores o fuentes fuera de los tokens. Nada de hex sueltos en componentes (RNF-08).
- El oro, el ámbar y el amarillo NUNCA van como color de texto sobre blanco o lila suave; usa oro-texto. Revisa la tabla de contraste.
- No copies textos, imágenes, logos ni código de casadedios.org. Solo sirve como referencia de organización de secciones.
- No inventes datos reales de la iglesia (direcciones, teléfonos, cuentas bancarias, nombres de pastores). Usa marcadores claros como "[Dirección sede principal]" y regístralos en docs/MATERIALES_PENDIENTES.md.
- Usa placeholders locales (SVG o gradientes generados) para logo, fotos y video mientras llegan los materiales; nunca imágenes de internet.
- Todo el texto visible en español de Colombia, trato de "tú".
- Componentes de servidor por defecto; "use client" solo donde haya interactividad.

Cuando termines, dame un resumen corto: qué quedó hecho, qué requerimientos cubre cada parte, qué quedó con TODO y qué materiales necesitas de la iglesia.
```
