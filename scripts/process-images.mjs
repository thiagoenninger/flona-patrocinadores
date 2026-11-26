// Gera as imagens otimizadas do site a partir dos originais extraídos do PDF oficial.
// Uso: npm run images  (lê source/extracted, escreve public/images)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "source/extracted";
const OUT = "public/images";
fs.mkdirSync(OUT, { recursive: true });

const photos = [
  // [arquivo de origem, nome de saída, larguras, recorte opcional {left, top, width, height}]
  ["fabrica-rio.png", "fabrica-rio", [640, 1024, 1440, 1807]],
  ["edificio-represa.png", "represa-paisagem", [600], { left: 0, top: 420, width: 600, height: 960 }],
  ["casa-da-guarda.png", "casa-da-guarda", [640, 1195]],
  ["casa-de-armas-brancas.png", "casa-de-armas-brancas", [640, 1206]],
  ["espaco-multiuso-conceitual.png", "espaco-multiuso-conceitual", [746]],
  ["edificio-represa.png", "edificio-represa", [600, 900, 1217]],
  ["mapa-localizacao.png", "mapa-localizacao", [700, 1338]],
];

for (const [file, name, widths, crop] of photos) {
  for (const w of widths) {
    let img = sharp(path.join(SRC, file));
    if (crop) img = img.extract(crop);
    await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
}

// Logotipos: recorta margens transparentes, mantém proporção, PNG sem perdas.
const logos = [
  "logo-viva-flona", "logo-icmbio-cor", "logo-quattro-cor", "logo-icmbio-branco",
  "logo-quattro-branco", "logo-lei-rouanet-branco", "logo-minc-governo-branco",
];
const sizes = {};
for (const l of logos) {
  const buf = await sharp(path.join(SRC, `${l}.png`)).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
  // WebP com transparência, limitado a 640px de largura (2x o maior tamanho exibido).
  const out = await sharp(buf.data).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(OUT, `${l}.webp`));
  sizes[l] = [out.width, out.height];
}

// Imagem de compartilhamento (Open Graph) 1200x630.
await sharp(path.join(SRC, "fabrica-rio.png")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(path.join(OUT, "og-viva-flona.jpg"));
// Favicon a partir do logotipo.
await sharp(path.join(SRC, "logo-viva-flona.png")).trim({ threshold: 1 }).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("public/favicon.png");

console.log("logo sizes", JSON.stringify(sizes));
for (const [, name, widths, crop] of photos) {
  const m = await sharp(path.join(OUT, `${name}-${widths.at(-1)}.webp`)).metadata();
  console.log(name, m.width, m.height);
}
