# Organization launch readiness

This follow-up completes the presentation work requested in
[`LedgerBoardApp/ledgerboard#158`](https://github.com/LedgerBoardApp/ledgerboard/issues/158),
which is closed as completed. The original profile launched through
[`LedgerBoardApp/.github#1`](https://github.com/LedgerBoardApp/.github/pull/1).
This is a source-controlled release record, not proof that pending owner-only
avatar, social-preview, or signed-out rendering checks are complete.

## Readiness record

| Gate | Status / evidence | Responsible role |
| --- | --- | --- |
| Public profile repository | Verified public; this follow-up remains pending merge and signed-out review | Repository maintainer |
| Security baseline | [`LedgerBoardApp/ledgerboard#135`](https://github.com/LedgerBoardApp/ledgerboard/issues/135) closed; owners must confirm continuing compliance | Organization owner |
| Domain and HTTPS | On 2026-12-09, Pages reports the verified CNAME and HTTPS enforcement owned by `LedgerBoardApp/ledgerboard`; production run 48198467598 passed at commit `1517002de48089a1819be4781a0aaef8a55c6d49` | Domain owner |
| Product transfer | Complete; `LedgerBoardApp/ledgerboard` is the available canonical product repository | Organization owner |
| Canonical link migration | Complete in this follow-up's tracked public surfaces, pending merge | Product maintainer |
| Avatar and social image | Prior exports were uploaded on 2026-12-07; canonical Marketplace-icon replacements are tracked here but require an owner re-upload | Organization owner |
| Signed-out/narrow profile | Pending merge and public rendering | Repository maintainer |
| Private reporting and moderation | Private vulnerability reporting remains enabled in the profile and product repositories; private conduct reporting is retained | Organization owner |

The domain binding became a complete production cutover only after the verified
CNAME, approved certificate, and HTTPS enforcement were joined by the required
smoke test. The production gate requires `https://ledgerboard.app/` to serve
the self-contained product at the exact deployed revision; run 48198467598
passed that check for `1517002de48089a1819be4781a0aaef8a55c6d49`.

## Owner-only settings

- [x] Set the public display name to **LedgerBoard**.
- [x] Use the shipping-accurate description **Local-first Markdown Kanban for
  VS Code and the web. Your files stay yours.** Confirm the saved value through the GitHub
  organization API after applying it. Applied and read back on 2026-12-09.
- [ ] After merge, upload `assets/avatar.png` in **Organization settings >
  Profile** and inspect its circular crop at 32, 64, and 512 pixels. Upload
  `assets/social-preview.png` in this repository's **Settings > General > Social
  preview**. The previous organization-specific files were replaced in source
  but the new canonical-icon files have not been uploaded by source control.
- [x] Keep the organization website and community repository homepage at
  `https://ledgerboard.app/`. The exact-revision production cutover gate has
  passed at the canonical origin.
- [x] Review public contact email, social links, member visibility, and sponsorship.
  Publish only an authorized project contact; optional fields remain empty when
  no approved destination exists. No private maintainer information is added.
- [x] Verify the domain through GitHub's organization verification flow. DNS
  verification ownership and registrar recovery remain private.
  [`LedgerBoardApp/ledgerboard#132`](https://github.com/LedgerBoardApp/ledgerboard/issues/132)
  records the original domain work; current ownership has moved to the product
  repository, and the current production content now passes the gated smoke.
- [ ] Confirm multiple recoverable owners, enforced 2FA, least-privilege app/token
  access, recovery codes, registrar recovery, and an emergency owner path.
  Store identities and codes privately; this checklist stores roles only.
- [x] Enable private vulnerability reporting for each appropriate repository.
  Conduct guidance uses GitHub's private content reporting, not an unstaffed
  mailbox.
- [x] Keep this repository's description at **LedgerBoard organization profile,
  brand assets, and community guidance** with topics `ledgerboard`, `community`,
  `markdown`, and `local-first`.
- [ ] Pin the transferred product repository first and this community repository
  second. Review other pins intentionally.

## Link switch and public preview

- [ ] Merge this profile so `profile/README.md` and its absolute raw image URL
  exist on the public default branch.
- [x] Keep the Marketplace publisher/item identity at
  `ricky-g.ledgerboard`; a repository transfer does not transfer publisher
  ownership. The existing listing responds HTTP 200.
- [x] Replace product GitHub links in Markdown and issue-template configuration
  with verified `LedgerBoardApp/ledgerboard` paths, including source, changelog,
  documentation, contribution, support, discussions, and security destinations.
- [x] The production cutover gate passed before removing the coming-soon
  statement. Pages run 48198467598 served the self-contained product at
  `https://ledgerboard.app/` from exact revision
  `1517002de48089a1819be4781a0aaef8a55c6d49`.
- [x] Run the complete Node 22 validation and record exact commands, results, and
  any pre-merge default-branch URLs.
- [ ] Open the organization page signed out on desktop and at 375-pixel width.
  Confirm readable branding, circular avatar crop, meaningful alt text,
  horizontal layout, links, and GitHub light/dark themes.
- [x] Review every tracked public file and graphic for private paths, contacts,
  credentials, boards, hidden metadata, and unsubstantiated shipping claims.

## Inheritance and policy verification

GitHub uses the public `.github` repository for eligible missing community health
files. A repository's own file takes precedence; this does not install workflows,
rulesets, CODEOWNERS, or release settings into other repositories. Default issue
templates have repository-level override behavior; templates do not combine by
default. The product's own contribution, security, support, issue, and pull
request files remain authoritative.

- [ ] Confirm the product's own bug/feature forms, PR template, support guidance,
  supported security versions, and reporting route after this link migration.
- [ ] In an authorized test repository missing community files, inspect inherited
  contribution, conduct, support, security, issue, and PR surfaces. Do not create
  a public test product just to inspect inheritance.
- [ ] Confirm inherited `CODE_OF_CONDUCT` is appropriate where the product has no
  equivalent; do not treat licenses as automatically inherited.
- [ ] Keep full-SHA Actions, the product `quality` gate, privacy scanning,
  independent review, coverage requirements, and Marketplace release controls
  unchanged.

## Recovery

If a public link or image fails, revert the focused profile change through a
reviewed PR and restore the last verified links and exports. Organization
settings are not versioned by Git: an owner restores the recorded public values
and uploads the tracked previous avatar/social preview. Domain outages follow
the domain owner's private DNS/registrar runbook; never move the runtime to a
personal origin as an unreviewed fallback. Re-run link and signed-out checks
before declaring recovery complete.

## Follow-up validation log

Completed on 2026-12-09 with Node 22.23.5. No pre-merge-only HTTP failures were
observed: the banner path already exists on `main`, and every tracked public URL
returned HTTP 200.

| Check | Result |
| --- | --- |
| `npm ci --ignore-scripts --no-fund --no-audit` | Passed with Node 22.23.5; the locked renderer graph restored |
| Pre-fix `node --test` | Failed as expected: 3 regression failures for the missing canonical icon source, old export/wordmark, and stale transferred-repository copy |
| `node --test` | Passed with Node 22.23.5; 8 tests cover references, privacy, canonical icon provenance, native icon crops, Manrope/OFL sources, dimensions/pixels, shipping copy, and policy precedence |
| `python scripts/export-wordmark.py` | Passed; `wordmark.json` was unchanged after regeneration |
| `node scripts/export-assets.mjs` | Passed with Node 22.23.5; exported 5 SVG/PNG pairs and left every generated pixel set reproducible |
| Decoded-pixel and display-size review | Passed at native asset dimensions and 32/64 px avatar, 375/720 px banner, and 640 px social-preview sizes |
| `node scripts/check-public-links.mjs` | Passed with Node 22.23.5; 22 public links returned HTTP 200 |
| `git diff --check` | Passed |
| Production cutover smoke test | Passed on 2026-12-09 in Pages run 48198467598 for commit `1517002de48089a1819be4781a0aaef8a55c6d49`; canonical HTTPS, revision cache, offline, and isolated browser checks succeeded |

## Historical launch evidence

On 2026-12-07, the initial profile passed `npm ci`, six Node tests, deterministic
asset export, GFM rendering, and public-copy/privacy review. Public-link checks
then found 18 HTTP 200 responses and two expected HTTP 404 responses for new
default-branch image/policy URLs that did not yet exist before merge. The owner
uploaded the prior tracked avatar and social preview and verified the original
organization website settings.

The product transfer is now complete. Early on 2026-12-09, coordinator/domain
checks reported that `LedgerBoardApp/ledgerboard` owns the verified CNAME but the
apex still returned HTTP 404. Later that day, successful Pages run 48198467598
deployed exact main revision `1517002de48089a1819be4781a0aaef8a55c6d49` and its
production smoke passed at `https://ledgerboard.app/`. That check verified the
canonical origin, self-contained shell, service-worker revision cache, offline
reload, and isolated browser contexts. The earlier failure is historical, not the
current shipping state; Marketplace remains the primary product CTA.
