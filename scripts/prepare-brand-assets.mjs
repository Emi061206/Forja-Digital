import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Script reproducible para preparar las variantes optimizadas del logotipo oficial
 * a partir de `public/logo/forja-digital-original.jpeg`.
 *
 * REGLA ESTRICTA DE MARCA:
 * - JAMÁS modifica ni sobrescribe `forja-digital-original.jpeg`.
 * - No deforma proporciones, no altera colores ni redibuja elementos.
 * - Detecta los bordes exactos del diseño original para eliminar margen excedente
 *   y separar limpiamente el imagotipo superior (FD + circuitos) del texto inferior ("FORJA")
 *   únicamente para miniaturas pequeñas (isotipo y favicon).
 */

const LOGO_DIR = path.join(process.cwd(), "public", "logo");
const ORIGINAL_PATH = path.join(LOGO_DIR, "forja-digital-original.jpeg");
const FULL_WEBP_PATH = path.join(LOGO_DIR, "forja-digital.webp");
const ISOTIPO_WEBP_PATH = path.join(LOGO_DIR, "forja-isotipo.webp");
const FAVICON_PNG_PATH = path.join(LOGO_DIR, "favicon.png");

async function main() {
  await fs.access(ORIGINAL_PATH);

  const image = sharp(ORIGINAL_PATH);
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Color de fondo base tomado de la esquina superior izquierda (0,0)
  const bg = {
    r: data[0],
    g: data[1],
    b: data[2],
  };

  const DIFF_THRESHOLD = 35;
  const rowHasArtwork = new Array(height).fill(false);

  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;

  for (let y = 0; y < height; y++) {
    let activeInRow = 0;
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const diff = Math.max(
        Math.abs(data[idx] - bg.r),
        Math.abs(data[idx + 1] - bg.g),
        Math.abs(data[idx + 2] - bg.b)
      );
      if (diff > DIFF_THRESHOLD) {
        activeInRow++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
    if (activeInRow >= 4) {
      rowHasArtwork[y] = true;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  // 1. Generar `forja-digital.webp` (logotipo completo con margen simétrico limpio)
  const fullPad = 48;
  const cropLeft = Math.max(0, minX - fullPad);
  const cropTop = Math.max(0, minY - fullPad);
  const cropWidth = Math.min(width - cropLeft, maxX - minX + 1 + fullPad * 2);
  const cropHeight = Math.min(height - cropTop, maxY - minY + 1 + fullPad * 2);

  await sharp(ORIGINAL_PATH)
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .webp({ quality: 92 })
    .toFile(FULL_WEBP_PATH);

  // 2. Detectar separación horizontal natural entre el imagotipo "FD" y el texto "FORJA"
  let splitY = Math.round(height * 0.56);
  let inFirstBlock = false;
  let gapStart = -1;

  for (let y = minY; y <= maxY; y++) {
    if (rowHasArtwork[y]) {
      if (!inFirstBlock) {
        inFirstBlock = true;
      } else if (gapStart !== -1 && y - gapStart >= 18) {
        // Encontramos la franja vacía entre el isotipo FD y la palabra FORJA
        splitY = Math.floor((gapStart + y) / 2);
        break;
      }
      gapStart = -1;
    } else if (inFirstBlock && gapStart === -1) {
      gapStart = y;
    }
  }

  // Calcular bounding box exacto del imagotipo superior (FD + circuitos + </>)
  let isoMinX = width;
  let isoMaxX = 0;
  let isoMinY = splitY;
  let isoMaxY = 0;

  for (let y = minY; y < splitY; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const diff = Math.max(
        Math.abs(data[idx] - bg.r),
        Math.abs(data[idx + 1] - bg.g),
        Math.abs(data[idx + 2] - bg.b)
      );
      if (diff > DIFF_THRESHOLD) {
        if (x < isoMinX) isoMinX = x;
        if (x > isoMaxX) isoMaxX = x;
        if (y < isoMinY) isoMinY = y;
        if (y > isoMaxY) isoMaxY = y;
      }
    }
  }

  const isoW = isoMaxX - isoMinX + 1;
  const isoH = isoMaxY - isoMinY + 1;
  const squareSide = Math.round(Math.max(isoW, isoH) * 1.18);

  const extractedIsotipo = await sharp(ORIGINAL_PATH)
    .extract({ left: isoMinX, top: isoMinY, width: isoW, height: isoH })
    .toBuffer();

  const squareCanvas = sharp({
    create: {
      width: squareSide,
      height: squareSide,
      channels: 3,
      background: bg,
    },
  }).composite([
    {
      input: extractedIsotipo,
      gravity: "center",
    },
  ]);

  const squareBuffer = await squareCanvas.png().toBuffer();

  await sharp(squareBuffer)
    .resize(512, 512, { fit: "contain", background: bg })
    .webp({ quality: 92 })
    .toFile(ISOTIPO_WEBP_PATH);

  await sharp(squareBuffer)
    .resize(128, 128, { fit: "contain", background: bg })
    .png({ compressionLevel: 9 })
    .toFile(FAVICON_PNG_PATH);

  console.log("Recursos de marca generados correctamente sin modificar el original:");
  console.log(` - ${path.relative(process.cwd(), FULL_WEBP_PATH)} (${cropWidth}x${cropHeight})`);
  console.log(` - ${path.relative(process.cwd(), ISOTIPO_WEBP_PATH)} (512x512)`);
  console.log(` - ${path.relative(process.cwd(), FAVICON_PNG_PATH)} (128x128)`);
}

main().catch((err) => {
  console.error("Error al procesar recursos de marca:", err);
  process.exit(1);
});
