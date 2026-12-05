# Mapa del sitio y contenido por página

Referencia de organización (no de diseño ni contenido): casadedios.org.
Todo texto entre corchetes es un marcador que la iglesia debe entregar.

## Menú principal
Inicio · Quiénes somos · Servicios y sedes · Eventos · Enseñanzas · Oración · Voluntariado · Contacto · **[EN VIVO]** (botón destacado)
Menú secundario o footer: Ofrendas · Galería y noticias · Política de datos · Boletín

En móvil: menú hamburguesa a pantalla completa sobre fondo negro, con "EN VIVO" siempre visible en el header.

## Rutas

| Ruta | RF | Contenido |
|---|---|---|
| `/` | RF-07 a RF-10 | Ver detalle abajo |
| `/quienes-somos` | RF-11 | Visión, misión, historia (línea de tiempo), valores (tarjetas con ícono), pastores (foto, nombre, cargo, breve reseña) |
| `/servicios-y-sedes` | RF-12 | Horarios de reunión por día (tabla o tarjetas); una tarjeta por sede con dirección, horarios, mapa incrustado con carga diferida, botones "Abrir en Google Maps" y "Abrir en Waze" y WhatsApp de la sede |
| `/eventos` | RF-13 | Próximos eventos (tarjetas con imagen, fecha destacada, hora, lugar) y sección "Eventos pasados" colapsada |
| `/eventos/[slug]` | RF-13 | Imagen grande, fecha, hora, lugar con mapa, descripción, botón "Agregar al calendario" (.ics generado) y compartir por WhatsApp |
| `/ensenanzas` | RF-14 | Último mensaje destacado; grilla de mensajes con filtros por predicador, tema y tipo (video o audio), filtros en la URL; paginación |
| `/ensenanzas/[slug]` | RF-14, RM-06 | YouTube incrustado con *facade* (miniatura y botón; el iframe carga al hacer clic), predicador, fecha, tema, descripción, pasaje bíblico y enlaces a Spotify o YouTube |
| `/oracion` | RF-15 | Formulario de petición de oración y bloque "Siguiente paso": soy nuevo, quiero aceptar a Jesús, quiero bautizarme (cada uno con CTA a contacto o WhatsApp) |
| `/ofrendas` | RF-16 | Versículo [por definir], módulo de donaciones con pasarelas de pago internacionales (`site-config.ofrendas.pasarelas`: botón por cada URL configurada, pendientes como marcador) y cuentas bancarias [marcador] |
| `/libros` | Nuevo | Libros del apóstol: portada, título, autor, resumen y botón de compra cuando exista el enlace de la tienda |
| `/contacto` | RF-17 | Formulario, teléfono, correo, WhatsApp, redes y mapa de la sede principal |
| `/galeria` | RF-18 | Pestañas: Fotos (grilla con lightbox accesible) · Testimonios · Noticias |
| `/noticias/[slug]` | RF-18 | Artículo de noticia |
| `/voluntariado` | RF-24 | Explicación, tarjetas de los equipos de servicio y formulario para unirse (selector de equipo) |
| `/en-vivo` | RF-23 | Reproductor de la transmisión si está en vivo; si no, cuenta regresiva al próximo servicio y el último servicio grabado. Plataforma por definir: dejar configurable |
| `/politica-de-datos` | RNF-06 | Política de tratamiento de datos personales (Ley 1581 de 2012) con texto marcador |
| `/guia-de-estilo` | RNF-08 | Interna (`noindex`): paleta, tipografía y componentes |
| `not-found` | — | 404 con la marca y enlaces útiles |

## Página principal (`/`), de arriba hacia abajo
1. **Portada** (degradado de morado, solo CSS): logo grande, frase de bienvenida "[Mensaje principal de bienvenida]", subtítulo, botones "Planea tu visita" (primario) y "Ver en vivo" (secundario). El video flotante aparece encima.
2. **Accesos rápidos**: 4 a 6 tarjetas con ícono: Horarios, Eventos, Enseñanzas, Oración, Ofrendas, Voluntariado.
3. **Próximos servicios**: horarios de esta semana (RF-08).
4. **Próximos eventos**: 3 tarjetas y "Ver todos" (RF-08).
5. **Último mensaje** (RF-09): tarjeta grande con miniatura, título, predicador y botón "Ver mensaje".
6. **¿Eres nuevo?** (fondo lila suave): qué esperar en una visita y CTA "Planea tu visita".
7. **Llamados a la acción** (RF-10): tres bloques: Visítanos · Envía tu petición de oración · Contáctanos.
8. **Nuestras sedes**: vista previa con mapa o tarjetas.
9. **Testimonio destacado**.
10. **Boletín**: suscripción (RF-25), también en el footer.

## Footer (todas las páginas)
Logo en versión clara, nombre oficial completo, sedes resumidas, horarios, redes sociales (Facebook, Instagram, YouTube, TikTok: configurables), WhatsApp, enlaces rápidos, suscripción al boletín, botón "Ver video de bienvenida", enlace a la política de datos y "© [año] C.I.L.M. Hechos".

## Elementos flotantes
- Reproductor de video: abajo a la derecha (ver VIDEO_FLOTANTE.md).
- Botón de WhatsApp: abajo a la izquierda, número desde `site-config.ts`, mensaje prellenado "Hola, quiero más información sobre Casa Hechos".
