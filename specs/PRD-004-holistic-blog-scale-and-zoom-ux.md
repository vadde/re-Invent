# PRD-004: Holistic Vision 2500 Social Blog Scale, Tight Rhythm & Down-Sizable Zoom UX

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-004
  parentManifest: TASK-005
  owner: "@vadde"
  status: RATIFIED # DRAFT -> GATE_2_REVIEW -> RATIFIED
  scope:
    targetDirectories:
      - scripts/build-docs.py
      - scripts/audit_dynamic_zoom_engine.py
      - scripts/test-docs.sh
      - docs/site/
      - specs/
      - sdlc/
      - README.md
  hardFreeze:
    - "Zero curation or publishing of the remaining 6 uncurated local 2026/ session directories in TASK-005"
    - "Zero raw captures (*.png, *.jpg, *.mp4, Screenshot*) or private metadata in Git or public HTML"
    - "Preserve Vision 2500 4-theme Glass aesthetic (Liquid, Mica WCAG AA, Holo, Matrix), 1-Click Agent Context Packs, and all content telemetry without fabrication"
```

---

## 1. Whole-Screen UI/UX Diagnostic (`DSA Showcase` -> `Vision 2500 Social Engineering Blog`)

Inspection of compiled CSS ([`docs/site/style.css`](../docs/site/style.css#L750-L850), [`L2325-L2845`](../docs/site/style.css#L2325-L2845)) and zoom runtime ([`docs/site/app.js`](../docs/site/app.js#L1926-L2010)) exposed four structural reasons the page feels overly large, spread out, and fuss-heavy:

| Screen Zone | Current DSA-Inherited Flaw (Empirical) | Holistic Vision 2500 Social Blog Target |
|---|---|---|
| **1. Sticky HUD (`.header-glass`)** | `64px` height, `5` telemetry counters crowding top width, Web Audio defaulted `ON` (surprising click chimes on public web), Zoom Stepper stuck `[100%..200%]`. | Slim **`52px`** glass bar; move stats silently to subtle masthead counters; Audio **`OFF` by default** (opt-in toggle); Zoom **`75%–125%`** w/ clean `Wide Fit`; Keep `Broadcasts`, `Sessions`, `Search (⌘K)`, `Themes`, and `GitHub` collaborate. |
| **2. Above-the-Fold Hero & Filters** | `max-width: 1080px` w/ `54–72px` side margins wastes desktop width; `36px` hero padding + `~51px` (`3.2rem`) title + `1.2rem` subdeck + 4-row boxed toolbar (`20+` pills) + floating `.reading-controls-bar` consume `>520px` before post #1 starts! | Wide **`1240px`** stage (`24px–32px` margins); slim masthead (`~26px` H1 + 1-line subtitle + inline `🗺️ Architecture Map` toggle); **single compact Filter Bar** (`Year` + `Level` + compact `Family` `<select>` + `Density` + inline `Expand/Collapse All`) -> **~165px total height**! |
| **3. Collapsed Feed Cards (`Broadcasts` & `Sessions`)** | `20px 26px` padding + `7–8` wrapped badge pills above oversized titles (`1.75rem`) + `22px` indented buttons consume `~190px` per collapsed row and clutter scanning. | Sleek editorial post cards (`14px 18px` padding, `10px–14px` grid/feed gaps): concise **`2–3` crisp signal tags** (`Type · Year · Level · Family · Read Time`), clean `17px–18px` headline + `1–2` line excerpt, inline non-nested actions (`Cross-Link`, `Agent (.md)`, `Share Link`, `Suggest Edit`), expanding cleanly **multi-open by default** (`Focus Mode` opt-in). |
| **4. Expanded Post Body & Community Collab** | `16px` root + oversized `1.35rem` markdown headers, `24px` wrapper padding, forced single-post `Focus Mode` collapsing the Launch Broadcast when jumping to its Session, no built-in collaboration hook. | Refined **`15px` root / `14px` body (`line-height: 1.58`)** editorial prose, tighter `12px–16px` internals, compact metric tiles (`4`-up on desktop), free multi-open comparison across Broadcasts & Sessions, and a subtle **Collaborate Footer Strip** (`Suggest Edit / Discuss on GitHub` + `Copy Citation Link` + `Copy Agent Context (.md)`). |

---

## 2. Target Personas & Dual Consumers

| Persona | Core Need (`< 10s`) | Whole-Screen Outcome (`TASK-005`) |
|---|---|---|
| **Persona A: Visiting Engineer / Leader (Social Skimmer)** | Arrive from LinkedIn/X, immediately see both **Launch Broadcasts** and **Curated Sessions** near the top without scrolling past banner chrome or oversized tiles. | Slim masthead + 1-line filters take `< 25%` of a `1440×900` laptop screen; crisp `17px` headlines and `2–3` tags fit multiple posts directly on landing; Audio stays quiet unless toggled on. |
| **Persona B: Principal Architect (Comparer & Reader)** | Compare a Launch Broadcast directly against its Session diagrams, tables, and typed Python contract without fighting zoom limits or forced accordions. | Multi-open posts stay expanded together; **`Zoom −` (`75% / 85% / 90%`)** proportionally expands stage width so zooming out packs *more* tables/diagrams cleanly on screen instead of adding empty margins. |
| **Persona C: Collaborator & GenAI Agent** | Discuss/suggest improvements effortlessly on GitHub OR grab clean `.md` Agent Context packs cleanly. | Subtle **`Suggest Edit` / GitHub Discussion** pre-filled link inside posts alongside 1-click **`Copy Link`** & **`Agent Context (.md)`** (`manifest.json` & `#anchor` IDs unchanged). |

