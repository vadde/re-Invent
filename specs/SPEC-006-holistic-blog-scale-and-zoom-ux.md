# SPEC-006: Holistic Vision 2500 Social Blog Scale, Tight Rhythm & Down-Sizable Zoom UX

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-006
  parentPRD: PRD-004
  parentManifest: TASK-005
  evolvesSpec: SPEC-005
  owner: "@vadde"
  status: RATIFIED # Gate 3 approved by @vadde -> Verified for Gate 4 PR review
  branch: feat/holistic-blog-scale-and-zoom-ux
```

---

## 1. Executive Summary & Architectural Reconciliation (`SPEC-005` -> `SPEC-006`)

`SPEC-006` transforms the single-stage layout from DSA showcase proportions into a crisp, high-density **Vision 2500 Social & Engineering Blog**:
1. Replaces upward-only CSS magnification (`100%–200%` at `1080px` width) with a natural wide stage (`1240px`) and **down-sizable zoom (`75% · 85% · 90% · 100% · 115% · 125%`)** where zooming down expands stage `maxWidth` proportionally (`round(1240 / zoomScale)`) rather than leaving small text stranded in empty side margins.
2. Replaces oversized Hero/Toolbar/Post dimensions (`~51px` headline, `36px` paddings, `4`-row filter cluster, separate `.reading-controls-bar`, `7–8` header badges per post) with a **`52px` slim glass HUD**, a **single compact masthead + filter strip** (`Year` pills + `Level` pills + `Family` `<select>` + `Density` pills + inline expand controls + overview drawer trigger), and sleek **`14px–15px` editorial post cards**.
3. Evolves default UX from DSA drill mechanics to public blog ergonomics: **multi-open posts by default** (`isFocusMode = false`), **quiet Audio by default** (`audioEnabled = false` opt-in), and lightweight **`Suggest Edit`** GitHub collaboration links alongside Copy Link and `Agent Context (.md)`.

### Omni-Graph & Modern Web Guidance Compliance Audit
* **Omni-Graph AST Trace (`736` nodes converged)**: Located `applyZoom` (`app.js:1926`), `calculateDynamicFit` (`app.js:1812`), `initFeedFilters` (`app.js:830`), `.stage-wrapper` (`style.css:761`), `.command-deck-hero` (`style.css:773`), and `Gate 16` (`audit_dynamic_zoom_engine.py:51-144`).
* **Modern Web Guidance Patterns Applied**:
  - `respect-os-text-scale`: omit fixed root `html { font-size: 16px }` override and emit `<meta name="text-scale" content="scale">` inside `<head>` so OS accessibility font scaling cascades cleanly via `rem`/`em`.
  - `typography`: use `rem` and unitless line-heights (`1.56`), cap editorial reading prose with `max-width: 68ch`, apply `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs/teasers, and avoid fixed `height` on text-bearing controls.
  - `form-factor-adaptation`: keep desktop filter/header targets compact via `min-block-size: 28px`, while scaling touch targets up to `44px` inside `@media (pointer: coarse)` and allowing toolbar flex-wrap cleanly down to `<= 390px`.

---

## 2. Scale & Spacing Comparison (`Before` -> `After`)

| Design Token / Surface | Current DSA Value | New Social Blog Value (`SPEC-006`) | Real Estate / Legibility Gain |
|---|---|---|---|
| **Sticky HUD (`.header-glass`)** | `height: 64px`, `5` status counters | `min-height: 52px`, slim status pill inside Masthead | Frees horizontal bar space; mobile single/tight wrap under `12%` vh |
| **Container & Gutters** | `max-width: 1080px`, `padding: 28px clamp(54px, 4vw, 72px)`, `gap: 32px` | `max-width: 1240px`, `padding: 16px 28px 60px`, `gap: 16px` | Uses wide monitor real estate cleanly; removes `360px+` dead side void |
| **Root & Prose Type** | Fixed `html { font-size: 16px }`, body `1.6`, `.md-h2 1.35rem` | Unlocked `html` + `<meta name="text-scale" content="scale">`, `body 0.92rem` (`~14.7px`), `.md-h2 1.08rem` | Honors OS font scaling while compacting dense technical content naturally |
| **Hero Masthead & Filters** | `padding: 36px 32px`, `clamp(2rem, 5vw, 3.2rem)` (`~51px`), `4`-row toolbar + `.reading-controls-bar` | `padding: 14px 18px`, `clamp(1.22rem, 1.8vw, 1.55rem)` (`~24px`), **1 compact filter strip** (`Family` dropdown + inline actions) | Cuts above-the-fold chrome from `>520px` down to `~165px`: posts visible immediately |
| **Collapsed Post Card** | `padding: 20px 26px`, `7–8` header badges, `~190px` tall | `padding: 12px 16px`, **`2–3` crisp signal tags**, `1.04rem` headline, 1-line teaser, inline quick links (`~94px` tall) | `2x` vertical density without dropping telemetry from expanded cards |
| **Zoom Engine** | `[100%..200%]` upward magnification, `Math.max(1.0, z)` | **`[75%, 85%, 90%, 100%, 115%, 125%]`**, `zoom < 1.0` widens `maxWidth = round(1240 / z)`, `Fit` toggles wide container cleanly | Lets users zoom down comfortably while keeping content full-width |

