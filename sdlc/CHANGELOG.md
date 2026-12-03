# 📜 Changelog

All notable architectural, governance, and portal changes in `vadde/re-Invent` are
recorded here alongside their Control-Plane Task Manifest and Pull Request.

---

## [0.13.0] — 2026-12-03 (`TASK-012` — LinkedIn & Social OpenGraph Link Preview Card `1200x630`)
### Added
- **Vision 2500 Social Storefront Banner (`docs/site/assets/preview.svg` + `docs/site/assets/preview.png`)**: Authored `1200x630` vector & raster OpenGraph card mirroring Stage 01 (`3` Keynote cards with **Matt Garman**, **Dr. Swami Sivasubramanian**, and **Dr. Marc Brooker** SVG portraits + KPI cards), Stage 02 (`4` Launch Broadcasts including **Matthias Patzak**), and Stage 03 (`Curated Sessions` + `vadde.github.io/re-Invent`).
- **Full OpenGraph + Twitter Card `<head>` Integration (`scripts/build-docs.py`)**: Added `prefix="og: https://ogp.me/ns#"`, canonical URL, `og:type`, `og:url`, `og:title`, `og:description`, `og:image:secure_url` (`?v=20261203`, `1200x630`, `image/png`), and `twitter:card=summary_large_image`.
- **Tight Single-Path Security Exemption & Gate Verification**: Allowlisted strictly `docs/site/assets/preview.png` across `.gitignore`, `scripts/security-check.sh` (with strict `1200x630` PNG validation), `scripts/pre-commit.sh`, and `.agents/rules/04-security-sanitization-mandate.md` while keeping all other `*.png`, `Screenshot*`, and `_internal/` permanently blocked; extended `scripts/test-docs.sh` Gate 1 to verify OG metadata and PNG dimensions.
### Reconciled
- Reconciled `TASK-011` (`PR #16` merged at `b95a22e`) -> `DEPLOYED` on `sdlc/status-board.md`.

## [0.12.0] — 2026-12-03 (`TASK-011` — Curate *A Leader's Guide to Master AI-Native Software Development* / `SNR307` Capstone Session)
### Added
- Curated 4th and final `2026` flagship Launch Broadcast + Session Workbench Capstone (`SNR307` — **Matthias Patzak** & **Laura Tacho**, `L300`, `Modernization & DevEx`, backed by `PRD-010` and `SPEC-012`):
  - **Launch Broadcast #04 (`04_ai_native_software_development.md`)**: `#announce-2026-ai-native-software-development` exposing the `"25.5x code vs 1.3x releases"` AI Speed Trap, Faros AI Engineering Report 2026 queue regressions (`+72%` avg PR size, `+50%` files/PR, `+50%` incidents/PR, `+125` extra monthly incidents), `+441%` PR review latency, `+337%` lead time, AWS `158`-leader `"9% building / 91% planning & coordinating"` constraint, and Matthias’s Bavaria glider cockpit analogy (`1 km` winch -> `400 m` altitude).
  - **Visual-First Session Workbench (`README.md`)**: `#session-2026-ai-native-software-development` featuring Tony Xu (*DoorDash*), Marty Cagan (*SVPG*), Nathan Harvey (*Google DORA -> AWS*), and W. Edwards Deming citations; phase progression diagram (*Pre-AI -> AI Adoption -> AI-Native [Operating Target]*); 3-lane causal bottleneck diagram + attribution table separating **Local Dev Win** from **Batch Bloat** and **Downstream System Tax**; EM Efficiency (`6`, incl. `Innovation rate`) -> CTO/CPO/CFO Business Impact (`6`, incl. `Lead time` & `Return on Investment`) translator diagram; `Impact x Probability` `quadrantChart`; and `$$KaTeX$$` Expected Value + Little's Law invariants.
  - **Modular Deep Dive (`deep_dive_value_stream_and_delivery_gates.md`)**: Dual-Track AI Innovation Loop (`flowchart TD`: *Track 1: Building Right Things* ahead of *Track 2*), Barry O'Reilly Hypothesis formula, `91%` upstream bureaucracy reset (daily deploys, dev design ownership), Q2 agentic review incident failure analysis, and mandatory Review + Feature Flag + Canary + Shadow Traffic blast-radius gates.
  - **Executable Python `3.12+` Gate (`value_stream_bottleneck_gate.py`)**: Amdahl organizational value-stream throughput simulator, Barry O'Reilly hypothesis validator, mandatory review/blast-radius guardrail checks, and dual-audience metric translator (`assert exit code 0`).

