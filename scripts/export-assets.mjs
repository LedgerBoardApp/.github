import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const colors = {
  dark: '#17202a',
  light: '#f7f9f7',
  muted: '#829197',
  accent: '#e24a35',
};

const iconUrl = new URL('../assets/source/extension-icon.png', import.meta.url);
const iconBuffer = readFileSync(iconUrl);
const canonicalIconSha256 =
  'df4448f7c115bcbcbc774e0751bca3026617bad06cd3fe427cbfb4eef32125e0';
if (createHash('sha256').update(iconBuffer).digest('hex') !== canonicalIconSha256) {
  throw new Error('assets/source/extension-icon.png is not the canonical Marketplace icon');
}
const iconDataUri = `data:image/png;base64,${iconBuffer.toString('base64')}`;
const wordmarkSource = JSON.parse(
  readFileSync(new URL('../assets/source/wordmark.json', import.meta.url), 'utf8'),
);
const wordmarkPath = wordmarkSource.d;

export const brand = {
  icon: {
    repository: 'LedgerBoardApp/ledgerboard',
    ref: 'main',
    sourcePath: 'images/icon.png',
    path: 'assets/source/extension-icon.png',
    sha256: canonicalIconSha256,
  },
  wordmark: {
    family: 'Manrope',
    weight: wordmarkSource.weight,
    license: 'SIL Open Font License 1.1',
    fontPath: 'assets/source/Manrope-Variable.ttf',
    outlinePath: 'assets/source/wordmark.json',
    pathData: wordmarkPath,
  },
};

function image(x, y, size) {
  return `<image x="${x}" y="${y}" width="${size}" height="${size}" href="${iconDataUri}"/>`;
}

function wordmark(x, baseline, scale, color) {
  const left = x - wordmarkSource.bounds[0] * scale;
  return `<path transform="translate(${left} ${baseline}) scale(${scale} -${scale})" d="${wordmarkPath}" fill="${color}"/>`;
}

function svg(width, height, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title"><title id="title">LedgerBoard</title>${content}</svg>\n`;
}

export const assets = [
  {
    name: 'avatar',
    width: 512,
    height: 512,
    source: svg(
      512,
      512,
      `<rect width="512" height="512" rx="64" fill="${colors.dark}"/>${image(0, 0, 512)}`,
    ),
  },
  ...['dark', 'light'].map(theme => ({
    name: `logo-${theme}`,
    width: 256,
    height: 256,
    iconRegion: { left: 0, top: 0, width: 256, height: 256 },
    source: svg(
      256,
      256,
      `<rect width="256" height="256" fill="${colors[theme]}"/>${image(0, 0, 256)}`,
    ),
  })),
  {
    name: 'banner',
    width: 1280,
    height: 320,
    iconRegion: { left: 40, top: 32, width: 256, height: 256 },
    source: svg(
      1280,
      320,
      `<rect width="1280" height="320" fill="${colors.dark}"/>` +
      `${image(40, 32, 256)}${wordmark(350, 210, 0.052, colors.light)}`,
    ),
  },
  {
    name: 'social-preview',
    width: 1280,
    height: 640,
    iconRegion: { left: 512, top: 64, width: 256, height: 256 },
    source: svg(
      1280,
      640,
      `<rect width="1280" height="640" fill="${colors.dark}"/>` +
      `${image(512, 64, 256)}${wordmark(240, 535, 0.065, colors.light)}`,
    ),
  },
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
