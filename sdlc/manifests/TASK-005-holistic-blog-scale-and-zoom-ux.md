# TaskManifest: TASK-005 — Holistic Blog Typography Scale, Compact Gaps & Down-Sizable Zoom UX

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-005
  slug: holistic-blog-scale-and-zoom-ux
  createdAt: 2026-12-02T12:37:20-05:00
  owner: "@vadde"
  branch: feat/holistic-blog-scale-and-zoom-ux
  status: VERIFIED # Implemented & verified across 18 Gates + Playwright; ready for Gate 4 PR review
specRefs:
  - specs/PRD-004-holistic-blog-scale-and-zoom-ux.md
  - specs/SPEC-006-holistic-blog-scale-and-zoom-ux.md
```

---

## 1. Raw Prompt (Verbatim Input)

> "alright. one enhacements. we need to take down zoom levels. the font sizes and gaops are so huge forcing users to scroll lot whilst wasting real estate on the visible area. not good experience.
> we have to rethink hollistically about font sizes, gaps and our ux and siplay as a whole. what we learned from DSA was for different beast where we need to start brekaing down certain things and re envision things to fit this blog and post style ui/ux for better collab and user interactions without much fuss"

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**: Replace inherited DSA showcase proportions—upward-only zoom scaling (`100%–200%`), narrow default `1080px` reading container with `54px–72px` side gutters, `51px` Hero headline (`clamp(2rem, 5vw, 3.2rem)`), tall 4-row filter chrome, and heavy vertical gaps—with a high-density, comfortable **engineering blog & social feed UX** where crisp `14px–15px` typography, compact filter controls, sleek post cards, and bi-directional (`75%–125%`) down-sizable zoom put real Broadcast and Session posts high above the fold cleanly.
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**:
   - **External Human Visitors**: See real posts immediately above the fold without scrolling past a giant hero box; scan sleek 2–3 tag post cards cleanly; keep multiple posts open simultaneously for comparison; collaborate via lightweight **`Suggest Edit / Discuss`** links alongside LinkedIn/X sharing and zero surprise click audio.
   - **GenAI Coding Agents & Automated Consumers**: Preserve deterministic `#announce-...` / `#session-...` fragment anchors, **1-click Agent Context Capsule (`.md`)**, structured HTML disclosure semantics, and clean `manifest.json` metadata.
3. **Domain Precision, Smart Tier & Hard Freezes**: **Tier 1 Substantive Holistic UI/UX Refactor** -> Strict 4-Gate Checkpoints (`Gate 1: TASK-005 -> Gate 2: PRD-004 -> Gate 3: SPEC-006 -> Gate 4: Clean-Worktree CI + Playwright + PR`). Freeze all uncurated local `2026/` session folders cleanly; change layout/scale/UX physics without inventing metrics or breaking curated `2026` data.
4. **Data Inventory & Creative UX Constraints**: Keep **Vision 2500** Isomorphic Glass (`Liquid`, `Mica` WCAG AA, `Holo`, `Matrix`) refined rather than stripped—moving from heavy neon dashboard padding to crisp low-noise blog glass cards (`12px–16px` padding, compact `10px–16px` gaps, compact filter strip w/ Family dropdown), wide desktop container (`1240px` stage width + tighter `24px–32px` margins), and accessible disclosure/zoom state.
5. **Security, Rollback & Privacy Guardrails**: Keep raw local screenshots and untracked `session_highlights.md` strictly unindexed/uncommitted (`Rule 04`); explicitly evolve `Gate 16` (`scripts/audit_dynamic_zoom_engine.py`) and `scripts/test-docs.sh` cleanly for the new zoom ladder & editorial layout tokens instead of weakening assertions; verify in clean detached `git worktree` before PR.
6. **Verifiable Exit Criteria**: Gates 1–4 signed off cleanly; desktop (`1440x900`) shows Hero + compact Filters + **1. Launch Broadcasts** and **2. Curated Sessions** comfortably in initial viewport; `Zoom − / +` spans `75%–125%` (`100%` natural default, `90%`/`85%`/`75%` shrink working seamlessly); Audio defaults `OFF` (opt-in toggle); multi-open posts work cleanly; clean-worktree `make ci` (`0` rebuild diff) + Playwright MCP audit (`0` errors, `0` overflow across `4` themes & mobile) pass.

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace

