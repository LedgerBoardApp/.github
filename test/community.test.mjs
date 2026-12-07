import assert from 'node:assert/strict';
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
    assert.doesNotMatch(asset.source, /<(?:script|foreignObject|image|text)\b|\bon\w+=|href=/i);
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

test('profile links the live landing page without promising a hosted app or transferred product', async () => {
  const profile = await readFile(path.join(root, 'profile', 'README.md'), 'utf8');
  assert.match(profile, /not shipping capabilities/);
  assert.match(profile, /does not\s+promise unlimited hosted infrastructure/);
  assert.match(profile, /landing page/);
  assert.match(profile, /web application is coming soon/);
  assert.match(profile, /until the transfer is verified/);
  assert.ok(references(profile).filter(ref => ref.target.includes('github.com/Ricky-G/ledgerboard')).length >= 8);
  assert.ok(references(profile).some(ref => ref.target === 'https://ledgerboard.app'));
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
