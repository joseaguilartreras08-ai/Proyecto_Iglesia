# Proyecto_Iglesia — C.I.L.M. Hechos: sitio web

Frontend del sitio del Centro Internacional de Liberación y Milagros Casa Hechos.
Desarrolla AdaMar Soluciones de Software.

**Estado:** frontend completo con datos de ejemplo. Todavía no hay backend: los contenidos salen de `src/lib/data/mock/` y los formularios validan pero no guardan nada. Lo que aparece entre corchetes en pantalla es un dato pendiente de la iglesia.

## Instalar y correr

Requisitos: Node.js 20 o superior y pnpm (`npm i -g pnpm`).

```bash
pnpm install
pnpm dev         # http://localhost:3000
```

| Comando | Para qué |
|---|---|
| `pnpm dev` | Desarrollo |
| `pnpm lint`, `pnpm typecheck`, `pnpm build` | Deben pasar antes de cada commit |
| `pnpm start` | Sirve el build de producción |
| `pnpm format` | Formatea con Prettier |

La guía de estilo interna está en `/guia-de-estilo`. Al publicar, define `NEXT_PUBLIC_SITE_URL` con el dominio real: sin esa variable, el sitemap, el JSON-LD y los enlaces para compartir apuntan a `localhost`.

## Estructura

```
src/
  app/
    (sitio)/         rutas públicas (ver docs/MAPA_DEL_SITIO.md)
    actions/         Server Actions de los formularios
    layout.tsx       layout raíz: Header, Footer, WhatsApp y reproductor flotante
    globals.css      tokens de diseño
  components/
    ui/              componentes base (Button, Card, Input, Modal...)
    layout/          Header, Footer, menú móvil, botón de WhatsApp
    video/           reproductor flotante y su contexto
    secciones/       bloques de cada página
    formularios/     formularios y su lógica de envío
  lib/
    data/            capa de datos: getEventos(), getSedes()...
    data/mock/       datos de ejemplo
    schemas/         esquemas zod compartidos por cliente y servidor
    site-config.ts   nombre, contactos, redes, módulos y videos
    fonts.ts         fuentes del sitio
    types.ts         modelos de docs/MODELOS_DE_DATOS.md
public/
  brand/             logo y emblema (salen de docs/marca/)
  video/             video de bienvenida (de ejemplo)
  placeholders/      fotos provisionales
scripts/             generador de los recursos provisionales
docs/                requerimientos, tokens y materiales pendientes
```

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Nombre, bienvenida, teléfono, correo, WhatsApp, redes, cuentas de ofrendas | `src/lib/site-config.ts` |
| Activar ofrendas en línea o en vivo | `src/lib/site-config.ts` (`modulos`) |
| Colores | `src/app/globals.css` (`@theme`); mantén `docs/DESIGN_TOKENS.css` igual |
| Logo, favicon e imagen para compartir | Cambia `docs/marca/logo-morado-original.png` y corre `node scripts/procesar-marca.mjs` |
| Fuentes | `src/lib/fonts.ts`, sin tocar componentes |
| Videos | `public/video/` y `src/lib/site-config.ts` (`videoBienvenida`, `videosPorSeccion`) |
| Sedes, pastores, eventos, mensajes, noticias, fotos, equipos | `src/lib/data/mock/` |
| Textos de cada página | La página en `src/app/(sitio)/` o su bloque en `src/components/secciones/` |
| Menú | `src/lib/navegacion.ts` |

`docs/MATERIALES_PENDIENTES.md` indica el archivo de cada marcador.

## Reglas de identidad (RNF-08)

- Solo se usan los colores y las fuentes de los tokens. La paleta por defecto de Tailwind está desactivada: una clase como `text-red-500` no genera ningún estilo.
- Oro, ámbar y amarillo nunca van como texto sobre blanco o lila suave: para eso existe `oro-texto`.
- Dentro de un bloque negro (`tema-oscuro`) se usa la variante `oscuro:`, por ejemplo `text-negro oscuro:text-blanco`.
- Los únicos hex fuera de `globals.css` son el texto informativo de la guía de estilo y los SVG provisionales, que no pueden leer los tokens.
- Los errores de formulario usan `bronce-texto` y un ícono, para no agregar un color a la paleta.

## Cómo está hecho el video flotante

La especificación completa está en `docs/VIDEO_FLOTANTE.md`.

