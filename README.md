# Kartikeya Nainkhwal — Portfolio

Personal portfolio site. Static HTML, CSS, and vanilla JavaScript — no build step, no
framework, no dependencies. Open `index.html` and it runs.

**Live:** https://portfolio-delta-navy-82.vercel.app

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Single-page site: Home, Experience, Builds, About, Contact |
| `styles.css` | All styling — design tokens live in `:root` at the top |
| `script.js` | Cursor, loader, scroll reveals, counters, parallax, local time |
| `llm-platform.html` | Case study — Distributed LLM Serving Platform |
| `nexus.html` | Case study — Nexus (multi-tenant B2B SaaS) |
| `reviewcode.html` | Case study — ReviewCode (AI PR reviewer GitHub App) |
| `thermoelectric.html` | Case study — Active Learning for Thermoelectrics |
| `healthaxis.html` | Case study — HealthAxis (listed under "Also Built") |
| `aerolith.html` | Case study — AEROLITH (listed under "Also Built") |
| `zerops.yml`, `ephemera.json` | Preview-environment deploy config |

## Running locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static server works. There is nothing to install or compile.

## Design system

Everything visual is driven by custom properties at the top of `styles.css`:

- **Palette** — near-black backgrounds (`--bg`), cream text (`--cream`), gold accent (`--gold`)
- **Type** — Playfair Display for display/serif, Inter for UI/body
- **Motion** — `--ease` for the standard easing curve, `--ease-bounce` for overshoot

Prefer changing a token over hardcoding a value; the tokens are used consistently
across the page and all six case studies.

## Conventions

- **Sections** on the main page are `<section class="page" id="...">`. Adding one means
  adding it to three places: the section markup, the `.fn-dot` list in the floating nav,
  and the `sections` selector in `script.js`.
- **Scroll reveal** is opt-in: add the element's selector to `revealEls` in `script.js`
  and give it the hidden-then-`.visible` transition pair in CSS.
- **Case-study pages** share one structure — `detail-nav`, `detail-hero`, `detail-banner`,
  `detail-meta`, then `detail-section` blocks. Copy an existing page rather than starting fresh.
- **Project diagrams** for projects without screenshots are hand-written inline SVG
  (`.viz-*` classes), not images — so they stay sharp and theme-consistent at any size.
- Content on this site tracks the résumé in `Kartikeya_Nainkhwal_Resume.tex`; when a role,
  metric, or skill changes there, update it here too.
