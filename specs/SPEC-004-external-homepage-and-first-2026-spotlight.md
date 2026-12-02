# SPEC-004: External Vision 2500 Homepage & Inaugural 2026 Spotlight

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-004
  parentPRD: PRD-002
  parentManifest: TASK-003
  evolvesSpec: SPEC-002
  owner: "@vadde"
  status: RATIFIED # Approved at Gate 3 by @vadde -> Unlocking Gate 4 execution
  branch: feat/external-homepage-vision-2500
```

---

## 1. Executive Summary & Architectural Reconciliation (`SPEC-002` Convergence)

`SPEC-004` translates the Phase-2 blueprint of [`SPEC-002`](SPEC-002-vision-2500-experience-and-architecture.md) and [`PRD-002`](PRD-002-external-homepage-and-first-2026-spotlight.md) into exact compiler, HTML/CSS/JS, content curation, quality gate, and Omni-Graph rule contracts — while removing `100%` of internal authoring docs (`00 - Compendium/`, *"Private Raw Capture"*, *"16-Gate Living Portal"*, *"Screenshot-to-Portfolio"*) from public output.

### Omni-Graph & Observed Blast-Radius Audit
* **Workspace State Checked**: Tier 1 Native MCP `omni_galaxies`, `omni_search(include_docs=true)` on `re-Invent` (`273` nodes converged, `fidelity_score: 1.0`, `447` edges), sibling `DSA` `omni_search` (`6,900` nodes), and `/api/watch/status`.
* **Coverage Boundary Declared Transparently**: `re-Invent` live watch indexes governance docs and local notes, whereas `scripts/`, `docs/site/`, and `00 - Compendium/` are absent from `files[]` (`POST /api/ingest` was **NOT** invoked per Rule D). All impacted scripts, CSS sections, and JS handlers were mapped via Python AST and read in targeted `<=150`-line slices.

---

## 2. Intellectual Honesty Quadrant (`ToT / GoT` Praise vs Critique)

| Design Choice | Strongest Case (`Praise`) | Critical Risk / Trap Discovered (`Critique`) | Architectural Mitigation Built into `SPEC-004` |
|---|---|---|---|
| **Strip `00 - Compendium/` & Internal Pipeline** | Visitors stop seeing internal screenshot SOPs, contributor flowcharts, and `0` real sessions on Day 1. | Four existing CI gates (`Gate 2` `topics >= 1`, `Gate 11` `>= 2` Mermaid diagrams, `Gate 13` `.md-details`, `Gate 14` `.dna-label-{code,tree,spec}`) currently only pass via `00 - Compendium/` output. | Inaugural `2026` `L300` session includes real Mermaid control diagrams, `<details>` playbook accordions, a centered Squad Hierarchy tree (`.dna-label-tree`), guardrail specs (`.dna-label-spec`), and typed Python baseline (`on_the_loop_ownership_gate.py`, `.dna-label-code`) — keeping every gate strict on real visitor content. |
| **Add `2026/announcements/` & Local Raw `session_highlights.md`** | Cleanly separates executive Broadcast lures from deep session workbenches. | `build_sessions_catalog` (`scripts/build-docs.py`) currently iterates *every* subdir under `2026/` and *every* `*.md` inside each talk folder — so `announcements/` would become a fake session and local untracked `session_highlights.md` would duplicate modules locally! | Explicitly exclude `announcements`, `_internal`, hidden folders, and scratch files (`session_highlights.md`, `raw_notes.md`) in `build_sessions_catalog`, so local and clean-worktree builds match `100%`. |
| **Frontmatter + 1-Click Broadcast / Agent Context** | Zero-dependency YAML-lite keeps `<1s` static builds with rich LinkedIn/X & LLM Context Packs. | `render_markdown()` (`scripts/build-docs.py`) currently converts leading `---` dividers into `<hr class="md-divider">`, leaking raw metadata into HTML if unparsed; inline `onclick` string-escaping breaks multi-line Markdown Agent Contexts. | Add stdlib `parse_frontmatter(raw)` stripping leading metadata before `render_markdown()`; store Broadcast/Agent Context text cleanly inside safe HTML-escaped `<script type="text/plain">` payload nodes consumed by a single `initCopySystem()` handler in `app.js`. |
| **Year Switcher + Reading Density + Explorer** | Instant client-side `All \| 2026` pivoting and `Skim <-> Architect` density toggles with `0` framework bloat. | Deep links (`#announce-2026-...`, `#session-2026-...`), 7-Family counts, Header telemetry, and `⌘K` search would desync if they ignore hidden `[data-year]` filters or only query chapters; extra stray `}` at `style.css:1160` needs cleanup. | Centralize year/density state in `initYearAndDensityControls()`, auto-reset conflicting year filters inside `navigateToTarget()`, index announcements in `manifest.json`, and remove stray `}` in `style.css`. |