## [0.11.0] — 2026-12-02 (`TASK-010` — Vision 2500 Separated Keynotes Observatory, Top-Layer Spotlight Overlay, HUD Workspace Switcher & Multi-Lab `re:Invent` Branding)
### Added
- Separated Keynotes cleanly into `2026/keynotes/` (`k1_ceo_keynote_matt_garman.md` w/ `19` launches, `k2_data_and_ai_keynote_swami.md` w/ `10` data/agent shifts, `k3_developer_keynote_marc_brooker.md` w/ `13` engineering blueprints, `9` trade-offs & playbook) compiled via `build_keynotes_catalog` while isolating `2026/keynotes/_internal/` captures and keeping `2026/announcements/` purely for paired Launch Broadcasts.
- Created bespoke **Vision 2500 Vector Holographic Speaker Portraits** (`docs/site/assets/speakers/matt-garman.svg`, `swami-sivasubramanian.svg`, `marc-brooker.svg`) passing `security-check.sh` with zero tracked binary raster leaks.
- Built **Vision 2500 Keynote Observatory & Top-Layer Spotlight Overlay** (`scripts/build-docs.py`, `docs/site/style.css`, `docs/site/app.js`):
  - Top HUD Workspace Switcher (`🌌 All | 🎙️ Keynotes | 📣 Broadcasts | 🏛️ Sessions`) driving `body[data-stage-view]` lens isolation, live badge counters, and `All`-mode ScrollSpy sync across desktop & mobile.
  - **Organic URL State Router (`syncRouteToURL` / `applyRouteFromURL`)** + **`Cmd+K` Keynote Indexing**: Live browser URL updates for workspace views (`?view=keynotes|broadcasts|sessions`), active filters, Spotlight Keynote hash + pillar (`?pillar=...#announce-...`), and expanded Broadcast/Session cards with `popstate`/`hashchange` Back/Forward & refresh restoration.
  - **Collapsible Isomorphic Glass Pillar Chambers (`_render_pillar_stage_shell` / `initPillarStageDrawers`)**: Upgraded `1. Keynotes & Vision Theater`, `2. Launch Broadcasts`, and `3. Curated Sessions` into frosted glass `<details open class="pillar-stage-drawer">` accordions with `::details-content` intrinsic slide transitions, accented stage headers (`STAGE 01..03`), compact 1-line Topic jump pills on Keynotes, scoped `Expand/Collapse` ribbons on Broadcasts/Sessions, and `🎯 Focus Section` solo toggles.
  - **Unified Dual-Consumer Export Capsule & PolyTuring-Inspired Artifact Viewer**: Replaced `Copy LinkedIn Post`, `Copy X Post`, and raw `Copy Deep Link` clutter with **`🤖 AI Rules` + `👁 Preview`** and an anchored **`🔗 Share ▾` Popover** (**Copy Live Route**, **Copy/Preview Platform-Neutral Executive Brief (.md)**, and capability-gated native OS **`navigator.share`** with clipboard fallback). Built `<dialog id="artifact-viewer-modal" closedby="any">` featuring segmented `Preview` | `Code / Raw` switching, `highlight.js` language highlighting (`Python`/`Markdown`/`YAML`/`JSON`/`Bash`/`SQL` w/ Dark Glass & Light Mica tokens), PolyTuring's `splitHighlightedIntoSafeLines` row-locked CSS Grid line numbers, soft-wrap toggle, and `Cmd+F` Find-in-File across Keynote rules, launch tiles, briefs, and `.py` session baselines.
  - Container-query (`@container`) `3`-column Keynote Stage bento cards opening the frosted **Top-Layer Spotlight Overlay** (`closedby="any"` + pointer coordinate fallback, preserved Home scroll position, and live Keynote tab switching).
  - Feature-detected **Scoped View Transitions** (`element.startViewTransition`) filtering **Holo Launch Flashcards** by domain pillar + search query, paired with accessible **Front <-> Architecture Mechanism Flip** cards & **Empirical Grounded Proof Simulators** (`Ergo Turbo 2,200 tok/s`, `BBVA 54%->97%`, `DuckDB 3B rows/2s`, `Strands 94,000 trials 245k->77k tok`, `Project C2 ~800 OSS bugs`).