---

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")

Audit confirms **zero metrics or facts are removed** when decluttering collapsed card headers — secondary metadata moves harmoniously into compact text dividers or the expanded body:

| Signal / Field | Collapsed Row Surface (`Sleek 2–3 Badges`) | Expanded Card / Explorer / Filters | Status |
|---|---|---|---|
| **Year, Day & AWS Level (`Keynote` / `L100–L500`)** | Crisp inline meta chip (`2026 · L300 · Day-1`) + Filter bar pills | Full pill row + Filter sync | Preserved (`Must Have`) |
| **Architecture Family & Icon (`FAMILIES`)** | Family tag on header (`💰 Leadership & Value`) | Unified compact **`Family <select>`** dropdown on Filter Strip + 7-Card Matrix inside `#sec-overview-drawer` | Preserved (`Must Have`) |
| **Impact Label & Control Mode (`On-the-Loop`, Read Time)** | Subtle inline secondary tag (`⚙️ On-the-Loop · 2 min read`) | Full banner pills inside expanded post + Explorer filter | Preserved (`Must Have`) |
| **Empirical Telemetry Strip (`26,000+`, `1:40`, `93%`, `2B/day`)** | Compact 1-line proof teaser on Broadcast rows | Full `4`-column compact metrics strip inside expanded post | Preserved (`Must Have`) |
| **Cross-Links (`#announce-...` <-> `#session-...`) & Copy Actions** | Compact action strip (`Explore L300 →`, `Agent (.md)`, `Expand`) | Full LinkedIn, X, Deep Link, Agent Context (`.md`), and **Suggest Edit / Discuss** GitHub action | Upgraded (`Must Have`) |

---

## 4. Prioritized Requirements (`FR-1 .. FR-7`) & Vision 2500 Pillars

### Must Have (`P0`)

* **`FR-1` — Wide Blog Stage & Compact Holistic Proportions (`14–15px` Scale, `1240px` Container)**
  - Lower base typography & padding rhythm across `docs/site/style.css` (`--topbar-height: 52px`, `html { font-size: 15px }`, `.stage-wrapper { max-width: 1240px; gap: 18px }`, `.content-area { padding: 18px 28px 64px }`, compact `.command-deck-hero`, sleek card & markdown spacings) while ensuring mobile (`<= 768px`) wraps cleanly with `0` horizontal overflow.

* **`FR-2` — Slim Masthead + Single Consolidated Filter Strip (Above Both Feeds)**
  - Replace the 4-row boxed hero toolbar (`Year` + `Level` + `8`-pill `Family` grid + `Density`) and separate floating `.reading-controls-bar` with:
    - Slim Hero Masthead (Title ~`24–26px`, 1-line summary + inline counter badge, right-aligned **`🗺️ Overview & Diagrams`** toggle opening `<details id="sec-overview-drawer">`).
    - Compact Filter Strip (`#year-filter-bar`, `#level-filter-bar`, **`<select id="hero-family-select">`** for the 7 Families, `#density-mode-bar`, and inline compact `Expand All` / `Collapse All` triggers).

