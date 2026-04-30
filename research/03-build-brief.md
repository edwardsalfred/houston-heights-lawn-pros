# 03 — Website Build Brief

**Client:** Heights Lawn Pros
**Market:** Houston Heights, TX (77008)
**Goal:** Single-page scroll-driven site that wins the 77008 lawn-care zip code by being unambiguously local, transparently priced, and visibly human.

---

## Design Direction

### Palette (locked from Phase 3)
- **Cream Paper** `#f6f4f0` — full-page background. Warmer than white, signals editorial. Avoids the corporate-landscaper white default that 4 of 5 competitors use.
- **Heights Green** `#2d4a2b` — primary brand color. Deep enough to read against cream, calmer than the saturated forest green of `houstonlandscapepros.com` (#1c461a) or `houstonlandscaper.org` (#132716).
- **Terracotta** `#c45d3e` — accent + CTA. Warm, distinctive, works in both small (links, eyebrows) and large (button fills, accent borders) doses. None of the top 5 use this color — it's an instant differentiation signal.

### Typography
- **Instrument Serif** — all H1/H2/H3 headlines. Italic variant for editorial moments.
- **DM Sans** — body, UI, eyebrows, button text. Weights 400/500/600.
- Same pairing as the competitive analysis report — visual continuity across both client deliverables.

### What to AVOID (learned from competitors)
- Workmanlike sans-serif (Open Sans / Roboto / Montserrat) — every competitor's default. Boring.
- Saturated forest greens (`#132716`, `#1c461a`) — read as "WordPress landscaping template" instantly.
- Multi-paragraph hero copy. Bullet-list service walls.
- Stock outdoor photography with no humans in it.
- "Get a Quote" as the only CTA — kills phone-native buyers.

### Animation
- Section transitions: subtle fade + 24px upward translate via IntersectionObserver. NEVER opacity-only — must have a 3-second force-visible fallback (Gotcha #11 from skill instructions).
- Hero: paragraph-by-paragraph reveal on scroll, low magnitude. NOT a carousel.
- Number counters in the trust strip: count-up over 1.4s with a 2-second settle fallback. Years stay static (Gotcha #12).
- `prefers-reduced-motion` honored — disables all transforms, leaves opacity reveal.

---

## Site Architecture

Single-page scroll site with deep-link anchors. No multi-page nav for v1 — the buyer journey is linear and short.

| Section | Anchor | Purpose |
|---|---|---|
| Hero | `#top` | Position + dual CTA (text-photo + call) |
| Trust strip | `#trust` | Adopt the credibility-stat pattern (#X yards mowed in the Heights since YYYY) |
| Services | `#services` | 4-card grid — adopt pattern, reject buzzwords |
| Before/after | `#work` | Fill the wedge competitors leave open |
| Pricing | `#pricing` | Fill the no-contract wedge |
| About / The Crew | `#crew` | Fill the human-face wedge |
| Contact | `#contact` | tel: + sms: + email + service area map |

Nav: sticky compact bar with logo + 5 links + a primary terracotta CTA. Mobile drawer with full-screen takeover.

---

## Content Framework

### Hero — H1 options

Three headlines for review. I recommend option A.

- **A:** "Heights-only lawn care. Same crew, every visit. No contracts." *(Recommended — names every wedge in three sentences.)*
- **B:** "We only serve the Heights. That's the whole point." *(Punchier, but harder to scan for service intent.)*
- **C:** "The Heights' lawn-care specialists. Weekly mowing, seasonal cleanup, no surprises." *(Safer; less differentiated.)*

### Hero — sub-headline

"Weekly mowing, edging, hedge work, and seasonal cleanup for homes in 77008. Text us a photo of your yard and we'll quote it the same day."

### Hero — CTAs

- **Primary:** "Text us a photo of your yard" → `sms:+17135551234` (sms-link, opens Messages app on phone). Differentiates from every competitor's "Get a Quote" form.
- **Secondary:** "Call (713) 555-1234" → `tel:+17135551234`. Matches the "Call Now" pattern from Houston Landscape Pros and Natural Wonders.

### Trust strip — three stats

Adopt the giant-number pattern, hyperlocalize the unit:

| Stat | Number | Label |
|---|---|---|
| 1 | TBD (e.g. 240) | Heights yards mowed since 2022 |
| 2 | 100% | of routes within 5 minutes of 11th & Yale |
| 3 | 4.9★ | Google rating across [N] reviews |

### Services — 4-card grid

Tight, plain-English. No "comprehensive solutions" or "full-service".

1. **Weekly Mowing** — "We show up the same day every week. You'll know our truck."
2. **Hedge & Edge** — "Boxwoods, hollies, foundation lines kept tight."
3. **Seasonal Cleanup** — "Spring scalping, fall leaf haul, holiday-week reset."
4. **Irrigation Check** — "Sprinkler audit before summer. We fix or flag, your call."

### Before/after — section

Two-photo horizontal scroll, full-bleed. Each pair: a Heights yard, before and after, with a short caption ("Boulevard Oaks · weekly · started June 2025"). Five pairs minimum at launch.

### Pricing — owns the wedge

A single bordered card. No tiered "starter / pro / premium" nonsense.

> **Starts at $65 / visit** — small front yard (under 4,000 sq ft).
> **$95 / visit** — typical Heights bungalow (4,000–8,000 sq ft).
> **$135 / visit** — large lot or corner.
> No contracts. Cancel anytime. We invoice monthly.

### About / The Crew — humanizes

Founder portrait + 2-paragraph bio. Crew group photo. Names listed.

> "Started by [Name] in 2022 after years working for the big Houston landscapers. The pitch was simple: serve one neighborhood, show up on the same day every week, charge a fair rate without hiding it. The Heights is where we live and where every job is."

### Footer / contact

> "We only serve 77008. If you're in the Heights, we're 5 minutes away. (713) 555-1234 · text us · hi@heightslawnpros.com"

---

## SEO Targets

Primary (long-tail, low competition, high intent):
- "Houston Heights lawn care"
- "77008 lawn mowing"
- "Heights weekly mowing service"
- "lawn care Houston Heights"

Secondary (broader):
- "Houston lawn care no contract"
- "weekly mowing Houston Heights"

Schema markup: `LocalBusiness` with `areaServed` set to `{"@type": "PostalAddress", "postalCode": "77008"}`. Every competitor uses generic Houston-wide schema; tightening to a single zip is a ranking signal for Heights-specific queries.

---

## Conversion Playbook

- **Primary conversion:** Text message with a yard photo → same-day quote.
- **Secondary:** Phone call.
- **Tertiary:** Email — minimum-friction form (name, address, phone).
- **Trust signals on every page:** Google rating, "we serve only 77008", crew portrait, before/after pair.
- **Exit-intent:** Sticky bottom-bar on mobile with the two CTAs visible at all times (gone on desktop above 720px).

---

## Performance Targets

- Lighthouse 90+ all metrics
- LCP < 2.5s, CLS < 0.1
- All images lazy-loaded, served as WebP with `<picture>` fallback
- No render-blocking JS
- Total page weight < 800KB
- `prefers-reduced-motion` honored

---

## Tech Stack

- **HTML, CSS, JavaScript only** — no framework. (Skill instruction: "no frameworks (keeps it portable and fast)")
- **GSAP + ScrollTrigger** for scroll animations (CDN, async).
- **Mobile-first** at 360px and 390px breakpoints.
- **Semantic HTML5**, single H1, proper heading hierarchy.
- Self-hosted everything (no hot-linking to anyone's CDN — Gotcha #2).

---

## Deliverables on this build

1. `site/index.html` — the single-page site
2. `site/css/style.css` — all styling
3. `site/js/main.js` — animations + nav drawer + lightbox (if portfolio added)
4. `site/competitive-analysis.html` — already shipped (Phase 3)
5. `site/robots.txt` — already shipped (Phase 3)
6. `site/sitemap.xml` — to be added during build
7. `site/assets/` — placeholders for crew photo, founder portrait, before/after pairs (each marked with comments on what real asset goes where)
8. `netlify.toml` at the project root — already shipped (`publish = "site"`)
9. `README.md` — deployment + asset replacement instructions

---

## ⛔ HARD STOP — APPROVAL CHECKPOINT

This is the skill-mandated approval point. The build does not proceed until you say so.

**Key decisions you should weigh in on:**

1. **The H1 / positioning** — Option A "Heights-only lawn care. Same crew, every visit. No contracts." vs B vs C, or rewrite entirely?
2. **The pricing card** — published prices ($65 / $95 / $135) is the most opinionated call here. If you'd rather gate behind a quote form like every competitor, say so. (My strong recommendation: keep it published.)
3. **The crew angle** — building this requires a real founder portrait and crew photo. The site will ship with explicit `<!-- REPLACE: founder portrait at 800x1000 -->` placeholders. Are you OK shipping with placeholders for this lead, or do you want to pause and source photos first?
4. **The "text-us-a-photo" CTA** — sms: links work natively on phones but feel awkward on desktop. Worth keeping?

**Ready to build?** If yes, I'll execute Phase 5 (the actual site) and Phase 6 (audit), then run `python scripts/deploy.py 35209a0e-e891-818b-8c0f-d06bac907bdb --site-dir sites/heights-lawn-pros`.