---

## 3. Exact File-by-File Implementation Matrix

| Target File | Exact Change Specification | Preserved Invariants & Gates |
|---|---|---|
| **`scripts/build-docs.py`** | 1. Add `<meta name="text-scale" content="scale">` inside `<head>`.<br>2. Condense `.header-glass`: remove `#header-telemetry` cluster (`5` bloated pills); keep brand link, `#hud-jump-broadcasts`, `#hud-jump-sessions`, Search (`⌘K`), Themes (`Liquid | Mica | Holo | Matrix`), Zoom Stepper (`75%..125%`), Audio Toggle (`🔇` muted default title), and GitHub repo/discussions link.<br>3. Redesign `#sec-hero` into slim editorial Masthead + Single Consolidated Filter Strip: concise headline + single-line summary w/ `#masthead-summary-pill` + compact **`🗺️ Overview & Map`** jump/toggle button, followed by compact `.deck-toolbar-cluster` holding `Year` pills (`#year-filter-bar`), `Level` pills (`#level-filter-bar`), `<select id="hero-family-select" class="compact-select" aria-label="Architecture Family">` (`All 7 Families` + `7` options), `Density` pills (`#density-mode-bar`), and inline `Expand All` (`#btn-expand-all`) / `Collapse All` (`#btn-collapse-all`) + optional `Focus` (`#btn-focus-mode`) buttons. Retire standalone `.reading-controls-bar` wrapper.<br>4. Declutter `_render_announcements_section()` and `_render_sessions_section()` collapsed headers cleanly: max `3` crisp badges (`Year · Level` tag, `{icon} Family`, concise `Impact / Read Time` meta text), clean `1.04rem` title + 1-line excerpt, non-nested `.post-row-quick-actions` (`Cross-Link`, quick `Agent (.md)`, `Suggest Edit` GitHub issue link w/ encoded title), plus clean bottom collab footer (`Suggest Improvement`, `Copy Link`, `Agent Context (.md)`) inside expanded bodies. | Preserves `#year-filter-bar`, `#level-filter-bar`, `#density-mode-bar`, `#sec-overview-drawer`, `#sec-announcements`, `#all-pattern-chapters`, `#portal-copy-payloads`, `#portal-explorer-data`, bidirectional `#announce-*` <-> `#session-*` anchors, and all Gates `1–15, 17–18`. |
| **`docs/site/style.css`** | 1. Update `:root` (`--topbar-height: 52px; --stage-max-width: 1240px;`) and remove fixed `html { font-size: 16px; }` (`respect-os-text-scale`). Set `body { font-size: 0.92rem; line-height: 1.56; }`, `text-wrap: balance` on headings (`.hero-headline`, `.broadcast-title`, `.chapter-title`, `.md-h2`, `.md-h3`), `text-wrap: pretty` + `max-width: 68ch` on prose paragraphs.<br>2. Tighten layout spacing (`content-area` `16px 28px 60px`, `.stage-wrapper` `gap: 16px`), slim `.command-deck-hero`, compact `.compact-select` styled cleanly to match glass themes, compact pill sizing (`min-block-size: 28px` desktop, `44px` inside `@media (pointer: coarse)`), sleek `12px 16px` post cards, trimmed metrics strip (`minmax(150px, 1fr)`), tight `.md-h2`/`.md-h3`/`.theory-body-wrapper`/`.md-details-body`/`.dna-skeleton-box` proportions, and crisp `.post-collab-bar` styling.<br>3. Remove dead leftover `.nav-tree-group` CSS rule (`line 1567`); refine responsive rules (`<= 1024px`, `<= 768px`, `<= 640px`) and WCAG AA Mica/Holo/Matrix contrast. | Preserves `overflow-x: clip`, `scroll-padding-top`, `scroll-margin-top`, `min-width` on `.table-wrapper`, `#all-pattern-chapters`, `.hud-zoom-stepper`, `.zoom-*`, `.md-details`, `.dna-label-*`, and `[hidden="until-found"]` compatibility. |
| **`docs/site/app.js`** | 1. Set blog-first defaults in `STATE`: `audioEnabled: localStorage.getItem('reinvent_audio_enabled') === 'true'` (`OFF` default, sync `#audio-toggle-btn` icon -> `🔇` when off) and `isFocusMode: false` by default (`btn-focus-mode` starts inactive unless toggled).<br>2. Synchronize `<select id="hero-family-select">` cleanly inside `initFeedFilters()` alongside `#sift-input-type` and `.family-radar-card`, updating `#hud-broadcasts-count`, `#hud-sessions-count`, `#masthead-summary-pill`, and empty-filter messaging cleanly.<br>3. Rewrite `initDynamicZoomEngine()` (`BASE_STAGE_WIDTH = 1240`, `BLOG_ZOOM_STEPS = [75, 85, 90, 100, 115, 125]`):<br>   - Allow zooming cleanly down (`75%`, `85%`, `90%`) and up (`115%`, `125%`); mobile stays `100%`.<br>   - When `zoomScale < 1.0`, set `stageWrapper.style.maxWidth = min(100%, round(BASE_STAGE_WIDTH / zoomScale)px)` so zooming down fills screen real estate cleanly.<br>   - `Fit` button toggles **Wide Canvas Fit** (`stageWrapper.style.maxWidth = '100%'` at crisp readable `100%` text unless user explicitly zooms, toggling back cleanly to `1240px`). | Preserves `initDynamicZoomEngine`, `calculateDynamicFit`, `captureViewportLandmark`, `focalAnchor`, `reinventDynamicZoom`, `reinvent_content_zoom`, `reinvent_content_fit`, `initCopySystem`, `initYearAndDensityControls`, `initFeedFilters`, `setPostExpanded`, and `renderMathInElement`. |
| **`scripts/audit_dynamic_zoom_engine.py` & `scripts/test-docs.sh`** | 1. Update `Gate 16` (`audit_dynamic_zoom_engine.py`): verify `--stage-max-width` + `.content-area` compact editorial gutters instead of retired `clamp(54px, 4vw, 72px)` oversized gutter; validate `BLOG_ZOOM_STEPS = [75, 85, 90, 100, 115, 125]` + proportional stage width math `round(1240 / z)` across `2560`, `1920`, `1728`, `1440`, and mobile `390 -> [100]`.<br>2. Confirm `Gate 6` (`test-docs.sh`) checks `#hero-family-select` or unified controls cleanly alongside existing `#hud-jump-broadcasts`, `#hud-jump-sessions`, `#sec-overview-drawer`, `#floating-back-to-top`. | Zero bypassed assertions: every Gate validates exact real editorial invariants deterministically. |

