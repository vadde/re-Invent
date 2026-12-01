#!/usr/bin/env python3
"""
scripts/audit_collapsible_elements.py
==============================================================================
Gate 13: Universal Collapsible Element & Accordion Invariant Audit Engine.
==============================================================================
"""

import glob
import re
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
SITE_INDEX = ROOT_DIR / "_site" / "index.html"
SITE_CSS = ROOT_DIR / "_site" / "style.css"
SITE_JS = ROOT_DIR / "_site" / "app.js"

RED = "\033[0;31m"
GREEN = "\033[0;32m"
CYAN = "\033[0;36m"
NC = "\033[0m"


def audit_markdown_sources():
    """Audit all repository markdown files for balanced details/summary tags."""
    errors = []
    md_files = sorted(glob.glob(str(ROOT_DIR / "**/*.md"), recursive=True))

    total_details = 0

    for f_path_str in md_files:
        if any(skip in f_path_str for skip in ["_site", "node_modules", ".agents", "specs/", "_internal"]):
            continue
        p = Path(f_path_str)
        try:
            content = p.read_text(encoding="utf-8", errors="ignore")
        except Exception as e:
            errors.append(f"Could not read {p}: {e}")
            continue

        # Strip fenced code blocks and inline backticks so prose mentions like `<details>` aren't counted
        stripped = re.sub(r"```.*?```", "", content, flags=re.DOTALL)
        stripped = re.sub(r"`[^`]+`", "", stripped)

        open_details = len(re.findall(r"<details(?:\s+[^>]*)?>", stripped, re.IGNORECASE))
        close_details = len(re.findall(r"</details>", stripped, re.IGNORECASE))
        open_summaries = len(re.findall(r"<summary(?:\s+[^>]*)?>", stripped, re.IGNORECASE))
        close_summaries = len(re.findall(r"</summary>", stripped, re.IGNORECASE))

        if open_details != close_details:
            errors.append(f"{p.relative_to(ROOT_DIR)}: Mismatched <details> ({open_details}) vs </details> ({close_details})")
        if open_summaries != close_summaries:
            errors.append(f"{p.relative_to(ROOT_DIR)}: Mismatched <summary> ({open_summaries}) vs </summary> ({close_summaries})")
        if open_details != open_summaries:
            errors.append(f"{p.relative_to(ROOT_DIR)}: <details> count ({open_details}) does not match <summary> count ({open_summaries})")

        total_details += open_details

    return errors, total_details


def audit_compiled_html():
    """Audit _site/index.html for raw HTML leakage and structural integrity."""
    errors = []
    if not SITE_INDEX.exists():
        return [f"Compiled index.html not found at {SITE_INDEX}. Run 'make docs-build' first."], 0

    html_content = SITE_INDEX.read_text(encoding="utf-8", errors="ignore")

    for raw_tag in ("&lt;details", "&lt;summary", "&lt;/details", "&lt;/summary"):
        if raw_tag in html_content:
            count = html_content.count(raw_tag)
            errors.append(f"Found {count} raw escaped '{raw_tag}' tag(s) in compiled index.html!")

    if re.search(r'<p\s+class="md-p">\s*<details', html_content):
        errors.append('Invalid markup: <details> is wrapped inside a <p class="md-p"> paragraph!')
    if re.search(r"</details>\s*</p>", html_content):
        errors.append("Invalid markup: </details> is closed by a trailing </p> paragraph!")

    md_details_count = html_content.count('class="md-details"')
    md_summary_count = html_content.count('class="md-summary"')
    md_body_count = html_content.count('class="md-details-body"')

    if md_details_count == 0:
        errors.append("Zero .md-details elements found in compiled index.html! Expected >= 1.")
    if md_details_count != md_summary_count:
        errors.append(f"Discrepancy: {md_details_count} .md-details vs {md_summary_count} .md-summary elements.")
    if md_details_count != md_body_count:
        errors.append(f"Discrepancy: {md_details_count} .md-details vs {md_body_count} .md-details-body wrappers.")

    return errors, md_details_count


def audit_styling_and_haptics():
    """Audit style.css and app.js for .md-details design tokens and audio bindings."""
    errors = []
    if not SITE_CSS.exists():
        errors.append(f"Compiled style.css not found at {SITE_CSS}.")
    else:
        css = SITE_CSS.read_text(encoding="utf-8")
        for tok in (".md-details", ".md-summary", ".md-details-body", '[data-theme="mica"] .md-details'):
            if tok not in css:
                errors.append(f"Missing {tok} styling rule in style.css.")

    if not SITE_JS.exists():
        errors.append(f"Compiled app.js not found at {SITE_JS}.")
    else:
        js = SITE_JS.read_text(encoding="utf-8")
        if ".md-summary" not in js:
            errors.append("Missing .md-summary click delegation in app.js for HapticAudio feedback.")
        if ".md-details" not in js:
            errors.append("Missing .md-details selector in app.js Expand/Collapse All handlers.")

    return errors


def main():
    source_only = "--source-only" in sys.argv
    print(f"{CYAN}╔══════════════════════════════════════════════════════════════════╗{NC}")
    print(f"{CYAN}║  📂 Auditing Collapsible Elements & Raw HTML Block Invariants    ║{NC}")
    print(f"{CYAN}╚══════════════════════════════════════════════════════════════════╝{NC}")

    all_errors = []

    print("  → Auditing repository Markdown sources for tag balance...")
    md_errors, total_md_details = audit_markdown_sources()
    if md_errors:
        for err in md_errors:
            print(f"    {RED}❌ {err}{NC}")
        all_errors.extend(md_errors)
    else:
        print(f"    {GREEN}✅ Validated {total_md_details} balanced <details>/<summary> pairs across all Markdown files.{NC}")

    if not source_only:
        print("  → Auditing compiled _site/index.html for raw HTML leakage...")
        html_errors, rendered_count = audit_compiled_html()
        if html_errors:
            for err in html_errors:
                print(f"    {RED}❌ {err}{NC}")
            all_errors.extend(html_errors)
        else:
            print(f'    {GREEN}✅ Validated {rendered_count} semantic <details class="md-details"> elements with ZERO raw leakage.{NC}')

        print("  → Auditing CSS design tokens and JS haptic audio bindings...")
        asset_errors = audit_styling_and_haptics()
        if asset_errors:
            for err in asset_errors:
                print(f"    {RED}❌ {err}{NC}")
            all_errors.extend(asset_errors)
        else:
            print(f"    {GREEN}✅ CSS design tokens and JS haptic audio bindings verified.{NC}")

    print("─" * 66)
    if all_errors:
        print(f"{RED}❌ FAILED: Found {len(all_errors)} collapsible element invariant violations!{NC}")
        sys.exit(1)
    else:
        print(f"{GREEN}🎉 100% COLLAPSIBLE ELEMENT INVARIANTS PASSED DETERMINISTICALLY!{NC}")
        sys.exit(0)


if __name__ == "__main__":
    main()
