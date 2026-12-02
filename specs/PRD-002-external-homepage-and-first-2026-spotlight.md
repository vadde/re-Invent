# PRD-002: External Vision 2500 Homepage & Inaugural 2026 Spotlight

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-002
  parentManifest: TASK-003
  owner: "@vadde"
  status: RATIFIED # DRAFT -> GATE_2_REVIEW -> RATIFIED by @vadde
  scope:
    targetDirectories:
      - scripts/
      - docs/site/
      - 2026/announcements/
      - 2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/
      - .agents/rules/00-omni-graph-mandatory-retrieval.md
      - specs/
      - sdlc/
  hardFreeze:
    - "Zero curation or publishing of the remaining 6 uncurated 2026/ session directories"
    - "Zero raw captures (*.png, *.jpg, *.mp4, Screenshot*) or private metadata in Git or public HTML"
    - "Zero fabricated metrics, synthetic ratings, or placeholder filler data"
```

---

## 1. Executive Problem Statement & North Star Outcome

### Observed Empirical Reality (`What Is Broken Today`)
1. **Internal Authoring Content Occupies the External Landing Page**:
   - Compiled [`docs/site/catalog/manifest.json`](../docs/site/catalog/manifest.json) currently reports `total_chapters: 1`, `total_sessions: 0`, and `total_topics: 3` — meaning `100%` of live chapters come from [`00 - Compendium/`](../00%20-%20Compendium/01_curation_and_security_playbook.md) (`"000. AWS re:Invent Compendium & Standards"`), including our internal *"Screenshot-to-Portfolio Pipeline"*.
   - In [`scripts/build-docs.py`](../scripts/build-docs.py), `#sec-hero` highlights *"Private Raw Capture"* (`Pillar 0`) and *"16-Gate Living Portal"* (`Pillar 2`), `#sec-flowchart` renders the internal contributor CI pipeline diagram, and `#sec-triage` lists *"Curation Standards / Required Portal Artifacts"*.
