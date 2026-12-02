# PRD-003: No-Sidebar Two-Section Social & Editorial Canvas

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-003
  parentManifest: TASK-004
  owner: "@vadde"
  status: RATIFIED # DRAFT -> GATE_2_REVIEW -> RATIFIED
  scope:
    targetDirectories:
      - scripts/build-docs.py
      - scripts/test-docs.sh
      - scripts/audit_dynamic_zoom_engine.py
      - docs/site/
      - specs/
      - sdlc/
      - README.md
  hardFreeze:
    - "Zero curation or publishing of the remaining 6 uncurated local 2026/ folders inside TASK-004"
    - "Zero raw captures (*.png, *.jpg, *.mp4, Screenshot*) or private metadata in Git or public HTML"
    - "Zero silent bypass of quality gates: Gates 6, 7, and dynamic-zoom invariants must evolve explicitly in SPEC-005"
    - "Preserve zero 00 - Compendium/ or internal authoring pipeline copy in public HTML/JSON"
```

---

## 1. Executive Problem Statement & North Star Outcome

### Observed Empirical Reality (`Why Left-Rail Navigation Breaks Here`)
1. **Convoluted Sidebar Clutters Long Conference Titles & Steals Viewport Width**:
   - In [`scripts/build-docs.py`](../scripts/build-docs.py#L1395-L1430), `#main-sidebar`, `#sidebar-resizer`, and mobile drawer markup force AWS re:Invent multi-word session headlines (such as *"A Leader's Guide to Advanced Teams Models in an Agentic World"*) into a narrow left tree pane paired with duplicate controls already present on the Hero deck.
   - Unlike DSA interview-prep drills that rely on persistent numbered problem trees, visitors come to `vadde/re-Invent` for **short social dispatches (`Launch Broadcasts`)** paired with **long-form architectural deep dives (`Curated Sessions`)** that read best on a clean, full-width canvas.
