# TaskManifest: TASK-004 — No-Sidebar Two-Section Social & Editorial Canvas

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-004
  slug: no-sidebar-editorial-canvas
  createdAt: 2026-12-01T20:36:30-05:00
  owner: "@vadde"
  branch: feat/no-sidebar-editorial-canvas
  status: VERIFIED # Implemented & verified across 18 Gates + Playwright; ready for Gate 4 PR review
specRefs:
  - specs/PRD-003-no-sidebar-editorial-canvas.md
  - specs/SPEC-005-no-sidebar-editorial-canvas.md
```

---

## 1. Raw Prompt (Verbatim Input)

> "well keep me honest here
> i think the left side pane navigation section is making it too convoluted since the topic names are too long. why not we scrap it and haev everythign on main page and show collpased links with broadcasts and sessions as just two pieces and let users navigaet within there and internally they can be linked as currently they are.
> what do you think ?
> if yes prolly we should ship the current one since we designed and implemented wiht the knwoledge we had at hat point. then we can concentrate on revamping design a bit . DSA is a different beast since it's more interview prep oriented. but this is more a social page with posts nad blah blah"
>
> **Follow-up Kickstart Prompt:**
> "proceed and kickstart the next shipment following the practices and guidelines"

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**: Retire the persistent left navigation sidebar (`#main-sidebar`, draggable resizer, dock toggles, and mobile drawer) that clips long AWS re:Invent session headlines, unify top-of-page filtering and reference widgets (`Hero + Year/Level/Family/Density Filters + Collapsed Architecture Overview & Guide`), and reshape the main viewport into an effortless **two-section social/editorial canvas** featuring **1. Launch Broadcasts** and **2. Curated Sessions** as compact, collapsible post rows with preserved internal bidirectional cross-links (`#announce-...` <-> `#session-...`).
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**:
   - **External Human Readers**: Scan short editorial feed rows (`Title`, `Year`, `Level`, `Family`, 1-line hook) without fighting a narrow side rail, expand only desired posts inline, share LinkedIn/X copy, or jump directly between a Broadcast and its paired Session deep dive.
   - **Modern GenAI Engineers & LLM Agents**: Retain deterministic `#announce-...` / `#session-...` fragment anchors, **1-click Agent Context Capsule (`.md`)** downloads/copies, and `catalog/manifest.json` structure without DOM clutter.
3. **Domain Precision, Smart Tier & Hard Freezes**: **Tier 1 Substantive UI/Architecture Refactor** -> Strict 4-Gate Checkpoints (`Gate 1: TASK-004 -> Gate 2: PRD-003 -> Gate 3: SPEC-005 -> Gate 4: CI + Playwright + PR`). Do NOT curate new unreviewed `2026/` folders inside `TASK-004` (layout & UX focus only); preserve static-site determinism and single-file `build-docs.py` compilation.
4. **Data Inventory & Creative UX Constraints**: Enforce **Vision 2500** (`03-uiux-vision-2500-standards.md`, `isomorphic-glass-genai-ux`) across `liquid`, `mica`, `holo`, and `matrix` glass themes: single-stage editorial reading rhythm, zero horizontal overflow across desktop/mobile, unified Year (`All | 2026`) + Session Level (`All | Keynote [L000] | L100..L500`) + Architecture Family + Density (`Architect | Executive Skim`) filtering synced directly against both feed sections and top telemetry pills, plus accessible `<button>` / keyboard disclosure controls.
5. **Security, Rollback & Privacy Guardrails**: Leave all raw `*.png`/`Screenshot*` captures and remaining uncurated local `2026/` folders untouched/untracked; keep zero home-directory paths, real account IDs, or private PII out of all diffs (`Gate 15` + Gitleaks); evolve `scripts/test-docs.sh` (Gates `6`, `7`, `16`) and `scripts/audit_dynamic_zoom_engine.py` transparently in `SPEC-005` instead of bypassing checks; verify in an isolated detached `git worktree` before PR.
6. **Verifiable Exit Criteria**: `@vadde` sign-offs at Gates 1–4, zero sidebar DOM/CSS/JS dead weight, clean Top HUD section jump pills (`Broadcasts` / `Sessions` + `⌘K` + `Back to Top`), full bidirectional Broadcast <-> Session auto-expand + scroll working cleanly, `make ci` clean (`0` byte rebuild diff), and Playwright MCP verification across desktop (`1440x900`), mobile (`390x844`), and all 4 themes (`0` console errors, `0` horizontal overflow).

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace

| Hat / Role | Cognitive Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Tool & Omni-Graph Evidence |
|---|---|---|
| **Kindergarten Simplifier** | **Self-Ask**: Cut navigation complexity down to 3 layman decisions (top stack placement, collapsed post rows vs closed drawers, sticky HUD quick-jumps) using one-by-one `ask_question` prompts. | Verified post-PR #8 live site (`HTTP/2 200`, `last-modified: Wed, 02 Dec 2026 01:27:57 GMT`, `📣 Launch Broadcasts`, `0` `000.` matches). |
| **Metaprompt & Intake Architect** | **CoG**: Formalized the no-sidebar editorial pivot from raw feedback onto branch `feat/no-sidebar-editorial-canvas` before modifying a single template line. | Reconciled `sdlc/status-board.md` (`TASK-003` -> `DEPLOYED` after `001d319` + `re-Invent CI` / `Docs Publish & Deploy` green). |
| **Product Owner** | **CoT + Anti-Yes-Man Sparring**: Warned against placing 4 expanded reference widgets above both feeds; proposed keeping Filters + 1 collapsed `Architecture Overview & Guide` strip on top so Broadcasts and Sessions lead above the fold. | Audited `scripts/build-docs.py:1200-1565` (`generate_html` currently splits `#sec-announcements` and `#all-pattern-chapters` with 4 middle sections). |
| **UI/UX Architect (Vision 2500)** | **ToT**: Chose scannable collapsed post rows in both **Launch Broadcasts** and **Curated Sessions** (inline expand + Focus Mode + bidirectional auto-unlock) plus sticky HUD `[Broadcasts] [Sessions]` quick-jump pills. | Captured exact Tie-Breaker votes 1–3 cleanly without assumptions. |
| **Systems & Build Architect** | **GoT + Omni-Graph Trace**: Mapped exact symbol impact before touching `docs/site/` or `scripts/` so zoom math and HTML gates evolve cleanly together. | `omni_galaxies` (`re-Invent`: `519` nodes, `1031` edges, `fidelity_score: 1.0`), `omni_references('_render_sidebar_tree')` -> `build-docs.py:1207`, `omni_references('initDynamicZoomEngine')` -> `app.js:2504`, `omni_search` located `initSidebarResizer` (`app.js:332`) & `initMobileDrawer` (`app.js:385`). |
| **Forensic Security & Quality Auditor** | **Reflexion**: Flagged hard dependency in `scripts/test-docs.sh` (Gates `6`, `7`) and `scripts/audit_dynamic_zoom_engine.py` (`sidebar_width` simulation) so `SPEC-005` specifies explicit gate replacements rather than ad-hoc skips. | Verified `scripts/test-docs.sh:85-125` requires legacy sidebar IDs/CSS/JS symbols that must be cleanly replaced with Single-Stage HUD + Editorial Feed invariants. |
| **Senior Pair Programmer / Scientist** | **ReAct**: Enforced `feat/no-sidebar-editorial-canvas` branch isolation before authoring Gate 1 artifacts and scheduling `modern-web-guidance` lookup at Gate 3 (`SPEC-005`). | Confirmed `git branch` on `feat/no-sidebar-editorial-canvas` cleanly off synced `main` (`001d319`). |

### Tie-Breaker Broker Decisions (One-by-One Layman Q&A)

| Question | Chosen Option | Rationale |
|---|---|---|
| 1. Top-of-Page Stack Above Feeds | **Compact Hero + Unified Filters (`Year`, `Keynote / L100-L500`, `Family`, `Density`) + 1 collapsed `Architecture Overview & Guide` strip**, directly followed by Broadcasts -> Sessions (`Recommended` endorsed by `@vadde`) | Stops middle widgets from splitting the two feeds while avoiding 3 screens of expanded dashboard chrome above posts. |
| 2. Broadcasts & Sessions Landing State | **Two feed groups open as compact collapsed post rows: click any Broadcast or Session title to expand inline** (`Recommended`) | Gives instant feed scannability without a wall of expanded text; preserves inline expand + cross-link navigation. |
| 3. Top Navigation Replacement | **Sticky Top HUD quick-jump pills (`Broadcasts` / `Sessions`) + Search (`Cmd+K`) + Back-to-Top** (`Recommended`) | Replaces both desktop sidebar and mobile drawer with one accessible bar across all viewports. |

