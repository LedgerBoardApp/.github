import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const colors = {
  dark: '#17202a', light: '#f7faf9', muted: '#829298', accent: '#e94b35',
};

// Original geometric mark: three ledger lanes, with a card progressing across them.
const mark = (foreground) => `
  <rect x="40" y="48" width="176" height="160" rx="24" fill="none" stroke="${foreground}" stroke-width="12"/>
  <path d="M99 64v128M157 64v128" fill="none" stroke="${foreground}" stroke-width="8"/>
  <rect x="55" y="76" width="29" height="18" rx="4" fill="${foreground}"/>
  <rect x="113" y="112" width="29" height="18" rx="4" fill="${foreground}"/>
  <rect x="172" y="148" width="29" height="18" rx="4" fill="${colors.accent}"/>`;

// Original 5x7 letter shapes avoid system fonts and third-party font licensing.
const letters = {
  L: ['10000','10000','10000','10000','10000','10000','11111'],
  E: ['11111','10000','10000','11110','10000','10000','11111'],
  D: ['11110','10001','10001','10001','10001','10001','11110'],
  G: ['01111','10000','10000','10111','10001','10001','01111'],
  R: ['11110','10001','10001','11110','10100','10010','10001'],
  B: ['11110','10001','10001','11110','10001','10001','11110'],
  O: ['01110','10001','10001','10001','10001','10001','01110'],
  A: ['01110','10001','10001','11111','10001','10001','10001'],
};

function wordmark(x, y, scale, color) {
  return [...'LEDGERBOARD'].map((letter, index) =>
    letters[letter].flatMap((row, dy) => [...row].flatMap((pixel, dx) =>
      pixel === '1' ? [`<rect x="${x + (index * 6 + dx) * scale}" y="${y + dy * scale}" width="${scale}" height="${scale}" fill="${color}"/>`] : []
    )).join('')
  ).join('');
}

function svg(width, height, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title"><title id="title">LedgerBoard</title>${content}</svg>\n`;
}

export const assets = [
  { name: 'avatar', width: 512, height: 512, source: svg(512, 512,
    `<rect width="512" height="512" rx="64" fill="${colors.dark}"/><g transform="scale(2)">${mark(colors.light)}</g>`) },
  ...['dark', 'light'].map(theme => ({
    name: `logo-${theme}`, width: 256, height: 256,
    source: svg(256, 256, `<rect width="256" height="256" fill="${colors[theme]}"/>${mark(colors[theme === 'dark' ? 'light' : 'dark'])}`),
  })),
  { name: 'banner', width: 1280, height: 320, source: svg(1280, 320,
    `<rect width="1280" height="320" fill="${colors.dark}"/><g transform="translate(40 32)">${mark(colors.light)}</g>${wordmark(340, 125, 11, colors.light)}`) },
  { name: 'social-preview', width: 1280, height: 640, source: svg(1280, 640,
    `<rect width="1280" height="640" fill="${colors.dark}"/><g transform="translate(512 40)">${mark(colors.light)}</g>${wordmark(190, 380, 14, colors.light)}`) },
];

export async function render(asset) {
  return sharp(Buffer.from(asset.source)).png().toBuffer();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await mkdir(new URL('../assets/', import.meta.url), { recursive: true });
  for (const asset of assets) {
    await writeFile(new URL(`../assets/${asset.name}.svg`, import.meta.url), asset.source);
    await writeFile(new URL(`../assets/${asset.name}.png`, import.meta.url), await render(asset));
  }
  console.log(`Exported ${assets.length} SVG/PNG pairs.`);
}