2. **Current Vertical Stack Splits the Two Post Feeds Apart**:
   - Inspection of `generate_html()` ([`scripts/build-docs.py`](../scripts/build-docs.py#L1434-L1565)) shows four helper sections (`#sec-sift` Explorer, `#sec-families` 7 Families Grid, `#sec-paradigm` Mermaid Canvas, and `#sec-levels` Depth Guide) currently sandwiched *between* `#sec-announcements` and `#all-pattern-chapters`, pushing Sessions several viewports below Launch Broadcasts while leaving Broadcast cards always expanded.
3. **Zoom & Quality Gate Coupling Must Evolve Explicitly**:
   - Omni-Graph AST trace confirms [`audit_dynamic_zoom_engine.py`](../scripts/audit_dynamic_zoom_engine.py) and [`scripts/test-docs.sh`](../scripts/test-docs.sh#L85-L125) (Gates `6` & `7`) currently assert legacy left-rail IDs (`sidebar-resizer`, `sidebar-dock-toggle`, `mobile-nav-toggle`) and fixed `330px` sidebar width math inside `initDynamicZoomEngine`. Removing the sidebar requires deliberately replacing those checks with **Single-Stage HUD & Editorial Canvas** invariants.

### North Star Outcome
Deliver a crisp **Single-Stage Social & Editorial Portal**:
`Sticky Top HUD (Jump Pills + Search + Glass Controls)` -> `Compact Hero + Unified Filters (Year, Keynote/L100-L500, Family, Density) + 1 Collapsed "Architecture Overview & Guide" Drawer` -> **`1. Launch Broadcasts`** (collapsed scannable post rows expanding inline) -> **`2. Curated Sessions`** (collapsed scannable post rows expanding inline) with seamless internal cross-links (`#announce-...` <-> `#session-...`).

---

## 2. Target Personas & Dual Consumers

| Persona | Core Job-to-be-Done (`JTBD`) | `< 10s` First-Screen Expectation | Deep Engagement Outcome |
|---|---|---|---|
| **Persona A: Social / Executive Reader** | Quickly browse what shipped per re:Invent year and session level without navigating nested trees or walls of expanded chrome. | Uses top **Year / Keynote / L100–L500 / Family** pills, scans crisp 1-row summaries under **Launch Broadcasts** and **Curated Sessions**, clicks to expand what matters, and copies LinkedIn/X copy in 1 click. | Moves cleanly between a Broadcast summary and its paired Deep-Dive Session via bidirectional links inside one continuous feed. |
| **Persona B: Principal Cloud Architect** | Open a full-width architectural workbench (`Mermaid`, tension matrices, scaling bounds, Python contract) with zero cramped side pane. | Clicks `🏛️ Sessions (N)` in the Sticky HUD or clicks a Session post row directly to expand full-width diagrams and collapsible modules inline. | Uses `Zoom Fit` (`100%`–`200%`), `Architect Workbench` vs `Executive Skim` density toggle, and expands sections without side-rail occlusion. |
| **Persona C: GenAI Engineer & LLM Coding Agent** | Grab clean Markdown invariants (`Agent Context (.md)`) from either post type reliably. | Triggered directly from collapsed header quick-actions or expanded post toolbar (`Copy Agent Context (.md)`). | Deterministic fragment IDs (`#announce-...`, `#session-...`) and `manifest.json` remain 100% intact for deep-linking and automation. |

---

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")

Audit of [`scripts/build-docs.py`](../scripts/build-docs.py#L970-L1190) confirms every field below already exists in real compiled records and MUST remain surfaced cleanly across the new collapsed/expanded UI (zero invented fields):

| Source Dimension / Signal | Availability in Real Inputs | Collapsed Row Surface | Expanded Post Body Surface | Status |
|---|---|---|---|---|
| **Temporal Tag (`year`, `day`)** | Real (`2026`, `Day-1`) | Crisp badge pill (`2026`, `Day-1`) | Metadata header chip | Must Have |
| **AWS Depth Level (`level`, `level_label`)** | Real (`L000` -> `Keynote`, `L100..L500`) | Pill (`Keynote` or `L300`) — never legacy raw folder prefix | Full header badge + `Session Level` filter match | Must Have |
| **7 Architecture Families (`family`, icon)** | Real (`FAMILIES` dict) | Family icon + compact family tag | Family chip + live Hero family filter sync | Must Have |
| **Control & Governance Mode (`control_mode`)** | Real (`Shadow Mode -> On-the-Loop`, etc.) | Concise governance pill (`<= 1` line) | Full subbar + `Architecture Overview & Guide` Explorer match | Must Have |
| **Title, Read Time & Hook / Thesis (`title`, `read_time`, `hook` / `tldr`)** | Real in announcements & session headers | Primary clickable headline + 1-line truncated hook/excerpt | Full unclipped heading, thesis banner, deltas & synthesis | Must Have |
| **Empirical Telemetry Chips (`metrics`)** | Real (`26,000+`, `1:40`, `93%`, `2B/day`, etc.) | Top 1–2 headline proof stats or count pill when tight | Full metric strip + empirical tables inside expanded card | Must Have |
| **Dual Consumer Actions (`LinkedIn`, `X`, `Agent Context (.md)`, `Deep Link`)** | Real (`copy_payloads` map) | Direct quick-copy icon/button + internal cross-link pill (non-bubbling click) | Full Broadcast / Session export dock | Must Have |
| **Interactive Helpers (`Explorer`, `7 Families`, `Mermaid`, `Depth Guide`)** | Real in `generate_html()` | Tucked cleanly inside **1 collapsed top drawer** (`#sec-overview-drawer`) | Full interactive Explorer selects, Family filter cards, diagram & depth table when opened | Must Have |

---

## 4. Prioritized Requirements (`FR-1 .. FR-7`) & Vision 2500 UX Pillars

### Must Have (`P0`)

* **`FR-1` — Complete Left-Sidebar & Mobile-Drawer Retirement (`Single-Stage Canvas`)**
  - Remove `#main-sidebar`, `#sidebar-resizer`, `#sidebar-dock-toggle`, `#sidebar-close-btn`, `#floating-sidebar-toggle`, `#mobile-nav-toggle`, and `#mobile-drawer-backdrop` from HTML template output.
  - Remove dead sidebar layout/resize/drawer CSS rules and JS handlers (`initSidebarResizer`, `initDesktopSidebarToggle`, `initMobileDrawer`, `initSidebarFilters` sidebar-tree dependencies) cleanly rather than leaving orphaned selectors.
  - Reclaim 100% horizontal viewport width cleanly inside `.content-area > .stage-wrapper` across desktop (`1440px+`) and mobile (`390px`).

* **`FR-2` — Sticky Top HUD Quick-Jump Navigation**
  - Add clickable quick-jump pills inside `.header-glass` right alongside Search (`⌘K`):
    - **`📣 Broadcasts (<span id="hud-broadcasts-count">N</span>)`** -> smooth-scrolls to `#sec-announcements`
    - **`🏛️ Sessions (<span id="hud-sessions-count">N</span>)`** -> smooth-scrolls to `#sec-sessions`
  - Sync HUD counts dynamically whenever active filters (`Year`, `Level`, `Family`, `⌘K` search) change; keep existing Theme Pills (`Liquid | Mica | Holo | Matrix`), Zoom Fit Stepper (`−`, `%`, `+`, `Fit`), Audio Toggle, GitHub link, and `#floating-back-to-top`.

* **`FR-3` — Compact Top-of-Page Filters + Unified Collapsible Overview Drawer**
  - Order the top stack cleanly before both feeds:
    1. **Compact Hero + Unified Filters**: `Conference Year`, `Session Level` (`All | Keynote | L100..L500`), `Architecture Family` filter pills (`All + 7 Families`), and `Reading Density` (`Architect Workbench | Executive Skim`).
    2. **Single Collapsed Reference Drawer (`<details id="sec-overview-drawer">`)**: Houses `#sec-sift` (`Architecture & Session Explorer`), `#sec-families` (`7 Architecture Families`), `#sec-paradigm` (`Control-Plane Synthesis Diagram` w/ Mermaid render on toggle), and `#sec-levels` (`Keynotes & L100-L500 Guide`) closed by default so visitors land directly on posts.

* **`FR-4` — Two-Piece Collapsible Editorial Feeds (`1. Launch Broadcasts` & `2. Curated Sessions`)**
  - Render `#sec-announcements` (`1. Launch Broadcasts`) and `#sec-sessions` (`#all-pattern-chapters`, `2. Curated Sessions`) as the unified two-piece social feed directly beneath the top command bar.
  - Default BOTH Launch Broadcasts (`article.broadcast-card.is-collapsed`) and Curated Sessions (`section.pattern-chapter.is-collapsed`) to **compact collapsed post rows** showing:
    - Clean headline (`Expand / Collapse` disclosure toggle w/ `aria-expanded` semantics),
    - Label pills (`Year`, `Day`, `Keynote / L100–L500`, `Family`, `Control Mode`, `Read Time`),
    - Concise 1-line hook/thesis teaser,
    - Non-bubbling quick links (`#session-...` / `#announce-...` cross-link pill + quick `Agent Context (.md)` copy button).
  - Provide intuitive per-feed / shared controls (`⊞ Expand All`, `🎯 Focus Mode`, `⊟ Collapse All`) tailored smoothly for social browsing.

* **`FR-5` — Seamless Bidirectional Auto-Expand, Hash Routing & Unified Filter Sync**
  - Clicking any internal cross-link (`Explore L300 Architecture Deep Dive →`, `📣 Related Launch Brief →`), `Explorer` CTA, `⌘K` search result, or loading a URL `#hash`:
    - Auto-clears mismatched `Year / Level / Family` filter locks if the target belongs to a hidden slice,
    - Expands the target Broadcast or Session post inline, triggers lazy Mermaid / KaTeX rendering on reveal, smooth-scrolls with sticky HUD offset, and applies subtle highlight focus.
  - Ensure `Family` pills in Hero, Family cards inside Overview Drawer, `Year` pills, and `Level` pills all update the exact single `STATE` filter object cleanly across both Broadcasts and Sessions.

* **`FR-6` — Full-Width Dynamic Zoom & Explicit Gate Evolution**
  - Refactor `initDynamicZoomEngine` (`docs/site/app.js`) to compute dynamic stage Fit width natively without legacy `sidebarWidth` / sidebar-collapse event coupling.
  - Explicitly update `scripts/test-docs.sh` (Gates `6`, `7`) and `scripts/audit_dynamic_zoom_engine.py` per `SPEC-005` to validate the new Single-Stage Editorial HUD invariants cleanly (no silent gate removals).

### Should Have (`P1`)

* **`FR-7` — Elevated Social Post Aesthetics & Mobile Ergonomics (`Vision 2500`)**
  - Keep Isomorphic Glass card surfaces crisp across all 4 themes (`liquid`, `mica` WCAG AA contrast, `holo`, `matrix`), with keyboard-accessible disclosure triggers, `focus-visible` outlines, and clean mobile stacking (`<= 390px` zero horizontal overflow).

---

## 5. Explicit Non-Goals & Hard Freezes

1. **No New `2026/` Session Authoring in `TASK-004`**: The `6` remaining uncurated local `2026/` folders stay strictly untouched for follow-on content PRs.
2. **No Data Fabrication or Suppression**: Existing empirical telemetry, governance bounds, Python baseline scripts, and `Agent Context (.md)` payloads stay 100% preserved inside expanded cards.
3. **No Gate Weakening**: Retired sidebar assertions are replaced 1-for-1 with explicit HUD, accessibility, zoom, and feed invariants verified in `SPEC-005`.

---

## 6. Risks, Guardrails & Privacy Boundaries

| Risk | Likelihood | Mitigation (`SPEC-005` Contract) |
|---|---|---|
| Legacy sidebar scripts/tests (`Gate 6`, `Gate 7`, `audit_dynamic_zoom_engine.py`) fail or silently skip checks | **High** | Audit exact lines of `scripts/test-docs.sh`, `audit_dynamic_zoom_engine.py`, and `docs/site/app.js` in `SPEC-005`, evolving every assertion explicitly. |
| Opening `#sec-overview-drawer` leaves Mermaid canvas unrendered inside closed `<details>` | **Medium** | Bind drawer `toggle` listener to call `triggerDiagramRenders()` and keep `>= 2` Mermaid diagrams validated in `Gate 11`. |
| Collapsed rows with nested clickable buttons/links cause accidental expand/collapse bubbling or bad keyboard focus | **Medium** | Use semantic `<button>` triggers for disclosure vs standalone `<a href>` / action buttons with strict click scoping (`Modern Web Guidance` accessible pattern). |
| Local untracked captures or raw `session_highlights.md` accidentally enter PR | **Low** | Run final `make ci` verification inside a clean detached `git worktree` + `git status` check. |

---

## 7. Gate 2 Review & Approval Checklist
- [ ] `@vadde` reviews & approves Personas, Forensic Data Inventory, Prioritized Requirements (`FR-1 .. FR-7`), and Hard Freezes.
- [ ] Approval unlocks **Gate 3**: Technical Specification ([`SPEC-005-no-sidebar-editorial-canvas.md`](SPEC-005-no-sidebar-editorial-canvas.md)) with bounded AST/code inspection + `modern-web-guidance` checks.
