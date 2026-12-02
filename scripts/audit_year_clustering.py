#!/usr/bin/env python3
"""
scripts/audit_year_clustering.py
==============================================================================
Gate 18: Temporal Year Switcher, Progressive Density, Zero Internal Playbook
Leaks & Domain Purity Audit.
==============================================================================
"""

import json
import re
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CYAN = "\033[0;36m"
GREEN = "\033[0;32m"
RED = "\033[0;31m"
NC = "\033[0m"

FORBIDDEN_INTERNAL_STRINGS = [
    "000. AWS re:Invent Compendium",
    "00 - Compendium",
    "fund-comp-",
    "sec-compendium-playbook",
    "Screenshot-to-Portfolio",
    "Private Raw Capture",
    "16-Gate Living Portal",
]

RAW_FOLDER_PREFIX_RE = re.compile(r"Day-\d+__L\d{3}\s*-")
DAY_ROUTE_OR_LABEL_RE = re.compile(r"\bday-\d+(?:[-_]l\d{3})?\b", re.IGNORECASE)
INTERNAL_EXTRACTION_SCAFFOLD_RE = re.compile(
    r"(?:\[\s*L\d+(?:[-–—]\d+)?(?:,\s*L\d+(?:[-–—]\d+)?)*\s*\]"
    r"|\(\s*Transcript\s+L\d+(?:[-–—]\d+)?\s*\)"
    r"|\(\s*L(?!(?:[0-5]00\s*\)))\d+(?:[-–—]\d+)?\s*\)"
    r"|\[\s*Not stated\s*\]"
    r"|\[\s*Absent in source\s*\]"
    r"|Transcript\s+L\d+)",
    re.IGNORECASE,
)

FORBIDDEN_LEGACY_DOMAIN = [
    "LeetCode",
    "leetcode.com",
    "Array & Hashing",
    "Two Pointers",
    "Architecture Triage Radar — 4S",
]


