# LedgerBoard brand kit

The primary mark is the exact icon used by the shipped VS Code extension.
[`assets/source/extension-icon.png`](source/extension-icon.png) is copied
byte-for-byte from
[`LedgerBoardApp/ledgerboard` at `main:images/icon.png`](https://github.com/LedgerBoardApp/ledgerboard/blob/main/images/icon.png),
which `package.json` declares in the Marketplace-facing `icon` field. The mark
is not redrawn or recolored in this kit. It remains subject to the
[product's license](https://github.com/LedgerBoardApp/ledgerboard/blob/main/LICENSE).

The wordmark is Manrope 700, a contemporary sans serif licensed under the
[SIL Open Font License 1.1](source/OFL-Manrope.txt). The tracked
[font source](source/Manrope-Variable.ttf) is converted to inspectable SVG path
data in [`wordmark.json`](source/wordmark.json), so exports contain no live text,
system-font lookup, external font, or network request.

## Reproducible sources and exports

[`scripts/export-assets.mjs`](../scripts/export-assets.mjs) embeds the tracked
canonical PNG and generated Manrope paths, then writes every SVG and PNG pair.
Run Node 22 and `npm ci`, then:

```powershell
npm run assets:export
```

To regenerate the wordmark outlines after an intentional font, weight, spacing,
or wording change, install the pinned development-only font tool and run:

```powershell
python -m pip install -r scripts/requirements-assets.txt
python scripts/export-wordmark.py
npm run assets:export
```

Commit the tracked font, license, outline JSON, SVG, and PNG changes together.
The test suite verifies the canonical icon hash and dimensions, safe SVG
structure, export dimensions, and decoded PNG pixels rather than
platform-specific PNG byte encoding.

| Asset | Export size | Use |
| --- | --- | --- |
| [Avatar](avatar.png) / [SVG](avatar.svg) | 512 x 512 | Organization avatar; inspect the circular crop at 32 and 64 pixels |
| [Dark logo](logo-dark.png) / [SVG](logo-dark.svg) | 256 x 256 | Canonical product logo on dark surfaces |
| [Light logo](logo-light.png) / [SVG](logo-light.svg) | 256 x 256 | Canonical product logo with a light-surface filename |
| [Banner](banner.png) / [SVG](banner.svg) | 1280 x 320 | Organization README image, not an account-banner setting |
| [Social preview](social-preview.png) / [SVG](social-preview.svg) | 1280 x 640 | Repository social preview upload |

The banner and social preview keep a native 256 x 256 copy of the canonical icon.
The avatar scales that same file to remain recognizable in GitHub's small
circular crop. Do not redraw, rotate, recolor, distort, or add effects to the icon.

## Color and usage

| Color | Value | Role |
| --- | --- | --- |
| Ink | `#17202a` | Canonical icon background and dark presentation surface |
| Paper | `#f7f9f7` | Canonical icon highlight and wordmark on ink |
| Slate | `#829197` | Canonical icon panel color |
| Coral | `#e24a35` | Canonical icon progress accent |

Ink/paper exceeds WCAG AAA's 7:1 text threshold. Coral/ink exceeds 3:1 for
graphical objects. Keep clear space equal to at least 12.5% of the icon's width.
Use the complete PNGs for GitHub uploads. Use the SVGs as inspectable, web-safe
sources and the original Marketplace icon for the mark itself.

The organization-specific exports and Manrope outlines are MIT licensed by this
repository under [LICENSE](../LICENSE); the canonical icon remains governed by
the product license linked above, and Manrope remains governed by its OFL. A
copyright license is not endorsement or permission to impersonate the project.

## Owner-only upload

After merge, an organization owner must open **Organization settings > Profile**
and replace the avatar with `assets/avatar.png`, then inspect the circular crop
at 32, 64, and 512 pixels. In this repository's **Settings > General > Social
preview**, upload `assets/social-preview.png`. These UI steps cannot be proved
by source control; tracked files are ready for upload, not evidence of a live
replacement. Re-run signed-out desktop/mobile checks after both uploads.