- **No se reinicia al navegar.** `FloatingVideoPlayer` vive en `src/app/layout.tsx`, fuera de `{children}`, así que el `<video>` no se desmonta al cambiar de ruta. Por eso tampoco se descarga de nuevo.
- **Un solo nodo `<video>`.** La ventana y la píldora minimizada son el mismo elemento con otras clases: así conserva el segundo exacto.
- **Estado.** `VideoPlayerProvider` guarda ventana, sonido, esquina y fuente. Cerrado, minimizado y esquina se guardan en `sessionStorage`, con todo acceso protegido con try/catch.
- **Solo en el cliente.** El reproductor se pinta después de hidratar, porque `sessionStorage` decide si aparece. Así quien lo cerró no lo ve parpadear al recargar.
- **Carga.** La fuente se asigna con `requestIdleCallback`, para no competir con el contenido. Siempre usa la versión ligera (WebM si el navegador lo soporta, si no el MP4 de 720p).
- **Póster de respaldo.** Aparece si el video falla, si tarda más de 4 s en `canplay`, con ahorro de datos o conexión 2G, y con `prefers-reduced-motion` (sin autoplay).
- **Mover.** Arrastre con Pointer Events; al soltar, se pega a la esquina más cercana. La posición es CSS anclado a la esquina, por lo que se recalcula sola al redimensionar. Las esquinas evitan el header y el botón de WhatsApp.
- **Teclado.** Con el foco en el reproductor: Espacio pausa, M silencia, Esc minimiza. Con el foco en la barra, las flechas cambian de esquina.
- **Video por sección.** Agrega la sección en `videosPorSeccion`, con el primer segmento de la ruta como clave. Las secciones sin video propio conservan el actual.

## Particularidades de Next.js 16 en este proyecto

El proyecto usa Cache Components, activo por defecto en esta versión:

- **Las páginas se ocultan, no se desmontan.** Next.js conserva hasta 3 rutas con `<Activity>`. Por eso `YouTubeFacade` quita su iframe al salir (un iframe oculto seguiría sonando), `Modal` se cierra y los formularios limpian el aviso de éxito. Tenlo en cuenta en cualquier componente nuevo con audio, video o estado temporal.
- **La hora del servidor va en caché.** Un `new Date()` en un componente de servidor rompe el build. Usa `getAhora()` de la capa de datos.
- **`searchParams` va dentro de `<Suspense>`**, como en `/ensenanzas` y `/galeria`.
- **Slugs inexistentes.** La primera visita responde 200 con `noindex` y muestra el 404 de la marca, y las siguientes responden 404. Es el comportamiento documentado de Next.js para rutas no generadas en el build.
- **Enlaces rotos.** Un enlace a una ruta que no existe hace una recarga completa, y eso sí reinicia el video.

## Qué falta conectar: TODO(backend)

| Archivo | Pendiente |
|---|---|
| `src/lib/data/index.ts` | Reemplazar los mocks por consultas a Payload CMS, sin cambiar las firmas |
| `src/app/actions/formularios.ts` | Guardar oración, contacto y voluntariado en Payload y avisar con Resend. Las peticiones confidenciales solo las lee el rol pastoral (RNF-06) |
| `src/app/actions/formularios.ts` | Registrar el boletín en Brevo o Mailchimp |
| `src/lib/site-config.ts` | Leer del CMS o de la plataforma si hay transmisión en vivo. Hoy es manual: `enVivo.transmitiendoAhora` |

También quedan para esa etapa, según la propuesta técnica: el panel administrativo (RF-19 a RF-22), Cloudflare Turnstile como protección adicional contra spam, la CDN de video y Google Analytics.

## Pruebas

No hay pruebas automatizadas en el repositorio. Durante el desarrollo se probó el build de producción en Chrome, de forma automatizada:

- Toda la lista de `docs/VIDEO_FLOTANTE.md`, salvo otros navegadores.
- Formularios, filtros, pestañas, lightbox, menú móvil y skip link.
- Contraste medido en todas las rutas.
- Ausencia de desborde horizontal en 360, 768 y 1440 px.

**Velocidad (RNF-01), aún sin confirmar.** Medida con el servidor local, en un equipo de desarrollo lento, con 360 px y caché vacía:

| Condición | Primera pintura | Mayor elemento visible (LCP) |
|---|---|---|
| Slow 4G, sin freno de CPU (portada, eventos y enseñanzas) | 0,9 a 1,1 s | 0,9 a 1,7 s |
| Slow 4G y CPU ×4, solo portada (2 corridas) | 3,4 y 3,0 s | 3,4 y 3,0 s |

Las medidas varían bastante entre corridas. El LCP de la portada es la foto de la pared, que se precarga. Con CPU ×4 el tiempo se va sobre todo en ejecutar JavaScript, con unos 2,3 s de bloqueo. Hay que confirmarlo con Lighthouse en el servidor definitivo y en un celular real.

**Sin probar todavía:** Firefox, Edge, Safari y iOS (RNF-03), lectores de pantalla reales, Lighthouse, YouTube y Google Maps con datos reales (solo se comprobó que se generen los enlaces y los iframes correctos, con datos falsos), y los pesos de RM-04 con el video definitivo.

## Materiales pendientes de la iglesia

Lista completa en [`docs/MATERIALES_PENDIENTES.md`](docs/MATERIALES_PENDIENTES.md). Lo principal:

- Logo en SVG, tipografía oficial y códigos oficiales del morado y el lila.
- Video de bienvenida en sus versiones, póster y subtítulos.
- Mensaje de bienvenida, visión, misión, historia y valores.
- Pastores, sedes con dirección exacta, contactos y redes.
- Plataforma de transmisión y datos de ofrendas.
- Eventos, enseñanzas, fotos y testimonios, con autorización de las personas.
- Texto revisado de la política de tratamiento de datos.
- Aprobación de los textos que redactó el equipo de desarrollo.
