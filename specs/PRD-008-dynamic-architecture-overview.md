# Product Requirements Document: `PRD-008` — Dynamic Filter-Reactive Architecture Overview Engine

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-008
  parentManifest: TASK-009
  owner: "@vadde"
  status: RATIFIED # Approved autonomously via @vadde ("proceed with recommended approach... autonomously")
  scope:
    targetFiles:
      - scripts/build-docs.py
      - docs/site/app.js
      - docs/site/style.css
      - scripts/audit_dynamic_overview.py # Optional? Keep inside existing 18-gate or test Playwright cleanly
      - sdlc/
  hardFreeze:
    - "Do NOT break any required DOM IDs checked by Gate 6/16/17/18 (sec-overview-drawer, hud-jump-broadcasts, etc.)."
    - "Do NOT alter compiled 2026 post stories or add uncurated backlog sessions."
    - "Do NOT introduce raw HTML escaping regressions or Day-N tokens."
```

---

## 1. Functional Requirements (`FR-1 .. FR-5`)

- **FR-1 (`Two-Way Unified Filter State`)**:
  - Track `STATE.activeYear`, `STATE.activeLevel`, `STATE.activeFamily`, and `STATE.activeControlMode` centrally in `app.js`.
  - Add **`0. Year`** dropdown (`#sift-input-year`) + **`Reset All Filters`** action (`#sift-reset-btn` + `#hero-reset-btn` visible whenever filtered) inside `#sec-sift`.
  - Synchronize changes bidirectionally across **Top Hero Filters**, **Architecture Explorer**, **7 Cloud Families Radar**, and **Practitioner Session Depth Guide**, while showing a live **`overview-active-slice-pill`** (`e.g., 2026 · L300 · Leadership & Value · 3 Sessions · 3 Briefs`) directly in `#sec-overview-drawer` header!
- **FR-2 (`Multi-Match Explorer Results Shelf`)**:
  - Upgrade `#sift-recommendation-card` to render the top matched post's summary, metrics, speaker names, and CTA **plus** a live `#sift-match-list` grid listing **every curated Broadcast & Session matching the active slice** (`click` navigates & expands immediately), with dynamic slice-specific empty messaging (`0` hardcoded legacy strings!).
- **FR-3 (`Dynamic Filter-Adaptive Synthesis Flowchart — #sec-flowchart`)**:
  - Replace Session-1-only hardcoded Mermaid markup in `build-docs.py:1653` with data-driven SSR compilation from **all** curated `sessions` (`S1..SN` with speakers, control modes & verified headline metrics).
  - Add `renderDynamicOverviewSynthesis()` in `app.js` rebuilding valid `mermaid@10.9.1` `flowchart LR` code live on **every filter change** (re-rendering cleanly via `mermaid.render()` + `normalizeRenderedMermaidSvg()` whenever `#sec-overview-drawer` is open or when toggled open!), plus dynamic `#overview-synthesis-title` & `#overview-synthesis-caption`!
  - Handle `0`-match empty slices gracefully inside the flowchart (`Slice: {filters} -> 0 Curated Talks Published Yet -> Reset Filters to Explore All {total} Sessions`).
- **FR-4 (`Live Dual-Count Family Radar & Clickable Level Guide`)**:
  - Update `.family-radar-card` count pills live to show `{S} Sessions · {B} Briefs` for the current **Year × Level × ControlMode** slice, dimming `0`-match cards cleanly (`is-empty-domain`) without breaking clickability.
  - Add **`Live Slice`** match column (`#sec-triage` rows `[data-level-row="L000..L500"]`) displaying live `{S} Sessions · {B} Briefs` matching active `Year × Family × ControlMode`, highlighting the currently selected Level row (`is-active-level`), and making every row clickable/keyboard-accessible to filter by that Level!
- **FR-5 (`Automated Dynamic Regression Verification`)**:
  - Pass `make docs-build` + clean-worktree `make ci` (`18/18` Gates), plus Playwright tests toggling (`All` -> `2026 · L300` -> `Control Mode` single-session filter -> `Security [0 match empty slice]` -> `Reset All`) across `liquid`, `mica`, `holo`, `matrix`, verifying dynamic SVG updates, zero errors, `0px` desktop & mobile overflow!
