import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import { assets, colors, render } from '../scripts/export-assets.mjs';
import { checkDocument, contentFiles, publicCopyErrors, references, root } from '../scripts/check-content.mjs';

test('all public Markdown, SVG and template references exist and have image alt text', async () => {
  for (const file of await contentFiles()) {
    assert.deepEqual(await checkDocument(file, await readFile(file, 'utf8')), [], path.relative(root, file));
  }
});

test('broken references, missing alt text and private copy fail', async () => {
  const file = path.join(root, 'README.md');
  const errors = await checkDocument(file, '![](missing-image.png)\n[broken](missing-document.md)');
  assert.equal(errors.length, 3);
  assert.ok(publicCopyErrors('C:' + '\\Users\\example\\board.md').length);
  assert.ok(publicCopyErrors('person' + '@example.org').length);
  assert.ok(publicCopyErrors('https://' + 'localhost/private').length);
  assert.deepEqual(publicCopyErrors('https://github.com/LedgerBoardApp'), []);
  assert.equal(references('<img src="image.png" alt="Board">')[0].alt, 'Board');
  assert.ok((await checkDocument(file, '<img src="missing.png">')).includes('missing alt text: missing.png'));
});

test('export dimensions, safe SVG and regenerated decoded pixels match', async () => {
  for (const asset of assets) {
    assert.equal(await readFile(path.join(root, 'assets', `${asset.name}.svg`), 'utf8'), asset.source);
    assert.doesNotMatch(asset.source, /<(?:script|foreignObject|text)\b|\bon\w+=/i);
    for (const match of asset.source.matchAll(/\b(?:xlink:)?href="([^"]+)"/g)) {
      assert.match(match[1], /^data:image\/png;base64,/);
    }
    const png = await readFile(path.join(root, 'assets', `${asset.name}.png`));
    const metadata = await sharp(png).metadata();
    assert.equal(metadata.width, asset.width);
    assert.equal(metadata.height, asset.height);
    assert.deepEqual(await sharp(png).raw().toBuffer(), await sharp(await render(asset)).raw().toBuffer(), asset.name);
  }
});

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('essential text and graphical-object colors meet documented thresholds', () => {
  assert.ok(contrast(colors.dark, colors.light) >= 7);
  assert.ok(contrast(colors.dark, colors.accent) >= 3);
});

test('canonical extension icon is tracked byte-for-byte with the Marketplace source', async () => {
  let icon;
  try {
    icon = await readFile(path.join(root, 'assets', 'source', 'extension-icon.png'));
  } catch {
    assert.fail('assets/source/extension-icon.png must contain the canonical extension icon');
  }
  assert.equal(
    createHash('sha256').update(icon).digest('hex'),
    'df4448f7c115bcbcbc774e0751bca3026617bad06cd3fe427cbfb4eef32125e0',
  );
  const metadata = await sharp(icon).metadata();
  assert.equal(metadata.width, 256);
  assert.equal(metadata.height, 256);

  for (const asset of assets) {
    const embeds = [...asset.source.matchAll(/\bhref="data:image\/png;base64,([^"]+)"/g)];
    assert.equal(embeds.length, 1, asset.name);
    assert.deepEqual(Buffer.from(embeds[0][1], 'base64'), icon, asset.name);
  }
});