---

## 4. Rollback & Verification Plan (`Gate 4 Exit Criteria`)
1. Clean-worktree `make ci` + `git diff --exit-code -- docs/site/` + `ruff check` + `compileall` (`0` errors, `18/18` Gates).
2. Headless **Playwright MCP** audit (`desktop 1440×900` & `mobile 390×844` across all `4` themes):
   - Measure Masthead + Filter Strip height (`< 230px` on `1440px` desktop) & verify Broadcast + Session collapsed rows sit cleanly above the fold (`y < 750px`).
   - Test `Zoom −` down (`100% -> 90% -> 85% -> 75%`), `Zoom +` (`125%`), and `Wide Fit` toggle (`stageWrapper maxWidth -> 100%` at `100%` text scale).
   - Verify Audio defaults `OFF`, multi-open Broadcast + Session simultaneous expansion works without collapsing each other, `#hero-family-select` filters both feeds cleanly, `Suggest Edit` link points cleanly to GitHub Issues, and `0` horizontal overflow / `0` console errors across `liquid`, `mica`, `holo`, `matrix`.

---

## 5. Gate 3 Approval Checklist
- [ ] `@vadde` approves `SPEC-006` typography/gap compression table, `75%–125%` down-sizable zoom & proportional width math, compact filter strip (`#hero-family-select`), multi-open/quiet-audio defaults, and Gate 16 update.
- [ ] Unlocks implementation & clean-worktree CI + Playwright audit (`Gate 4`).