---

## 3. System Topology & Attention Funnel

```text
+--------------------------------------------------------------------------------------+
| TOP GLASS HUD: [Menu] [Rail] AWS RE:INVENT | YEARS | LAUNCHES | SESSIONS | DIAGRAMS  |
|                [Cmd+K]  [Liquid | Mica | Holo | Matrix]  [Zoom - 100% + Fit] [Audio] |
+--------------------+-----------------------------------------------------------------+
| LEFT SIDEBAR       | STAGE WRAPPER (max-width: 1040px, overflow-x: clip)             |
|                    |                                                                 |
| [Filter...] [Col]  | 1. EXTERNAL HERO (#sec-hero)                                    |
|                    |    - Year Switcher: [All Years] [2026] (role="toolbar")          |
| 7 Family Chips     |    - Density Mode:  [Executive Skim] [Architect Workbench]        |
| (Year-synced cts)  |    - 3 Value Cards: Broadcast Lures | L000-L400 | Agent Packs      |
|                    |                                                                 |
| > 2026 Launches    | 2. FEATURED LAUNCH BROADCAST STUDIO (#sec-announcements)        |
|   * Agentic Teams  |    - Chips: [Day-1] [L300] [Shadow -> On-the-Loop] [26,000+ ...]  |
|                    |    - <15s Contrarian Hook + 4 Architectural Deltas                |
| > 2026 Sessions    |    - [LinkedIn] [X] [Agent Context (.md)] [Link] [L300 Dive ->] |
|   + Agentic Teams  |                                                                 |
|     - Brief        | 3. LIVE ARCHITECTURE EXPLORER (#sec-sift) + 7 FAMILIES          |
|     - Modules      | 4. AGENTIC PRODUCTION CONTROL PLANE MERMAID (#sec-flowchart)    |
|     - Python Gate  | 5. DEPTH NAVIGATION GUIDE L000-L400 (#sec-triage)               |
|                    | 6. DEEP-DIVE WORKBENCHES (#all-pattern-chapters)                |
+--------------------+-----------------------------------------------------------------+
```

---

## 4. Exact File-by-File Implementation Matrix

