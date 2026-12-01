---
name: reinvent-content-curator
description: >-
  Editorial, forensic data-extraction, and technical curation skill for
  transforming AWS re:Invent news, user insights, and private local screenshots
  into linked Major Announcements, L000-L400 Deep-Dive Workbenches, and clean
  AI-Agent Context Capsules — with zero raw-media leaks or PII exposure.
---

# ✍️ AWS re:Invent Content Curator & Forensic Data Skill

Use this skill whenever the user supplies **major AWS/GenAI announcement insights**
or **session details + local raw screenshots** for curation.

---

## 1. Pre-Curation Hygiene Check (Mandatory First Step)
1. Confirm raw captures remain git-ignored (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`).
2. Scrub all observed secrets, tokens, internal URLs, PII, and 12-digit AWS account IDs (`111122223333`) before drafting any Markdown or code.
3. Never cite raw screenshot filenames, capture counts, or local filesystem paths in public Markdown or HTML.

---

## 2. Step 1 — Forensic Data-Point Inventory ("No Data Point Left Behind")
Before drafting narrative prose, extract every concrete factual datapoint present in the user's session insights:

| Data Dimension | Examples to Extract Cleanly | Public Surface |
|---|---|---|
| **Temporal & Depth** | Conference `Year`, `Day-N`, Track Level (`L000`–`L400`) | Card badges & Year/Track filters |
| **Agent / System Mode** | *Human-on-the-Loop*, *Shadow Mode*, *Deterministic Policy Gateway* | Quick-scan signal pill |
| **Verified Quantitative Bounds** | Explicit ratios, team topologies, on-call constraints, latency/cost bounds stated in session notes | Trade-off table / KaTeX block |
| **Interdependencies & Tensions** | Upstream prerequisites, organizational bottlenecks, competing trade-offs | Bidirectional Cross-Link Constellation |
| **Agent Constraints & Non-Goals** | Prescriptive guardrails an engineer must enforce in architecture & prompts | **Agent Context Capsule (`.md`)** |

*(Never invent unverified metrics; mark omitted fields absent cleanly.)*

---

## 3. Three Linked Deliverable Templates

### Tier 1 — Major Announcement / Press Release (`<YEAR>/announcements/<slug>.md`)
Crafted to **lure social/executive readers** into deep technical docs:
- **Metadata Header**: `Year`, `Family`, `Impact`, `Services`, `LinkedSession`, `AnnouncementDate`.
- **Headline & `< 15s` Contrarian Hook**: Sharp engineering thesis.
- **Architectural Deltas**: 3–5 concise factual shifts.
- **Ready-to-Post Social Drafts**: LinkedIn hook + concise X post carrying canonical `#announce-...` URL.

### Tier 2 — Deep-Dive Session (`<YEAR>/<Session Folder>/README.md` + optional modules)
Crafted for **principal architects**:
- **Session Brief (`README.md`)**: Level (`L000`–`L400`), Family, Services, Related Announcements, TL;DR, Control-Plane vs Data-Plane Mermaid Diagram, Well-Architected Trade-Off Table, Failure Modes & Blast Radius, and Quantitative Bounds.
- **Deep-Dive Modules (`deep_dive_*.md`)**: Expandable collapsible traces (`<details><summary>...</summary>...</details>`), benchmarks, or architectural deep dives.
- **Sanitized Reference Code (`*.py`, `*.yaml`, `*.hcl`)**: Typed, runnable code passing `compileall` and `ruff`.

### Tier 3 — AI-Agent Context Capsule (`Agent-Ready Block`)
Sanitized Markdown summary block structured for modern GenAI engineers to copy into `Antigravity` / `Claude` / IDE context (`Architecture Invariants`, `Trust Boundaries`, `Avoid Patterns`, `Canonical Links`).

---

## 4. Formatting & Quality Gate Discipline
- Escape `<` / `>` inside Mermaid labels (`<=`, `>=`, `&lt;`, `&gt;`).
- Keep ASCII box diagrams pure ASCII inside (`make test-boxes`), preserve tree alignment (`make test-trees`), balance `<details>...</details>` (`make test-details`), verify zero broken links (`make test-links`), and run `make ci`.
