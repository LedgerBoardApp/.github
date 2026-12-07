# Organization launch readiness

Prepared for [Ricky-G/ledgerboard#158](https://github.com/Ricky-G/ledgerboard/issues/158).
This is a source-controlled launch record, not a claim that the launch is complete.
Record dated public evidence below as each unchecked gate is completed.
Private account and recovery records stay outside public source control.

## Readiness record

| Gate | Status / evidence | Responsible role |
| --- | --- | --- |
| Public profile repository | Verified public via GitHub API on 2026-12-07; profile content awaits merge | Repository maintainer |
| Security baseline | [Ricky-G/ledgerboard#135](https://github.com/Ricky-G/ledgerboard/issues/135) closed; owners must confirm continuing compliance | Organization owner |
| Domain and HTTPS | Verified 2026-12-07: Pages built, custom domain bound, approved apex/www certificate and enforced HTTPS; live landing page, not hosted app | Domain owner |
| Product transfer | Pending [Ricky-G/ledgerboard#136](https://github.com/Ricky-G/ledgerboard/issues/136); destination repository unavailable on 2026-12-07 | Organization owner |
| Canonical link migration | Pending [Ricky-G/ledgerboard#130](https://github.com/Ricky-G/ledgerboard/issues/130) | Product maintainer |
| Avatar and social image | Uploaded tracked avatar and repository social preview on 2026-12-07; GitHub confirmed avatar update and displayed social preview | Organization owner |
| Signed-out/narrow profile | Pending merge and public rendering | Repository maintainer |
| Private reporting and moderation | Private vulnerability reporting enabled in profile and product repositories; private GitHub conduct reporting route retained | Organization owner |

## Owner-only settings

- [x] Set public display name and description. Current display name is
  **LedgerBoardApp**, and description is
  **Local-first Markdown Kanban for VS Code and the web. Your files stay yours.**
  Applied and read back through the authenticated organization API on 2026-12-07;
  display name subsequently updated by the owner; website verified below.
- [x] Upload `assets/avatar.png` in organization settings. Inspect the circular
  crop and recognition at 32 and 64 pixels. Upload `assets/social-preview.png`
  in this repository's social preview settings; do not assume GitHub supports
  an organization-wide banner or social-preview field.
  Uploaded both on 2026-12-07; avatar success message and saved social preview
  inspected in GitHub settings.
- [x] After domain ownership, Pages, HTTPS, redirects, and verification pass,
  set the organization website to `https://ledgerboard.app`. Applied and read
  back via the organization API on 2026-12-07; community repository homepage
  is set to the same URL.
- [x] Review public contact email, social links, member visibility, and sponsorship.
  Publish only an authorized project contact; leave optional fields empty if none
  exists. Do not publish private maintainer addresses or enable sponsorship without
  a confirmed funding destination and policy.
  No public email, social identity, or sponsorship destination was added.
  Existing private member visibility is unchanged.
- [x] Verify the domain through GitHub's organization verification flow. Keep DNS
  verification ownership and registrar renewal/recovery in the private owner record.
  Domain setup completed separately under
  [Ricky-G/ledgerboard#132](https://github.com/Ricky-G/ledgerboard/issues/132);
  Pages API confirms `ledgerboard.app`, approved apex/www certificate, and HTTPS.
- [ ] Confirm multiple recoverable owners, enforced 2FA, least-privilege app/token
  access, recovery codes, registrar recovery, and an emergency owner access path.
  Store actual identities and codes privately; this checklist stores roles only.
- [x] Enable private vulnerability reporting for each appropriate repository.
  Read-only API checks confirm it is enabled in the profile and product repositories.
  Conduct guidance uses GitHub's private content reporting, not an unstaffed mailbox;
  actual inherited public surfaces are checked after publication below.
- [x] Set this repository's description to **LedgerBoard organization profile,
  brand assets, and community guidance** and topics to `ledgerboard`, `community`,
  `markdown`, `local-first`. Applied and verified via the repository and topics APIs
  on 2026-12-07. Set product topics/description in the product repository's
  transfer work, not by creating a second product here.
- [ ] Pin the verified transferred product first and this community repository second.
  Review any remaining pins intentionally; never pin an empty or unavailable destination.

## Link switch and public preview

- [ ] Merge this profile so `profile/README.md` and its absolute raw image URL
  exist on the public default branch. Relative links in an organization profile
  can resolve against the organization rather than the source repository.
- [x] Verify the existing Marketplace publisher/item identity before changing it.
  A repository transfer does not transfer the extension's publisher identity.
  Existing `ricky-g.ledgerboard` listing responds HTTP 200; identity unchanged.
- [ ] After transfer, replace product GitHub links in all Markdown and issue-template
  configuration with the verified `LedgerBoardApp/ledgerboard` paths. Check source,
  changelog, documentation, contribution, support, discussions, private security
  reporting, and filtered roadmap links, not just the repository redirect.
- [x] Once the domain gate passes, turn the intended website into a live profile
  link and remove the pre-launch domain wording. The website is explicitly a
  landing page and the hosted web application remains coming soon.
- [ ] Run `npm ci`, `npm test`, and `npm run check:links`; record exact commands,
  date, and result. Before merge, new default-branch URLs are expected to fail and
  must be recorded as pending, never silently accepted as successful links.
- [ ] Open the organization page signed out on desktop and at 375-pixel width.
  Confirm the product name is readable, banner scales without horizontal scrolling,
  alt text is meaningful with images disabled, tables remain usable, and all links
  lead to public authorized pages. Check GitHub light and dark themes.
- [ ] Review every tracked public file and graphic for private paths, contacts,
  credentials, boards, hidden metadata, and unsubstantiated shipping claims.

## Inheritance and policy verification

GitHub uses the public `.github` repository for eligible missing community health
files. A repository's own file takes precedence; this does not install workflows,
rulesets, CODEOWNERS, or release settings into other repositories. Default issue
templates have repository-level override behavior: do not assume templates combine.
The product already supplies CONTRIBUTING, SECURITY, SUPPORT, issue templates, and
a PR template. Leave those files authoritative and do not copy weaker defaults over them.

- [ ] Confirm the product's own bug/feature forms, PR template, support guidance,
  supported security versions, and reporting route after transfer.
- [ ] In an authorized test repository missing community files, inspect the inherited
  contribution, conduct, support, security, issue, and PR surfaces. Do not create
  a public test product or alter the product just to test inheritance.
- [ ] Confirm inherited CODE_OF_CONDUCT is appropriate where the product has none.
  Do not treat license files as automatically inherited: each repository needs
  its own explicit license.
- [ ] Keep full-SHA Actions, the product `quality` gate, privacy scan, review
  requirements, and protected Marketplace release controls unchanged.

## Recovery

If a public link or image fails after launch, revert the focused profile change
through a reviewed PR and restore the last verified links/exports. Organization
settings are not versioned by Git: an owner restores the recorded previous public
values and uploads the tracked previous avatar/social preview. Domain outages
follow the domain owner's private DNS/registrar runbook; never move the runtime to
a personal origin as an unreviewed fallback. Re-run link and signed-out checks
before declaring recovery complete.

## Final validation log

Pre-launch checks on 2026-12-07, performed by the repository maintainer:

| Check | Result |
| --- | --- |
| `npm ci --ignore-scripts --no-fund --no-audit` | Passed with Node 22.23.5; locked renderer restored |
| `node --test` | Passed, 6 tests; references, alt text, privacy, export dimensions/pixels, contrast, honest copy, and policy precedence |
| `node scripts/export-assets.mjs` | Passed, 5 reproducible SVG/PNG pairs |
| `node scripts/check-public-links.mjs` | 18 HTTP 200 results; 2 HTTP 404 results for new default-branch SECURITY.md and banner, pending merge; command correctly failed |
| `git diff --check` | Passed |
| GitHub Markdown API, GFM mode | Passed: product heading, resource table, and image alt text render |
| Graphic inspection | Avatar at 512 and 32 pixels; banner at 1280 and 375 pixels; light logo and social preview inspected; legible and unclipped |
| Product policy inventory via GitHub contents API | CONTRIBUTING, SECURITY, SUPPORT, product issue forms/config, and PR template exist; product files untouched |
| Organization/repository metadata API readback | Public repository, display name, description, and topics verified; organization website remains unset |

The host's default npm command shell could not resolve Node for scripts;
`npm test` passed via a PowerShell shell override, and checks above
also ran directly under the checksum-verified Node 22 executable. This does not
change contributor commands or the Linux CI configuration.

## Domain-ready publication follow-up

On 2026-12-07, the domain owner confirmed readiness. Fresh checks found apex
and `www` both reach `https://ledgerboard.app/` with HTTP 200; Pages reports
`built`, the custom domain bound, `https_enforced: true`, and an approved
certificate for both names. The page says the web application is coming soon.
The profile links this landing page without claiming the hosted client is available.

Organization website and community repository homepage were applied and read back.
The tracked avatar was uploaded and GitHub confirmed the profile picture update;
the tracked social preview was uploaded and inspected in repository settings.
No private contact information, recovery settings, funding destination, or
product policy was changed.

The destination product repository still returns HTTP 404. Working source,
support, roadmap, and policy links therefore remain at the existing product
repository until its separate transfer is complete.

Signed-out organization rendering, mobile GitHub layout, actual inheritance
surfaces, and community pinning are checked after this profile is merged.
Final product links and product-first pinning remain blocked only by transfer.
The GFM API and resized images are not substitutes for those launch checks.
For each remaining gate record date, role, exact command or UI check, result,
and public evidence where safe. Do not record credentials, recovery codes,
or registrar contacts.