### Changed
- Standardized vendor-neutral **`re:Invent`** chrome across favicon (`re:`), header logo (`🌌 re:Invent`), Hero Masthead (`re:Invent Architecture Feed`), and Family headers (reserving vendor labels strictly for actual session/keynote content so AWS, Google, Anthropic, and OpenAI decks coexist natively).
- Renamed compact **`Agent (.md)`** / **`Copy Agent Context (.md)`** labels to self-explanatory **`🤖 AI Rules`** / **`🤖 Copy AI Rules (.md)`** across Keynotes, Broadcasts, and Sessions with explanatory tooltips for Kiro, Cursor, Claude Code, and `AGENTS.md`.
### Fixed
- Eliminated KaTeX `$1 / $3` currency math collision by converting explicit inline LaTeX in `inline_formatting()` to `\(...\)` delimiters alongside `$$...$$`, and high-contrast light-mode close controls on `[data-theme="mica"]`.

## [0.10.0] — 2026-12-02 (`TASK-009` — Dynamic & Filter-Reactive Architecture Overview, Explorer, 7 Families & Level Guide)
### Added
- Dynamic SSR portfolio synthesis (`_build_ssr_synthesis_mermaid`, `_short_mermaid_label`) and live client-side Mermaid re-synthesis (`buildDynamicSynthesisMermaid` in `docs/site/app.js`) inside `#sec-overview-drawer`, adapting `#mermaid-diagram-master-flowchart`, header title, and slice caption in real time as `Year × Level × Family × Control Mode` filters change.
- Conference Year filter (`#sift-input-year`), Reset controls (`#hero-reset-filters-btn`, `#sift-reset-btn`), live summary badge (`#overview-active-slice-pill`), and interactive multi-match jump shelf (`#sift-match-list`) with clean empty-slice handling inside `#sec-sift`.
- Live `Sessions · Briefs` column (`[data-level-match-count]`) and click/keyboard filter rows (`tr[data-level-row]`) inside the **Practitioner Session Depth Guide** (`#sec-triage`), plus `0`-match domain dimming (`.is-empty-domain`) and dual counts on **7 Cloud Families** cards (`#sec-families`).
### Changed
- Unified two-way state synchronization across the Hero Filter Bar, Explorer dropdowns, 7 Cloud Families Radar, Dynamic Synthesis Flowchart, Depth Guide rows, and Main Feeds (`broadcast-card` + `pattern-chapter` tagged with `data-control-mode`), backed by `PRD-008` and `SPEC-010`.

## [0.9.0] — 2026-12-02 (`TASK-008` — *Predicting and Proving AI Value* Broadcast, Visual Workbench & FinOps Simulator)
### Added
- Curated third `2026` Broadcast & Workbench pair (`#announce-2026-predicting-and-proving-ai-value` <-> `#session-2026-predicting-and-proving-ai-value`, `level: L300`, `Leadership & Value`, `PRD-007`, `SPEC-009`) grounded in Lindsey Drake (*CFO & VP Finance, Applied AI Solutions, AWS*) & Chris Hennesey (*Executive in Residence, AWS*), Colleen Aubrey, and the *Reimagine Report* (`150 + ~25`): *Mount Stupid* Dunning-Kruger cold open, `3`-stage `"$40/seat"` cost trap, Above/Below Waterline Iceberg, `1.00× -> 0.48× -> 0.36× -> 0.27×` stacked cost `xychart-beta`, Mortgage `$0.10/tx` (`10d -> 4d`, `92%` validated), Cape Cod lifeguard guardrails, Amazon Work Center (`+34% / +35% / -38%`), Payments Accounting (`14K -> 200K hrs`, `95%` pre-close, `93%` CSAT), and Monthly Finance Review (`2d -> 15m`), paired with modular deep dive (`deep_dive_cost_levers_and_investment_matrix.md`) covering all `16` levers & Quarterly Investment Matrix + Python simulator (`ai_unit_economics_and_matrix_gate.py`).

