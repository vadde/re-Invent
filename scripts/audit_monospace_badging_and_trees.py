#!/usr/bin/env python3
"""
scripts/audit_monospace_badging_and_trees.py
==============================================================================
Gate 14: Monospace Semantic Badging & ASCII Tree Alignment Linter.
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


def audit_file(html_path: Path) -> bool:
    print(f"{CYAN}→ Auditing {html_path.relative_to(ROOT_DIR)}...{RESET}")
    if not html_path.exists():
        print(f"{RED}❌ File not found: {html_path}{RESET}")
        return False

    content = html_path.read_text(encoding="utf-8")

    # 1. Elimination of mislabeled badges
    if "⚡ TEXT Implementation" in content or "⚡ NONE Implementation" in content:
        print(f"{RED}❌ Fatal: Found meaningless TEXT/NONE Implementation badge in {html_path.name}{RESET}")
        return False
    print(f"   {GREEN}✅ Zero occurrences of '⚡ TEXT Implementation' or '⚡ NONE Implementation'.{RESET}")

    # 2. Semantic Badges Presence & Diversity
    badge_matches = re.findall(r'<span class="dna-label ([^"]+)">([^<]+)</span>', content)
    if not badge_matches:
        print(f"{RED}❌ Fatal: No .dna-label elements found in {html_path.name}{RESET}")
        return False

    badge_types = {}
    for cls, _ in badge_matches:
        for c in cls.split():
            badge_types[c] = badge_types.get(c, 0) + 1

    required_classes = ["dna-label-code", "dna-label-tree", "dna-label-spec"]
    for rc in required_classes:
        if rc not in badge_types or badge_types[rc] == 0:
            print(f"{RED}❌ Fatal: Missing semantic badge class '{rc}' in {html_path.name}{RESET}")
            return False

    print(f"   {GREEN}✅ Validated semantic badge diversity ({len(badge_matches)} blocks classified):{RESET}")
    for cls_name, count in sorted(badge_types.items()):
        print(f"      • {cls_name}: {count} blocks")

    # 3. Geometric Centering Audit across all ASCII Tree Diagrams
    code_blocks = re.findall(r"<pre><code[^>]*>(.*?)</code></pre>", content, flags=re.DOTALL)
    tree_root_count = 0
    for b_idx, block in enumerate(code_blocks):
        lines = [ln for ln in block.splitlines() if ln.strip()]
        if len(lines) >= 2:
            l0 = lines[0]
            l1 = lines[1]
            if ("/" in l1 and "\\" in l1) and not ("/" in l0 or "\\" in l0) and not l0.strip().startswith("#"):
                slash_pos = l1.find("/")
                bslash_pos = l1.find("\\")
                branch_mid = (slash_pos + bslash_pos) / 2

                bracket_match = re.search(r"\[[^\]]+\]", l0)
                if bracket_match:
                    token_mid = (bracket_match.start() + bracket_match.end()) / 2
                else:
                    num_matches = list(re.finditer(r"\b\d+\b", l0))
                    if num_matches:
                        best = min(num_matches, key=lambda m: abs(((m.start() + m.end()) / 2) - branch_mid))
                        token_mid = (best.start() + best.end()) / 2
                    else:
                        l0_lead = len(l0) - len(l0.lstrip())
                        token_mid = l0_lead + (len(l0.strip()) / 2)

                diff = abs(token_mid - branch_mid)
                if diff > 2.0:
                    print(f"{RED}❌ Fatal: Tree root not centered in block {b_idx}: diff={diff:.1f}{RESET}")
                    print(f"      Parent (mid={token_mid:.1f}): |{l0}|")
                    print(f"      Branch (mid={branch_mid:.1f}): |{l1}|")
                    return False
                tree_root_count += 1

    print(f"   {GREEN}✅ Audited {tree_root_count} tree root blocks with clean geometric centering.{RESET}")
    return True


def main():
    print("╔══════════════════════════════════════════════════════════════════╗")
    print("║  🌳 Monospace Semantic Badging & ASCII Tree Alignment Linter     ║")
    print("╚══════════════════════════════════════════════════════════════════╝")

    target_files = [f for f in [DOCS_HTML, SITE_HTML] if f.exists()]
    if not target_files:
        print(f"{RED}❌ Neither docs/site/index.html nor _site/index.html found.{RESET}")
        sys.exit(1)

    all_passed = all(audit_file(f) for f in target_files)
    print("\n──────────────────────────────────────────────────────────────────")
    if all_passed:
        print(f"{GREEN}🎉 100% MONOSPACE BADGING & TREE ALIGNMENT INVARIANTS PASSED!{RESET}")
        sys.exit(0)
    else:
        print(f"{RED}❌ Monospace badging or tree alignment invariants violated.{RESET}")
        sys.exit(1)


if __name__ == "__main__":
    main()
