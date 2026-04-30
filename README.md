# Heights Lawn Pros — Website

Single-page scroll site for **Heights Lawn Pros**, a 77008-only lawn-care
service in Houston Heights, TX. Built from the [research/](research/) brief.

## Stack

- HTML, CSS, vanilla JS — no framework
- GSAP + ScrollTrigger via CDN for parallax (optional, async)
- Google Fonts: Instrument Serif + DM Sans
- Single page, deep-link anchors
- Schema.org `LawnCareService` with `areaServed.postalCode = "77008"`

## Layout

```
heights-lawn-pros/
├── netlify.toml             # Pins publish dir = "site"
├── README.md                # This file
├── research/                # Phase 1–3 deliverables (client-facing)
│   ├── 01-client-brand.md
│   ├── 02-competitor-analysis.md
│   └── 03-build-brief.md
└── site/                    # ⇒ deploy this directory
    ├── index.html
    ├── competitive-analysis.html   # Client report (noindex)
    ├── robots.txt
    ├── sitemap.xml
    ├── css/style.css
    ├── js/main.js
    └── assets/
        ├── favicon.svg
        ├── founders/        # Drop founder portrait here
        ├── before-after/    # Drop before/after pairs here
        ├── hero/            # Drop 3D / video scroll asset here
        └── README.md        # Asset specs + naming
```

## Local preview

```bash
cd site
python -m http.server 8765
# open http://localhost:8765/
```

The competitive-analysis report ships at `/competitive-analysis.html` and is
disallowed in `robots.txt` (it's a client deliverable, not public SEO content).

## Deployment — Netlify

This repo is wired for Netlify. `netlify.toml` at the project root pins:

- `publish = "site"`
- 1-year immutable cache for `/assets/*`
- No-cache for HTML so updates ship instantly

### Via the Netlify UI

1. Push this directory to a GitHub repo.
2. In Netlify, **Add new site → Import from Git** → pick the repo.
3. Build command: leave empty.
4. Publish directory: leave empty (handled by `netlify.toml`).
5. Deploy. The site is static — no env vars or secrets needed.

### Via the Netlify CLI

```bash
npm i -g netlify-cli
netlify login
netlify init        # link to a new or existing site
netlify deploy      # preview deploy
netlify deploy --prod
```

### Custom domain

Once heightslawnpros.com is pointed at Netlify:

1. Site settings → **Domain management** → Add custom domain.
2. Netlify auto-issues a Let's Encrypt cert.
3. Update the `<link rel="canonical">` and `og:url` in `site/index.html` if the
   final URL differs from `https://heightslawnpros.com/`.

## Asset replacement

The site has explicit `<!-- REPLACE: … -->` comments wherever a real photo
should go. See [`site/assets/README.md`](site/assets/README.md) for the full
list, dimensions, and how to swap a placeholder for a real image.

The hardcoded placeholders to replace before launch:

- `[REPLACE phone]` — `(713) 555-1234` is a placeholder. Update in 5 spots in
  `index.html` (3 `tel:`/`sms:` links + 1 schema `telephone` + the footer copy)
  and 1 spot in the JSON-LD block.
- `[REPLACE email]` — `hi@heightslawnpros.com` referenced in 2 `mailto:` links
  and the schema.
- `[REPLACE form action]` — `<form action="https://formspree.io/f/REPLACE_WITH_FORM_ID">`
  in the contact section. Switch to the real Formspree / Netlify Forms / Notion
  webhook endpoint.
- `[REPLACE Google rating]` — the trust strip uses `4.9★ across 47 reviews`.
  Update once a real Google Business Profile is wired up.
- `[REPLACE founder name]` — the crew section keeps "[Name]" generic. Drop
  the actual founder's name before the first prospect sees it.

## Performance notes

- Images are lazy-loaded by default (set `loading="lazy"` on every `<img>` you
  add when swapping placeholders).
- GSAP loads async with `defer` and the page works without it (parallax is the
  only thing that won't fire). Keep it that way.
- The font CSS preconnects to fonts.gstatic.com for a faster first paint.
- The cream-paper hero gradient is rendered with CSS — no image needed for
  hero background. The 3D scroll asset is optional.

## Accessibility

- Single H1 per page, logical H2/H3 hierarchy.
- All interactive elements have ≥ 44px tap targets (WCAG AA).
- `prefers-reduced-motion` disables transforms; opacity reveals fall back to
  fully visible.
- Form inputs use `font-size: 16px` on mobile (prevents iOS Safari auto-zoom).
- Color contrast on the green/cream pair passes AA at all body text sizes.

## Known caveats

- The phone, email, and review counts are placeholders. Don't go live without
  swapping them.
- The contact form ships pointing at `formspree.io/f/REPLACE_WITH_FORM_ID`. If
  you'd rather use Netlify Forms, change the action to `/` and add `data-netlify="true" name="quote-request"` on the `<form>` tag.
- The before/after section shows three pairs of styled placeholders. Real photos
  will dramatically lift conversion — prioritize sourcing them.