## [0.8.0] — 2026-12-02 (`TASK-007` — SNR315 *Modernizing Systems for AI, with AI* & Modular Short Micro-Prompts)
### Added
- Curated second `2026` Broadcast & Workbench pair (`#announce-2026-modernizing-for-ai-with-ai` <-> `#session-2026-modernizing-systems-for-ai`, `level: L300` pill, `PRD-006`, `SPEC-008`) grounded strictly in Sree Ratnasinghe & Matthias Patzak's SNR315 session (`Vault Six Keys`, `4`-Zone Modernization Triage `quadrantChart`, Cyber Monday `10d -> 1d` Agent Storming + `2`-Filter & Reversibility matrices, Monolith MCP vs. `3`-Domain Gateway `flowchart LR`, `6` Agent-Readiness Pillars vs. Legacy Gaps, `3×3` Context Engineering Map, BCG `~30% -> 85%` `xychart-beta`, ADP `90%+ / 80%` & `300+` Zone A DC exit, Airline `500` tests `3 mo -> 42 min`, Southwest `-3 yrs`, German Bank `12,000 req / 6 mo`, UK Bank `£81M`), plus modular deep dive (`deep_dive_operating_model_and_decisions.md`) and tested Python validator (`modernization_triage_and_gate.py`).
### Changed
- Standardized **Uniform Semantic Pill Colors & Speaker Labels** across `scripts/build-docs.py`, `docs/site/style.css`, `.agents/skills/reinvent-content-curator/SKILL.md`, and both `2026` Broadcast + Session pairs: **Emerald** (`Year · Level` & sub-cards), **Cyan** (`Architecture Family` identically across Broadcasts & Sessions), **Warm Amber** (`🎤 Speakers` w/ full names + optional titles when expanded), and **Violet** (`Control Mode`); removed speaker names from card headlines (`02_modernizing_for_ai_with_ai.md`) and refined card body prose cleanly.
- Replaced the oversized Session Extractor monolith in [`SESSION-EXTRACTOR-V2.md`](../.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md) with compact `<= 540`-char sequential micro-prompts (`Part 1–3`) + tightened Surgical Probe (`418` chars) to prevent query-length errors inside session chat assistants.
- Hardened `.gitignore`, `scripts/build-docs.py`, and `scripts/audit_year_clustering.py` to ignore `*highlights*.md` (covering plural `sessions_highlights.md` alongside `session_highlights.md`).

## [0.7.0] — 2026-12-02 (`TASK-006` — Visual-First Content Strategy, Route Permanence & Flagship Posts Overhaul)
### Added
- Upgraded reusable `.agents/skills/reinvent-content-curator/SKILL.md` (`v2.0`) and committed [`SESSION-EXTRACTOR-V2.md`](../.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md) codifying the **5-Beat Visual Essay Arc**, Diagram Selector Cookbook (`mermaid@10.9.1` + `KaTeX`), Master V2 Session Assistant Extractor Prompt, and surgical Gap-Query protocol (`PRD-005`, `SPEC-007`).
- Modularized curated session workbenches into story-first `README.md` essays + collapsible `deep_dive_*.md` sub-cards (`deep_dive_team_topologies_matrix.md`, `deep_dive_playbook_diagnostics.md`) alongside typed Python verification (`on_the_loop_ownership_gate.py`).
### Changed
- Eliminated `Day-N` metadata and `day-1-l300` route tokens completely across `scripts/build-docs.py`, rendered posts, search index breadcrumbs, and `manifest.json` (`Gate 18` enforced); treated `level` strictly as an upgradeable informational badge preserving timeless anchors (`#session-2026-agentic-team-models`, `#topic-2026-agentic-team-models-...`).
- Enabled Launch Broadcast cards (`build_announcements_catalog` / `_render_announcements_section` + `.broadcast-story-body`) to compile Markdown stories, layman callouts, and Mermaid pictorials cleanly inside expanded Broadcast panels (`docs/site/style.css`).
- Rebuilt both flagship posts strictly from verified Jonathan Allen & Carrie Wood transcript metrics (`26,000` prod agents, `93%` blind approvals, `34%` vs brownfield reset, `1-in-40` Pizza Parlor container, `2B/day` across `163` businesses, `11,000+` grads, and all `13` Amazon team topologies).

