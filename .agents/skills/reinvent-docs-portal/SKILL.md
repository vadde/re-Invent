---
name: reinvent-docs-portal
description: >-
  Authoritative engineering protocol for curating AWS re:Invent sessions and
  maintaining the vadde/re-Invent Living Documentation Portal
  (https://vadde.github.io/re-Invent/), enforcing 1:1 UX parity with vadde/DSA,
  strict raw-screenshot git-ignore hygiene, PII/account-ID sanitization, and the
  16-gate verification suite.
---

# ☁️ AWS re:Invent Living Documentation Portal Skill

This skill governs all session curation, portal rendering, and security hygiene
for `vadde/re-Invent`.

---

## 1. Security & Privacy Boundary (Zero Exceptions)

1. **Never stage or commit raw screenshots**: Raw captures (`*.png`, `*.jpg`,
   `*.mp4`, `Screenshot*`, `raw/`, `screenshots/`, `_internal/`) are strictly
   local evidence and must remain git-ignored.
2. **Sanitize before writing**:
   - Replace observed 12-digit AWS account IDs with `111122223333`.
   - Replace internal hostnames/domains with `example.internal` or `api.example.com`.
   - Never include credentials, session tokens, presigned URLs, or speaker PII.
3. **Never leak local paths**: Zero `file://` or `/Users/` paths in Markdown or HTML.

---

## 2. Session Curation Layout

Curated sessions live alongside (while ignoring) raw captures under `<YEAR>/<Session Folder>/`:

- `README.md` (or `overview.md`): Session metadata, executive TL;DR, architectural decisions, Mermaid diagrams, Well-Architected trade-offs, and KaTeX scaling/ROI metrics.
- Optional `deep_dive_*.md`: Rendered as expandable `<details class="problem-card">` modules inside the session chapter.
- Optional `*.py`: Sanitized Python 3.12+ reference contracts or CDK/policy checks with module docstring fields (`Title:`, `Level:`, `Services:`, `Summary:`).

---

## 3. Portal & Formatting Invariants (1:1 DSA Standard)

- **Mermaid Escaping**: Use `≤`, `≥`, or `&lt;` / `&gt;` inside node labels — never unescaped `<` before numbers.
- **Unicode Boxes**: Align all `┌─┐` / `│` / `└─┘` boxes using `make format-boxes` and verify with `make test-boxes`.
- **ASCII Trees**: Preserve first-line indentation and center root nodes within `<= 2.0` chars of child `/ \` apex (`make test-trees`).
- **Collapsible Details**: Balance every `<details><summary>...</summary></details>` block (`make test-details`).
- **Links**: Use `#anchor` for internal portal sections and `https://...` for public AWS docs; never leave raw `.md` or `.py` links (`make test-links`).

---

## 4. Verification Before Commit / PR

```bash
make ci
```

Always work on a feature branch (direct commits to `main` are blocked locally and on GitHub) and verify all 16 gates + security checks pass before pushing.
