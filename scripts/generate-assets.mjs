/**
 * Генерация статических ассетов: PNG-иконок из favicon.svg и OG-обложки 1200×630.
 * Запуск: node scripts/generate-assets.mjs
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const pub = path.join(root, 'public');
const svg = await readFile(path.join(pub, 'favicon.svg'));

await sharp(svg).resize(32, 32).png().toFile(path.join(pub, 'favicon-32.png'));
await sharp(svg).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(svg).resize(192, 192).png().toFile(path.join(pub, 'icon-192.png'));
await sharp(svg).resize(512, 512).png().toFile(path.join(pub, 'icon-512.png'));

// --- OG-обложка ---
const W = 1200;
const H = 630;
const INK = '#0e1116';

// Силуэт паровоза из логотипа (векторный путь из компонента LocomotiveMark.astro)
const markSource = await readFile(path.join(root, 'src/components/LocomotiveMark.astro'), 'utf8');
const locoPath = markSource.match(/\sd="([^"]+)"/)?.[1] ?? '';

const photo = await sharp(path.join(root, 'src/assets/images/cover-relsorez.jpg'))
  .resize(640, H, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.92 })
  .toBuffer();

const gradient = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${INK}" stop-opacity="1"/>
        <stop offset="0.55" stop-color="${INK}" stop-opacity="0.95"/>
        <stop offset="1" stop-color="${INK}" stop-opacity="0.15"/>
      </linearGradient>
    </defs>
    <rect x="520" y="0" width="680" height="${H}" fill="url(#g)"/>
  </svg>`,
);

const text = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(64 50) scale(0.235)" fill="#ffffff"><path d="${locoPath}"/></g>
    <text x="222" y="96" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" letter-spacing="2.4" fill="#ff6b00">ЖЕЛДОРКОМПЛЕКТ-ЕКАТЕРИНБУРГ</text>

    <text x="64" y="208" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700" fill="#ffffff">Путевой инструмент</text>
    <text x="64" y="272" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700" fill="#ff6b00">и оборудование</text>
    <text x="64" y="336" font-family="Arial, Helvetica, sans-serif" font-size="52" font-weight="700" fill="#ffffff">для железной дороги</text>

    <text x="64" y="402" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#b8c1cd">9 категорий: от ручного инструмента до электроагрегатов</text>

    <rect x="64" y="508" width="56" height="4" fill="#ff6b00"/>
    <text x="64" y="556" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" fill="#ffffff">С 1999 года</text>
    <text x="222" y="556" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#8e99a8">·</text>
    <text x="248" y="556" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" fill="#ffffff">Доставка по России</text>
    <text x="484" y="556" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#8e99a8">·</text>
    <text x="510" y="556" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" fill="#ffffff">Гарантия и качество</text>
  </svg>`,
);

await sharp({
  create: { width: W, height: H, channels: 3, background: INK },
})
  .composite([
    { input: photo, left: W - 640, top: 0 },
    { input: gradient, left: 0, top: 0 },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(pub, 'og-cover.jpg'));

console.log('OK: favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, og-cover.jpg');