## [0.6.0] — 2026-12-02 (`TASK-005` — Holistic Blog Typography Scale, Tight Gaps & Down-Sizable Zoom UX)
### Changed
- Re-calibrated visual scale across the entire portal (`SPEC-006`, `PRD-004`): widened reading stage to `1240px`, unlocked OS text-scale cascade (`<meta name="text-scale" content="scale">`), trimmed `.header-glass` to `52px`, consolidated Hero Masthead & Filters (`hero-family-select` dropdown + inline `Expand/Collapse/Focus` + `#overview-toggle-btn`), and compressed card/markdown spacing so **Launch Broadcasts** and **Curated Sessions** both sit clearly above the fold on desktop.
- Rebuilt `initDynamicZoomEngine()` (`app.js`) + `Gate 16` (`audit_dynamic_zoom_engine.py`) around a **`75% · 85% · 90% · 100% · 115% · 125%`** bi-directional scale ladder with proportional width compensation (`zoom < 1.0` widens container cleanly) and non-inflating `Wide` canvas toggle.
- Adopted blog-first interaction defaults: multi-open posts (`isFocusMode: false`), opt-in quiet Audio (`OFF` by default), trimmed `2–3` pill post headers, and pre-filled `💬 Suggest Edit / Discuss` GitHub issue links inside Broadcast and Session cards.

## [0.5.0] — 2026-12-01 (`TASK-004` — No-Sidebar Two-Section Social & Editorial Canvas)
### Changed
- Retired `#main-sidebar`, draggable resizer, dock toggles, mobile overlay drawer, and legacy `330px` zoom offset (`SPEC-005`, `PRD-003`), expanding main stage width cleanly across desktop and mobile (`<= 390px` zero horizontal overflow).
- Consolidated Hero filters (`Year`, `Keynote / L100–L500`, `Architecture Family`, `Reading Density`) and wrapped secondary reference widgets (`Architecture Explorer`, `7 Families Grid`, `Synthesis Diagram`, `Depth Guide`) inside a closed native `<details id="sec-overview-drawer">` above both feeds.
- Rebuilt **1. Launch Broadcasts** and **2. Curated Sessions** as compact collapsible editorial rows (`post-expand-trigger` / `chapter-expand-trigger` w/ `hidden="until-found"` + `beforematch` disclosure sync and bidirectional auto-expand `#announce-...` <-> `#session-...` links) paired with Sticky HUD quick-jump pills (`Broadcasts` / `Sessions`) and modernized Gates `6`, `7`, and `16`.

## [0.4.0] — 2026-12-01 (`TASK-003` — External Vision 2500 Homepage & Inaugural 2026 Spotlight)
### Added
- Compiled external Vision 2500 Command Deck (`SPEC-004`, `PRD-002`): **Year Switcher (`All | 2026`)**, **Session Level Filter (`All | Keynote | L100–L500`, treating `L000` cleanly as level-free Keynotes)**, **Reading Density Mode (`Executive Skim <-> Architect Workbench`)**, **Featured Launch Broadcast Studio** (`LinkedIn / X / Deep Link`), **`1-Click Agent Context Capsule (.md)`** JSON-safe copy engine with accessible `role="status"` VoiceOver feedback, and data-backed **Architecture Explorer**.
- Curated inaugural `2026` Launch Broadcast (`2026/announcements/01_agentic_org_and_on_the_loop_control.md`) and `L300` Deep-Dive Workbench (`README.md` + `on_the_loop_ownership_gate.py`) with clean human titles and separate pill labels instead of raw folder prefixes.
- Extended deterministic verification from 16 to **18 Quality Gates** via `scripts/audit_broadcast_funnel.py` (Gate 17) and `scripts/audit_year_clustering.py` (Gate 18, zero internal `000 Compendium` or raw folder-prefix UI leak guarantee).
### Changed
- Removed `00 - Compendium/` and internal workflow copy (*"Private Raw Capture"*, *"16-Gate"*, *"Screenshot-to-Portfolio"*) completely from `docs/site/` public HTML, sidebar, and `catalog/manifest.json` while keeping contributor docs in Git.
- Refined multi-material **Isomorphic Glass** surfaces (`Liquid`, `Aero Mica` dark-on-light contrast lock, `Holo`, `Matrix`, `--in-oklab` safe interpolation) and aligned `.agents/rules/00-omni-graph-mandatory-retrieval.md` with the global 3-tier **Agentic Triad** (`Native MCP -> CLI -> REST`), `include_docs=true` partitioning, `/api/watch/fidelity`, and `worktrees sync`.

