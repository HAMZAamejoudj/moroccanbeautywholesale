// Builds the homepage hero carousel images: one 4:3 art direction, two widths each (WebP).
// Output: public/images/hero/<name>-<width>.webp   — run: node scripts/build-hero-images.mjs
import sharp from "sharp";
import path from "path";
import fs from "fs";

const root = path.resolve(import.meta.dirname, "..");
const img = (p) => path.join(root, "public/images", p);
const out = path.join(root, "public/images/hero");
fs.mkdirSync(out, { recursive: true });

// crop boxes are in source pixels (4:3)
const slides = {
  wholesale: { src: "hero-products-showcase.webp" }, // 1280x960, labelled product range
  "private-label": { src: "products/kessa-glove-custom-logo.webp" }, // gloves with "your logo here" bands
  hammam: { src: "products/moroccan-hammam-kit.webp", crop: { left: 0, top: 480, width: 900, height: 675 } }, // black soap, ghassoul, kessa
};
const WIDTHS = [720, 1280];

for (const [name, s] of Object.entries(slides)) {
  let base = sharp(img(s.src));
  if (s.crop) base = base.extract(s.crop);
  const buf = await base.toBuffer();
  const { width: srcW } = await sharp(buf).metadata();
  for (const w of WIDTHS) {
    const W = Math.min(w, srcW); // never upscale
    const file = path.join(out, `${name}-${w}.webp`);
    await sharp(buf).resize(W, Math.round((W * 3) / 4), { fit: "cover" }).webp({ quality: 78 }).toFile(file);
    console.log(path.relative(root, file), W + "px", (fs.statSync(file).size / 1024).toFixed(0) + "KB");
  }
}
