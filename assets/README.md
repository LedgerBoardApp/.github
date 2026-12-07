# LedgerBoard brand kit

The original mark shows three ledger lanes and a card progressing through them.
It is independent of third-party product logos. The accompanying geometric
LEDGERBOARD wordmark uses original 5x7 letter shapes, not an installed font.
The product name also appears as real text in the organization README for
screen readers and narrow layouts.

## Sources, exports, and license

[The source generator](../scripts/export-assets.mjs) defines every shape, letter,
color, and export size. Run `npm ci` then `npm run assets:export`; commit the
generated SVG and PNG pairs. No paid fonts, font files, external images, or
network resources are used. Node and the locked Sharp renderer reproduce the
exports. Tests compare decoded pixels rather than platform-specific PNG encoding.

| Asset | Export size | Use |
| --- | --- | --- |
| [Avatar](avatar.png) / [SVG](avatar.svg) | 512 x 512 | Organization avatar; also inspect at 32 x 32 |
| [Dark logo](logo-dark.png) / [SVG](logo-dark.svg) | 256 x 256 | Dark surfaces |
| [Light logo](logo-light.png) / [SVG](logo-light.svg) | 256 x 256 | Light surfaces |
| [Banner](banner.png) / [SVG](banner.svg) | 1280 x 320 | Embedded README image, not a GitHub account banner setting |
| [Social preview](social-preview.png) / [SVG](social-preview.svg) | 1280 x 640 | Repository social preview upload |

This original artwork and its source are MIT licensed under [LICENSE](../LICENSE).
There is no third-party artwork or font attribution required for these assets.
LedgerBoard's product is independently MIT licensed by its existing contributors;
this kit does not relicense their work. A copyright license is not endorsement
or permission to impersonate the project.

## Color and usage

| Color | Value | Role |
| --- | --- | --- |
| Ink | `#17202a` | Dark background and light-mode mark |
| Paper | `#f7faf9` | Light background and dark-mode mark |
| Slate | `#829298` | Reserved secondary palette; not small text |
| Coral | `#e94b35` | Progress card accent; never the sole status signal |

Ink/paper exceeds WCAG AAA's 7:1 text threshold. Coral/ink exceeds 3:1 for
graphical objects. Coral/paper is not used for essential small text. The
accent's position and shape distinguish it even without color.

Keep at least 32 units of clear space in a 256-unit mark canvas. Avatar content
stays within the central circle-safe region. Do not crop, stretch, rotate,
recolor arbitrarily, add third-party brand elements, or use the mark to imply
Microsoft, VS Code, or another vendor endorsement. Use the complete PNG for
GitHub uploads; SVG is the editable/web-safe source. Do not use pixel wordmarks
at tiny sizes: use the mark alone below 160 pixels of available width.

Owner review and signed-out/mobile checks are recorded in
[launch readiness](../docs/launch-readiness.md). Tracked exports are ready for
review, not proof that an organization avatar or social preview has been uploaded.
