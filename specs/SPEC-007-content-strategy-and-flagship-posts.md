# SPEC-007: Visual-First Editorial Strategy, Route Permanence, Broadcast Pictorials & Flagship Two-Post Overhaul

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-007
  parentPRD: PRD-005
  parentManifest: TASK-006
  evolvesSpec: SPEC-006
  owner: "@vadde"
  status: RATIFIED # Approved by @vadde at Gate 3 -> Leaf execution in progress
  branch: feat/content-strategy-and-flagship-posts
```

---

## 1. Executive Summary & Architectural Decisions

`SPEC-007` operationalizes the Visual-First Storytelling & Pictorial Truth Constitution (`PRD-005`) cleanly across compiler routing, reusable curation skills, and both flagship 2026 posts:
1. **Zero `Day-N` & Timeless Permalinks (`scripts/build-docs.py`, `scripts/audit_year_clustering.py`)**: Strip `Day-N` metadata completely from catalog indexing, breadcrumbs (`{year} · {family}`), and `manifest.json`; derive `#session-...`, `#topic-...`, and public `slug` values exclusively from clean timeless topic slugs (`session-2026-agentic-team-models` / `topic-2026-agentic-team-models-...`) regardless of raw local folder names (`Day-1__L300 - ...`) or informational `level` (`L300 -> L400`).
2. **Launch Broadcast Pictorial Body Support (`scripts/build-docs.py`, `docs/site/style.css`)**: Parse and compile optional Markdown story + Mermaid diagrams inside `build_announcements_catalog` / `_render_announcements_section` (`<div class="broadcast-story-body">`), leveraging existing `app.js:354` `setPostExpanded -> triggerDiagramRenders(postEl)` lazy Mermaid rendering cleanly.
3. **Reusable Curation Operating System (`.agents/skills/reinvent-content-curator/`)**: Upgrade `SKILL.md` to enforce the **5-Beat Visual Blog Arc**, **Visual-to-Prose Budget**, **Theory -> Logic -> Layman Example Triad**, **Modular Sub-Card Split**, and **Epistemic Truth Labeling**; publish `SESSION-EXTRACTOR-V2.md` with the documented Master V2 Session Assistant Prompt, surgical Topic-Probe templates, and tested `mermaid@10.9.1` cookbook.
4. **Flagship Two-Post Transformation (`2026/announcements/` & `2026/Day-1__L300.../`)**: Refactor `01_agentic_org_and_on_the_loop_control.md`, `README.md`, new modular sub-cards (`deep_dive_tension_matrix.md`, `deep_dive_playbook_diagnostics.md`), and cross-linked `on_the_loop_ownership_gate.py`.

---

## 2. Intellectual Honesty Quadrant (`ToT / GoT` Praise vs Critique)

| Design Choice | Praise (Architectural Win) | Critique / Risk & Mitigation |
|---|---|---|
| **Compiler-normalized slugs (`session-2026-agentic-team-models`) over directory renaming** | Eradicates `day-1-l300` from all routes, IDs, `manifest.json`, and HTML instantaneously without risking the `55` local untracked `.png` screenshots on disk. | *Risk*: Future author accidentally omits `id:` in YAML. *Mitigation*: Fallback generator in `build_sessions_catalog` strips `^(?:Day-\d+__)?(?:L\d{3}\s*[-—–:]?\s*)?` automatically and `Gate 18` bans `day-\d+` / `day-\d+-l\d{3}` from HTML & `manifest.json`. |
| **Expanding `.broadcast-panel` to render Markdown body + Mermaid diagrams** | Unlocks pictorial charts, stories, and layman callouts inside Announcement Broadcasts (`app.js` already calls `triggerDiagramRenders(postEl)` on `.broadcast-card` expand). | *Risk*: Duplicating `# Agent Context Capsule` fence between body & copy button. *Mitigation*: Author Announcement bodies cleanly as **Story + Pictorial + Core Contrast** while keeping full `agent_context` in YAML frontmatter (plus clean body CSS spacing matching `.theory-body-wrapper`). |
| **Mermaid `quadrantChart` / `stateDiagram-v2` / `sequenceDiagram` / `flowchart` over static ASCII walls** | Visualizes non-linear causal loops, promotion gates, and 2×2 tensions in 3 seconds across clickable zoom theater. | *Risk*: `mermaid@10.9.1` parser errors on colons/parentheses inside labels or unreadable colors in Aero Mica theme. *Mitigation*: Author quotes cleanly, validate against `sanitize_mermaid` (`build-docs.py:128-148`), and inspect rendered SVG count + `0` console errors in Playwright across all `4` glass themes. |
| **Modular `deep_dive_*.md` sub-cards inside Session folder** | Compresses main `README.md` into a high-impact visual story while moving dense reference tables & failure playbooks cleanly into expandable `.problem-card` drawers. | *Risk*: Module IDs inherit legacy folder names (`mod_id = topic-{year}-{slugify(sdir.name)}-...`). *Mitigation*: Build `mod_id` from clean `session_topic_slug` (`topic-2026-agentic-team-models-...`). |

