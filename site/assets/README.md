# Assets — drop replacements here

The site ships with HTML placeholders where real photos go. Replace each one
with the file at the path called out in the comment, then delete the placeholder
markup in `index.html`.

## Folder structure

```
assets/
├── favicon.svg                  # Already shipped
├── founders/
│   └── founder-portrait.jpg     # 800x1000, founder outdoors in the Heights
├── before-after/
│   ├── 01-before.jpg            # Boulevard Oaks, day one
│   ├── 01-after.jpg             # Boulevard Oaks, week 4
│   ├── 02-before.jpg            # Heights bungalow, day one
│   ├── 02-after.jpg             # Heights bungalow, after
│   ├── 03-before.jpg            # Yale & 14th, before
│   └── 03-after.jpg             # Yale & 14th, after
├── hero/
│   └── (3D scroll asset / hero video — see <!-- 3D SCROLL ASSET HERE -->)
└── og-image.jpg                 # 1200x630, used for social sharing previews
```

## Image specs

- **Format:** JPEG for photos (quality 80–85), WebP/AVIF if you have them. SVG for marks/icons.
- **Sizing:** Match the listed dimensions ±10%. Larger is fine; smaller will look soft.
- **Compression:** Run through TinyJPG / Squoosh before commit. Total page weight target < 800KB.
- **Naming:** Keep the names exactly as listed — the `index.html` comments reference them.

## How to swap a placeholder

Each `<div class="ph">…</div>` in `index.html` is a styled box that fills the slot
until the real image is in place. To wire in the real image:

1. Drop the file at the path indicated in the surrounding `<!-- REPLACE: … -->` comment.
2. Replace the `<div class="ph">…</div>` with `<img src="/assets/before-after/01-before.jpg" alt="Boulevard Oaks lawn before our first visit" loading="lazy" />`.
3. Keep the `<span class="label">Before</span>` (or After) sibling — that's the chrome.

## Open Graph image

The site references `/assets/og-image.jpg` (1200×630). Until you ship one, social
shares will fall back to the favicon. Worth replacing before any link gets posted.
