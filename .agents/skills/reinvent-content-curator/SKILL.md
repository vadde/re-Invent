---
name: reinvent-content-curator
description: >-
  Visual-First Editorial, Pictorial Truth, and Dual-Consumer Technical Curation
  Skill for vadde/re-Invent. Enforces Story-First Cold Opens, Diagrams/Charts
  Over Prose Walls, Theory -> Logical Invariant -> Everyday Layman Example triads,
  Day-agnostic timeless permalinks (Level as informational pill only), and
  Session-Assistant Pair-Programming Probe Loops.
---

# 🎬 AWS re:Invent Visual-First Content & Curation Engine (`v2.0`)

Use this skill for **every** Launch Broadcast (`<YEAR>/announcements/*.md`), Session Deep-Dive Workbench (`<YEAR>/<Session>/README.md`), modular sub-card (`<YEAR>/<Session>/deep_dive_*.md`), runnable reference script (`*.py`), and Agent Context Pack.

---

## 1. Pre-Curation Hygiene & Epistemic Firewall (`Zero Exceptions`)

1. **Privacy & Capture Firewall**: Keep all local images (`*.png`, `*.jpg`, `*.webp`, `*.mp4`, `Screenshot*`), `*highlights*.md`, `raw_notes.md`, and `_internal/` strictly local & untracked. Never reference screenshot filenames, capture counts, or local filesystem paths (`/Users/`, `file://`) in committed Markdown or HTML.
2. **Sanitization**: Mask all AWS account IDs with `111122223333`, remove internal domains/tokens/credentials/emails.
3. **Strict Transcript / Empirical Honesty**:
   - Cite speaker names, roles, quotes, dates, and numbers **only** when directly grounded in transcripts, verified slides, or `@vadde`'s Session Assistant outputs.
   - Never fabricate pod taxonomies, percentages, or axis values. When a chart plots a logical relationship rather than raw empirical measurements, tag its caption/subtitle explicitly as **`[Structural Model]`**.
4. **Zero Internal Extraction Scaffolding in Public Artifacts**:
   - Transcript line numbers (`[L409-431]`, `(Transcript L36)`), assistant placeholders (`[Not stated]`, `[Absent in source]`), and probe debug markers exist **solely for private verification** during drafting.
   - Strip `100%` of them before committing ANY Markdown post, diagram caption, table cell, or Python docstring (`Gate 18` fails on leakage). Translate omitted fields cleanly into plain human language or omit empty rows.
5. **Pause-and-Ask Session Assistant Mandate**: Whenever critical quantitative axes, full model taxonomies, verbatim quotes, or failure bounds are missing/ambiguous in local notes, **STOP** and hand `@vadde` a crisp, copy-pasteable prompt tailored to that session's chat assistant (using [`SESSION-EXTRACTOR-V2.md`](SESSION-EXTRACTOR-V2.md)).

---

## 2. Routing, `Day-N` Elimination & `Level` Invariant (`@vadde` Law)

| Rule | Implementation Contract | Why It Matters |
|---|---|---|
| **Zero `Day-N` Emission** | Never include `day:` in YAML frontmatter or `Day-1` / `day-1__l300` strings in titles, prose, IDs, slugs, or search breadcrumbs. | One topic often spans multiple conference days; conference day adds clutter, zero architectural value. |
| **Level Is Informational Only** | Keep `level:` (`Keynote` / `L100`–`L500`) purely as a uniform **Emerald** badge (`year-chip-tag`). **Never** embed `l300`/`l400` in `id:` or module anchors (`#session-2026-agentic-team-models`). | Never spawn duplicate posts at multiple levels — **upgrade the same post in place** while preserving permalink permanence. |
| **Uniform Semantic Pill Colors** | Use identical category colors across Broadcasts, Sessions, and Sub-Cards: **Emerald** (`Year · Level`), **Cyan** (`Family`), **Warm Amber** (`Speakers 🎤`), **Violet** (`Control Mode ⚙️`). | Readers decode metadata identically across the entire site at a glance. |
| **Speakers in Labels, Not Titles** | Place speaker full names + titles/roles (when present; omit gracefully if absent) inside YAML `speakers:` (`"Full Name (Role, Org)"`). Never stuff speaker names into Broadcast/Session `title:` strings, and use **first names** for labeled session speakers in card prose *(keeping full names + roles for third-party cited voices & external LinkedIn/X copy)*. | Keeps titles crisp & memorable while avoiding pronoun/Matt-vs-Matt collisions and incomplete social exports. |
| **Timeless Canonical Slugs** | Format every announcement `id: announce-<year>-<topic-slug>` and every session `id: session-<year>-<topic-slug>`. Cross-link bidirectionally via `linked_sessions` & `linked_announcements`. | `topic-<year>-<topic-slug>-<module>` module anchors stay resilient across local directory names or future level upgrades. |

