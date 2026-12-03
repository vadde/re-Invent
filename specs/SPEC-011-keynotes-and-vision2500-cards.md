# Technical Specification (`SPEC-011`) — Vision 2500 Keynote & Announcement Studio

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-011
  parentPRD: PRD-009
  parentManifest: TASK-010
  owner: "@vadde"
  status: EXECUTING
```

---

## 1. Data & Frontmatter Extension (`build-docs.py`)

Extend `parse_frontmatter` / `_load_dispatch_catalog` (`build_keynotes_catalog` for `<YEAR>/keynotes/`, `build_announcements_catalog` for `<YEAR>/announcements/`, plus `ignored_dirs = {"announcements", "keynotes", "_internal"}` in `build_sessions_catalog`) cleanly without adding external YAML dependencies:
- **Structured Keynote Fields**:
  - **Collapsible Glass Pillar Chambers (`_render_pillar_stage_shell`)**: Render `#sec-keynotes`, `#sec-announcements`, and `#all-pattern-chapters` inside native `<details open class="pillar-stage-drawer">` elements (strictly avoiding heading elements inside `<summary>` per `accordion` guidance) using progressive `::details-content` + `interpolate-size: allow-keywords` height transitions, accented glass headers (`STAGE 01..03`), inline Topic shortcut pills, scoped batch expand/collapse controls, and `🎯 Focus Section` solo toggles (`initPillarStageDrawers()`).
  - **PolyTuring-Inspired Artifact & Code Viewer (`<dialog id="artifact-viewer-modal">`)**: Pre-compile `agent_context`, launch rules, and executive briefs into safe sanitized HTML (`#portal-preview-htmls`) alongside raw `.md` payloads (`#portal-copy-payloads`). Integrate CDN `highlight.min.js` (`11.10.0`, graceful offline fallback) and port PolyTuring's line-safe token balancer (`splitHighlightedIntoSafeLines`) + gutter hover sync (`.code-line-numbers`), segmented **`📖 Preview` | `💻 Code / Raw`** switcher, Python `.py` baseline inspection (`👁 Open Viewer`), wrap toggle, and `Cmd+F` Find bar across dark glass and light `[data-theme="mica"]` `.hljs-*` palettes.
  - **Anchored Native Share Popover (`_render_share_popover` / `initSharePopovers`)**: Render a button-revealing-a-button-group `[popover="auto"]` triggered by `popovertarget` (omitting `aria-haspopup`/`role="menu"` per `viewport-aware-dropdowns`), anchored natively via `@supports (position-area: block-end)` with `position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline` and fixed-coordinate fallback for browsers without CSS anchor positioning.
  - `avatar`: relative SVG portrait path (e.g. `./assets/speakers/matt-garman.svg`).
  - `tagline`: short futuristic subtitle for the Keynote Stage aperture.
  - `pillars`: comma-separated or list domain tags (`Models, Agent Safety, Data & DuckDB, Silicon, Workspace`).
  - `launches_json`: YAML literal `|` JSON block inside Markdown frontmatter defining structured interactive items (`{ id, pillar, title, status, metric, front, mechanism, solves, rule }`) for `Flip Holo-Cards` + `Scoped Copy Rules`!
  - `simulator_json`: YAML literal `|` JSON block defining strictly grounded interactive comparison tabs (`{ kind, heading, caption, items: [...] }`) rendered by `app.js`.
  - `cross_links`: list of `"target-id | Label"` links connecting related Keynotes and Session Workbenches (`href="#..."`, validated by `Gate 15`).
- **Explorer, HUD Switcher & Filter Integration**:
  - Emit `"total_keynotes"` & `"keynotes"` inside `manifest.json` alongside `"announcements"` and `"sessions"`, and tri-count labels (`_format_tri_counts` / `formatTriCounts`) across Hero Masthead, `#hud-jump-nav`, Family Radar, Depth Guide, and Mermaid SSR/Client synthesis.
  - Drive `#hud-jump-nav` (`#hud-view-all`, `#hud-jump-keynotes`, `#hud-jump-broadcasts`, `#hud-jump-sessions`) via `initStageWorkspaceSwitcher()` setting `document.body.dataset.stageView` (`all | keynotes | broadcasts | sessions`), with automatic recovery to `'all'` on deep-links (`navigateToTarget`) or conflicting depth clicks.
  - **Organic Two-Way URL State Router (`syncRouteToURL` / `applyRouteFromURL`)**: Sync `window.location.search` (`?view=keynotes|broadcasts|sessions`, active filters `year`, `level`, `family`, `control`, plus active Spotlight `&pillar=...` & `&q=...`) paired with `window.location.hash` (`#announce-...` for Keynotes/Broadcasts, `#session-...` for Sessions, `#topic-...` for sub-modules) via static-safe `history.pushState`/`replaceState` and `popstate`/`hashchange` listeners so browser Refresh, Back/Forward, and shared links restore exact Spotlight overlays and expanded workbenches.
  - Wire `.constellation-pill` shortcuts (`[data-constellation-jump]`) directly into `openKeynoteSpotlight(cardEl, { pillar })` via `window.reinventApplyLaunchDeckFilter`.
  - Keep Keynote `.keynote-card` attributes (`data-year`, `data-level="L000"`, `data-family`, `data-control-mode`) aligned with Hero Filters and Overview Explorer (`#sec-overview-drawer`), and keep `re:Invent` chrome free of vendor prefixes for multi-lab compatibility.

