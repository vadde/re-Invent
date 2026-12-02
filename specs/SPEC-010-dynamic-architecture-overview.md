# SPEC-010: Dynamic Filter-Reactive Architecture Overview Architecture (`TASK-009`)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-010
  parentPRD: PRD-008
  parentManifest: TASK-009
  evolvesSpec: SPEC-009
  owner: "@vadde"
  status: RATIFIED # Approved autonomously -> Implementing
  branch: feat/dynamic-architecture-overview
```

---

## 1. Architectural Design & Data Flow

```text
User Filter Action (Hero Bar / Explorer Select / Family Card / Level Row / Reset)
   |
   v
setPortalFilters({ year, level, family, controlMode }) -> Normalized STATE
   |--> 1. Filter DOM Feeds (.broadcast-card & .pattern-chapter via data-*)
   |--> 2. Sync ALL Control Widgets (Hero pills, #hero-family-select, Explorer 4 selects)
   |--> 3. Update Overview Summary Pill + Empty/Active Hero Reset Action
   |--> 4. Recompute Family Radar Dual Counts (Sessions + Briefs) & dim 0-match domains
   |--> 5. Recompute Level Guide Live Match Column & active row highlight
   |--> 6. Render Explorer Hero Card + Multi-Match Shelf (#sift-match-list)
   `--> 7. Generate Filter-Aware Mermaid Synthesis Code -> renderDynamicOverviewSynthesis()
             (renders immediately if #sec-overview-drawer.open; deferred safely until opened)
```

---

## 2. Exact File-by-File Implementation Matrix

| File | Exact Changes | Invariants Preserved |
|---|---|---|
| **`scripts/build-docs.py`** | 1. Add helper `_build_synthesis_mermaid_code(sessions, filter_title)` emitting clean `mermaid@10.9.1` `flowchart LR` dynamically from curated sessions (eliminating hardcoded `1-in-40` SSR text!).<br>2. Enrich `explorer_records` JSON (`_build_explorer_records`) with `speakers`, `impact` / `readTime`, `servicesList`, `shortTitle`, and `headlineMetric` for clean synthesis nodes & match shelf.<br>3. Add `0. Conference Year` (`#sift-input-year`), `Reset All` button (`#sift-reset-btn` + `#hero-reset-btn`), `#overview-active-slice-pill` inside `#sec-overview-drawer` summary, `#sift-match-list`, `#overview-synthesis-title` / `#overview-synthesis-caption`, and interactive `Live Catalog` column + `[data-level-row]` attributes inside `#sec-triage`.<br>4. Pre-compute accurate initial `{S} Sessions · {B} Briefs` counts cleanly at build time for `All Years`. | Preserves `#sec-overview-drawer`, `#mermaid-diagram-master-flowchart`, `0` Day-N leaks, and all `18` Quality Gates. |
| **`docs/site/app.js`** | 1. Add `STATE.activeControlMode` cleanly alongside `activeYear`, `activeLevel`, `activeFamily` + unified `window.reinventUpdateFilters(patch, playSound)` controller (`resetPortalFilters()`).<br>2. Sync Hero controls, Family Radar cards, Explorer (`#sift-input-year`, `#sift-input-type`, `#sift-target-goal`, `#sift-constraint-n`), and Level Guide rows from the single `STATE`.<br>3. Render `#sift-match-list` (all matching Sessions + Briefs w/ 1-click anchor navigation & speaker badges) and dynamic zero-match state.<br>4. Implement `renderDynamicOverviewSynthesis()` generating valid escaped Mermaid code from active matching records with race-safe generation sequencing (`synthesisSeq`) + Theater Mode SVG sync. | Respects `document.fonts.ready` & `normalizeRenderedMermaidSvg()`, prevents off-screen hidden SVG zero-box bugs (`overviewDrawer.open`), and cleans temporary `[id^="dmermaid"]` on error. |
| **`docs/site/style.css`** | Style `.sift-match-list`, `.sift-match-item`, `.family-radar-card.is-empty-domain`, `.level-row-clickable`, `.is-active-level`, `.overview-reset-btn`, `.overview-slice-pill`, and `[data-theme="mica"]` light overrides for `.sift-simulator-box`, `.sift-output-deck`, and `.sift-match-item`. | Preserves `Gate 4` (`mermaid svg`), WCAG contrast across `liquid / mica / holo / matrix`, and `0px` overflow at `390px` mobile. |
| **`sdlc/CHANGELOG.md`, `sdlc/ROADMAP.md`, `sdlc/status-board.md`** | Reconcile `TASK-008 -> DEPLOYED` and document `TASK-009` dynamic Overview Engine cleanly. | Continuous Documentation Audit (`Pillar VII`). |
