/**
 * Genera los recursos provisionales del sitio: logo, favicon y fotos SVG.
 * Todos se reemplazan cuando la iglesia entregue los originales
 * (ver docs/MATERIALES_PENDIENTES.md). Uso: node scripts/generar-placeholders.mjs
 *
 * Los colores salen de docs/DESIGN_TOKENS.css. Este script y sus SVG son lo único
 * que escribe hex fuera de globals.css, porque un archivo SVG no puede leer los tokens.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const c = {
  oro: "#daa520",
  ambar: "#ffbf00",
  negro: "#000000",
  negroSuave: "#111111",
  bronce: "#cd7f32",
  blanco: "#ffffff",
  lila: "#5c5fd9",
  lilaClaro: "#a9abf5",
  lilaSuave: "#e8e9fc",
  oroTexto: "#7a5c0f",
};

/** Emblema provisional: globo, silueta de ciudad y alas. No es el logo oficial. */
function emblema(trazo, acento) {
  return `
  <g fill="none" stroke="${trazo}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="100" cy="112" r="56"/>
    <ellipse cx="100" cy="112" rx="24" ry="56"/>
    <path d="M44 112h112M51 86h98M51 138h98"/>
    <path d="M100 74c-8-16-30-26-62-26 6 20 18 34 38 40M100 74c8-16 30-26 62-26-6 20-18 34-38 40" stroke="${acento}"/>
    <path d="M100 74c-6-14-4-28 0-44 4 16 6 30 0 44Z" fill="${acento}" stroke="${acento}"/>
  </g>
  <path d="M52 168v-16h12v-12h10v18h10v-26h14v18h10v-10h14v20h10v-10h14v18Z" fill="${acento}"/>`;
}

function svgEmblema(trazo, acento) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 20 160 160" role="img" aria-label="Emblema provisional de C.I.L.M. Hechos">${emblema(trazo, acento)}</svg>\n`;
}

function svgLogo(trazo, acento, texto) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Logo provisional de C.I.L.M. Hechos">
  <g transform="translate(100 0)">${emblema(trazo, acento)}</g>
  <text x="200" y="230" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="600" letter-spacing="2" fill="${texto}">C.I.L.M. Hechos</text>
  <text x="200" y="262" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" letter-spacing="0.8" fill="${texto}">CENTRO INTERNACIONAL DE LIBERACIÓN Y MILAGROS</text>
  <text x="200" y="284" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="3" fill="${texto}">CASA HECHOS</text>
</svg>\n`;
}

const fondos = [
  [c.negro, c.oroTexto, c.oro],
  [c.negroSuave, c.lila, c.lilaClaro],
  [c.negro, c.bronce, c.ambar],
  [c.lila, c.negro, c.lilaSuave],
  [c.oroTexto, c.negro, c.ambar],
  [c.negroSuave, c.bronce, c.oro],
];

function foto(ancho, alto, etiqueta, indice) {
  const [a, b, acento] = fondos[indice % fondos.length];
  const cx = ((indice * 37) % 70) + 15;
  const fs = Math.round(Math.min(ancho, alto) / 16);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" width="${ancho}" height="${alto}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="r" cx="${cx}%" cy="30%" r="60%"><stop offset="0" stop-color="${acento}" stop-opacity=".45"/><stop offset="1" stop-color="${acento}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${ancho}" height="${alto}" fill="url(#g)"/>
  <rect width="${ancho}" height="${alto}" fill="url(#r)"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, serif" font-size="${fs}" fill="${c.blanco}">${etiqueta}</text>
</svg>\n`;
}

function retrato(indice) {
  const [a, b, acento] = fondos[indice % fondos.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="800" height="1000" fill="url(#g)"/>
  <circle cx="400" cy="400" r="150" fill="${acento}" opacity=".55"/>
  <path d="M130 1000c0-230 120-380 270-380s270 150 270 380Z" fill="${acento}" opacity=".55"/>
  <text x="400" y="110" text-anchor="middle" font-family="Georgia, serif" font-size="40" fill="${c.blanco}">Foto pendiente</text>
</svg>\n`;
}

function escribir(ruta, contenido) {
  writeFileSync(ruta, contenido, "utf8");
}

mkdirSync("public/brand", { recursive: true });
mkdirSync("public/placeholders", { recursive: true });

escribir("public/brand/logo-oscuro.svg", svgLogo(c.oro, c.ambar, c.oro));
escribir("public/brand/logo-claro.svg", svgLogo(c.oroTexto, c.bronce, c.oroTexto));
escribir("public/brand/emblema-oscuro.svg", svgEmblema(c.oro, c.ambar));
escribir("public/brand/emblema-claro.svg", svgEmblema(c.oroTexto, c.bronce));
escribir(
  "src/app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 20 160 160"><rect x="20" y="20" width="160" height="160" rx="28" fill="${c.negro}"/>${emblema(c.oro, c.ambar)}</svg>\n`,
);

for (let i = 1; i <= 6; i++)
  escribir(`public/placeholders/evento-${i}.svg`, foto(1200, 750, "Imagen del evento", i));
for (let i = 1; i <= 8; i++)
  escribir(`public/placeholders/mensaje-${i}.svg`, foto(1280, 720, "Miniatura del mensaje", i + 2));
for (let i = 1; i <= 3; i++)
  escribir(`public/placeholders/noticia-${i}.svg`, foto(1200, 750, "Imagen de la noticia", i + 3));
for (let i = 1; i <= 12; i++)
  escribir(
    `public/placeholders/foto-${i}.svg`,
    i % 3 === 0 ? foto(900, 1125, `Foto ${i}`, i) : foto(1200, 800, `Foto ${i}`, i),
  );
for (let i = 1; i <= 3; i++) escribir(`public/placeholders/pastor-${i}.svg`, retrato(i));

/* Póster base del video: se rasteriza con scripts/generar-video-ejemplo (ver README). */
escribir(
  "public/placeholders/poster-base.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <defs><radialGradient id="r" cx="50%" cy="20%" r="75%"><stop offset="0" stop-color="${c.oroTexto}"/><stop offset="1" stop-color="${c.negro}"/></radialGradient></defs>
  <rect width="1280" height="720" fill="url(#r)"/>
  <g transform="translate(430 40) scale(2)">${emblema(c.oro, c.ambar)}</g>
  <text x="640" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="84" font-weight="600" fill="${c.oro}">C.I.L.M. Hechos</text>
  <text x="640" y="545" text-anchor="middle" font-family="Georgia, serif" font-size="38" fill="${c.blanco}">[Mensaje principal de bienvenida]</text>
  <text x="640" y="640" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" letter-spacing="3" fill="${c.lilaClaro}">VIDEO DE EJEMPLO</text>
</svg>\n`,
);

escribir(
  "public/placeholders/og-base.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs><radialGradient id="r" cx="50%" cy="15%" r="80%"><stop offset="0" stop-color="${c.oroTexto}"/><stop offset="1" stop-color="${c.negro}"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#r)"/>
  <g transform="translate(450 20) scale(1.5)">${emblema(c.oro, c.ambar)}</g>
  <text x="600" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="84" font-weight="600" fill="${c.oro}">C.I.L.M. Hechos</text>
  <text x="600" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="${c.blanco}">Centro Internacional de Liberación y Milagros</text>
  <text x="600" y="512" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="${c.blanco}">Casa Hechos</text>
</svg>
`,
);

console.log("Recursos provisionales generados.");
