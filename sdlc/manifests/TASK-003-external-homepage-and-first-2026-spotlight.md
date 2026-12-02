# TaskManifest: TASK-003 — External Vision 2500 Homepage & First 2026 Spotlight

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-003
  slug: external-homepage-and-first-2026-spotlight
  createdAt: 2026-12-01T18:40:00-05:00
  owner: "@vadde"
  branch: feat/external-homepage-vision-2500
  status: VERIFIED # Implemented & Verified on feat/external-homepage-vision-2500; awaiting Gate 4 PR merge approval
specRefs:
  - specs/PRD-002-external-homepage-and-first-2026-spotlight.md
  - specs/SPEC-002-vision-2500-experience-and-architecture.md
  - specs/SPEC-004-external-homepage-and-first-2026-spotlight.md
```

---

## 1. Raw Prompt (Verbatim Input)

> **Prior Homepage Seed Prompt:**
> "let's work on the basic home page of our sttaic page.
> remebr the static page is for external users who wants to deep dive into certain sessions.
> 000 compendium and standsras doesn't flal into nay category . more of internal for you and me right . does it deserver to be on the front page for the end users who come for reinvent content ?"
>
> **Current Activation Prompt (Post `TASK-002` Hardening):**
> "let's start with home page refinements and improvements wearing the right role hats/glasses."

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**: Transform the live `vadde/re-Invent` GitHub Pages landing experience (`docs/site/index.html`, `style.css`, `app.js`, compiled by `scripts/build-docs.py`) from an internal repo/bootstrap shell (`000 Compendium`, *"Private Raw Capture"*, *"16-Gate Living Portal"*, *"Screenshot-to-Portfolio"* diagram) into a genuine **external-facing AWS re:Invent Intelligence Deck**, while publishing our first real `2026` Launch Broadcast + `L300` Deep-Dive Session from `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/session_highlights.md`.
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**:
   - **External Human Readers**: Executive/Engineering Leaders skimming `< 15s` Launch Broadcast hooks + sharing on LinkedIn/X, and Principal Architects drilling into session diagrams, scaling bounds, and trade-offs.
   - **Modern GenAI Engineers & LLM Agents**: Consuming deterministic, 1-click **`Agent Context Capsules (.md)`** containing verified architectural invariants, control modes (`Shadow Mode`, `On-the-Loop`), named-owner rules, and non-goals without HTML scraping clutter.
3. **Domain Precision, Smart Tier & Hard Freezes**: **Tier 1 Substantive Task** -> Strict 4-Gate Checkpoints (`Gate 1: TASK-003 -> Gate 2: PRD-002 -> Gate 3: SPEC-002 Revision/Addendum -> Gate 4: Verification + PR`). Keep `00 - Compendium/` internal in Git only; leave the other 6 local `2026/` session folders uncurated until subsequent PRs.
4. **Data Inventory & Creative UX Constraints**: Enforce **Vision 2500** (`03-uiux-vision-2500-standards.md`, `reinvent-uiux-2500`, `isomorphic-glass-genai-ux`): subtle multi-material **Isomorphic Glass** (`Liquid`, `Aero Mica`, `Acrylic`, `Holo Matrix`), **Spotlight-First Command Deck** hierarchy, **Year Switcher (`All | 2026`)**, **Progressive Signal Density** (`Executive Skim <-> Architect Workbench`), and strict **"No Data Point Left Behind"** forensic extraction of every empirical metric in `session_highlights.md` (zero fabricated telemetry).
5. **Security, Rollback & Privacy Guardrails**: Keep all local raw screenshots strictly git-ignored; preserve clean feature branch isolation (`feat/external-homepage-vision-2500`); audit `session_highlights.md` public quotes/claims cleanly under `Rule 04` (masking any unverified attendee/private info, zero local home-directory URIs/paths, zero `12`-digit AWS account IDs other than `111122223333`); run isolated clean-worktree `make ci` so unrelated local drafts under `2026/` are never accidentally compiled into `docs/site/`.
6. **Verifiable Exit Criteria**: All 4 user checkpoints approved (`TASK-003`, `PRD-002`, Spec, Gate 4 PR), zero internal `000 Compendium` / pipeline artifacts in public HTML/JSON, all quality gates passing deterministically (`test-docs.sh`, extended broadcast/year audits, `ruff`, `security-check`, `compileall`), and Playwright MCP visual verification across desktop/mobile + all 4 themes (`0` console errors).

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace

| Hat / Role | Cognitive Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Tool & Omni-Graph Evidence |
|---|---|---|
| **Kindergarten Simplifier** | **Self-Ask**: Stripped homepage bloat into 3 plain choices (`Decision 1` internal cleanup, `Decision 2` Day-1 real content vs empty shell, `Decision 3` first-screen priority) one by one without jargon dumps. | Confirmed `docs/site/catalog/manifest.json` currently has `total_chapters: 1`, `total_sessions: 0`, `total_topics: 3` — meaning `100%` of live chapters are internal `00 - Compendium` docs. |
| **Metaprompt & Intake Architect** | **CoG**: Anchored request #2 (`000 compendium ... internal for you and me`) + current activation prompt into immutable `TASK-003` before touching `PRD-002` or `build-docs.py`. | Audited `.agents/rules/01-metaprompt-control-plane-protocol.md` & `sdlc/status-board.md` (`TASK-002` deployed on `main`, `EPIC-02..05` waiting). |
| **Product Owner** | **CoT + ToT**: Chose **Spotlight-First Command Deck** + seeding the already-drafted Agentic Teams `L300` talk so external visitors see real signal, social copy, and deep-dive proof immediately. | Verified `session_highlights.md` (`124` lines) exists cleanly under `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/` alongside `6` other uncurated `2026/` folders. |
| **GenAI UX & Context Futurist** | **GoT**: Connected LinkedIn/X **Lure** (`Tier 1`) -> Deep-Dive Proof (`Tier 2`) -> **1-Click Agent Context Capsule (`.md`)** (`Tier 3`), replacing `#sec-sift` static text with real year/family/control-mode navigation. | Reviewed `SPEC-002`, `reinvent-uiux-2500/SKILL.md`, `reinvent-content-curator/SKILL.md`, and `docs/site/app.js` function map (`initSiftSimulator` L1103, `initSidebarFilters` L823). |
| **Systems & Control-Plane Architect** | **Omni-Graph Partial Coverage Check**: Flagged unindexed `scripts/` and `docs/site/` transparently (`POST /api/ingest` NOT called); mapped `build-docs.py` via Python AST (`build_compendium` L579, `build_sessions_catalog` L635, `generate_html` L737). | `/api/workspaces` & `/api/galaxies` show `246` nodes across `39` `files[]` entries on `re-Invent` (`is_watching: true`), plus indexed siblings (`DSA` 6900, `GenAI` 467, `AWS` 1336). |
| **Forensic Security & Quality Auditor** | **GoT + Reflexion (Critical Gate Discovery)**: Traced downstream gate coupling before deleting `build_compendium` HTML output so CI never breaks silently or cheats checks. | Observed `scripts/test-docs.sh` Gate 2 (`len(sessions) >= 1`, `len(topics) >= 1`) & Gate 11 (`len(diagram_ids) >= 2`), `audit_collapsible_elements.py` (`md_details_count != 0`), and `audit_monospace_badging_and_trees.py` (`dna-label-{code,tree,spec}`). |
| **Senior Pair Programmer / Scientist** | **ReAct**: Enforced feature-branch isolation (`feat/external-homepage-vision-2500`) and bounded `<=150L` reads on compiler/audit scripts before proposing changes. | Verified branch creation off `main` cleanly keeps untracked `2026/` captures untouched and prevents premature site compilation drift. |

