# CLAUDE.md — PADLORE

Shopify Online Store 2.0 theme (base: Dawn 16.1.1) for **PADLORE**, a brand of
artistic, customizable mouse pads and desk mats. Slogan: *Your Pad. Your Story.*

## Read first (do not duplicate them here)

1. `PADLORE.md` — project guide: brand, art direction, decisions, **restart
   point** (current state, remaining work, known issues, next step), roadmap,
   step log. Update its restart point and log at the end of every step.
2. `CAHIER_DES_CHARGES.md` — official specification V1 from the founder.
   Decisions recorded later in `PADLORE.md` take precedence over it.

## Working with the founder

- The founder is a beginner: always answer **in French, in simple words**.
  All text visible on the site is **in English**. ChatGPT is the project
  manager; the founder gives the go-ahead.
- **One step at a time.** Present the plan (or two directions, with a
  recommendation) and wait for approval before coding a new section or phase.
  Show computer + phone results (screenshots or videos from a local
  simulation, clearly labelled as simulations — the store is password
  protected and Claude cannot open it).
- Never invent facts on the site: no fake reviews, sales figures, urgency,
  delivery times, product properties or certifications. No paid apps or
  services. Never ask for passwords or secret keys.
- Do not redesign validated sections without the founder's agreement.
- End of each step: summary (done, files, problems), then commit + push to
  `main` (attribution lines from the system reminder).

## Git ↔ Shopify sync (important)

- The store `padlore.myshopify.com` (development store) is linked to this
  repo, branch `main`, via Shopify's GitHub integration. Every push updates
  the live theme; every save in the theme editor creates a `shopify[bot]`
  commit (usually `templates/*.json` / `config/settings_data.json`).
- Before working: `git fetch` + `git pull --ff-only`. After a `shopify[bot]`
  commit, check it touched only settings; restore any code file it reverted.
- Shopify **rejects** a section whose schema has `"default": ""` (omit the
  key instead) and keeps the old file silently. `shopify theme check` does not
  catch it. Sync errors are visible in Online Store → Themes → "padlore/main ⌄".
- Section, block and preset names must be **25 characters max**, or Shopify
  rejects the file the same silent way.
- Shopify adds a `/* … */` comment at the top of `templates/*.json` and
  `config/settings_data.json`: strip it before parsing, keep it when writing.
- Ask the founder to wait ~2 minutes after a push before saving in the editor.

## Technical conventions

- Checks before every commit: `shopify theme check` (expected: 0 errors,
  27 warnings inherited from Dawn since the Theme Check update of 12/2026; before: 9), `node --check` on edited JS, schema JSON
  valid with no blank defaults.
- PADLORE sections: `sections/padlore-*.liquid` + `assets/section-padlore-*.css`
  + small vanilla JS in `assets/padlore-*.js` (no libraries). Global layer:
  `assets/padlore.css`; fonts: `snippets/padlore-fonts.liquid` (Syne, Manrope,
  self-hosted).
- Everything editable in the theme editor (settings/blocks). Prices always come
  from Shopify. Images: `image_url` + `image_tag` with widths/sizes, lazy except
  the hero.
- Motion: once on scroll via `assets/padlore-reveal.js` (`data-padlore-reveal`
  → `data-motion="on"` + `.is-revealed`), hover only under
  `(hover: hover) and (pointer: fine)`, always `prefers-reduced-motion`,
  nothing in the theme editor (`Shopify.designMode`).
- Dawn hides empty `div`s (`div:empty`): give intentional empty boxes an
  explicit `display`.
- Phones: 24 px side margins in every section.
- Syne uses old-style digits by default: titles use `font-variant-numeric:
  lining-nums`.

## Skills

Installed in `.claude/skills/` (see `PADLORE.md` for the list). The
`impeccable` engine and hooks are **not** enabled; do not enable them without
the founder's agreement. Skills never override the founder's decisions.