2. **Missing Dual-Consumer & Temporal Experiences (`Vision 2500`)**:
   - External visitors have no **Year Switcher** (`All | 2026`), no **Major Announcements Broadcast Studio** (`LinkedIn / X` copy + deep-link hook), no **Progressive Signal Density** toggle (`Executive Skim` vs `Architect Workbench`), and no **1-Click AI-Agent Context Capsule (`.md`)** export for coding agents.
   - Meanwhile, our local draft [`2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/session_highlights.md`](../2026/Day-1__L300%20-%20A%20leader's%20guide%20to%20advanced%20teams%20models%20in%20an%20agentic%20world/session_highlights.md) (`124` lines, already indexed in Omni-Graph) contains rich empirical production numbers and architectural frameworks that remain uncurated and invisible on the live portal.
3. **Repo Omni-Graph Rule Under-Specifies Available Interfaces**:
   - Inspection of global `omni-graph` skill documentation revealed three full interface tiers (`Tier 1: Native MCP omni_*` -> `Tier 2: Ergonomic CLI` -> `Tier 3: REST :8080/api`), plus `include_docs=true` content partitioning, `/api/watch/fidelity`, and `worktrees sync`. Repo rule `.agents/rules/00-omni-graph-mandatory-retrieval.md` currently documents REST endpoints only.

### North Star Outcome
Turn `https://vadde.github.io/re-Invent/` into a **Spotlight-First External Command Deck** for AWS leaders, principal architects, and GenAI engineers — removing 100% of internal authoring clutter from public pages while launching our inaugural **`2026` Launch Broadcast + `L300` Deep-Dive Workbench** with 1-click social sharing, 1-click LLM Agent Context export, and zero-hallucination forensic data surfacing.

---

## 2. Target Personas & Dual Consumers

| Persona | Core Job-to-be-Done (`JTBD`) | `< 15s` First-Screen Expectation | Deep Engagement Outcome |
|---|---|---|---|
| **Persona A: Visiting Engineering Leader / CTO** | Understand *what actually changed* at AWS re:Invent (`2026`) and how orgs, risk, and accountability shift for production AI agents. | Skims Contrarian Hook, KPI shifts (`26,000+` agents, `1:40` pager limit, `93%` approval failure), and copies a ready LinkedIn/X summary with permanent link. | Reads executive takeaways, systemic tensions, and action checklist without wading through raw implementation clutter. |
| **Persona B: Principal Cloud / Agentic Architect** | Verify *how* control planes, team topologies, on-call containers, and deterministic guardrails work in production. | Filters by `Year` / `Family` / `Control Mode`, toggles `Architect Workbench` density, and jumps straight to `#session-2026-...`. | Explores zoomable/fullscreen Mermaid control-plane diagrams, team-topology ASCII trees, tension tables, and typed Python baseline contracts. |
| **Persona C: Modern GenAI Engineer & LLM Coding Agent** | Feed verified AWS re:Invent architectural invariants and anti-patterns directly into `Antigravity` / `Claude` / Cursor without copying noisy HTML. | Clicks **`Copy Agent Context (.md)`** on any Launch card or Deep Dive (`1`-click haptic confirmation) for clean Markdown instructions & bounds. | Drops a deterministic, token-compact **Agent Context Pack** (`Invariants`, `Hard Boundaries`, `Empirical Bounds`, `Avoid Anti-Patterns`, `Source Link`) straight into system/task prompts. |

---

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")

Every factual dimension below was audited directly from [`build-docs.py`](../scripts/build-docs.py), [`manifest.json`](../docs/site/catalog/manifest.json), and [`session_highlights.md`](../2026/Day-1__L300%20-%20A%20leader's%20guide%20to%20advanced%20teams%20models%20in%20an%20agentic%20world/session_highlights.md) (lines `1–124`). Zero metrics are invented:

| Data Dimension / Observed Signal | Source Availability (`Verified`) | Planned Surface on Public Portal | Status |
|---|---|---|---|
| **Temporal Clustering (`Year`, `Day`)** | Real (`2026`, `Day-1`; future `2027+` extensible) | Top Year Switcher (`All \| 2026`), Announcement & Session chips, Sidebar year headers | Must Have |
| **Session Depth (`L000`–`L400`)** | Real (`L300` in seeded session; `L000–L400` explorer filters) | Filter rail, Launch/Session badges, external Reader Depth Guide (`#sec-triage`) | Must Have |
| **7 Architecture Families** | Real (`Families` registry in `build-docs.py`) | Interactive 7-Family Radar & Sidebar chips updating dynamically by active year | Must Have |
| **Agent Control & Governance Mode** | Real (`Named Ownership`, `Shadow Mode`, `On-the-Loop External Gate`, Anti-pattern: `In-the-Loop Click-Through`) | Signal pill on Launch & Session cards + filterable dimension in Architecture Explorer + Agent Context Pack | Must Have |
| **Empirical Production Telemetry** *(zero fabrication)* | Real (`26,000+` prod agents; `+34%` reviewer gain; `1:40` on-call floor vs `4`-person limit; `3–20` squad vs `500+` brownfield ceiling; `93%` rubber-stamp click-through; `2B/day` across `163` businesses shadow A/B; `$200` vs `$350` hard refund gate; `5 -> 1` Lockers convergence; `11,000+` grads/interns; `27` job families -> `Builder`, `L4–L11` judgment ladder) | Elevated **Empirical Proof Strip**, **Governance & Scaling Bounds Table**, and clickable **Forensic Metric Chips** inside Launch & Workbench views | Must Have |
| **Squad Topology Taxonomy** (`6` models) | Real (`Strike/Frontier` [`Project Mantle`, `Project Weber`], `Mission`, `Op Squads`, `Away Teams`, `Tiger/Volunteer Pods`, `Frontier Pods`) | Structured **Topology Matrix** + ASCII Hierarchy Tree (`.dna-label-tree`) inside `L300` workbench | Must Have |
| **Systemic Cross-Dependencies (`8` Trade-offs)** | Real (`Team Size vs On-Call`, `Local Speed vs Dependencies`, `Context vs Attrition`, `Approval Speed vs Fatigue`, `Build Gain vs Review Limit`, `Parallel Bets vs Convergence`, `Efficiency vs Junior Pipeline`, `Ownership vs Mobility`) | Interactive/expandable **Graph Synthesis & Tension Matrix** + Visitor Mermaid Control Diagram | Must Have |
| **Executive Questions & Action Guardrails (`4+9`)** | Real (`4` gate questions + `9` operational playbook actions + `Context Layer` markdown extraction mandate) | **1-Click AI-Agent Context Capsule (`.md`)** + Collapsible Builder Playbook (`<details class="md-details">`) + Typed Python Contract (`.dna-label-code`) | Must Have |
| **Uncurated Sessions (`6` local `2026/` dirs)** | Partial (folders exist locally; not curated in `TASK-003`) | Explicitly omitted cleanly from public catalog (`zero` teaser errors, `zero` fake stubs) | Deferred (`TASK-004+`) |

*(Audit Note under Rule 04: Public AWS leadership citations such as `AWS CEO Matt Garman` and `VP James Greenfield` remain cleanly attributed where central to on-call/talent principles, while practitioner quotes stay sanitized without exposing private attendee PII, internal corporate hostnames, raw screenshot filenames/counts, or non-placeholder AWS account IDs.)*

---

## 4. Prioritized Requirements & Future-First GenAI UX (`FR-1 .. FR-8`)

### Must Have (`P0` — Core `TASK-003` Launch Scope)

* **`FR-1` — Complete Internal Content Removal from Public Site**
  - Exclude `00 - Compendium/` from `index.html`, sidebar navigation, search index, and `catalog/manifest.json` (`00 - Compendium/` remains tracked in Git exclusively for contributors).
  - Replace all internal text in `#sec-hero` (*"Private Raw Capture"*, *"16-Gate Living Portal"*), `#sec-flowchart` (*"Screenshot-to-Portfolio Curation & Security Pipeline"*), and `#sec-triage` (*"Curation Standards / Extraction Focus / Required Portal Artifacts"*) with external-visitor AWS architecture navigation, a genuine **Agentic Production Control-Plane & Discovery Mermaid Canvas**, and a practitioner **Depth Navigation Guide (`L000–L400`)**.

* **`FR-2` — Spotlight-First External Command Deck & Temporal Year Switcher**
  - Header HUD tracks external inventory (`YEARS`, `LAUNCHES`, `SESSIONS`, `MODULES`, `DIAGRAMS`) plus existing theme/zoom/search/sidebar controls.
  - Persistent **Year Switcher (`All Years | 2026`)** right in Hero/Stage updates visible Launches, Sessions, 7-Family counts, and Sidebar tree cleanly without page reload, and auto-activates when arriving via deep link (`#announce-2026-...` or `#session-2026-...`).

* **`FR-3` — Major Announcements Broadcast Studio (`Tier 1 Lure -> Tier 2 Proof`)**
  - Render featured `2026` Launch Broadcast Card(s) directly below the Hero & Year Switcher:
    - Signal header pills (`Launch Type`, `Year/Day`, `Level`, `Family`, `Control Mode`).
    - `< 15s` **Contrarian Hook** + 3–4 crisp **Architectural Shifts** + **Empirical Headline Strip**.
    - Interactive action dock: **`Copy LinkedIn Post`**, **`Copy X Post`**, **`Copy Deep Link`**, **`Copy Agent Context (.md)`**, and **`Explore L300 Deep Dive ->`** (with `HapticAudio` tactile confirmation and auto-scroll/expand/`flash-focus`).

* **`FR-4` — 1-Click AI-Agent Context Capsule (`.md`) & Progressive Signal Density**
  - Every Launch Brief and Deep-Dive Session provides a **deterministic Markdown Agent Context Pack** copied cleanly in one click — structured into `Architecture Thesis`, `Non-Negotiable Control Boundaries`, `Empirical Operating Bounds`, `Known Anti-Patterns to Reject`, and `Canonical Portal URL`.
  - Provide a smooth **Reading Density Toggle (`Executive Skim <-> Architect Workbench`)** so executive scanners see compressed thesis, metrics, and checklists first while architects keep Mermaid canvases, failure/tension tables, collapsible deep-dives, and typed code open seamlessly.

* **`FR-5` — Live Architecture Explorer & 7-Family Navigation (Upgraded `#sec-sift`)**
  - Upgrade `#sec-sift` into a real data-backed **Architecture & Session Explorer** bound to compiled portal metadata (`Domain / Family`, `Depth Level`, `Control / Architecture Mode`), linking straight to matching curated Launch/Session anchors or cleanly indicating when a slice awaits future conference curations (zero synthetic fake matches).

* **`FR-6` — Inaugural `2026` Curated Release (Single Session Scope)**
  - Publish:
    1. Tier 1 Launch Broadcast under `2026/announcements/` synthesizing *Agentic Org Topologies, Named Ownership & On-the-Loop Control* from `session_highlights.md`.
    2. Tier 2 Deep-Dive Workbench under `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/` (`README.md` + modular collapsible synthesis + sanitized Python 3.12+ reference policy/on-call validator contract passing `ruff` & `compileall`), cross-linked bidirectionally (`linked_sessions <-> linked_announcements`).

* **`FR-7` — Isomorphic Glass Depth & Inherited UX Physics Parity**
  - Refine multi-material **Isomorphic Glass** surfaces (`Liquid`, `Aero Mica` strict dark-on-light contrast lock, frosted `Acrylic` drawers/dialogs, restrained `Holo Matrix` hairline telemetry grids) with calm `>= 24px` spacing, zero horizontal scroll (`overflow-x: clip`), `Cmd+K` search indexing both Announcements and Sessions, draggable/collapsible rail, mobile drawer, dynamic zoom stepper (`Alt+=/-`), and fullscreen Mermaid Theater modal.

### Should Have (`P1` — Ecosystem & Gate Alignment)

* **`FR-8` — Gate Reconciliation & Omni-Graph Agentic Triad Rule Sync**
  - Ensure all 16+ quality gates (`test-docs.sh`, `audit_links_and_anchors.py`, `audit_collapsible_elements.py`, `audit_monospace_badging_and_trees.py`, `audit_ascii_boxes.py`, `audit_dynamic_zoom_engine.py`, plus `SPEC-002` Broadcast <-> Session & Year Switcher invariants) verify **real curated external output** cleanly with zero relaxed assertions.
  - Upgrade `.agents/rules/00-omni-graph-mandatory-retrieval.md` so repo instructions reflect the full global `omni-graph` skill hierarchy (`Tier 1 Native MCP -> Tier 2 CLI -> Tier 3 REST`), `include_docs=true` doc search partitioning, `exclude_tests`/`path_prefix`, `wait_for_sync` / `/api/watch/fidelity`, and `worktrees sync`.

---

## 5. Explicit Non-Goals & Hard Freezes

1. **Remaining `6` `2026/` Captures Frozen**: Zero curation or committing from `Day-1__L000 - Developer Keynote`, `data foundation`, `modernizing systems`, `predicting and proving AI value`, `AgentCore`, or `Day-2 escaping proof-of-concept purgatory` in `TASK-003`.
2. **Backend/Auth/Server-Side Tracking Out of Scope**: Zero server-side backends, external analytics trackers, or `npm` build steps — preserve `< 1s` pure Python stdlib compilation and static GitHub Pages runtime.
3. **No Public Methodology Clutter**: Do not add *"About 16-Gate CI"* or *"How We Take Screenshots"* modals onto the external user UI (`Decision #1`).

---

## 6. Risks, Privacy Boundaries & Verification Strategy

| Risk / Boundary | Impact | Mitigation Planned in Next Step (`Gate 3 Tech Spec`) |
|---|---|---|
| **Local Draft Contamination during Local Tests** | Running local `make ci` directly scans all `2026/` folders (`6` uncurated still raw PNGs, zero clutter, yet future drafts might leak) | Keep clean detached git worktree CI verification alongside local tests; explicitly isolate `TASK-003` deliverables. |
| **Removing `00 - Compendium` Breaks Legacy Gate Strings** | Gates `2`, `11`, `13`, `14` assert non-empty topics, `>= 2` Mermaid diagrams, `.md-details`, and `.dna-label-{code,tree,spec}` | Inaugural `L300` session naturally contributes real Mermaid control-plane diagrams, collapsible `.md-details` playbook accordions, `.dna-label-tree` org hierarchy, `.dna-label-spec` guardrail contracts, and `.dna-label-code` Python baseline; add Broadcast & Year Switcher audit checks cleanly. |
| **Aero Mica Contrast & Glass Legibility Regressions** | Translucent Broadcast/Agent Context chips becoming washed out in `mica` daylight mode | Enforce explicit `[data-theme="mica"]` high-contrast slate tokens & verify all `4` themes + mobile via Playwright MCP headless browser before PR merge. |
| **Rule 04 Privacy & Attribution Boundaries** | Exposing private names, account IDs, or screenshot counts | Keep zero AWS IDs other than `111122223333`, zero screenshot filenames/counts, sanitize practitioner quotes, verify via `security-check.sh` and `gitleaks`. |

---

## 7. Gate 2 Review & Approval Checklist

- [x] `@vadde` reviews and approves `PRD-002` (`Personas`, `Forensic Data-Point Inventory`, `Spotlight-First Dual-Consumer UX`, `Hard Freezes`, and `Omni-Graph Rule Alignment`).
- [ ] Approval locks `PRD-002` (`RATIFIED`) and unlocks **Gate 3**: Technical Specification reconciling [`SPEC-002`](SPEC-002-vision-2500-experience-and-architecture.md) with exact DOM/CSS/JS contracts, compiler updates, Omni-Graph alignment, and test gates BEFORE any portal code is modified.
