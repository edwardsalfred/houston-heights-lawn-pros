# 04 — Quality Audit

**Build:** Heights Lawn Pros · single-page site
**Audited:** 2026-04-30
**Server used for verification:** `python -m http.server 8765` from `site/`
**Browser:** Playwright (Chromium), desktop 1400×900 + phone 390×844 + 360×640

---

## Routes — all serve HTTP 200

| Route | Status |
|---|---|
| `/` | 200 |
| `/css/style.css` | 200 |
| `/js/main.js` | 200 |
| `/competitive-analysis.html` | 200 |
| `/sitemap.xml` | 200 |
| `/robots.txt` | 200 |
| `/assets/favicon.svg` | 200 |

Console errors: **0** at desktop, **0** at mobile (a stray `/assets/favicon.png` 404 was caught and removed during the audit; the `<link rel="alternate icon">` line was dropped from `index.html`).

---

## SEO

| Check | Result |
|---|---|
| `<title>` unique and descriptive | ✓ |
| Meta description present (~155 chars) | ✓ |
| Single H1, hierarchical H2/H3 | ✓ |
| Open Graph tags set | ✓ (image points at `/assets/og-image.jpg` — needs real artwork before launch) |
| `LawnCareService` schema with `areaServed.postalCode = "77008"` | ✓ |
| `<link rel="canonical">` | ✓ |
| `sitemap.xml` present | ✓ |
| `robots.txt` disallows `/competitive-analysis.html` | ✓ |

---

## Accessibility

| Check | Result |
|---|---|
| Color contrast (cream/green pair) WCAG AA | ✓ |
| Keyboard-accessible nav drawer (Escape closes) | ✓ |
| Focus styles on all inputs (3px terracotta ring) | ✓ |
| `prefers-reduced-motion` respected | ✓ (transforms disabled, reveals fall back to visible) |
| Semantic HTML (header / main / nav / section / footer) | ✓ |
| Alt-text discipline | placeholders are `<div class="ph">` — when real `<img>`s replace them, every replacement ships with `alt=""` |

---

## Mobile audit (run at 390×844 + 360×640)

| Check | Result |
|---|---|
| No horizontal scroll: `html.scrollWidth === html.clientWidth` | ✓ (after fixing `overflow-x: clip` on html/body) |
| Form inputs `font-size: 16px` on ≤720px (iOS Safari auto-zoom guard) | ✓ |
| All tap targets ≥40px height | ✓ (after padding the nav-brand link and the footer credit link) |
| Hero CTAs stack and become full-width at ≤720px | ✓ |
| Nav drawer opens (hamburger → X), closes via X / Escape / link tap | ✓ |
| Body scroll locks while drawer open | ✓ |
| Nav brand + toggle z-index higher than drawer panel | ✓ (toggle 101, brand 101, drawer 100) |
| Wordmark hides at ≤380px; mono mark still visible | ✓ |
| Sticky bottom CTA bar visible only on mobile | ✓ |
| Scroll-reveal has 3s force-visible fallback | ✓ |
| Count-up settles via 2s fallback; years not animated | ✓ (the year-text "since 2022" is static, never `data-count`) |

---

## Bugs found and fixed during the audit

| # | Issue | Root cause | Fix |
|---|---|---|---|
| 1 | `/assets/favicon.png` 404 | Linked an alternate icon I never shipped | Dropped the `<link rel="alternate icon">` line — modern browsers handle SVG favicons fine |
| 2 | Mobile horizontal scroll: `scrollWidth = 750`, `clientWidth = 375` | Closed nav drawer (`position: fixed; inset: 0; transform: translateX(100%)`) was being painted off-viewport, contributing to body width | Added `html, body { overflow-x: clip }` |
| 3 | **Mobile drawer opened but only painted top 112px (showed hero through)** | `backdrop-filter` on `.nav` parent created a containing block, so `.nav-links { position: fixed; inset: 0 }` was clipped to the nav's height instead of the viewport | Removed `backdrop-filter` from `.nav`. Background bumped to `rgba(246,244,240,0.96)` solid-ish to compensate. **This is a generally-applicable gotcha worth adding to the skill instructions.** |
| 4 | `A.nav-brand` tap target = 38px (under 40 floor) | No padding on the brand link | Added `padding: 4px 0; min-height: 44px` |
| 5 | Footer "Chatbot Boy AI" credit link = 18px tap target | Inline link with no padding | Added `padding: 12px 0; min-height: 44px; display: inline-block` |

---

## Performance

- Total page CSS: ~13KB
- Total page JS: ~4KB (excluding GSAP CDN)
- Fonts: Instrument Serif + DM Sans, preconnected, swap display
- Hero gradient is CSS — no image bytes
- All real images are `loading="lazy"` once placeholders are swapped (called out in `site/assets/README.md`)
- GSAP loads `defer` and the page is fully functional without it (only parallax depends on it)

---

## Client-ready checklist

| Item | Status |
|---|---|
| `netlify.toml` at project root, `publish = "site"` | ✓ |
| `competitive-analysis.html` lives in `site/`, not project root | ✓ |
| `competitive-analysis.html` has `noindex` meta + robots.txt disallow | ✓ |
| `README.md` with deployment + asset replacement instructions | ✓ |
| 3D hero scroll-asset placeholder marked with `<!-- 3D SCROLL ASSET HERE -->` | ✓ |
| Founder portrait, before/after pairs all marked with `<!-- REPLACE: … -->` comments | ✓ |
| Form points at `formspree.io/f/REPLACE_WITH_FORM_ID` (real endpoint TBD) | ✓ (called out in README) |
| Phone, email, Google review count placeholders | ✓ (all called out in README under "Asset replacement") |
| Favicon (SVG) | ✓ |
| 404 page | ⚠️ not shipped — Netlify serves a default 404, acceptable for v1 |
| OG image | ⚠️ referenced but not yet shipped — falls back to favicon until real artwork |

---

## Browser verification screenshots

Saved during audit (in the project tmp dir, can be discarded):
- `heights-desktop-top.png` — 1400×900, hero
- `heights-desktop-full.png` — 1400×wide, full page
- `heights-mobile-top.png` — 390×844, hero
- `heights-mobile-drawer-fixed.png` — 390×844, drawer fully open
- `heights-mobile-360.png` — 360×640, narrow phone

---

## Items deferred to launch

These were left as placeholders intentionally and are flagged in [README.md](../README.md):

1. Real founder portrait, crew photo, and 3 before/after pairs (drop into `site/assets/`).
2. Real phone number, email address, and Google review count (5 spots in `index.html`, 1 in JSON-LD).
3. Real form endpoint (Formspree, Netlify Forms, or a Notion-backed handler).
4. Real OG image at `/assets/og-image.jpg` (1200×630).
5. The "[Name]" placeholder in the founder bio paragraph.

Build is otherwise ready to deploy.
