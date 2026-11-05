/**
 * Prepara para la web el logo que entregó la iglesia (docs/marca/).
 * Uso: node scripts/procesar-marca.mjs
 *
 * El original es un PNG con fondo morado plano. Para que sirva sobre el degradado de la
 * portada y sobre negro, ese morado se convierte en transparencia: cada píxel se separa en
 * color y alfa según cuánto se aleja del fondo.
 */
import sharp from "sharp";

const LOGO = "docs/marca/logo-morado-original.png";

/** Fondo del original. Es el mismo valor del token `morado`. */
const FONDO = [48, 1, 107];

/** Por debajo de este alfa (0-1) el píxel es ruido del fondo. */
const UMBRAL = 0.04;

async function sinFondo(entrada) {
  const { data, info } = await sharp(entrada)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const salida = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const p = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
    const alfa = Math.max(
      ...p.map((v, c) =>
        v > FONDO[c] ? (v - FONDO[c]) / (255 - FONDO[c]) : (FONDO[c] - v) / FONDO[c],
      ),
    );
    if (alfa < UMBRAL) continue;
    const o = i * 4;
    p.forEach((v, c) => {
      salida[o + c] = Math.min(255, Math.max(0, Math.round((v - FONDO[c] * (1 - alfa)) / alfa)));
    });
    salida[o + 3] = Math.round(alfa * 255);
  }
  return sharp(salida, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

const transparente = await sinFondo(LOGO);
const vacio = { r: 0, g: 0, b: 0, alpha: 0 };
const morado = { r: FONDO[0], g: FONDO[1], b: FONDO[2], alpha: 1 };

// Logo completo, recortado a su contenido.
const logo = { left: 130, top: 165, width: 810, height: 945 };
await sharp(transparente)
  .extract(logo)
  .resize({ width: 800 })
  .webp({ quality: 88, alphaQuality: 90 })
  .toFile("public/brand/logo-dorado.webp");

// Emblema: globo, paloma y ciudad, sin el nombre. Para tamaños pequeños.
const emblema = await sharp(transparente)
  .extract({ left: 205, top: 175, width: 650, height: 650 })
  .png()
  .toBuffer();
await sharp(emblema)
  .resize({ width: 240 })
  .webp({ quality: 88, alphaQuality: 90 })
  .toFile("public/brand/emblema-dorado.webp");

// Favicon: emblema sobre morado, para que se lea en pestañas claras y oscuras.
const emblema64 = await sharp(emblema)
  .resize(58, 58, { fit: "contain", background: vacio })
  .toBuffer();
await sharp({ create: { width: 64, height: 64, channels: 4, background: morado } })
  .composite([{ input: emblema64 }])
  .png()
  .toFile("src/app/icon.png");

// Imagen para compartir en redes, 1200×630.
const logoOg = await sharp(transparente).extract(logo).resize({ height: 590 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: morado } })
  .composite([{ input: logoOg }])
  .flatten({ background: morado })
  .png({ compressionLevel: 9, palette: true })
  .toFile("src/app/opengraph-image.png");