---

## 3. Editorial Rhythm: The 5-Beat Story + Pictorial Constitution

Replace 100-line walls of consulting commentary with **visual truth exposure**:

```text
Beat 1: COLD OPEN (Human Moment + Verbatim Quote, <= 60 words)
   |  Named speaker, real customer friction, or blunt wake-up call.
   v
Beat 2: PICTORIAL PROOF FIRST (Mermaid Diagram / Chart / State Machine)
   |  Expose causality, deviance, or trade-offs visually BEFORE writing essay prose.
   v
Beat 3: FIRST-PRINCIPLES THEORY + LOGICAL RULE ($$KaTeX$$ or If/Then Invariant)
   |  Compress why the heuristic breaks into an unmistakable boundary/law.
   v
Beat 4: EVERYDAY LAYMAN EXAMPLE (`<blockquote class="callout-glass">`)
   |  3-sentence real-world analogy so any curious reader gets an instant "aha!".
   v
Beat 5: MODULAR DEEP DIVES (`deep_dive_*.md` + `*.py`) & 5-PART AGENT CAPSULE
   `  Heavy matrices/playbooks live inside collapsible sub-cards, not giant page walls.
```

### Strict Visual-to-Prose Budget
- **Max `3–4` crisp sentences per prose paragraph** before breaking into a diagram, chart, math invariant, blockquote analogy, or tight table.
- **No Raw Unicode Box-Art Dependencies**: Prefer interactive `mermaid@10.9.1` zoomable canvases (full theater support) over verbose bullet walls; where semantic monospace `tree` or `matrix` blocks are used, keep **strict ASCII** characters cleanly inside `┌─...─┐` boxes so macOS (`Python 3.12`) and CI (`Python 3.15+`) align identically (`make test-boxes`).

### Diagram Selector & Dynamic Auto-Sizing Laws (`mermaid@10.9.1`)
Every diagram MUST remain legible at crisp ~`1:1` native scale without text chunking, box truncation, or edge-label collisions:
1. **Wrap Node & Arrow Copy Deliberately**: Break wide node labels with `<br/>` so no line exceeds **`28–32` characters**, and keep arrow labels crisp (`<= 3–4` words). Never expose raw camelCase state variable IDs (`InTheLoop`)—always use descriptive human labels (or dual-track `flowchart` cards).
2. **Respect Native Dynamic Canvas Adaptation**: Never rely on cramped single-line chains (`> 1100px` wide) or side-by-side 4+ leaf fanouts under `flowchart TD` (use `flowchart LR` for wide fanouts). The portal automatically waits for `document.fonts.ready`, expands clipped `<foreignObject>` / `<rect>` boxes, and pads `getBBox()` with `28px` margins on all 4 sides—keep copy concise so natural `vbW` fits cleanly on desktop and scales gracefully to `390px` mobile.

| Cognitive Truth to Expose | Best Diagram / Block | Portal Safe Syntax Notes (`sanitize_mermaid`) |
|---|---|---|
| Competing governance / risk zones | `quadrantChart` | Keep quadrant labels `<= 18` chars; place `[x, y]` in `[0.08, 0.90]` so text never crosses dividers. |
| Verified session benchmarks & metrics | `xychart-beta` | Plot ONLY verified numbers; keep X-axis ticks `<= 12` chars (`"93% Clicks"`) so labels never collide. |
| Stage transitions + failure rollback | `flowchart TD` w/ `subgraph` lanes or `stateDiagram-v2` | Prefer human-readable multi-line `<br/>` cards over bare state IDs; never wrap `stateDiagram-v2` edge text in `"..."`. |
| Runtime control-plane / human handoff | `sequenceDiagram` | Never wrap `participant Alias as Label` text in quotes; keep actor labels concise. |
| Team topology, routing & blast radius | `flowchart TD` / `LR` | Wrap lines at `<= 30` chars with `<br/>`; quote labels with `:`, `(`, `)`, `?`, `%`; use `≤`/`≥` instead of `<`/`>`. |
| Formal system law or inequality | `$$KaTeX$$` + `spec` | Keep under 2 equations per section; explain every variable cleanly below. |

---

## 4. What Goes Where (`3`-Tier Content Architecture)

### Tier 1 — Launch Broadcast (`<YEAR>/announcements/0X_<topic>.md`)
- **Purpose**: Stop-scrolling story hook + 1 visual diagram/comparison + social-ready framing funneling straight into the Deep-Dive Workbench.
- **Required YAML**: `type: announcement`, `id`, `year`, `level`, `title` (speaker-free), `impact`, `family`, `speakers` (`["Full Name (Role, Org)"]` or `["Full Name"]` when title absent), `control_mode`, `services`, `read_time`, `linked_sessions`, `metrics` (`3–4`), `hook` (`40–65` words; first names allowed when speakers are labeled above), `deltas` (`3–4` shifts), `linkedin_post` (full speaker attribution for off-site readers), `x_post`, `agent_context`.
- **Markdown Body**: Compiled directly inside `.broadcast-story-body`! Include a tight narrative contrast (`old assumption vs transcript reality`), **1 high-contrast Mermaid diagram**, and **1 crisp Layman Analogy** (`<blockquote class="callout-glass">`). Do NOT duplicate raw `# Agent Context Capsule` fences inside the body since YAML drives the 1-click Copy button cleanly.