## [0.3.0] — 2026-12-01 (`TASK-002` — Human-AI Pair-Programming Guardrails & Global Superpower 101 Alignment)
### Added
- Upgraded Global **Superpower 101** (`~/.gemini/config/rules/` + `~/.gemini/config/skills/isomorphic-glass-genai-ux/SKILL.md`) with 7-Hat Role-Play, 7 Cognitive Disciplines (adding `GoT`), **One-by-One Plain-English Tie-Breaker Q&A**, **Full Proof in Chat & Docs**, **Strict 4-Gate Checkpoints (`Task Prompt -> PRD -> Spec -> Verify`) w/ Smart Tiering**, non-Git snapshot safety, Partial-Index Omni-Graph resilience, and **Pillar IX (Future-First GenAI UX & "Every Data Point Counts")**.
- Added canonical [`specs/PRD-TEMPLATE.md`](../specs/PRD-TEMPLATE.md), [`PRD-001`](../specs/PRD-001-human-ai-pair-programming-and-genai-standards.md), and [`SPEC-003`](../specs/SPEC-003-superpower-101-and-repo-guardrails-upgrade.md).
### Changed
- Aligned `AGENTS.md`, `.agents/rules/00..03`, `.agents/skills/{metaprompt-refiner,reinvent-uiux-2500,reinvent-content-curator}`, `sdlc/README.md`, `TASK-TEMPLATE.md`, `ROADMAP.md`, and `README.md` with **0 changes** to portal/project code (`scripts/`, `docs/site/`, `2026/` remain cleanly isolated).

## [0.2.0] — 2026-12-01 (`TASK-001` / PR #6 — Constitution, K8s Control Plane & Vision 2500 Plan)
### Added
- Kubernetes-inspired SDLC Control Plane (`sdlc/README.md`, `status-board.md`, `ROADMAP.md`, `manifests/TASK-TEMPLATE.md`, `manifests/TASK-001-*`).
- Layered Repo Constitution & Rules extending global Superpower 101 (`.agents/rules/00..04`), including the Node-24 Native GitHub Actions Mandate.
- Specialized Skills (`metaprompt-refiner`, `reinvent-uiux-2500`, `reinvent-content-curator`) and cross-Python Unicode box safety standards.
- Vision 2500 Experience & Scaling Master Plan (`specs/SPEC-002-vision-2500-experience-and-architecture.md`).

## [0.1.1] — 2026-12-01 (Dependabot PRs #1–#5 — Node-24 Actions Modernization)
### Changed
- Merged Dependabot PRs #1–#5 upgrading GitHub Actions to Node 24-native versions (`gitleaks/gitleaks-action@v3`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`, `actions/setup-python@v7`, `actions/checkout@v7`), eliminating all Node 20 deprecation warnings.

## [0.1.0] — 2026-12-01 (`a0f9aac` — Initial Repository Bootstrap)
### Added
- Initialized `vadde/re-Invent` public repository with `main` branch protection, Gitleaks CI, Secret Scanning, Push Protection, Dependabot, `CODEOWNERS`, and GitHub Pages workflow deployment (`https://vadde.github.io/re-Invent/`).
- Configured `.gitignore` and `scripts/security-check.sh` / `scripts/pre-commit.sh` keeping all raw slide screenshots local and untracked.
- Ported baseline Year 2500 portal shell and 16-gate verification suite from `vadde/DSA` (`SPEC-001`).
