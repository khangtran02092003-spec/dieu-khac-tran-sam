// Nén ảnh chủ web tải lên qua /admin (public/uploads) thành WebP nhiều kích thước.
// Chạy tự động trước `npm run dev` và `npm run build`, nên ảnh chụp điện thoại vài MB
// vẫn hiện nhanh trên website mà chủ web không phải tự nén.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const IN = 'public/uploads';
const OUT = 'public/_up';
const META = 'src/data/upload-meta.json';
const WIDTHS = [480, 960, 1600, 2400];

fs.mkdirSync(OUT, { recursive: true });
const files = fs.existsSync(IN) ? fs.readdirSync(IN).filter((f) => /\.(jpe?g|png|webp|avif|heic)$/i.test(f)) : [];
const meta = {};
let made = 0;

for (const f of files) {
  const src = path.join(IN, f);
  // Giữ cả đuôi file trong tên để sen.jpg và sen.png không đè lên nhau
  const base = f.replace(/[^a-zA-Z0-9-_]+/g, '-').toLowerCase();
  try {
    const img = sharp(src).rotate();
    const { width = 0, height = 0 } = await img.metadata().then((m) => (m.orientation >= 5 ? { width: m.height, height: m.width } : m));
    const widths = WIDTHS.filter((w) => w <= width);
    if (!widths.length) widths.push(width);
    const srcTime = fs.statSync(src).mtimeMs;
    for (const w of widths) {
      const out = path.join(OUT, `${base}-${w}.webp`);
      if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcTime) continue;
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
      made++;
    }
    const { dominant } = await sharp(src).stats();
    const color = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
    meta[`/uploads/${f}`] = { base, w: width, h: height, widths, color };
  } catch (e) {
    console.warn(`Bỏ qua ${f}: ${e.message}`);
  }
}

fs.writeFileSync(META, JSON.stringify(meta, null, 2) + '\n');
console.log(`Ảnh tải lên: ${files.length} ảnh, tạo mới ${made} bản WebP.`);