---

## 2. Semantic HTML & Modern Web Guidance Compliance

Follow retrieved `modern-web-guidance` patterns strictly:
1. **`card` + `size-aware-styling`**:
   - `#keynote-stage-grid` uses responsive CSS grid (`grid-template-columns: repeat(auto-fit, minmax(330px, 1fr))`) and `.keynote-stage-card` + `.holo-launch-tile` establish `container-type: inline-size`.
   - Use `<article>` card roots, `<img>` speaker portrait element (`width="72" height="72"`, explicit `alt`) paired with `:has(> .keynote-portrait-wrap)` adaptive layouts — never empty reserved media columns on brief cards without avatars.
   - Use native `<button>` controls inside cards (`type="button"`, descriptive `aria-pressed` / `aria-expanded`, zero nested interactive click traps).
2. **`natural-interactions`**:
   - Pointer-tracked specular highlight (`--mx`, `--my`) using composite-safe radial gradients and `linear()` spring curve with `ease-out` progressive fallback, plus `@media (prefers-reduced-motion: reduce)` animation suppression and high-contrast `:focus-visible` outlines (`outline: 2px solid var(--accent-cyan); outline-offset: 2px;`).
3. **`scoped-component-transitions`**:
   - `runScopedTransition(scopeEl, updateFn)` feature-detecting `'startViewTransition' in Element.prototype`, applying `view-transition-name` safely within isolated tile grid scopes (`transition.ready.catch(() => {})`) with instant fallback on Safari/Firefox.
4. **Top-Layer Frosted Keynote Spotlight Overlay (`<dialog id="keynote-spotlight-modal">`)**:
   - Instead of inflating `#keynote-stage-grid` inline (`grid-column: 1 / -1`), clicking any Keynote Stage card (or Keynote deep-link / `Cmd+K` match) opens `<dialog id="keynote-spotlight-modal" closedby="any">` via `.showModal()` over a blurred `::backdrop` (`backdrop-filter: blur(18px)`) preserving the underlying Home Feed scroll position.
   - Adopts the clicked `.keynote-overlay-source` DOM panel cleanly (zero ID duplication, preserving flipped tile states and rendered Mermaid SVGs), exposes a sticky switcher strip across `CEO Matt Garman` / `Data & AI Swami` / `Developer Marc Brooker`, contains scroll via `overscroll-behavior: contain`, supports `closedby="any"` + pointer-coordinate fallback, and stacks `#theater-modal` natively above it if diagram fullscreen is opened.

---

## 3. SVG Executive Portraits (`docs/site/assets/speakers/`)

Create bespoke layered vector SVG portraits (`viewBox="0 0 180 180"`, `<5 KB` each):
- `matt-garman.svg`: Cool Cyan/Indigo holographic diamond frame + orbital telemetry rings + executive sculpted bust silhouette + `CEO · AWS` micro-glyphs.
- `swami-sivasubramanian.svg`: Warm Gold/Cyan neural knowledge-graph halo + glasses & beard executive silhouette + `VP · AI & DATA` micro-glyphs.
- `marc-brooker.svg`: Emerald/Cyan lambda & formal-verification lattice halo + glasses silhouette + distributed systems waveform (`λ · C2`).

---

## 4. Verification Matrix

1. `make docs-build && make ci`: **18/18 Gates**, `ruff`, `security-check.sh` (0 raster leaks), Unicode box alignment, Gate 15 anchor integrity (`100%` cross-links valid), Gate 17 copy payload check, Gate 18 zero-scaffold check.
2. **Playwright Headless Audit (`1440×900` & `390×844`, `liquid/mica/holo/matrix`)**:
   - Expand Keynote card -> verify `grid-column: 1 / -1` expansion, click Domain Pillar filter pills -> verify card filtering count update, flip Holo-Launch Tile -> verify Back `mechanism`/`solves` visibility & `aria-pressed`, test Grounded Proof Simulator tabs -> verify live delta update, test Overview `L000 Keynotes` filter -> verify `3` Keynotes stay visible and `0` horizontal overflow (`scrollWidth <= innerWidth`) + `0` console errors across all `4` themes!
   - Inspect real screenshots visually using `read_file` on temporary `/tmp/*.png` (never stored in repo!).