### Tier 2 — Core Session Workbench (`<YEAR>/<Session>/README.md`)
- **Purpose**: Tight `4–5 min` visual essay (all **5 Beats**, `3–5` Mermaid diagrams/charts, `KaTeX` core invariant, speaker stories, and Layman analogies).
- **Required YAML**: `id`, `year`, `level`, `title` (speaker-free), `family`, `speakers`, `control_mode`, `services`, `read_time`, `linked_announcements`, `tldr`, `metrics` (`4–6`), `agent_context`.

### Tier 2B — Modular Sub-Cards (`<YEAR>/<Session>/deep_dive_*.md` & `*.py`)
- Move dense comprehensive taxonomies (*complete team topology catalog, full tension/friction matrix, testable Monday diagnostic checklists*) into `deep_dive_*.md` files cleanly so `README.md` stays electric and scannable.
- Include at least one typed, self-asserting `Python 3.12+` reference module (`*.py`) modeling deterministic external gates or invariants with `if __name__ == "__main__":`.

### Tier 3 — Standardized 5-Part Agent Context Capsule (`agent_context` in YAML)
Every `agent_context` field MUST follow this deterministic 5-section briefing shape:
1. `TRIGGER`: Exact enterprise/engineering scenario where this guidance applies.
2. `INVARIANTS`: Non-negotiable architectural laws (`If X -> Enforce Y`).
3. `ESCALATION_BOUNDARIES`: Deterministic gates blocking autonomous writes outside the LLM.
4. `HARD_ANTI_PATTERNS`: Specific failure modes proven in the session (`what NEVER to do`).
5. `VERIFICATION_TARGET`: Executable test or gate module reference (`<gate_script>.py`); never embed legacy `Day-N__LXXX` local directory prefixes inside `agent_context` JSON payloads.

---

## 5. Pre-PR Quality Checklist

- [ ] Zero `Day-N` strings, zero `day-1-l300` IDs/anchors, zero invented labels or ungrounded stats.
- [ ] Every Mermaid diagram renders cleanly via Playwright (`svg` count matches `pre.mermaid`, `0` console errors across `liquid`, `mica`, `holo`, `matrix`).
- [ ] Standalone Python modules pass `python3 <module>.py` (`exit 0`).
- [ ] Full clean-worktree CI passes (`make ci && git diff --exit-code -- docs/site/`).