def audit_target(site_dir: Path) -> list[str]:
    """Verify Year Switcher controls, Reading Density controls, and zero internal leaks."""
    errors: list[str] = []
    index_path = site_dir / "index.html"
    app_js_path = site_dir / "app.js"
    manifest_path = site_dir / "catalog" / "manifest.json"

    for p in (index_path, app_js_path, manifest_path):
        if not p.exists():
            errors.append(f"Missing required build output {p}")
    if errors:
        return errors

    html_text = index_path.read_text(encoding="utf-8")
    js_text = app_js_path.read_text(encoding="utf-8")
    manifest_text = manifest_path.read_text(encoding="utf-8")
    manifest = json.loads(manifest_text)

    for marker in (
        'id="year-filter-bar"',
        'data-year-target="all"',
        'id="level-filter-bar"',
        'data-level-target="all"',
        'data-level-target="L500"',
        'id="density-mode-bar"',
        'data-density-target="skim"',
        'data-density-target="architect"',
    ):
        if marker not in html_text:
            errors.append(f"{site_dir.name}: Missing required switcher markup {marker}")

    for yr in manifest.get("years", []):
        if f'data-year-target="{yr}"' not in html_text:
            errors.append(f"{site_dir.name}: Missing Year Switcher pill for year '{yr}'")
        if f'data-year="{yr}"' not in html_text:
            errors.append(f"{site_dir.name}: Missing data-year='{yr}' clustering attribute on cards/sessions")

    for js_sym in ("initCopySystem", "initYearAndDensityControls", "portal-copy-payloads", "portal-explorer-data"):
        if js_sym not in js_text:
            errors.append(f"{site_dir.name}: Missing runtime handler/symbol '{js_sym}' in app.js")

    for forbidden in FORBIDDEN_INTERNAL_STRINGS:
        if forbidden in html_text or forbidden in manifest_text:
            errors.append(f"{site_dir.name}: Internal repo/compendium string leaked into public artifact: '{forbidden}'")

    if RAW_FOLDER_PREFIX_RE.search(html_text):
        errors.append(f"{site_dir.name}: Raw filesystem prefix 'Day-N__LXXX -' leaked into rendered index.html UI.")
    for match in DAY_ROUTE_OR_LABEL_RE.findall(html_text):
        errors.append(f"{site_dir.name}: Deprecated conference-day token '{match}' leaked into rendered index.html.")
    for collection_key in ("announcements", "sessions"):
        for rec in manifest.get(collection_key, []):
            if "day" in rec:
                errors.append(f"{site_dir.name}: Deprecated 'day' metadata key found on manifest record '{rec.get('id')}'.")
            for field in ("id", "slug", "name", "title"):
                val = str(rec.get(field, ""))
                if DAY_ROUTE_OR_LABEL_RE.search(val):
                    errors.append(f"{site_dir.name}: Deprecated day/level prefix leaked into manifest field {field}='{val}'.")
    for item in manifest.get("sessions", []) + manifest.get("topics", []):
        for field in ("id", "name", "title", "session"):
            val = str(item.get(field, ""))
            if RAW_FOLDER_PREFIX_RE.search(val) or DAY_ROUTE_OR_LABEL_RE.search(val):
                errors.append(f"{site_dir.name}: Raw day/folder prefix leaked into catalog field '{field}' ('{val}').")

    for match in INTERNAL_EXTRACTION_SCAFFOLD_RE.findall(html_text):
        errors.append(f"{site_dir.name}: Internal extraction citation scaffold '{match}' leaked into public index.html.")

    ignored_source_names = {"session_highlights.md", "sessions_highlights.md", "raw_notes.md", "scratch.md"}
    for year_dir in ROOT_DIR.iterdir():
        if not year_dir.is_dir() or not re.match(r"^\d{4}$", year_dir.name):
            continue
        for src_file in sorted(year_dir.rglob("*")):
            if not src_file.is_file() or src_file.suffix not in {".md", ".py"}:
                continue
            if (
                "_internal" in src_file.parts
                or src_file.name.lower() in ignored_source_names
                or "highlights" in src_file.name.lower()
            ):
                continue
            src_txt = src_file.read_text(encoding="utf-8", errors="ignore")
            for leak in INTERNAL_EXTRACTION_SCAFFOLD_RE.findall(src_txt):
                rel = src_file.relative_to(ROOT_DIR)
                errors.append(f"{rel}: Internal extraction scaffold '{leak}' must never appear in curated posts/code.")

    for legacy in FORBIDDEN_LEGACY_DOMAIN:
        if legacy in html_text or legacy in manifest_text:
            errors.append(f"{site_dir.name}: Residual legacy domain string found: '{legacy}'")

    return errors


def main() -> None:
    print(f"{CYAN}╔══════════════════════════════════════════════════════════════════╗{NC}")
    print(f"{CYAN}║  🗓️ Gate 18: Year Clustering & Zero-Internal-Leak Audit          ║{NC}")
    print(f"{CYAN}╚══════════════════════════════════════════════════════════════════╝{NC}")

    targets = [p for p in [ROOT_DIR / "_site", ROOT_DIR / "docs" / "site"] if p.exists()]
    if not targets:
        print(f"{RED}❌ Neither _site/ nor docs/site/ exists.{NC}")
        sys.exit(1)

    all_errors: list[str] = []
    for t in targets:
        errs = audit_target(t)
        if errs:
            all_errors.extend(errs)
        else:
            print(f"   {GREEN}✅ {t.relative_to(ROOT_DIR)}: Year Switcher, Density Mode, and clean external isolation verified.{NC}")

    if all_errors:
        for e in all_errors:
            print(f"   {RED}❌ {e}{NC}")
        sys.exit(1)
    print(f"   {GREEN}🎉 GATE 18 YEAR CLUSTERING & EXTERNAL PORTAL PURITY PASSED!{NC}")


if __name__ == "__main__":
    main()
