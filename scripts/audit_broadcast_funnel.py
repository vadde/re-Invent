#!/usr/bin/env python3
"""
scripts/audit_broadcast_funnel.py
==============================================================================
Gate 17: Launch Broadcast <-> Deep-Dive Funnel & Agent Context Payload Audit.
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


def audit_target(site_dir: Path) -> list[str]:
    """Audit manifest, bidirectional links, and safe copy payloads for a compiled site dir."""
    errors: list[str] = []
    index_path = site_dir / "index.html"
    manifest_path = site_dir / "catalog" / "manifest.json"
    if not index_path.exists() or not manifest_path.exists():
        return [f"Missing compiled assets in {site_dir}"]

    html_text = index_path.read_text(encoding="utf-8")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    announcements = manifest.get("announcements", [])
    sessions = manifest.get("sessions", [])
    if not announcements:
        errors.append(f"{manifest_path.name}: expected >= 1 announcement in announcements[].")
    if not sessions:
        errors.append(f"{manifest_path.name}: expected >= 1 session in sessions[].")

    ann_ids = {a["id"] for a in announcements if "id" in a}
    session_ids = {s["id"] for s in sessions if "id" in s}

    for ann in announcements:
        aid = ann.get("id", "")
        if f'id="{aid}"' not in html_text:
            errors.append(f"{site_dir.name}: Missing DOM anchor id='{aid}' for launch broadcast.")
        for sid in ann.get("linked_sessions", []):
            if sid not in session_ids or f'id="{sid}"' not in html_text:
                errors.append(f"{aid}: linked_session '{sid}' does not resolve to a valid DOM session.")

    for sess in sessions:
        sid = sess.get("id", "")
        if f'id="{sid}"' not in html_text:
            errors.append(f"{site_dir.name}: Missing DOM anchor id='{sid}' for session workbench.")
        for aid in sess.get("linked_announcements", []):
            if aid not in ann_ids or f'href="#{aid}"' not in html_text:
                errors.append(f"{sid}: missing bidirectional launch link href='#{aid}'.")

    m_payloads = re.search(
        r'<script[^>]+id="portal-copy-payloads"[^>]*>(.*?)</script>',
        html_text,
        re.DOTALL,
    )
    if not m_payloads:
        errors.append(f"{site_dir.name}: Missing #portal-copy-payloads JSON script block.")
        return errors

    payloads = json.loads(m_payloads.group(1))
    btn_targets = re.findall(r'data-copy-payload="([^"]+)"', html_text)
    if not btn_targets:
        errors.append(f"{site_dir.name}: No [data-copy-payload] copy actions rendered.")

    agent_context_found = False
    for key in btn_targets:
        val = payloads.get(key)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"{site_dir.name}: Copy payload '{key}' is missing or empty.")
            continue
        if "<script" in val.lower() or "javascript:" in val.lower():
            errors.append(f"{site_dir.name}: Unsafe script pattern found inside copy payload '{key}'.")
        if "context-" in key:
            agent_context_found = True

    if not agent_context_found:
        errors.append(f"{site_dir.name}: Expected >= 1 curated Agent Context Capsule copy payload.")

    return errors


def main() -> None:
    print(f"{CYAN}╔══════════════════════════════════════════════════════════════════╗{NC}")
    print(f"{CYAN}║  📣 Gate 17: Broadcast Funnel & Agent Context Capsule Audit      ║{NC}")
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
            print(f"   {GREEN}✅ {t.relative_to(ROOT_DIR)}: Broadcast links & Agent Context payloads verified.{NC}")

    if all_errors:
        for e in all_errors:
            print(f"   {RED}❌ {e}{NC}")
        sys.exit(1)
    print(f"   {GREEN}🎉 GATE 17 BROADCAST FUNNEL & AGENT PACKS PASSED!{NC}")


if __name__ == "__main__":
    main()
