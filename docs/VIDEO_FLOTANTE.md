# Especificación — Reproductor de video flotante

Requerimientos: RF-01 a RF-06, RM-01 a RM-06, RNF-01, RNF-03, RNF-04.
Es la pieza más importante del sitio. Si algo de esta especificación choca con otra instrucción, gana esta.

## Comportamiento
1. **Aparece al entrar** (RF-01): primera visita de la sesión, abierto en tamaño normal.
2. **Autoplay sin sonido** (RF-02): `autoplay muted playsInline loop`. Botones visibles para activar o silenciar el audio y para reproducir o pausar.
3. **Ventana flotante, no pantalla completa** (RF-03):
   - Escritorio: esquina inferior derecha, ~360px de ancho, 16:9, a 24px de los bordes.
   - Móvil (<768px): ancho ~60% de la pantalla, esquina inferior derecha, sin tapar el menú ni el botón de WhatsApp (que va abajo a la izquierda).
   - Si el video vertical 9:16 está configurado, en móvil úsalo con una ventana más angosta.
4. **Minimizar, mover, cerrar** (RF-04):
   - Minimizar: queda una "píldora" pequeña con miniatura y botón para expandir. El video se pausa al minimizar y sigue en el mismo segundo al expandir.
   - Mover: arrastrar desde la barra superior con Pointer Events (mouse y táctil). Al soltar, se pega a la esquina más cercana. No puede salirse de la pantalla. Recalcula la posición al redimensionar.
   - Mover con teclado: la barra es enfocable y las flechas mueven la ventana entre esquinas.
   - Cerrar: botón ✕. El sitio se navega normalmente con la ventana abierta (no es modal ni bloquea el scroll).
5. **Póster de respaldo** (RF-05): `poster` con logo y mensaje principal. Si el video da error, tarda más de ~4 s en `canplay` o el usuario tiene `navigator.connection.saveData` o una conexión `2g`, muestra solo el póster con un botón "Ver video".
6. **Persistente en todo el sitio** (RF-06 y nota de la sección 4):
   - El componente vive en el **layout raíz** (`src/app/layout.tsx`), fuera de `{children}`, para que React no lo desmonte al cambiar de ruta. Así el video no se reinicia ni se vuelve a descargar.
   - Estado en un React Context (`VideoPlayerProvider`): `open | minimized | closed`, `muted`, `corner`, `currentSrc`.
   - Si el visitante lo cierra, guarda `cilm-video-cerrado=1` en `sessionStorage` y no reaparece en esa sesión. Envuelve todo acceso a storage en try/catch.
   - Posición y minimizado también se guardan en `sessionStorage`.
   - Expón un botón "Ver video de bienvenida" en el footer para reabrirlo a voluntad.
7. **Video por sección (punto abierto n.º 4)**: `site-config.ts` tiene `videosPorSeccion: Record<string, VideoSource | undefined>` indexado por el primer segmento de la ruta. Por defecto todas usan el video de bienvenida. Si una sección tiene su propio video, el reproductor cambia `src` solo al entrar a esa sección (con `usePathname`). Si no, conserva el actual sin recargarlo.

## Fuentes de video (RM-02 a RM-04)
```html
<video poster="/video/hero-poster.webp" ...>
  <source src="/video/hero.webm" type="video/webm">
  <source src="/video/hero-720.mp4" type="video/mp4" media="(max-width: 1023px)">
  <source src="/video/hero-1080.mp4" type="video/mp4">
  <track kind="captions" src="/video/hero.vtt" srclang="es" label="Español" default>
</video>
```
- La ventana flotante usa **siempre la versión ligera** (720p, <4 MB): nunca se ve a más de ~400px.
- Elige la fuente en JS según el ancho, porque `media` en `<source>` no es fiable en todos los navegadores.
- `preload="metadata"`. Inicia la carga tras el primer render (`requestIdleCallback` o `useEffect`) para no competir con el contenido. Requisito: página utilizable en <3 s (RNF-01).
- Las URLs salen de `site-config.ts`. Luego vendrán del CMS (RF-21) o de una CDN de video.

## Accesibilidad (RNF-04)
- `role="region"` con `aria-label="Video de bienvenida"`.
- Todos los botones con `aria-label` en español y `aria-pressed` donde aplique (sonido).
- Subtítulos `.vtt` activos por defecto, con botón para activarlos o desactivarlos.
- `prefers-reduced-motion: reduce` → no hay autoplay: se muestra el póster con un botón de reproducir y sin animaciones de entrada.
- Atajos solo cuando el reproductor tiene foco: Espacio = pausa, M = sonido, Esc = minimizar.
- Las animaciones de entrada y minimizado duran ≤ 250 ms y usan solo `transform` y `opacity`.

## Visual
- Fondo `negro`, borde de 1px `oro` al 40%, `rounded-tarjeta`, `shadow-video`.
- Barra superior delgada con el logo pequeño a la izquierda y los controles a la derecha, en blanco con hover `amarillo`.
- Barra de progreso fina en `ambar`.

## Pruebas manuales que deben pasar
- [ ] Abrir la portada → el video arranca solo, sin sonido.
- [ ] Navegar a 3 secciones → el video sigue en el mismo segundo y la pestaña Network no muestra una nueva descarga.
- [ ] Cerrar → recargar la página → no aparece. Abrir una pestaña nueva → sí aparece.
- [ ] Arrastrar en móvil y en escritorio → se pega a la esquina más cercana.
- [ ] Simular "Slow 3G" en DevTools → se ve el póster y la página es usable.
- [ ] Recorrer los controles solo con teclado.
- [ ] Chrome, Edge, Firefox y Safari (incluido iOS: requiere `playsInline` y `muted`).