| Target File | Exact Change Specification | Preserved Invariants & Gates |
|---|---|---|
| **`scripts/build-docs.py`** | 1. Add stdlib `parse_frontmatter(raw)` & `_strip_md_for_copy`; remove `build_compendium(...)` invocation from `main()` HTML, sidebar, and `manifest.json`.<br>2. Add `build_announcements_catalog(anchor_registry)` reading `<YEAR>/announcements/*.md` (extracting `id`, `year`, `day`, `level`, `family`, `impact`, `control_mode`, `services`, `metrics`, `hook`, `deltas`, `linked_sessions`, `linkedin_post`, `x_post`, `agent_context`).<br>3. Upgrade `build_sessions_catalog()` to skip `announcements/`, `_internal/`, and `session_highlights.md` / `raw_notes.md`; parse frontmatter (`year`, `day`, `level`, `family`, `control_mode`, `linked_announcements`, `metrics`, `agent_context`), compute multi-year counts, and emit `<script type="application/json" id="portal-explorer-data">` + `<script type="text/plain">` copy payloads.<br>4. Rewrite `#sec-hero`, `#sec-announcements`, `#sec-sift`, `#sec-families`, `#sec-flowchart` (external Agentic Production Control-Plane Mermaid canvas), and `#sec-triage` (`Practitioner Depth Navigation Guide L000–L400`).<br>5. Add accessible `<div id="portal-live-status" role="status" aria-live="polite">` container; replace inline `onclick` copy attributes with clean `data-copy-target` / `.copy-btn` markup (`modern-web-guidance` `copy-button` compliant).<br>6. Export `years`, `total_announcements`, `total_sessions`, `total_topics`, `announcements`, `sessions`, and `topics` inside `manifest.json`. | Preserves `katex`, `mermaid.initialize`, `./` relative paths (`Gate 9`), `#hud-zoom-stepper`, `#all-pattern-chapters`, `.table-wrapper`, unique diagram IDs (`Gate 11`), escaped `<`/`>` labels (`Gate 3`), semantic `.dna-label-*` classes (`Gate 14`). Zero raw local-file schemes or home-directory leakage (`Gate 15`). |
| **`2026/announcements/01_agentic_org_and_on_the_loop_control.md`** | New Tier 1 Launch Broadcast curated from verified `session_highlights.md` insights (`26,000+` prod agents, `+34%` reviewer gain, `1:40` on-call floor, `93%` approval failure, `Shadow -> On-the-Loop`), linking bidirectionally to `#session-2026-day-1-l300-a-leader-s-guide-to-advanced-teams-models-in-an-agentic-world`, with LinkedIn/X drafts and `Agent Context Capsule (.md)`. | Strictly sanitized per Rule 04 (public AWS leadership quotes only; practitioner quote generalized cleanly; zero raw PNG names/counts; zero non-placeholder AWS account IDs). |
| **`2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/README.md`** | Primary Tier 2 Deep-Dive Workbench: Frontmatter (`linked_announcements`), Empirical Proof Strip, **On-the-Loop Control Plane Mermaid Diagram**, `6`-Model Squad Topology **ASCII Tree** (`.dna-label-tree`), Empirical **Governance & Scaling Bounds Table**, `8`-Edge **Graph Synthesis Tension Matrix**, `<details>` **Builder Playbook & Four Gate Questions** (`.md-details`), Guardrail Contract Spec (`.dna-label-spec`), and bidirectional Launch Chip. | Balances `<details>` tags (`Gate 13`), pure ASCII alignment (`Gate 12`), centered tree root (`Gate 14`), Mermaid `≤`/`≥` escaping (`Gate 3`), zero local-path links (`Gate 15`). |
| **`2026/Day-1__L300 - .../on_the_loop_ownership_gate.py`** | Typed, zero-dep Python `3.12+` reference baseline (`NamedOwner`, `OnCallPool`, `ShadowEvalGate`, `ExternalPolicyBoundary`) encoding real session invariants (`named_owner` required, `< 40`-person container warning, external refund/test gate enforcement, deterministic `__main__` self-asserts). | Passes `python3 -m compileall`, `ruff check`, emits `.dna-label-code` block (`Gate 14`), uses synthetic `111122223333` account ID cleanly if referenced. |
| **`docs/site/style.css`** | 1. Fix stray `}` at line `1160`.<br>2. Add progressive `@supports (background: linear-gradient(in oklab, white, black))` `--in-oklab` interpolation variable (`modern-web-guidance` `visual-effects`).<br>3. Add Isomorphic Glass styles for `#year-filter-bar`, `#density-mode-bar` (`[aria-pressed="true"]` source-of-truth per `toolbar` guide), `#sec-announcements` Launch Studio (`.broadcast-card`, `.metric-chip`, `.broadcast-dock`, `.copy-status-tip`), `#portal-live-status` (suppressed cleanly during modals), and `[data-density="skim"]` condensation rules.<br>4. Lock WCAG AA contrast overrides under `[data-theme="mica"]`, `[data-theme="holo"]`, `[data-theme="matrix"]`, `@media (forced-colors: active)`, `@media (prefers-reduced-motion: reduce)`, and `@media (max-width: 1024px / 640px)`. | Preserves `overflow-x: clip`, `min-width: 580px`, `.table-wrapper`, `clamp(54px, 4vw, 72px)` gutter, `#all-pattern-chapters`, `[data-theme="mica"] .md-details`, `.mermaid svg` responsive sizing (`Gates 4, 7, 8, 13, 16`). |
| **`docs/site/app.js`** | 1. Replace `initSiftSimulator` static text with data-backed Explorer reading `#portal-explorer-data` (clean real-match jump + honest empty message when filtered combination is uncurated).<br>2. Add `initYearAndDensityControls()` with `aria-pressed`, keyboard arrow/Home/End roving tabindex fallback (`focusgroup` progressive enhancement), Family count recalculation, Header Telemetry updates, and `localStorage` (`reinvent_density`).<br>3. Add unified `initCopySystem()` (`navigator.clipboard.writeText` + synchronous `legacyCopy` focus-safe fallback, `role="status"` bubble + `\u00A0` repeat dedup, `HapticAudio.copySuccess()`, handles both Broadcast/Agent Context buttons and `.copy-btn`).<br>4. Update `navigateToTarget()` to auto-unlock filtered-out `[data-year]` items before expanding & scrolling (`Deep-Link Permanence`); extend `initSearchModal()` to search `manifest.announcements` first alongside sessions/topics. | Preserves `initDynamicZoomEngine` (`window.reinventDynamicZoom`, `reinvent_content_zoom`, `reinvent_content_fit`), `initDesktopSidebarToggle`, `initSidebarResizer`, `initMobileDrawer`, `renderMathInElement`, `heroMermaid`, `isProgrammaticScroll` (`Gates 5, 6, 7, 11, 16`). |
| **`scripts/audit_broadcast_funnel.py` & `scripts/audit_year_clustering.py` & `scripts/test-docs.sh`** | 1. Wire **Gate 17 (`audit_broadcast_funnel.py`)**: validate `announcements[]` in `manifest.json`, `#announce-*` <-> `#session-*` bidirectional links, safe non-empty copy payloads (`LinkedIn`, `X`, `Agent Context .md`), zero `<script` injections.<br>2. Wire **Gate 18 (`audit_year_clustering.py`)**: validate `#year-filter-bar`, `[data-year]` coverage on cards/sessions/sidebar groups, **Zero Internal Public Leak** (`"000. AWS re:Invent Compendium"` & `"Screenshot-to-Portfolio"` & `fund-comp-` & `00 - Compendium` absent from `index.html` & `manifest.json`), and zero residual `DSA`/`LeetCode` copy.<br>3. Note cleanly in `test-docs.sh`: extend banner/summary from `16` to `18` deterministic gates. | Keeps all Gates `1–16` untouched in strictness; enforces all new `SPEC-002`/`PRD-002` invariants deterministically. |
| **`.agents/rules/00-omni-graph-mandatory-retrieval.md`** | Align repo Omni-Graph rule with global `~/.gemini/config/skills/omni-graph/SKILL.md`: **3-Tier Agentic Triad** (`Tier 1 Native MCP omni_* -> Tier 2 CLI omni.sh -> Tier 3 REST :8080/api`), explicit `include_docs=true` content partitioning, `exclude_tests`/`path_prefix`, `wait_for_sync` / `/api/watch/fidelity`, and Scenario 9 (`worktrees sync`), preserving zero-ingest Rule D. | Zero rule conflicts with Global Superpower 101 or Rule `00` precedence. |
| **`docs/site/index.html` & `docs/site/catalog/manifest.json` & `sdlc/`** | Rebuilt via `scripts/build-docs.sh` cleanly on clean curated state (never pulling uncurated drafts); reconcile `SPEC-002`, `TASK-003`, `sdlc/status-board.md`, `sdlc/CHANGELOG.md`, and `README.md`. | Verified via isolated clean-worktree `make ci`, `ruff`, `security-check`, Gitleaks, and headless Playwright MCP across all `4` themes (`liquid`, `mica`, `holo`, `matrix`) + desktop/mobile viewports (`0` console/page errors, `0` horizontal overflow). |