| Hat / Role | Cognitive Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Tool & Omni-Graph Evidence |
|---|---|---|
| **Kindergarten Simplifier** | **Self-Ask**: Distilled broad holistic redesign feedback into 3 crisp layman tie-breakers (typography/zoom density, compact filter + pill cleanup, blog-first interactions) via `ask_question`. | Captured all 3 unanimous Tie-Breaker selections sequentially without assumptions. |
| **Metaprompt & Intake Architect** | **CoG**: Isolated exact UX redesign intent (`TASK-005`) onto feature branch `feat/holistic-blog-scale-and-zoom-ux` cleanly before authoring specs or CSS edits. | Audited repo rules (`AGENTS.md`, `01-metaprompt-control-plane-protocol.md`) via Omni-Graph (`711` nodes live-synced). |
| **Product Owner** | **CoT**: Eliminated above-the-fold Hero chrome bloat and multi-tag badge noise so visitors immediately engage with **Launch Broadcasts**, **Curated Sessions**, and lightweight GitHub feedback/collab triggers. | Inspected live rendered pixel metrics from `docs/site/style.css` (`Hero padding: 36px 32px`, `headline up to 3.2rem`, `4`-row `.deck-toolbar-cluster`, `8` badges per header). |
| **UI/UX Architect (Vision 2500)** | **ToT**: Chose **Editorial Blog Density** (`14px–15px` readable base, `1240px` stage width, compact `Hero + 1-line Filter Strip`, slim `2–3` badge post rows) over blunt `zoom: 0.8` hack which blurs text and still wastes side margins. | Inspected `.stage-wrapper` (`max-width: 1080px`, `gap: 32px`), `.content-area` (`padding: 28px clamp(54px, 4vw, 72px)`), `.broadcast-card` (`padding: 20px 26px`), `.theory-body-wrapper` (`padding: 24px`). |
| **Systems & Control-Plane Architect** | **GoT + Omni-Graph Trace**: Traced `applyZoom`, `calculateDynamicFit`, and `.hud-zoom-stepper` coupling before designing down-sizable zoom (`75%–125%`) so Fit expands layout width calmly rather than magnifying fonts to `127%–200%`. | `omni_search` located `applyZoom` (`docs/site/app.js:1926`), `initDynamicZoomEngine` (`docs/site/app.js:1796`), `.stage-wrapper` (`style.css:761`); read `app.js:1911-2010` (`zoomScale` clamped `[1.0, 2.0]`). |
| **Forensic Security & Quality Auditor** | **Reflexion**: Flagged hard dependency in `scripts/audit_dynamic_zoom_engine.py` (`Gate 16`) checking `[100..200]` Fit ladder & `clamp(54px, 4vw, 72px)` gutter so `SPEC-006` updates Gate 16 honestly alongside code changes. | Inspected `scripts/audit_dynamic_zoom_engine.py:68-144` verifying exact CSS/JS token checks. |
| **Senior Pair Programmer / Scientist** | **ReAct**: Branched cleanly off `main` (`dc33f03`), reconciled `TASK-004 -> DEPLOYED` in `sdlc/status-board.md`, and scheduled Gate 1 -> Gate 2 -> Gate 3 progression before modifying code. | Verified `main` deployed cleanly at `dc33f03` (`Docs Publish & Deploy 46792166612`, `HTTP/2 200`). |

### Tie-Breaker Broker Decisions (One-by-One Layman Q&A)

| Question | Chosen Option | Rationale |
|---|---|---|
| 1. Holistic Scale, Spacing & Zoom Direction | **Editorial Blog Density**: compact Hero & filters, crisp `14px–15px` typography scale, tight gaps, wide `1240px` stage, and bi-directional **`75%–125%` zoom** (`Recommended`) | Stops DSA `127%–200%` blow-up zoom & wasted wide margins while giving readers real down-sizing (`75% / 85% / 90%`) and breathable horizontal real estate. |
| 2. Top Filter Chrome & Post Row Clutter | **Compact Filter Strip (`Year` + `Level` pills + `Family` dropdown + inline Overview toggle) & Sleek Post Rows (`2–3` crisp tags)** (`Recommended`) | Compresses Hero+Filters by >50% vertical height and clears badge clutter from Launch Broadcast and Session headers. |
| 3. Blog-First Interactions & Collaboration | **Multi-open posts by default (`isFocusMode: false` opt-in), opt-in Audio (`OFF` by default), Share / Copy Link & `Suggest Edit` GitHub collab links** (`Recommended`) | Eliminates abrupt forced accordion collapses and unexpected click chimes; streamlines sharing & community contributions cleanly on static Pages. |

