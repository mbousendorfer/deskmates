# Deskmates

Marketing site, brandbook and launch campaign for **Agorapulse v2**, a 2028 product concept: a social media management SaaS run by six AI agents (Nova, Atlas, Iris, Echo, Sage, Juno), each owning a department, with you setting how far each one goes.

Agorapulse v2 is a 2028 product concept. Fernway is a fictional demo brand. Every number shown comes from the Fernway demo workspace of the [live prototype](https://mbousendorfer.github.io/protopulse/).

## What's here

| Path | What |
|---|---|
| `index.html`, `product/`, `agents/`, `pricing.html` | The site: Home, Product (Desk, Autonomy, Trust), Agents (overview + one page each), Pricing |
| `brandbook/` | The brandbook every asset derives from, plus `brandbook.pdf` |
| `campaign/` | Launch campaign gallery: social, display, out of home, email, film |
| `brand/` | BRAND.md (visual system), MESSAGING.md, AGENTS.md, PRICING.md |
| `copy/` | Copy decks for the site, pricing and every campaign family |
| `shared/` | Tokens, components, agent marks, animated schemes |
| `scripts/` | Generators (marks, schemes, pages, social, marketing, gallery, PDF) and checks |
| `PROMPTS.md` | Every agent brief used to produce this |

## Run it

Static files, no build. Serve the repo root:

```bash
python3 -m http.server 4178
```

Checks (with the server running):

```bash
node scripts/check-links.mjs && node scripts/check-site.mjs
```

The launch films are a Remotion project in `campaign/video/` (see its README). Fonts load from the Agorapulse design system CDN, so rendering needs network access.