* **`FR-3` — Bi-Directional Down-Sizable Zoom Engine (`75% · 85% · 90% · 100% · 115% · 125%`)**
  - Refactor `initDynamicZoomEngine` (`applyZoom` & `calculateDynamicFit`) in `docs/site/app.js`:
    - Unlock zooming **down** below `100%` (`[0.75, 0.85, 0.90, 1.00, 1.15, 1.25]`), removing the `Math.max(1.0, zoomScale)` clamp and `200%` font blowout.
    - When `zoomScale < 1.0`, dynamically expand `.stage-wrapper` `maxWidth = min(100%, round(1240 / zoomScale)px)` so zooming down fills screen real estate horizontally instead of leaving tiny text in a narrow center column.
    - Recalibrate `Fit` button (`zoom-fit-btn`): expands content container cleanly to fill full available viewport width (`maxWidth: 100%` without inflating font sizes beyond `115%`, toggling smoothly back to `100%` standard reading width).

* **`FR-4` — Sleek Low-Fuss Post Cards (`1. Launch Broadcasts` & `2. Curated Sessions`)**
  - Reduce vertical card height and pill noise (`2–3` clean badges + subtle inline meta, `17px–18px` display headline, concise excerpt, subtle Vision 2500 glass accent border).
  - Preserve accessible sibling disclosure `<button aria-expanded aria-controls>` + progressive `hidden="until-found"` & `beforematch` Find-in-Page auto-reveal.

* **`FR-5` — Blog-First Interactions & Frictionless Collaboration (`Multi-Open`, `Quiet Audio`, `Suggest Edit`)**
  - Default `STATE.isFocusMode = false` so visitors can keep Launch Broadcasts open while inspecting linked Sessions (with an optional Focus pill if desired).
  - Default `STATE.audioEnabled = false` (`localStorage.getItem('reinvent_audio_enabled') === 'true'`), eliminating unsolicited click audio for external visitors while keeping the HUD sound toggle live.
  - Include lightweight **`💬 Suggest Edit`** links (pre-filled GitHub issue URL on `vadde/re-Invent/issues/new`) alongside **`🔗 Copy Link`** and **`🤖 Agent (.md)`** inside expanded posts.

* **`FR-6` — Transparent Quality Gate Synchronization (`Gate 16` & `test-docs.sh`)**
  - Evolve `scripts/audit_dynamic_zoom_engine.py` (`Gate 16`) cleanly to validate the new `[75, 85, 90, 100, 115, 125]` zoom ladder & blog stage tokens (rather than legacy `100%–200%` zoom bloat assertions).

### Should Have (`P1`)

* **`FR-7` — Multi-Theme Glass Poise (`Liquid`, `Mica WCAG AA`, `Holo`, `Matrix`) & Sub-12% Mobile HUD**
  - Ensure slim sticky HUD stays compact across both desktop (`52px`) and mobile (`<= 768px`), with crisp contrast across all 4 glass materials and `@media (prefers-reduced-motion: reduce)`.

---

## 5. Explicit Non-Goals & Hard Freezes
1. Zero curation of the 6 uncurated local `2026/` session folders inside `TASK-005`.
2. Zero external network collaboration widgets (comments DB, OAuth overlays, trackers); collaboration routes cleanly via GitHub links (`issues/new` / `CONTRIBUTING.md`).
3. Zero synthetic metrics or loss of curated empirical bounds / Python reference baselines.

---

## 6. Risks & Guardrails
| Risk | Mitigation (`SPEC-006`) |
|---|---|
| `Gate 16` (`audit_dynamic_zoom_engine.py`) asserts old `clamp(54px, 4vw, 72px)` gutter and `[100..200]` zoom math | Explicitly update `Gate 16` in `SPEC-006` alongside `style.css` & `app.js` changes (`zero` bypassed assertions). |
| Changing `#hero-family-filter-bar` buttons -> compact `#hero-family-select` could desync `#sec-families` cards & Explorer | Synchronize `#hero-family-select`, `.family-radar-card`, and `#sift-input-type` cleanly through `window.reinventSetFamilyFilter`. |
| Changing default `STATE.audioEnabled` or CSS `zoom < 1.0` shifts layout anchors | Re-verify zoom anchor stability (`captureViewportLandmark`) and Playwright overflow across `[0.75, 0.90, 1.0, 1.25]` + `390px` mobile. |

---

## 7. Gate 2 Review & Approval Checklist
- [ ] `@vadde` reviews & approves the Holistic Screen Correlation Table, `75%–125%` zoom redesign, sleek Filter Strip, Blog-First Interactions (`Multi-open`, `Audio OFF`, `Suggest Edit`), and Gate 16 update plan.
- [ ] Approval unlocks **Gate 3 (`SPEC-006`)** technical specification & implementation matrix.