---

## 3. Approved Prompt Manifest (Candidate — Pending Gate 1 Ratification)

```text
ROLE / HATS:
  - Kindergarten Simplifier + Metaprompt Architect + Product Owner + Vision 2500 UI/UX Architect + Systems & Control-Plane Architect + Forensic Security & Quality Auditor + Senior Pair Programmer / Scientist

OBJECTIVE:
  Redesign the typography scale, spacing rhythm, viewport utilization, zoom engine, and blog interaction defaults across scripts/build-docs.py, docs/site/style.css, docs/site/app.js, and reconciled quality gates so the external AWS re:Invent portal feels like a sleek, compact, low-fuss engineering blog & social feed rather than an enlarged DSA showcase.

USER OUTCOME / LURE METRIC:
  Opening https://vadde.github.io/re-Invent/ on desktop shows a compact top header + filter bar, followed immediately on screen by sleek Launch Broadcast and Curated Session rows cleanly spaced at 14px-15px editorial proportions across a wide reading canvas, with smooth 75%-125% down/up zoom, multi-open post comparison, opt-in quiet audio, and 1-click Copy Link / Agent Context (.md) / Suggest Edit collaboration links.

IN SCOPE:
  - Holistic Typography, Gap & Width Compression (docs/site/style.css + scripts/build-docs.py):
    - Compact root/stage layout: widen .stage-wrapper (up to ~1240px natural reading canvas) with clean balanced horizontal padding (~24px-36px) to use real estate cleanly without CSS zoom magnification.
    - Dial down oversized showcase font sizes and vertical spacing across Hero (.command-deck-hero, .hero-headline ~24px-28px), filters, Broadcasts, Curated Sessions, and Markdown internals (.md-h2/h3, tables, code containers, callouts).
    - Replace 8-chip Hero Family row + separate floating reading-controls bar with a compact inline filter strip (Year + Level pills + Family <select> + Density + inline Overview toggle) and trimmed 2-3 tag post summary cards.
  - Blog-Calibrated Bi-Directional Zoom Engine (docs/site/app.js + style.css + Gate 16):
    - Remove upward-only 100%-200% zoom blowout; recalibrate stepper ladder to [75, 85, 90, 100, 115, 125] (defaulting cleanly at 100% crisp editorial scale with working down-zoom to 75% and wide-stage Fit).
    - Update Gate 16 (scripts/audit_dynamic_zoom_engine.py) & scripts/test-docs.sh honestly to validate the new compact editorial gutters and 75%-125% zoom physics.
  - Low-Fuss Blog Interactions & Lightweight Collaboration:
    - Default multi-post expansion (STATE.isFocusMode = false by default; compact Expand All / Collapse All inline controls).
    - Default Web Audio OFF (opt-in toggle cleanly preserved in HUD).
    - Add subtle per-post Share / Copy Link & "Suggest Edit / Discuss" GitHub link inside expanded post headers/footers without cluttering collapsed rows.

EXPLICIT NON-GOALS (HARD FREEZES):
  - Zero curation or publishing of the remaining 6 uncurated local 2026/ session directories in TASK-005.
  - Zero runtime frameworks, external backend APIs, or comment databases (keep pure static HTML5/CSS3/ES2022 + Python 3.12+).
  - Zero removal of Year, Level (Keynote/L100-L500), Family, Density, Explorer, Control-Plane Mermaid, Agent Context (.md), Cmd+K search, or 4 Isomorphic Glass themes.

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - Strict 4-Gate Checkpoints enforced: Pause for @vadde sign-off at Gate 1 (TASK-005), Gate 2 (PRD-004), Gate 3 (SPEC-006), and Gate 4 (Verified PR).
  - Preserve accessibility (non-nested disclosure triggers, hidden="until-found" + beforematch sync, focus-visible contrast, >= 4.5:1 Mica contrast, scroll-padding-top) and zero horizontal overflow across desktop (1440px+) and mobile (<=390px).
  - Run clean-worktree make ci + Playwright MCP audit before PR merge approval.

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [x] Gate 1: @vadde ratifies TASK-005 ApprovedPrompt Manifest (MANIFEST_LOCKED).
  - [x] Gate 2: specs/PRD-004-holistic-blog-scale-and-zoom-ux.md reviewed & approved (@vadde).
  - [x] Gate 3: specs/SPEC-006-holistic-blog-scale-and-zoom-ux.md reviewed & approved (@vadde) w/ exact CSS scale table, zoom math, filter DOM & Gate 16 diffs.
  - [ ] Gate 4: Clean-worktree make ci + Playwright MCP pixel/scroll/zoom/overflow audit + PR CI green; ready for final merge confirmation.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: Holistic Blog Typography Scale, Compact Gaps & Down-Sizable Zoom UX (TASK-005)
|-- Epic B1: Blog-Proportioned Layout Width, Typography & Tight Gaps
|   |-- Story B1.1: Widen stage canvas (1240px) & tighten outer/card/markdown paddings -> PRD-004 / SPEC-006
|   `-- Story B1.2: Recalibrate typography scale (Hero, titles, body, meta badges) -> PRD-004 / SPEC-006
|-- Epic B2: Streamlined Filter Strip & Low-Clutter Post Rows
|   |-- Story B2.1: Replace 4-row Hero toolbar w/ compact Year + Level + Family dropdown strip -> PRD-004 / SPEC-006
|   `-- Story B2.2: Declutter Broadcast & Session headers to 2-3 crisp signal badges + teaser -> PRD-004 / SPEC-006
|-- Epic B3: Down-Sizable Zoom Engine (75%-125%) & Blog-First Interactions
|   |-- Story B3.1: Recalibrate applyZoom / calculateDynamicFit for 75%-125% zoom & natural Fit -> PRD-004 / SPEC-006
|   `-- Story B3.2: Multi-open post default, opt-in Audio OFF & lightweight Suggest Edit links -> PRD-004 / SPEC-006
`-- Epic B4: Gate 16 Evolution, Playwright Visual Audit & PR Delivery
    `-- Story B4.1: Update Gate 16 invariants & verify clean-worktree make ci + Playwright -> PRD-004 / SPEC-006
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-02` | `IntakeController` | `INTAKE -> CLARIFIED` | Audited `style.css` (`Hero 36px/3.2rem`, `stage 1080px/32px gaps`) and `app.js` (`applyZoom` `[1.0..2.0]` floor) via Omni-Graph (`711` nodes) + `read_file`; completed 3 sequential Tie-Breaker `ask_question` choices; created `feat/holistic-blog-scale-and-zoom-ux`, updated `TASK-004 -> DEPLOYED` in `sdlc/status-board.md`, and persisted `TASK-005` awaiting Gate 1 ratification. |
| `2026-12-02` | `IntakeController -> ProductOwnerController` | `CLARIFIED -> MANIFEST_LOCKED -> PRD_REVIEW` | Gate 1 approved by `@vadde` (`"approved. correlate entire screen ui/ux..."`); completed full-screen CSS zone correlation audit (`style.css#L900-965, L1485-1580, L1680-1960, L2575-2870`); drafted `specs/PRD-004-holistic-blog-scale-and-zoom-ux.md` awaiting Gate 2 review. |
| `2026-12-02` | `ProductOwnerController -> ArchitectController` | `PRD-004 RATIFIED -> SPEC_REVIEW` | Gate 2 approved by `@vadde` (`"proceed"`); retrieved `modern-web-guidance` (`typography`, `respect-os-text-scale`, `form-factor-adaptation`), audited `applyZoom`/`build-docs.py`/`Gate 16` bounded slices, and authored `specs/SPEC-006-holistic-blog-scale-and-zoom-ux.md` awaiting Gate 3 approval. |
| `2026-12-02` | `ArchitectController -> LeafImplementationController -> ReconcilerController` | `SPEC-006 RATIFIED -> VERIFIED` | Gate 3 approved (`"proceed autonomously..."`); updated `build-docs.py`, `style.css`, `app.js`, and Gate 16/Gate 6 (`audit_dynamic_zoom_engine.py`, `test-docs.sh`); verified `18/18` Gates + Playwright desktop (`52px` HUD, `245px` hero, `1240px` stage, both Broadcast & Session visible above fold, `75%-125%` scale, multi-open, quiet audio OFF, `0` theme overflow) & `390x844` mobile (`0` errors, `0` overflow). |
