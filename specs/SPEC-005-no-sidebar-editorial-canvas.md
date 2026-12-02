# SPEC-005: No-Sidebar Two-Section Social & Editorial Canvas

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-005
  parentPRD: PRD-003
  parentManifest: TASK-004
  evolvesSpec: SPEC-004
  owner: "@vadde"
  status: RATIFIED # Gate 3 approved by @vadde -> Verified for Gate 4 PR review
  branch: feat/no-sidebar-editorial-canvas
```

---

## 1. Executive Summary & Architectural Reconciliation (`SPEC-004` -> `SPEC-005`)

`SPEC-005` executes [`PRD-003`](PRD-003-no-sidebar-editorial-canvas.md) cleanly: it removes the legacy narrow-rail sidebar (`#main-sidebar`, draggable splitter, mobile overlay drawer, and legacy CSS/JS plumbing), moves all filters and helpers into a compact top command deck (`#sec-hero` + closed `<details id="sec-overview-drawer">`), and elevates **`1. Launch Broadcasts`** and **`2. Curated Sessions`** into a single full-width social/editorial stream of scannable **collapsed post rows** with inline expansion and seamless `#announce-...` <-> `#session-...` cross-linking.

### Observed Tooling, Omni-Graph & Modern Web Guidance Audit
* **Omni-Graph AST Trace (`re-Invent`, `546` nodes, `fidelity_score: 1.0`, `unresolved_edges: 0`)**:
  - `omni_references('_render_sidebar_tree')` -> called solely at [`scripts/build-docs.py`](../scripts/build-docs.py#L1207).
  - `omni_references('initDynamicZoomEngine')` -> called at [`docs/site/app.js`](../docs/site/app.js#L2504); lines `2175-2232` hardcode `main-sidebar` `offsetWidth` (`330`) & `body.sidebar-collapsed`.
  - `omni_search` located all sidebar coupling cleanly: `initSidebarResizer` (`app.js:332`), `initMobileDrawer` (`app.js:385`), `initDesktopSidebarToggle` (`app.js:424`), `initCollapsibleChapters` (`app.js:646`), `initSidebarFilters` (`app.js:1050`), and CSS layout rules (`style.css:600-920`).
  - Gate inspection verified hard-coded legacy sidebar invariants in [`scripts/test-docs.sh`](../scripts/test-docs.sh#L85-L125) (`Gates 6 & 7`) and `sidebar_width = 0 if collapsed else 330` in [`scripts/audit_dynamic_zoom_engine.py`](../scripts/audit_dynamic_zoom_engine.py#L103-L144) (`Gate 16`).
* **Modern Web Guidance Patterns Retrieved & Enforced**:
  - `content-first-noise-reduction`: keep sticky top bar compact single-row (`< 12%` viewport height) and place secondary reference blocks (`Explorer`, `7 Families`, `Synthesis Diagram`, `Level Guide`) inside native `<details>` so the page remains scannable without script dependency.
  - `state-aware-sticky-headers`: set `html { scroll-padding-top: calc(var(--topbar-height) + 18px); }` and matching `scroll-margin-top` on anchors/cards so focused disclosures and deep links never land obscured beneath sticky `.header-glass` (WCAG 2.4.11).
  - `search-hidden-content`: avoid trapping nested links/buttons inside `<summary>`, and pair accessible non-nested `<button aria-expanded="false" aria-controls="...">` triggers on `.post-collapse-panel` with progressive `hidden="until-found"` + `beforematch` (feature-detected via `'onbeforematch' in HTMLElement.prototype`, falling back cleanly to `.is-collapsed` CSS display rules on Safari).

---

## 2. Intellectual Honesty Quadrant (`ToT / GoT` Praise vs Critique)

| Design Choice | Strongest Case (`Praise`) | Risk Discovered (`Critique`) | Architectural Mitigation Built into `SPEC-005` |
|---|---|---|---|
| **Retire Sidebar & Mobile Drawer Completely** | Reclaims 100% reading width, stops long re:Invent titles from wrapping awkwardly in `330px`, removes duplicate filters and mobile overlay friction. | `Gate 6` & `Gate 7` in `test-docs.sh` explicitly grep for `#main-sidebar`, `#sidebar-resizer`, `#mobile-nav-toggle`, and `initMobileDrawer`. | Explicitly upgrade `Gate 6` & `Gate 7` to enforce **Single-Stage Top HUD Quick-Jumps**, `scroll-padding-top`, `overflow-x: clip`, and `<=768px` responsiveness cleanly. |
| **Unified Top Filter Stack + Single Collapsed Drawer** | Unites `Launch Broadcasts` and `Curated Sessions` back-to-back without 3 screens of expanded explorer/table chrome pushing Sessions down. | Moving `#sec-paradigm` Mermaid canvas inside closed `<details id="sec-overview-drawer">` prevents `IntersectionObserver` from rendering it until opened. | Bind `<details id="sec-overview-drawer">` `toggle` event -> `triggerDiagramRenders(drawer)` + keep total `pre.mermaid` count `>= 2` (`Gate 11`). |
| **Collapsed Post Rows for Both Broadcasts & Sessions** | Matches social-feed cadence: concise titles, badges, 1-line thesis, and instant 1-click expand or cross-link jump without wall-of-text fatigue. | Nesting `<a>` or Copy buttons inside a clickable `<summary>` violates ARIA button/link nesting; `display: none` blocks native Ctrl/Cmd+F find-in-page. | Render sibling `<button class="post-expand-trigger" aria-expanded aria-controls>` next to `<div class="post-row-quick-actions">` (no interactive nesting) + use `'onbeforematch' in HTMLElement.prototype` `hidden="until-found"` sync with `.is-collapsed` Safari fallback. |
| **Full-Width Dynamic Zoom Engine** | Eliminates sidebar width jitter (`sidebarWidth = 0` permanently) cleanly across 4K, 1080p, 14"/16" laptops, and mobile. | `audit_dynamic_zoom_engine.py` hardcodes `fit_pct` expectations derived from `collapsed: gutters=120`. | Unify desktop fit calculation in both `app.js` and `audit_dynamic_zoom_engine.py` (`BASE_STAGE_WIDTH = 1040`, `gutters = 120`, zero `main-sidebar` refs), verifying `[2560, 1920, 1728, 1440, 390]` deterministically. |

---

## 3. Single-Stage Topology & Attention Funnel

```text
+--------------------------------------------------------------------------------------+
| STICKY TOP GLASS HUD (.header-glass, compact <= 12%vh, scroll-padding-top synced)    |
|  [AWS RE:INVENT] | [Broadcasts (1)] [Sessions (1)] | [YEARS][LAUNCHES][SESS][DIAG]  |
|  [Cmd+K Search] [Liquid | Mica | Holo | Matrix] [Zoom - 100% + Fit] [Audio] [GitHub] |
+--------------------------------------------------------------------------------------+
| CENTERED FULL-WIDTH STAGE (.stage-wrapper, max-width: 1080px, overflow-x: clip)     |
|                                                                                      |
|  1. COMPACT COMMAND HERO (#sec-hero)                                                 |
|     - Filters: [Conference Year: All | 2026]  [Level: All | Keynote | L100..L500]    |
|                [Architecture Family: All + 7 Family Chips (Synced Counts)]           |
|                [Reading Density: Architect Workbench | Executive Skim]               |
|                                                                                      |
|  2. COLLAPSED TOP REFERENCE DRAWER (<details id="sec-overview-drawer">)              |
|     [>] Architecture Explorer, 7 Cloud Families Grid, Control Diagram & Level Guide  |
|                                                                                      |
|  3. SECTION 1: LAUNCH BROADCASTS (#sec-announcements)                                |
|     Shared/Feed Controls: [Expand All] [Focus Mode] [Collapse All]                   |
|     +------------------------------------------------------------------------------+ |
|     | [>] 2026 | Day-1 | L300 | Leadership & Value   [Deep Dive ->] [Agent .md]    | |
|     | Agentic Teams Need On-the-Loop Control (expandable inline post card)           | |
|     +------------------------------------------------------------------------------+ |
|                                                                                      |
|  4. SECTION 2: CURATED SESSIONS (#all-pattern-chapters)                              |
|     +------------------------------------------------------------------------------+ |
|     | [>] 2026 | Day-1 | Leadership & Value | L300   [Related Brief ->] [Agent .md]| |
|     | A Leader's Guide to Advanced Teams Models in an Agentic World (expandable)     | |
|     +------------------------------------------------------------------------------+ |
+--------------------------------------------------------------------------------------+
                                                       Floating: [Back to Top]
```

---

## 4. Exact File-by-File Implementation Matrix

| Target File | Exact Change Specification | Preserved Invariants & Gates |
|---|---|---|
| **`scripts/build-docs.py`** | 1. Retire `_render_sidebar_tree()` and omit `<aside id="main-sidebar">`, `#sidebar-resizer`, `#floating-sidebar-toggle`, `#sidebar-dock-toggle`, `#sidebar-close-btn`, `#mobile-nav-toggle`, and `#mobile-drawer-backdrop` from `generate_html()`.<br>2. Add Sticky HUD quick-jump pills `<nav class="hud-jump-nav" aria-label="Feed Sections">` with `#hud-jump-broadcasts` (`#hud-broadcasts-count`) -> `#sec-announcements` and `#hud-jump-sessions` (`#hud-sessions-count`) -> `#all-pattern-chapters`.<br>3. Move Unified Family Filter toolbar (`#hero-family-filter-bar` w/ `All Families` + 7 family chips) cleanly into `#sec-hero` alongside `#year-filter-bar`, `#level-filter-bar`, and `#density-mode-bar`, and remove duplicate middle split spacing.<br>4. Wrap `#sec-sift`, `#sec-families`, `#sec-paradigm`, and `#sec-levels` inside `<details class="overview-drawer" id="sec-overview-drawer">` right below `#sec-hero`.<br>5. Render `.broadcast-card` inside `#sec-announcements` with `.is-collapsed` by default: clean non-nested `<header class="post-row-header">` (`<button class="post-expand-trigger" aria-expanded="false" aria-controls="body-{ann_id}">` + `<div class="post-row-quick-actions">` containing `<a href="#{sid}">` deep-dive chip & `Copy Agent Context (.md)`) and expandable `.post-collapse-panel` (`id="body-{ann_id}"`).<br>6. Keep `#all-pattern-chapters` directly below `#sec-announcements`, moving `.reading-controls-bar` cleanly above the feed group (controlling both Broadcasts & Sessions), and add semantic `<button class="chapter-expand-trigger" aria-expanded="false" aria-controls="body-{sid}">` inside `.chapter-header-bar` + `<div class="chapter-content-body" id="body-{sid}">`. | Preserves `Gate 1–5`, `Gate 8–15`, `Gate 17–18` (`#year-filter-bar`, `#level-filter-bar`, `#density-mode-bar`, `[data-year]`, `[data-level]`, `#hud-zoom-stepper`, `#portal-copy-payloads`, `#portal-explorer-data`, zero `00 - Compendium/` or `Day-N__LXXX -` leaks). |
| **`docs/site/style.css`** | 1. Add `html { scroll-padding-top: calc(var(--topbar-height) + 18px); }` and `.broadcast-card, .pattern-chapter { scroll-margin-top: calc(var(--topbar-height) + 18px); }`.<br>2. Remove obsolete `.sidebar`, `.sidebar-resizer`, `.sidebar-dock-toggle`, `.floating-sidebar-toggle`, `.mobile-drawer-backdrop`, `body.sidebar-collapsed`, and mobile sidebar-drawer rules cleanly; center `.layout-container > .content-area` and `.stage-wrapper` (`max-width: 1080px`).<br>3. Style `.hud-jump-nav`, `.hud-jump-pill`, `#hero-family-filter-bar`, `.overview-drawer`, `.post-row-header`, `.post-expand-trigger`, `.post-row-quick-actions`, `.broadcast-card.is-collapsed`, `.chapter-expand-trigger`, and `[hidden="until-found"] { content-visibility: hidden; }` while preserving `.md-details`, `.table-wrapper`, `overflow-x: clip`, `clamp(54px, 4vw, 72px)` clearance, focus-visible rings, and WCAG AA themes (`liquid`, `mica`, `holo`, `matrix`) across desktop & `<=768px` mobile (`0` horizontal overflow). | Preserves `Gate 4, 8, 13, 16` CSS tokens (`#all-pattern-chapters`, `min-width`, `overflow-x: clip`, `clamp(54px, 4vw, 72px)`). |
| **`docs/site/app.js`** | 1. Remove `sidebarWidth`, `isSidebarCollapsed`, `initSidebarResizer`, `initMobileDrawer`, `initDesktopSidebarToggle`, and `.nav-tree-*` sync hooks cleanly.<br>2. Rename/refactor `initSidebarFilters()` -> `initFeedFilters()` syncing Year, Level (`Keynote / L100–L500`), Family (`#hero-family-filter-bar` + Explorer + 7 Family cards), HUD counters (`#hud-broadcasts-count`, `#hud-sessions-count`, `#telemetry-*`), and empty-filter messaging cleanly across both `.broadcast-card` and `.pattern-chapter`.<br>3. Unify disclosure engine (`setPostExpanded(postEl, open)` handling both `.broadcast-card` and `.pattern-chapter`): toggles `.is-collapsed`, sets `aria-expanded`, syncs `hidden="until-found"` + `beforematch` when `'onbeforematch' in HTMLElement.prototype` (CSS fallback otherwise), triggers Mermaid/KaTeX rendering, and binds `overviewDrawer.addEventListener('toggle', ...)` -> `triggerDiagramRenders`.<br>4. Update `Expand All`, `Focus Mode`, `Collapse All`, `navigateToTarget()`, and `initSearchModal()` to expand & focus target Broadcast or Session rows cleanly regardless of prior filter state.<br>5. Simplify `calculateDynamicFit()` inside `initDynamicZoomEngine()`: remove `main-sidebar` / `sidebarWidth` references, use full single-stage calculation (`BASE_STAGE_WIDTH = 1040`, `gutters = 120`), preserving `window.reinventDynamicZoom`, `captureViewportLandmark`, `focalAnchor`, `reinvent_content_zoom`, and `reinvent_content_fit`. | Preserves `Gate 5, 16, 17, 18` JS symbols (`renderMathInElement`, `HapticAudio`, `initCopySystem`, `initYearAndDensityControls`, `initDynamicZoomEngine`, `calculateDynamicFit`, `captureViewportLandmark`, `focalAnchor`, `reinventDynamicZoom`, `reinvent_content_zoom`, `reinvent_content_fit`). |
| **`scripts/test-docs.sh` & `scripts/audit_dynamic_zoom_engine.py`** | 1. **`Gate 6` (`test-docs.sh`)**: Verify Single-Stage Editorial HUD & Quick-Jump invariants (`hud-jump-broadcasts`, `hud-jump-sessions`, `floating-back-to-top`, `sec-overview-drawer`, `scroll-padding-top`, `.hud-jump-pill`, `initFeedFilters`, `initCollapsibleChapters`, `HapticAudio`) AND explicitly assert retired `#main-sidebar` / `sidebar-resizer` IDs are absent.<br>2. **`Gate 7` (`test-docs.sh`)**: Enforce responsive Single-Stage Mobile & Anti-Clobbering invariants (`overflow-x: clip`, `@media (max-width: 768px)`, `.hud-jump-pill`, and absence of `mobile-drawer-backdrop`).<br>3. **`Gate 16` (`audit_dynamic_zoom_engine.py`)**: Remove `collapsed = False` `330px` sidebar simulation; test `gutters = 120` full-width formula across `[2560 -> 200%, 1920 -> 173%, 1728 -> 155%, 1440 -> 127%, 390 -> 100%]`. | Zero bypasses: every retired check is replaced by stricter single-stage invariants verified deterministically. |
| **`docs/site/` & Living Docs (`README.md`, `sdlc/`, `specs/`)** | Rebuild `docs/site/index.html` and `docs/site/catalog/manifest.json` cleanly via `scripts/build-docs.sh`; reconcile `SPEC-002` cross-reference, `TASK-004`, `PRD-003`, `SPEC-005`, `README.md`, `sdlc/status-board.md`, `sdlc/ROADMAP.md`, and `sdlc/CHANGELOG.md`. | Clean-worktree `make ci` (`0` rebuild diff on `docs/site/`) + Gate 15 (`0` home-directory paths or raw images). |

---

## 5. Rollback & Clean-Worktree Isolation

1. All implementation stays isolated on branch `feat/no-sidebar-editorial-canvas` (`git revert` cleanly restores prior `SPEC-004` sidebar architecture in one commit if ever needed).
2. Final `make ci` runs inside a **clean detached `git worktree`** (`0` untracked local `2026/` captures) verifying `0` rebuild diff (`git diff --exit-code -- docs/site/`).

---

## 6. Deterministic Verification Plan (`Gate 4 Exit Criteria`)

1. `python3 -m compileall`, `ruff check`, `make security-check`, `make test-boxes`, and full **18-Gate Suite** (`make ci`) passing inside an isolated clean `git worktree`.
2. Headless **Playwright MCP** audit against `_site/` across **desktop (`1440x900`)** & **mobile (`390x844`)** and **all 4 themes (`liquid`, `mica`, `holo`, `matrix`)**:
   - Confirm `#main-sidebar` absent, `scrollWidth <= clientWidth` (`0` horizontal overflow), `0` console/page errors, `0` failed asset loads.
   - Verify landing state: Overview Drawer closed, Broadcast post collapsed row & Session post collapsed row both visible without scrolling past screens of chrome.
   - Verify clicking Broadcast row expands inline + click `Explore L300 Architecture Deep Dive →` auto-expands Session `#session-...` and scrolls with clear sticky HUD offset; verify `📣 Related Launch Brief →` round-trips cleanly.
   - Verify `Year`, `Level (Keynote / L100–L500)`, `Family`, `Density (Skim / Architect)`, `Architecture Overview Drawer` (Mermaid SVG rendered on open), `Zoom Fit`, `Copy Agent Context (.md)`, and `⌘K` search modal all behave deterministically.

---

## 7. Gate 3 Approval Checklist
- [ ] `@vadde` approves `SPEC-005` File Matrix, ARIA/Find-in-Page disclosure design, Zoom Fit simplification, and Gate `6 / 7 / 16` evolution.
- [ ] Unlocks **Step 5 Implementation (`LeafImplementationController`) -> Gate 4 PR Verification**.