test('exports retain a native canonical icon crop and a licensed sans-serif wordmark', async () => {
  let sourceIcon;
  try {
    sourceIcon = await readFile(path.join(root, 'assets', 'source', 'extension-icon.png'));
  } catch {
    assert.fail('canonical icon source is required to verify native asset crops');
  }
  const icon = await sharp(sourceIcon)
    .ensureAlpha().raw().toBuffer();
  const nativeCrops = assets.filter(asset => asset.iconRegion);
  assert.ok(nativeCrops.length >= 4);

  for (const asset of nativeCrops) {
    const crop = await sharp(await readFile(path.join(root, 'assets', `${asset.name}.png`)))
      .extract(asset.iconRegion).ensureAlpha().raw().toBuffer();
    assert.deepEqual(crop, icon, asset.name);
  }

  const generator = await readFile(path.join(root, 'scripts', 'export-assets.mjs'), 'utf8');
  assert.match(generator, /Manrope/);
  assert.match(generator, /SIL Open Font License 1\.1/);
  assert.match(generator, /wordmarkPath/);
  assert.doesNotMatch(generator, /Original 5x7 letter shapes/);
  const font = await readFile(path.join(root, 'assets', 'source', 'Manrope-Variable.ttf'));
  assert.equal(
    createHash('sha256').update(font).digest('hex'),
    '3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6',
  );
  const license = await readFile(path.join(root, 'assets', 'source', 'OFL-Manrope.txt'), 'utf8');
  assert.match(license, /SIL OPEN FONT LICENSE Version 1\.1/);
  const wordmark = JSON.parse(
    await readFile(path.join(root, 'assets', 'source', 'wordmark.json'), 'utf8'),
  );
  assert.equal(wordmark.font, 'Manrope');
  assert.equal(wordmark.weight, 700);
  assert.ok(wordmark.d.includes('M'));
  for (const asset of assets) assert.doesNotMatch(asset.source, /<text\b/i);
});

test('public content uses transferred links and does not overstate the hosted web app', async () => {
  const files = await contentFiles();
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    assert.doesNotMatch(text, /github\.com\/Ricky-G\/ledgerboard/i, path.relative(root, file));
    assert.doesNotMatch(text, /transfer is pending|until the transfer is verified/i, path.relative(root, file));
  }

  const profile = await readFile(path.join(root, 'profile', 'README.md'), 'utf8');
  assert.match(profile, /not shipping capabilities/);
  assert.match(profile, /does not\s+promise unlimited hosted infrastructure/);
  assert.match(profile, /Marketplace/);
  assert.doesNotMatch(profile, /web application is coming soon/i);
  assert.match(profile, /web application is available/i);
  assert.doesNotMatch(profile, /landing page rather than the hosted web application/i);
  const startHere = profile.slice(profile.indexOf('## Start here'));
  assert.ok(startHere.indexOf('marketplace.visualstudio.com') < startHere.indexOf('https://ledgerboard.app/'));
  assert.ok(references(profile).filter(ref => ref.target.includes('github.com/LedgerBoardApp/ledgerboard')).length >= 8);
  assert.ok(references(profile).some(ref => ref.target === 'https://ledgerboard.app/'));

  const brandDocs = await readFile(path.join(root, 'assets', 'README.md'), 'utf8');
  assert.match(brandDocs, /LedgerBoardApp\/ledgerboard\/blob\/main\/images\/icon\.png/);
  assert.match(brandDocs, /Manrope/);
  assert.match(brandDocs, /SIL Open Font License 1\.1/);

  const readiness = await readFile(path.join(root, 'docs', 'launch-readiness.md'), 'utf8');
  assert.match(readiness, /HTTP 404/);
  assert.match(readiness, /1517002de48089a1819be4781a0aaef8a55c6d49/);
  assert.match(readiness, /48198467598/);
  assert.match(readiness, /production smoke passed/i);
  assert.match(readiness, /domain binding.*production cutover/is);
});

test('default guidance defers to product-specific security, contribution and support policies', async () => {
  for (const name of ['CONTRIBUTING', 'SECURITY', 'SUPPORT', 'CODE_OF_CONDUCT']) {
    const text = await readFile(path.join(root, `${name}.md`), 'utf8');
    assert.match(text, /authoritative|takes? precedence/);
  }
  const guide = await readFile(path.join(root, 'CONTRIBUTING.md'), 'utf8');
  for (const required of ['quality', 'privacy', 'full-SHA', 'Marketplace', 'coverage']) assert.ok(guide.includes(required));
  const security = await readFile(path.join(root, 'SECURITY.md'), 'utf8');
  assert.match(security, /Do not open a public issue/);
  assert.match(security, /If that private reporting control is unavailable/);
});