---

## 3. Exact File-by-File Implementation Matrix

| Target File | Exact Specification | Preserved Invariants & Verification |
|---|---|---|
| **`scripts/build-docs.py`** | 1. Add `normalize_topic_slug(dir_name, meta, body)` removing `Day-\d+__` & `L\d{3}` prefixes; compute `session_topic_slug` cleanly.<br>2. In `build_sessions_catalog`: remove `day_match` & `"day"`; derive `mod_id = f"topic-{year}-{session_topic_slug}-{slugify(file.stem)}"`; format `topics_index` breadcrumb `f"{year} · {family}"`; set clean catalog slug `f"{year}/{session_topic_slug}"`.<br>3. In `build_announcements_catalog`: remove `"day"`; parse `meta, body = parse_frontmatter(raw)`; store `body_html = render_markdown(body, anchor_registry)`.<br>4. In `_render_announcements_section`: render `<div class="broadcast-story-body">{ann["body_html"]}</div>` inside `.broadcast-panel` when non-empty.<br>5. In `main()`: omit `"day"` from `manifest_announcements` and `manifest_sessions` objects (`manifest.json`). | Preserves `anchor_registry` cross-links, `level` informational pill badges (`2026 · L300`), `sanitize_mermaid`, `KaTeX`, `portal-copy-payloads`, and Gates `1–18`. |
| **`docs/site/app.js`** | Update `normalizeRenderedMermaidSvg(svgEl)` + `renderMermaidElement(el)` to await `document.fonts.ready` before Mermaid layout, skip empty `.edgeLabel` placeholders, dynamically expand any clipped `<foreignObject>` & backdrop `<rect>`, wrap `svgEl.getBBox()` with uniform `28px` margins on all 4 sides, set `--svg-natural-width`, and call `triggerDiagramRenders(document)` after `Expand All` / accordion toggles so zero raw `<pre class="mermaid">` blocks survive off-screen. | Preserves `heroMermaid` eager render, Theater Mode clone sizing, zoom stepper, and `Gate 11/16`. |
| **`docs/site/style.css`** | 1. Add slim styling for `.broadcast-story-body`, obsidian dark `.canvas-viewport` contrast under `[data-theme="mica"]`, `safe center` flex alignment, dynamic `.mermaid svg` sizing (`min(100%, var(--svg-natural-width, 100%))`), `:not(:empty)` edge label padding, and clean `<= 640px` mobile canvas header wrap.<br>2. Remove fixed `68ch–78ch` line caps and left-align Broadcast/Session badges cleanly on the shared scan spine. | Preserves `Gate 4` (no `width: auto !important`), Safari WebKit aspectRatio safety, `TASK-005` scale physics, and `<= 390px` zero overflow. |
| **`scripts/audit_year_clustering.py`** | Extend `Gate 18` checks cleanly: assert ZERO `"day"` keys/prefixes (`\bday-\d+(?:[-_]l\d{3})?\b`) AND ZERO internal extraction scaffolds (`[L#]`, `(Transcript L#)`, `[Not stated]`, `[Absent in source]`) in public HTML, `manifest.json`, and curated `2026/` posts/modules. | Zero bypassed assertions; fails fast on route/scaffold regression. |
| **`.agents/skills/reinvent-content-curator/SKILL.md` & `SESSION-EXTRACTOR-V2.md`** | Upgrade `SKILL.md` cleanly to `v2` (5-Beat Story Arc, Visual-to-Prose Budget, Diagram Matrix, Theory/Logic/Layman Triad, Timeless Day-Free Routing, Epistemic Data Rules, Pair-Programmer Probe Pause). Commit `SESSION-EXTRACTOR-V2.md` with Master V2 Extractor Prompt, Session Probe Pack template, and Mermaid `10.9.1` cookbook. | Aligns directly with `03-uiux-vision-2500` & `04-security` (zero raw-capture leaks). |
| **`2026/announcements/01_agentic_org_and_on_the_loop_control.md`** | Drop `day: Day-1`; update `linked_sessions: [session-2026-agentic-team-models]`; credit real speakers (**Jonathan Allen, Carrie Wood, AWS CEO Matt Garman, James Greenfield, Matt Toohey**); add verified telemetry (`26,000` prod agents, `93%` prompt-approve deviance, `34%` harness lift vs `500+` brownfield regression, `11,000+` new grads), compact `flowchart LR` (`93% In-the-Loop Deviance -> On-the-Loop Hard Gates`), layman analogy callout, refined LinkedIn/X social copy, and `5`-part Agent Context Capsule. | Satisfies `Gate 17` bidirectional links & `0` ungrounded claims. |
| **`2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/`** | 1. **`README.md`**: Set `id: session-2026-agentic-team-models`, `linked_announcements: [announce-2026-agentic-teams-on-the-loop]`, omit `day:`, purge stale non-transcript labels (`Autonomous/Assisted/Collaborative Pods`, `minimum lovable unit`), and strip all `Day-1` / `Day-1 L300` prose prefixes.<br>   Build the **5-Beat Visual Essay**: Cold-open quotes -> **`5` Mermaid Pictorials**: (a) `quadrantChart` (Governance Mode vs Failure Tolerance), (b) `stateDiagram-v2` (In-the-Loop `93%` Deviance -> Shadow A/B -> On-the-Loop External Gate), (c) `sequenceDiagram` (`12 Tests / Deleted Test` -> Virginia Tech External Forced Gate -> Human Disconfirmation), (d) `flowchart TD` (40-Person "Pizza Parlor" Container & Verified Team Topologies solving `1-in-3` -> `1-in-40` On-Call Burnout), (e) `xychart-beta` (Verified Benchmarks: `93%` Click-Approve, `34%` Harness Gain, `1 in 40` vs `1 in 3` On-Call Load Reduction) + `$$KaTeX$$` throughput/verification law & **Layman Analogies** (*Challenger O-Ring `1981–1986`*, *Virginia Tech Campus Grass*, *Airline First-Officer `1,500h` Simulator*, *"Pizza Parlor"*).<br>2. **`deep_dive_team_topologies_matrix.md`**: Modular `.problem-card` cataloging ALL `13` transcript-verified team models & containers (`Citizen Developer` / `27` builder families, `Strike Team` [`Mantle`/`Weber`], `Squads` [`500+` brownfield case], `Two-Pizza`, `Service Squad`, `Op Squads`, `Form & Hand Back`, `Home & Away`, `Mission Squads`, `Tiger Teams`, `Volunteer Pods`, `Frontier Pod`, `Delivery Squad w/ No Pager`, `~40-Person Pizza Parlor`).<br>3. **`deep_dive_playbook_diagnostics.md`**: Modular `.problem-card` translating transcript guardrails (`Shadow A/B`, `Named Owner`, `External Deterministic Hard Gate` [`2B/day` sanctions across `163` businesses], `Non-Bypassable External Tests`, `On-Call Actionability`, `"Right a Lot"` Disconfirmation, `L4` Judgment & `"I Don't Know"`) into testable runbooks.<br>4. **`on_the_loop_ownership_gate.py`**: Align class/module docstrings with verified transcript bounds (`external non-LLM hard gate`, `named owner`, `Shadow A/B`, `zero test deletion`, `100%` Python `3.12+` assertions). | Zero `file://`, `/Users/`, or raw PNG references (`Gate 15`); zero fabricated team taxonomy names; all modules compile into timeless `#topic-2026-agentic-team-models-...` cards; self-asserts cleanly via `python3`. |
| **`sdlc/CHANGELOG.md`, `sdlc/status-board.md`, `README.md`** | Reconcile living docs & status board cleanly alongside implementation PR (`Pillar VII`). | Satisfies `02-sdlc` Continuous Documentation Audit. |

