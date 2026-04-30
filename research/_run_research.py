"""One-off competitor research script for Heights Lawn Pros.

Runs:
  1. Firecrawl search "Houston landscaping" — find 10 candidates
  2. Scrape each candidate's homepage
  3. Save raw data to research/raw-competitors.json for later analysis
"""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

from dotenv import load_dotenv
from firecrawl import Firecrawl

PROJECT_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(PROJECT_ROOT / ".env")

OUT_DIR = Path(__file__).resolve().parent
RAW_PATH = OUT_DIR / "raw-competitors.json"

fc = Firecrawl(api_key=os.environ["FIRECRAWL_API_KEY"])

AGGREGATORS = {
    "yelp.com", "yellowpages.com", "facebook.com", "instagram.com",
    "linkedin.com", "google.com", "maps.google.com", "tripadvisor.com",
    "bbb.org", "angi.com", "homeadvisor.com", "thumbtack.com",
    "nextdoor.com", "reddit.com", "youtube.com", "indeed.com", "glassdoor.com",
    "expertise.com", "houzz.com", "porch.com", "manta.com", "bizjournals.com",
    "chron.com", "houstonchronicle.com", "redfin.com", "zillow.com",
}


def is_real_site(domain: str) -> bool:
    bare = domain.lower().lstrip("www.")
    return not any(bare == a or bare.endswith("." + a) for a in AGGREGATORS)


def search(query: str, limit: int = 15) -> list[dict]:
    results = fc.search(query, limit=limit)
    items = results.web if hasattr(results, "web") else (
        results.get("web", []) if isinstance(results, dict) else results
    )
    out = []
    for it in items or []:
        url = it.get("url") if isinstance(it, dict) else getattr(it, "url", None)
        title = it.get("title") if isinstance(it, dict) else getattr(it, "title", None)
        desc = it.get("description") if isinstance(it, dict) else getattr(it, "description", None)
        if url:
            out.append({"url": url, "title": title or "", "description": desc or ""})
    return out


def scrape(url: str) -> dict | None:
    try:
        result = fc.scrape(url, formats=["markdown", "html"])
    except Exception as e:
        return {"_error": str(e)}
    md = getattr(result, "markdown", None) or (result.get("markdown") if isinstance(result, dict) else None)
    html = getattr(result, "html", None) or (result.get("html") if isinstance(result, dict) else None)
    metadata = getattr(result, "metadata", None) or (result.get("metadata", {}) if isinstance(result, dict) else {})
    if isinstance(metadata, dict):
        title = metadata.get("title") or metadata.get("ogTitle")
        desc = metadata.get("description") or metadata.get("ogDescription")
    else:
        title = getattr(metadata, "title", None) or getattr(metadata, "ogTitle", None)
        desc = getattr(metadata, "description", None) or getattr(metadata, "ogDescription", None)
    return {"markdown": md or "", "html": html or "", "title": title or "", "description": desc or ""}


COLOR_RE = re.compile(r"#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b")
FONT_RE = re.compile(r"font-family\s*:\s*([^;\"\}]+)", re.I)


def extract_visual_signals(html: str) -> dict:
    if not html:
        return {"colors": [], "fonts": []}
    colors = list(dict.fromkeys(COLOR_RE.findall(html)))[:12]
    fonts = []
    for m in FONT_RE.findall(html):
        cleaned = m.strip().strip('"').strip("'").split(",")[0].strip().strip('"').strip("'")
        if cleaned and cleaned not in fonts and len(cleaned) < 40:
            fonts.append(cleaned)
        if len(fonts) >= 8:
            break
    return {"colors": colors, "fonts": fonts}


def main() -> None:
    queries = [
        "Houston landscaping company",
        "Houston Heights lawn care",
        "Houston lawn maintenance service",
    ]

    candidates: dict[str, dict] = {}
    for q in queries:
        print(f"search: {q!r}")
        for hit in search(q, limit=12):
            domain = urlparse(hit["url"]).netloc.lower()
            if not domain or not is_real_site(domain):
                continue
            if domain not in candidates:
                candidates[domain] = {**hit, "domain": domain, "found_via": q}

    print(f"\nFound {len(candidates)} unique candidate domains")
    if len(candidates) < 5:
        print("WARNING: fewer than 5 candidates — analysis will be thin")

    # Pick the top candidates by search ranking — first appearance wins
    top = list(candidates.values())[:8]

    print("\nScraping homepages:")
    for c in top:
        print(f"  {c['domain']}")
        s = scrape(c["url"])
        if not s or s.get("_error"):
            c["scrape_error"] = (s or {}).get("_error", "no result")
            continue
        c["scrape"] = {
            "title": s["title"],
            "description": s["description"],
            "markdown": s["markdown"][:8000],  # cap so we can fit several
            "markdown_full_chars": len(s["markdown"]),
            "visual": extract_visual_signals(s["html"]),
        }

    RAW_PATH.write_text(json.dumps(top, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved → {RAW_PATH}")


if __name__ == "__main__":
    main()