---

## 5. Security, Rollback & Clean-Worktree Isolation Protocol

1. **Feature Branch Only**: All changes live on `feat/external-homepage-vision-2500`; `main` stays untouched until final PR review & Gate 4 human merge approval.
2. **Untracked Local `2026/` Isolation Trap**:
   - Because `6` other session folders (and raw `session_highlights.md`) sit untracked locally inside `2026/`, running `make docs-test` locally invokes `build-docs.py`, which writes compiled `docs/site/`! Exclusion rules in `build_sessions_catalog` (`session_highlights.md` ignored; screenshot-only dirs skipped) prevent drift, AND final `make ci` MUST run inside a **clean detached git worktree** containing ONLY tracked `feat/external-homepage-vision-2500` files before committing `docs/site/`.
3. **Rule 04 Redaction Gate**: Confirm `0` raw media binaries tracked, `0` local file schemes or home-directory leaks, `0` unverified private names, `0` non-placeholder AWS account IDs.

---

## 6. Deterministic Verification Plan (`Gate 4 Exit Criteria`)

1. **Compiler & Static Lints**: `python3 -m compileall`, `ruff check`, `make security-check`, `make test-boxes`, and full **18-Gate Suite** (`scripts/test-docs.sh`) passing in clean detached worktree (`0` warnings/skips).
2. **Headless Playwright MCP Visual & Interaction Verification (`http.server` against `_site/`)**:
   - Verify desktop (`1440x900`) and mobile (`390x844`) viewports across **all 4 themes** (`liquid`, `mica`, `holo`, `matrix`):
     - Zero console/page errors; zero `404` asset errors (`./` relative paths).
     - `00 - Compendium` completely absent from DOM and `manifest.json`.
     - Click `Year Switcher (2026 | All)` and `Density (Skim | Architect)` -> verify ARIA state, telemetry updates, and layout responsiveness (`scrollWidth <= clientWidth`).
     - Trigger `Copy LinkedIn`, `Copy X`, and **`Copy Agent Context (.md)`** -> verify live status announcement and non-empty formatted payload.
     - Click `"Explore L300 Architecture ->"` -> confirms auto-expand of `#session-2026-...`, Mermaid SVG render, Theater modal open/close, and `⌘K` search finding both Launch Broadcast and `L300` Deep Dive.
3. **PR Checks & Gate 4 Pause**: Open PR to `main`, confirm remote GitHub Actions (`CI` + `Gitleaks` + `Docs`) green, and pause for `@vadde` final merge approval.

---

## 7. Gate 3 Approval Checklist

- [x] `@vadde` reviews and approves `SPEC-004` (`Architecture`, `Intellectual Honesty Quadrant`, `Exact File-by-File Matrix`, `Omni-Graph Triad Sync`, and `18-Gate + Playwright Verification Plan`).
- [x] Approval ratifies `SPEC-004` (`RATIFIED`) and unlocks **Gate 4 (`LeafImplementationController`)** execution on `feat/external-homepage-vision-2500`.
