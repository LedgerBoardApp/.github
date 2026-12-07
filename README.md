# LedgerBoard community

This public repository contains the [organization overview](profile/README.md),
[brand kit](assets/README.md), and default community guidance for LedgerBoardApp.
It does not contain a copy of the product.

The product currently lives at [Ricky-G/ledgerboard](https://github.com/Ricky-G/ledgerboard).
The canonical website is [ledgerboard.app](https://ledgerboard.app), currently a
landing page rather than the hosted web application.
Repository-specific policies take precedence over these organization defaults.
See [launch readiness](docs/launch-readiness.md) for the gated transfer, domain,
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
After editing SVG sources, run `npm run assets:export` and commit the exports.
Rendering, domain ownership, and account settings still require the recorded
owner checks; an HTTP success is not proof of ownership or visual correctness.

No product release automation, Marketplace credentials, or organization secrets
belong here. New workflows must use full-SHA Actions, read-only PR permissions,
timeouts, and no product release environments.

Code, documentation, and graphics are [MIT licensed](LICENSE); see the
[asset attribution and usage notes](assets/README.md).