---

## 4. Verification Plan (`Gate 4 Exit Criteria`)
1. Execute `python3 2026/Day-1__L300.../on_the_loop_ownership_gate.py` cleanly (`exit 0`).
2. Clean-worktree CI verification:
   - `make security-check && make test-boxes && make test && make lint && ruff check scripts`
   - Isolated detached worktree `make ci && git diff --exit-code -- docs/site/` confirming `18/18` Gates green (`0` leaked local files, `0` `day-1` route leaks).
3. Headless **Playwright MCP** audit (`desktop 1440×900` & `mobile 390×844` across `liquid`, `mica`, `holo`, `matrix`):
   - Expand `announce-2026-agentic-teams-on-the-loop` -> verify body story + Mermaid diagram render `svg` cleanly (`0` console errors).
   - Expand `session-2026-agentic-team-models` + modular `.problem-card` drawers -> verify EVERY `quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `flowchart`, and `KaTeX` formula renders cleanly with `0` clipping/overflow!
   - Inspect live DOM/URL anchors to verify `#session-2026-agentic-team-models` and `#topic-2026-agentic-team-models-...` contain ZERO `day-1` / `l300` segments.

---

## 5. Gate 3 & Session-1 Data Harvest Checklist
- [ ] `@vadde` approves `SPEC-007` visual blueprint (purging stale non-transcript terms and anchoring every chart, story, and team topology strictly to the verified Jonathan Allen & Carrie Wood transcript extract) — unlocking **Controller 4 execution + `make ci` + Playwright verification (`Gate 4`)**.
- [x] Session-1 Chat Assistant empirical harvest completed (`26k` prod agents, `93%` click-approve deviance, `34%` vs `500+` brownfield regression, `1 in 40` Pizza Parlor container, `2B/day` across `163` businesses, `11k+` grads, and all `13` transcript models verified).