---

## 3. Approved Prompt Manifest (Candidate — Pending Gate 1 Ratification)

```text
ROLE / HATS:
  - Kindergarten Simplifier + Metaprompt Architect + Product Owner + Vision 2500 UI/UX Architect + Systems & Build Architect + Forensic Security & Quality Auditor + Senior Pair Programmer / Scientist

OBJECTIVE:
  Refactor the external AWS re:Invent portal (scripts/build-docs.py, docs/site/style.css, docs/site/app.js, and reconciled quality gates) from a narrow-sidebar technical tree into a full-width, single-stage social & editorial feed centered on two scannable, collapsible post sections: Launch Broadcasts and Curated Sessions.

USER OUTCOME / LURE METRIC:
  A visitor opens the live portal on desktop or mobile, immediately filters by Conference Year, Level (Keynote / L100-L500), Architecture Family, or Reading Density at the top, skims crisp collapsed post cards in Launch Broadcasts and Curated Sessions without truncated sidebar titles, clicks any post (or Broadcast <-> Session cross-link) to expand inline, and exports social copy or a 1-click AI-Agent Context Capsule (.md) effortlessly.

IN SCOPE:
  - Remove Left Sidebar & Mobile Drawer Layout:
    - Retire #main-sidebar, #sidebar-resizer, #sidebar-dock-toggle, #sidebar-close-btn, #floating-sidebar-toggle, #mobile-nav-toggle, #mobile-drawer-backdrop, and redundant sidebar-only CSS/JS handlers.
    - Replace sticky left-rail nav with Sticky Top HUD section quick-jump pills (Broadcasts (N) / Sessions (N)) synced to live filtered counts alongside Cmd+K Search, Theme Switcher, Zoom Fit Stepper, Audio Toggle, and Back-to-Top.
  - Top-of-Page Command Stack & Unified Filtering:
    - Consolidate Hero, Conference Year, Session Level (Keynote [L000] | L100-L500), Architecture Family, and Reading Density (Architect Workbench | Executive Skim) controls cleanly above both feeds.
    - Tuck reference helpers (Catalog Explorer, 7 Cloud Families Grid, Control-Plane Diagram, Practitioner Depth Guide) inside a single collapsed "Architecture Overview & Guide" top drawer so posts dominate initial landing flow.
  - Two-Piece Collapsible Editorial Feed (Launch Broadcasts & Curated Sessions):
    - Render Launch Broadcasts and Curated Sessions as crisp collapsed post summary cards/rows by default (clean title, Year/Level/Family pills, concise hook/telemetry, quick Share / Agent Context / Deep-Link actions).
    - Expand individual Broadcast or Session cards inline on click (with per-section Expand All / Focus Mode / Collapse All controls) and auto-expand + highlight + smooth-scroll targets when navigating internal cross-links (#announce-... <-> #session-...), URL hashes, or Cmd+K search selections.
  - Zoom Engine & Gate Reconciliation:
    - Update initDynamicZoomEngine (no dead sidebar-width math; crisp full-width calculation across desktop/mobile) and deliberately evolve Gates 6, 7, and dynamic-zoom checks in scripts/test-docs.sh and scripts/audit_dynamic_zoom_engine.py to enforce Single-Stage Editorial HUD invariants cleanly.

EXPLICIT NON-GOALS (HARD FREEZES):
  - Zero curation or publishing of the 6 uncurated local 2026/ session folders inside TASK-004 (dedicated follow-on content PRs).
  - Zero modification of 00 - Compendium/ exclusions or 2026 agentic-teams empirical data/metrics.
  - Zero direct commits to main; zero raw screenshots, local home-directory paths, or real AWS account IDs.

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - Strict 4-Gate Checkpoints enforced: Pause for @vadde sign-off at Gate 1 (TASK-004), Gate 2 (PRD-003), Gate 3 (SPEC-005), and Gate 4 (Verified PR).
  - Preserve all 4 Isomorphic Glass themes (liquid, mica, holo, matrix), 1-click Agent Context Packs, KaTeX + Mermaid lazy/eager rendering, WCAG contrast & focus-visible order, and zero horizontal overflow on desktop/mobile.
  - Run isolated clean-worktree make ci (all checks + zero rebuild diff on docs/site/) and Playwright MCP verification before PR merge approval.

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [x] Gate 1: @vadde ratifies TASK-004 ApprovedPrompt Manifest (MANIFEST_LOCKED).
  - [x] Gate 2: specs/PRD-003-no-sidebar-editorial-canvas.md reviewed & approved (@vadde).
  - [x] Gate 3: specs/SPEC-005-no-sidebar-editorial-canvas.md approved (@vadde) w/ exact compiler/CSS/JS/zoom/gate refactor matrix & modern-web-guidance checks.
  - [ ] Gate 4: Clean-worktree make ci + Playwright MCP audit (desktop + mobile + 4 themes, 0 console errors, 0 horizontal overflow) + PR CI green; ready for final merge confirmation.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: No-Sidebar Two-Section Social & Editorial Canvas (TASK-004)
|-- Epic E1: Retire Left Sidebar & Establish Single-Stage Top HUD
|   |-- Story E1.1: Remove #main-sidebar, resizer, drawer, and dead CSS/JS rail plumbing -> PRD-003 / SPEC-005
|   `-- Story E1.2: Add live-count HUD quick-jump pills (Broadcasts / Sessions) & update Zoom Fit math -> PRD-003 / SPEC-005
|-- Epic E2: Unified Top Filters & Collapsible Reference Drawer
|   |-- Story E2.1: Sync Hero Filters (Year, Level, Family, Density) across both feeds cleanly -> PRD-003 / SPEC-005
|   `-- Story E2.2: Tuck Explorer, 7 Families, Diagram & Guide into collapsed Architecture Overview drawer -> PRD-003 / SPEC-005
|-- Epic E3: Collapsible Editorial Feeds & Cross-Link Navigation
|   |-- Story E3.1: Redesign Launch Broadcasts & Curated Sessions as collapsed clickable summary rows -> PRD-003 / SPEC-005
|   `-- Story E3.2: Wire bidirectional auto-expand, Focus Mode & hash/search deep-linking -> PRD-003 / SPEC-005
`-- Epic E4: Gate Modernization, Playwright Audit & PR Delivery
    `-- Story E4.1: Update Gates 6, 7 & dynamic zoom validator and verify clean-worktree make ci -> PRD-003 / SPEC-005
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-01` | `IntakeController` | `INTAKE -> CLARIFIED` | Verified `PR #8` (`001d319`) live deployment (`HTTP/2 200`); checked Omni-Graph (`519` nodes, `fidelity_score: 1.0`); completed 3 Tie-Breaker Q&A prompts (`ask_question`); created `feat/no-sidebar-editorial-canvas`, updated `sdlc/status-board.md`, and persisted `TASK-004` awaiting Gate 1 ratification. |
| `2026-12-01` | `IntakeController -> ProductOwnerController` | `CLARIFIED -> MANIFEST_LOCKED -> PRD_REVIEW` | Gate 1 approved by `@vadde` (`"proceed"`); audited `generate_html`, `_render_announcements_section`, `_render_sessions_section` (`build-docs.py`), drafted `specs/PRD-003-no-sidebar-editorial-canvas.md`, and updated `sdlc/status-board.md` pending Gate 2 ratification. |
| `2026-12-01` | `ProductOwnerController -> ArchitectController` | `PRD-003 RATIFIED -> SPEC_REVIEW` | Gate 2 approved by `@vadde` (`"proceed"`); consulted `modern-web-guidance` (`content-first-noise-reduction`, `state-aware-sticky-headers`, `search-hidden-content`), inspected bounded zoom/gate/filter slices via Omni-Graph + `read_file`, and drafted `specs/SPEC-005-no-sidebar-editorial-canvas.md` awaiting Gate 3 approval. |
| `2026-12-01` | `ArchitectController -> LeafImplementationController -> ReconcilerController` | `SPEC-005 RATIFIED -> VERIFIED` | Gate 3 approved by `@vadde` (`"approved"`); removed sidebar & drawer DOM/CSS/JS across `build-docs.py`, `style.css`, and `app.js`; modernized Gates `6`, `7`, and `16`; verified 18/18 Gates, Playwright MCP desktop/mobile/4-theme audit, and reconciled living docs ready for Gate 4 PR. |
