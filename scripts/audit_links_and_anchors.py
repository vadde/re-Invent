#!/usr/bin/env python3
"""
scripts/audit_links_and_anchors.py
==============================================================================
Gate 15: Universal Hyperlink Integrity & Local Path Leak Prevention Linter.
==============================================================================
"""

import re
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DOCS_HTML = ROOT_DIR / "docs" / "site" / "index.html"
SITE_HTML = ROOT_DIR / "_site" / "index.html"

CYAN = "\033[0;36m"
GREEN = "\033[0;32m"
RED = "\033[0;31m"
RESET = "\033[0m"


def audit_source_markdown() -> bool:
    print(f"{CYAN}→ 1. Auditing Markdown sources for local filesystem paths & link typos...{RESET}")
    violations = []

    for md_path in sorted(ROOT_DIR.glob("**/*.md")):
        p_str = str(md_path)
        if any(x in p_str for x in [".agents", "node_modules", "specs", "docs/site", "_site", ".git", "_internal"]):
            continue

        content = md_path.read_text(encoding="utf-8", errors="ignore")

        if "file://" in content or "/Users/" in content:
            violations.append((md_path.relative_to(ROOT_DIR), "Contains 'file://' or '/Users/' local path"))

        m_num = re.search(r"\[\d+\]\(\d+\)", content)
        if m_num:
            violations.append((md_path.relative_to(ROOT_DIR), f"Syntax accident: {m_num.group(0)} parsed as markdown link"))

    if violations:
        for f, err in violations:
            print(f"{RED}❌ {f}: {err}{RESET}")
        return False

    print(f"   {GREEN}✅ 100% of Markdown source files are free of local paths and link syntax accidents.{RESET}")
    return True


def audit_compiled_html(html_path: Path) -> bool:
    print(f"{CYAN}→ 2. Auditing {html_path.relative_to(ROOT_DIR)} for hyperlink integrity & SPA containment...{RESET}")
    if not html_path.exists():
        print(f"{RED}❌ File not found: {html_path}{RESET}")
        return False

    html = html_path.read_text(encoding="utf-8")

    forbidden_terms = [
        ("file://", "Local file scheme in href"),
        ("/Users/", "Local user directory in href"),
        ("← [Chapter", "Notebook chapter navigation footer artifact"),
        ("← Previous Module", "Legacy cross-pillar navigation table"),
        ("Cross-Pillar Linkage & Navigation", "Legacy cross-pillar navigation header"),
    ]

    leak_found = False
    for term, desc in forbidden_terms:
        count = html.count(term)
        if count > 0:
            print(f"{RED}❌ Fatal: Found {count} occurrences of '{term}' ({desc}) in {html_path.name}{RESET}")
            leak_found = True

    if leak_found:
        return False

    print(f"   {GREEN}✅ Zero local file paths, legacy footers, or cross-pillar navigation leaks.{RESET}")

    hrefs = re.findall(r'href=["\']([^"\']+)["\']', html)
    print(f"   {CYAN}Auditing {len(hrefs)} hyperlinks in {html_path.name}...{RESET}")

    unresolved_md = []
    unresolved_py = []
    forbidden_gh_jumps = []
    numeric_links = []

    for h in hrefs:
        if re.search(r'\.md(?:#[^\s"\']*)?$', h):
            unresolved_md.append(h)
        elif re.search(r'\.py(?:#[^\s"\']*)?$', h):
            unresolved_py.append(h)
        elif "github.com/vadde/re-Invent" in h and any(k in h for k in ["/blob/", "/tree/"]):
            forbidden_gh_jumps.append(h)
        elif h.isdigit():
            numeric_links.append(h)

    errors = False
    if unresolved_md:
        print(f"{RED}❌ Found {len(unresolved_md)} raw .md links that break in production SPA:{RESET}")
        for link in unresolved_md[:5]:
            print(f"      {link}")
        errors = True

    if unresolved_py:
        print(f"{RED}❌ Found {len(unresolved_py)} raw .py links:{RESET}")
        for link in unresolved_py[:5]:
            print(f"      {link}")
        errors = True

    if forbidden_gh_jumps:
        print(f"{RED}❌ Found {len(forbidden_gh_jumps)} external GitHub repo jumps for internal files:{RESET}")
        for link in forbidden_gh_jumps[:5]:
            print(f"      {link}")
        errors = True

    if numeric_links:
        print(f"{RED}❌ Found {len(numeric_links)} broken numeric links (e.g. href=\"2\"):{RESET}")
        for link in numeric_links[:5]:
            print(f"      {link}")
        errors = True

    if errors:
        return False

    print(f"   {GREEN}✅ Zero raw .md, raw .py, external GitHub jumps, or numeric links.{RESET}")

    all_ids = set(re.findall(r'id=["\']([^"\']+)["\']', html))
    internal_anchors = re.findall(r'href=["\']#([^"\']+)["\']', html)

    missing_targets = {a for a in internal_anchors if a and a != "top" and a not in all_ids}
    if missing_targets:
        print(f"{RED}❌ Found {len(missing_targets)} broken fragment anchors that point to non-existent IDs:{RESET}")
        for a in sorted(missing_targets)[:10]:
            print(f"      #{a}")
        return False

    print(f"   {GREEN}✅ 100% of internal anchors ({len(internal_anchors)} references) resolve to valid element IDs.{RESET}")
    return True


def main():
    print("╔══════════════════════════════════════════════════════════════════╗")
    print("║  🔗 Universal Hyperlink Integrity & Local Path Prevention Linter ║")
    print("╚══════════════════════════════════════════════════════════════════╝")

    source_ok = audit_source_markdown()
    if not source_ok:
        sys.exit(1)

    targets = [f for f in [DOCS_HTML, SITE_HTML] if f.exists()]
    if not targets:
        print(f"{RED}❌ Neither docs/site/index.html nor _site/index.html found.{RESET}")
        sys.exit(1)

    html_ok = True
    for t in targets:
        if not audit_compiled_html(t):
            html_ok = False

    if source_ok and html_ok:
        print("\n──────────────────────────────────────────────────────────────────")
        print(f"{GREEN}🎉 100% HYPERLINK INTEGRITY & SPA CONTAINMENT INVARIANTS PASSED!{RESET}")
        sys.exit(0)
    else:
        print(f"\n{RED}❌ Hyperlink integrity or SPA containment invariants violated.{RESET}")
        sys.exit(1)


if __name__ == "__main__":
    main()
