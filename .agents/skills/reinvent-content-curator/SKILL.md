---
name: reinvent-content-curator
description: >-
  Editorial and technical curation skill for transforming AWS re:Invent news,
  user insights, and private local screenshots into two linked artifact tiers:
  (1) shareable Major Announcements / Press Releases and (2) L200-L400
  Deep-Dive Session Workbenches, with strict privacy/secret redaction.
---

# ✍️ AWS re:Invent Content Curator Skill

Use this skill whenever the user supplies **major AWS/GenAI announcement insights**
or **session details + local raw screenshots** for curation.

---

## 1. Pre-Curation Hygiene Check (Mandatory First Step)
1. Confirm raw captures remain git-ignored (`*.png`, `*.jpg`, `Screenshot*`).
2. Scrub all observed secrets, tokens, internal URLs, PII, and 12-digit AWS account
   IDs (`111122223333`) before drafting any Markdown or code.
3. Never cite raw screenshot filenames or counts in public Markdown or HTML.

---

## 2. Two Content Artifact Templates

### Tier 1 — Major Announcement / Press Release (`<YEAR>/announcements/<slug>.md`)
Crafted to **lure readers** from LinkedIn/X/Substack into your technical docs:
- **Metadata Header**: `Year`, `Family`, `Impact`, `Services`, `LinkedSession` (anchor ID), `AnnouncementDate`.
- **Headline & 1-Sentence Hook**: Sharp, non-hype engineering claim.
- **What Changed (The Facts)**: 3–5 bulleted architectural deltas.
- **Why It Matters / Contrarian Take**: Trade-off, cost, or security shift most summaries miss.
- **Ready-to-Post Social Drafts**:
  - LinkedIn hook + canonical URL (`https://vadde.github.io/re-Invent/#announce-...`)
  - Concise X/short post + canonical URL

### Tier 2 — Deep-Dive Session (`<YEAR>/<Session Folder>/README.md` + optional modules)
Crafted for **principal engineers & architects**:
- **Session Brief (`README.md`)**: Level (`L000`–`L400`), Architecture Family, Core Services, Related Announcements, Executive TL;DR, Control-Plane vs Data-Plane Mermaid Diagram, Well-Architected Trade-off Table, Failure Modes & Blast Radius, and Quantitative Bounds (KaTeX).
- **Deep-Dive Modules (`deep_dive_*.md`)**: Focused expandable accordions (`<details>` or module cards) for protocol traces, benchmarks, or patterns.
- **Sanitized Reference Code (`*.py`, `*.yaml`, `*.hcl`)**: Runnable, typed Python 3.12+ or IaC baseline passing `compileall` and `ruff`.

---

## 3. Formatting & Quality Gate Discipline
- Escape `<` / `>` inside Mermaid labels (`≤`, `≥`, `&lt;`, `&gt;`).
- Wrap tables safely, verify Unicode box alignment (`make test-boxes`), verify tree centering (`make test-trees`), balance `<details>` (`make test-details`), and ensure zero broken links (`make test-links`).
- Run `make ci` before opening a Pull Request.