### Tie-Breaker Broker Decisions (One-by-One Layman Q&A)

| Question | Chosen Option | Rationale |
|---|---|---|
| 1. Internal Playbook & Pipeline Cleanup | **Remove ALL internal playbook (`000 Compendium`), screenshot pipeline (`#sec-flowchart`), and 16-gate repo text from public homepage** (`00 - Compendium/` stays in Git repo only) | External AWS visitors come for conference architecture insights, not internal screenshot curation SOPs or repo CI gates. |
| 2. Day-1 Content Scope | **Upgrade full external Vision 2500 homepage AND curate first real `2026` Launch Broadcast + `L300` Deep Dive from `session_highlights.md`** | Gives visitors genuine `2026` value immediately while proving the bidirectional Broadcast <-> Deep-Dive <-> Agent Context funnel on real data. |
| 3. First-Screen Layout Priority | **Spotlight-First Command Deck**: `Hero + Year Switcher -> Featured Launch Broadcast (LinkedIn/X + 1-Click Agent Context Copy) -> Interactive Session Explorer & 7 Families -> Deep-Dive Workbenches` | Hooks social/executive scanners in `< 15s`, powers modern GenAI engineers with LLM context export, and leads directly into architectural proof. |

---

## 3. Approved Prompt Manifest (Candidate — Pending Gate 1 Ratification)

