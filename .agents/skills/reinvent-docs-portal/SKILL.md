---
name: reinvent-docs-portal
description: >-
  Authoritative engineering protocol for building, auditing, and verifying the
  vadde/re-Invent static documentation portal (https://vadde.github.io/re-Invent/),
  enforcing Vision 2500 UX invariants (reinvent-uiux-2500), raw-screenshot
  git-ignore hygiene, PII/account-ID sanitization, and all automated quality gates.
---

# ☁️ AWS re:Invent Living Documentation Portal Skill

This skill governs the static site compiler (`scripts/build-docs.py`), client
runtime (`docs/site/app.js`, `docs/site/style.css`), and automated verification
suite (`scripts/test-docs.sh`, `scripts/audit_*.py`).

---

## 1. Authoritative Companion Rules & Skills

Read these before modifying the portal or curating content:
- Repo Constitution & Control Plane: `.agents/rules/00-repo-constitution.md`, `01-metaprompt-control-plane-protocol.md`, `02-sdlc-reconciliation-lifecycle.md`
- Vision 2500 UI/UX Laws: `.agents/rules/03-uiux-vision-2500-standards.md` & `.agents/skills/reinvent-uiux-2500/SKILL.md`
- Security & Sanitization: `.agents/rules/04-security-sanitization-mandate.md`
- Content Curation Templates: `.agents/skills/reinvent-content-curator/SKILL.md`

---

## 2. Security & Privacy Boundary (Zero Exceptions)

1. **Never stage or commit raw screenshots**: Raw captures (`*.png`, `*.jpg`,
   `*.mp4`, `Screenshot*`, `raw/`, `screenshots/`, `_internal/`) stay local and git-ignored.
2. **Sanitize before writing**: Replace real AWS account IDs with `111122223333`,
   strip internal hostnames/tokens/PII, and never expose private screenshot metadata.
3. **Never leak local paths**: Zero local filesystem URIs or `/Users/` paths in Markdown or HTML.

---

## 3. Portal & Formatting Invariants

- **Mermaid Escaping**: Use `≤`, `≥`, or `&lt;` / `&gt;` inside node labels; assign unique `id="mermaid-diagram-..."`.
- **Safari WebKit SVG Sizing**: Never add `width: auto !important` on `.mermaid svg`.
- **Sticky-Safe Scroll**: Use `overflow-x: clip` (never `overflow-x: hidden`) and wrap tables in `.table-wrapper`.
- **Relative Addressing**: Use strictly `./` asset and manifest URLs for `/re-Invent/`.
- **Unicode Boxes & Trees**: Align boxes with `make format-boxes` (`make test-boxes`) and preserve line-1 indentation in ASCII trees (`make test-trees`). **Cross-Python Unicode Rule**: Python `3.12` (Unicode 15.0) and Python `3.15` (Unicode 16+) differ on BMP symbol widths (e.g., `☁️`, `⚙️`, `★`); always use pure ASCII characters inside Markdown `┌─...─┐` box diagrams so local macOS and Ubuntu CI match deterministically.
- **Node-24 GitHub Actions Baseline**: Workflows must use Node-24 native actions (`actions/checkout@v7+`, `actions/setup-python@v7+`, `actions/upload-pages-artifact@v5+`, `actions/deploy-pages@v5+`, `gitleaks/gitleaks-action@v3+`) with zero Node 20 deprecation warnings.
- **Collapsible Details**: Balance every `<details><summary>...</summary></details>` block (`make test-details`).
- **Dynamic Adaptive Zoom & Floating Controls**: Preserve `#hud-zoom-stepper`, `clamp(54px, 4vw, 72px)` clearance gutter, `#floating-sidebar-toggle`, `#floating-back-to-top`, and zero-drift landmark anchoring (`make test-zoom`).

---

## 4. Verification Before Commit / PR

```bash
make ci
```

Always work on a feature branch (direct commits to `main` are blocked locally and on GitHub) and reconcile `sdlc/status-board.md` alongside any ratified spec changes.
