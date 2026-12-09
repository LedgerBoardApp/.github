# LedgerBoard community

This public repository contains the [organization overview](profile/README.md),
[brand kit](assets/README.md), and default community guidance for LedgerBoardApp.
It does not contain a copy of the product.

The product lives at
[LedgerBoardApp/ledgerboard](https://github.com/LedgerBoardApp/ledgerboard).
The Marketplace extension and self-contained web application at
[ledgerboard.app](https://ledgerboard.app/) are available now. The production
cutover passed against an exact deployed product revision; launch evidence is
recorded in [launch readiness](docs/launch-readiness.md).
Repository-specific policies take precedence over these organization defaults.
See [launch readiness](docs/launch-readiness.md) for the domain,
profile settings, and owner-only recovery steps.

## Maintaining this repository

Use Node 22 LTS:

```powershell
npm ci
npm test
npm run check:links
```

`npm test` checks Markdown references, alt text, public-copy privacy, SVG safety,
export dimensions and reproducibility, and policy precedence. `check:links`
additionally requests every public HTTPS link; network failures block validation.
After editing a tracked brand source or the export generator, run
`npm run assets:export` and commit the source, SVG, and PNG changes together.
Rendering, domain ownership, production smoke checks, and account settings still
require the recorded owner checks; domain ownership alone is not proof that the
web application is serving.

No product release automation, Marketplace credentials, or organization secrets
belong here. New workflows must use full-SHA Actions, read-only PR permissions,
timeouts, and no product release environments.

Code, documentation, and graphics are [MIT licensed](LICENSE); see the
[asset attribution and usage notes](assets/README.md).