```text
ROLE / HATS:
  - Kindergarten Simplifier + Metaprompt Architect + Product Owner + GenAI UX Futurist + Systems Control-Plane Architect + Forensic Security & Quality Auditor + Senior Pair Programmer / Scientist

OBJECTIVE:
  Redesign and launch the external-facing AWS re:Invent Vision 2500 Homepage (docs/site/ + scripts/build-docs.py) with all internal authoring/repo content removed from public HTML, and curate our inaugural 2026 Major Announcement Broadcast + L300 Deep-Dive Session ("A leader's guide to advanced teams models in an agentic world") including 1-Click Social Share and 1-Click AI-Agent Context Capsule export.

USER OUTCOME / LURE METRIC:
  An external AWS architect or engineering leader opens https://vadde.github.io/re-Invent/ and within 15 seconds experiences a cohesive 2026 Command Deck (zero internal repo jargon), skims the Featured Launch hook, copies LinkedIn/X or an AI-Agent Context Pack in one click, and jumps cleanly into a deep architectural workbench backed by control-plane Mermaid diagrams and verified session bounds.

IN SCOPE:
  - Homepage Externalization & Vision 2500 Refactor:
    - Exclude 00 - Compendium/ from public site build, sidebar navigation, search index, and manifest.json (preserve folder in repo for contributors).
    - Replace internal Hero copy/cards, internal Screenshot-to-Portfolio Mermaid diagram, and internal Curation Standards table with external visitor Hero, Year Switcher (All | 2026), Featured Major Announcements Broadcast Studio, upgraded interactive Architecture Explorer + 7 Families Matrix, Progressive Signal Density controls, and an architectural visitor topology diagram.
  - Inaugural 2026 Content Curation (Single Session Scope):
    - Author curated Tier 1 Launch Broadcast (2026/announcements/...) and Tier 2 L300 Session Workbench (2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/README.md + optional deep-dive modules/sanitized baseline) grounded strictly in empirical session_highlights.md metrics.
    - Support Dual Consumption (LinkedIn/X broadcast copy + 1-Click Agent Context Capsule .md copy + canonical #announce-... / #session-... deep links).
  - Gate Reconciliation & Browser Proof:
    - Keep all existing 16 gates passing cleanly on real external content without relaxing checks, and add SPEC-002 verification coverage (Broadcast <-> Deep-Dive links, Year Switcher attributes, zero DSA/Compendium leakage on public HTML).

EXPLICIT NON-GOALS (HARD FREEZES):
  - Zero curation or publishing of the remaining 6 uncurated 2026/ folders in TASK-003 (handled in follow-on sessions).
  - Zero committing or referencing raw screenshot files (*.png, Screenshot*, capture counts) or local home-directory paths/URIs.
  - Zero fabricated metrics, fake live tickers, or synthetic AWS claims outside verified sources.
  - Zero direct commits/pushes to main.

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - Strict 4-Gate Checkpoints enforced: Pause for @vadde sign-off after Gate 1 (TASK-003), Gate 2 (PRD-002), Gate 3 (Spec), and Gate 4 (Verified PR).
  - Preserve core DSA/re-Invent UX physics (4 Isomorphic Glass themes: liquid, mica, holo, matrix; draggable/collapsible rail; mobile drawer; dynamic zoom stepper; Cmd+K search; Theater modal; HapticAudio; ./ relative links).
  - Sanitize all customer/speaker/org references cleanly under Rule 04; run isolated clean-worktree make ci + Playwright MCP verification across all 4 themes & mobile before merge.

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [x] Gate 1: @vadde ratifies TASK-003 ApprovedPrompt Manifest (MANIFEST_LOCKED).
  - [x] Gate 2: specs/PRD-002-external-homepage-and-first-2026-spotlight.md reviewed & approved (@vadde).
  - [x] Gate 3: Updated Technical Spec reviewed & approved (@vadde) with exact DOM/CSS/JS/Compiler/Gate matrix.
  - [ ] Gate 4: Isolated make ci + Playwright visual audit (liquid/mica/holo/matrix + mobile, 0 console errors) + PR checks green; ready for final merge confirmation.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: External Vision 2500 Homepage & First 2026 Spotlight (TASK-003)
|-- Epic H1: Externalize Homepage & De-Internalize Build Pipeline
|   |-- Story H1.1: Remove 00 - Compendium & internal curation copy from public HTML/JSON
|   `-- Story H1.2: Craft Visitor Hero, Year Switcher (All | 2026), & Architecture Explorer
|-- Epic H2: Dual-Consumer Broadcast & GenAI Context Studio
|   |-- Story H2.1: Major Announcements Broadcast Cards (LinkedIn / X / Deep-Link Funnel)
|   |-- Story H2.2: 1-Click AI-Agent Context Capsule (.md) + Progressive Signal Density UX
|   `-- Story H2.3: Refine Isomorphic Glass hierarchy (Liquid, Aero Mica, Acrylic, Holo Matrix)
`-- Epic H3: Inaugural 2026 Curated Release & Quality Gates
    |-- Story H3.1: Curate 2026 Agentic Teams Launch + L300 Workbench (verified metrics only)
    `-- Story H3.2: Verify 16+ quality gates & Playwright multi-theme/viewport render
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-01` | `IntakeController` | `INTAKE -> CLARIFIED` | Audited `build-docs.py`, `manifest.json`, `test-docs.sh`, `audit_*.py`, `session_highlights.md`, and Omni-Graph (`246` nodes, `39` `files[]` partial coverage); locked 3 Tie-Breaker votes and persisted `TASK-003` pending Gate 1 review. |
| `2026-12-01` | `IntakeController -> ProductOwnerController` | `CLARIFIED -> MANIFEST_LOCKED -> PRD_REVIEW` | Gate 1 approved by `@vadde` (`"proceed."`); read global `omni-graph` skill + MCP schemas; drafted `specs/PRD-002-external-homepage-and-first-2026-spotlight.md` for Gate 2 review. |
| `2026-12-01` | `ProductOwnerController -> ArchitectController` | `PRD-002 RATIFIED -> SPEC_REVIEW` | Gate 2 approved by `@vadde` (`"proceed"`); ran `modern-web-guidance` searches/retrievals + bounded `<=150L` reads of `app.js`, `style.css`, `build-docs.py`, and security/zoom audits; drafted `specs/SPEC-004-external-homepage-and-first-2026-spotlight.md` pending Gate 3 review. |
| `2026-12-01` | `ArchitectController -> LeafImplementationController -> ReconcilerController` | `SPEC_RATIFIED -> VERIFIED` | Gate 3 approved by `@vadde`; upgraded compiler (`build-docs.py`), Glass CSS (`style.css`), runtime UX (`app.js`), Gates `17–18`, curated `2026` Agentic Teams Launch + `L300` Workbench, synced Omni-Graph Triad rule & living docs; verified `18/18` gates + Playwright MCP across `liquid`/`mica`/`holo`/`matrix` + mobile (`0` errors, `0` overflow). |
