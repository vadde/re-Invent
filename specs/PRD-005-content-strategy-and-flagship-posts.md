# Product Requirements Document: `PRD-005` — Visual-First Content Constitution, Skill Engine & Flagship Posts Refactor

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-005
  parentManifest: TASK-006
  owner: "@vadde"
  status: RATIFIED # Ratified via @vadde "proced" -> Gate 3 SPEC-007 authored
  scope:
    targetDirectories:
      - .agents/skills/reinvent-content-curator/
      - 2026/announcements/
      - "2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/"
      - scripts/build-docs.py
      - scripts/audit_year_clustering.py
      - scripts/audit_broadcast_funnel.py
      - docs/site/
  hardFreeze:
    - "Do NOT curate or add any of the 6 uncurated 2026 sessions in this PRD."
    - "Do NOT invent quantitative statistics, percentages, or unverified slide metrics."
    - "Do NOT emit Day-N prefixes or day-N__lXXX slugs into rendered HTML, posts, anchors, or manifest.json."
    - "Do NOT alter header HUD, filter strip controls, themes, or 75%-125% zoom physics shipped in TASK-005."
```

---

## 1. Executive Problem Statement & North Star Outcome

Our `TASK-005` UI overhaul gave `https://vadde.github.io/re-Invent/` a crisp `1240px` wide editorial canvas and fast interactive zoomable Mermaid theater—but our first two published posts still read like compressed, prose-heavy engineering checklists that violate four editorial truths discovered during audit:
1. **Buried Story & Strip-Mined Attribution**: High-signal stories, speakers, and analogies already present in raw `session_highlights.md` (`James Greenfield`, `AWS CEO Matt Garman`, `Matt Toohey`, `Challenger` normalization of deviance, `Virginia Tech` grass paving paths, `Airline Co-Pilot Simulator`, `Stanford Digital Economy`, `L4/L8/L11` humility `"I don't know"`) were flattened into impersonal bullets.
2. **Prose Walls Over Pictorial Truth**: Key mechanisms rely on paragraphs and text tables where `mermaid@10.9.1` (`quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `flowchart`, `timeline`, `xychart-beta`) + compact `KaTeX` equations (`$$...$$`) can expose causal truth visually in `3` seconds.
3. **Permalink & `Day`/`Level` Pollution**: Currently `build_sessions_catalog` and frontmatter leak `"Day-1"` (`day` metadata) and `day-1-l300` literally into `#session-2026-day-1-l300-...` anchors, `#topic-2026-day-1-l300-...` module IDs, and `manifest.json` slugs/breadcrumbs (`build_announcements_catalog` also silently drops Markdown body content so Launch Broadcast cards cannot render diagrams or story sections).
4. **Missing Session-Assistant Workflow Docs**: We lack a standardized **V2 Session Assistant Extractor Prompt** and **Gap-Query Protocol** bridging `@vadde`'s per-session chat assistants with our content curator skill.

**North Star Outcome**: Upgrade `reinvent-content-curator` into an authoritative **Visual-First, Theory + Logic + Layman Storytelling Engine**, eliminate `Day-N` / `day-1-l300` route pollution permanently, enable Pictorial Markdown rendering in both Launch Broadcasts and Modular Session Workbenches, and rebuild the existing **two flagship posts** as unmistakable proof before starting any of the six remaining sessions.

---

## 2. Target Personas & Dual Consumers

| Persona / Consumer | Core Job-to-be-Done | Success Signal (`< 30s` & Deep Dive) |
|---|---|---|
| **Busy Tech Reader / Skimmer (Human)** | Understand the core tension, paradox, and mental model without wading through 100 lines of corporate prose. | Cold-open human quote -> 1 killer visual diagram/chart -> 3-sentence **Layman Example** delivers an instant *"aha!"*. |
| **Staff / Principal Engineer (Human)** | Verify first-principles theory, logical bounds, failure cascades, edge cases, and executable enforcement code. | Compact `$$KaTeX$$` invariant + state-transition/sequence visuals + collapsible modular sub-cards (`deep_dive_*.md`) + runnable Python gate. |
| **AI Coding / Strategy Agent (Machine)** | Ingest unambiguous architectural rules, invariants, refusal boundaries, and verification tests cleanly into context. | Structured `5`-part **Agent Context Capsule** (`Trigger`, `Invariants`, `Boundaries`, `Anti-Patterns`, `Verification Target`). |
| **Repo Content Creator (`@vadde` + AI Pair)** | Extract maximal signal from every session chat assistant on the first pass without rewriting prose manually. | Documented **Generic Extractor V2 Prompt** + on-demand **Session Topic Probe Packs**. |

---

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")

Grounded in direct inspection of `01_agentic_org_and_on_the_loop_control.md` (`64L`), `README.md` (`125L`), `on_the_loop_ownership_gate.py` (`116L`), `session_highlights.md` (`124L`), and `scripts/build-docs.py`:

| Source Signal / Fact | Current State in Published Posts | Target Visual / Editorial Surface (`PRD-005`) |
|---|---|---|
| `Day-1` & `day-1__l300` in IDs/slugs/prose | **Leaking** into `#session-2026-day-1-l300-...`, `#topic-2026-day-1-l300-...`, YAML `day:`, `topics_index`, `manifest.json` | **Eradicated everywhere** (`#session-2026-agentic-team-models`, `#topic-2026-agentic-team-models-...`); `level` becomes informational badge only (`L300` updatable in place to `L400`). |
| Named Speakers & Quotes (`Jonathan Allen`, `Carrie Wood`, `AWS CEO Matt Garman`, `James Greenfield`, `Matt Toohey`, Airline CEO) | **Stripped / Misattributed** | Promoted cleanly into Cold-Open Hooks + `<blockquote class="callout-glass">` exact quotes & speaker roles. |
| Everyday Analogies (`Challenger O-ring deviance`, `Virginia Tech grass paths`, `Airline Co-Pilot Simulator`, `"pizza parlor"`) | **Absent** from published prose | Dedicated **Layman Example** callouts paired right underneath each core theory & diagram. |
| Autonomy Progression & `"On-the-Loop"` Safeguards (`93%` click-approve deviance, `26k` prod agents, `2B/day` sanctions across `163` businesses, hard refund limit outside LLM) | Condensed prose bullets + stale mock labels | `stateDiagram-v2` (In-the-Loop `93%` Deviance Trap -> Shadow Mode A/B -> On-the-Loop Hard Gates -> Named Owner Accountability) + `quadrantChart` (Reversibility vs Blast Radius). |
| Human Verification Bottleneck (`34%` gain vs `500+` brownfield baseline regression, `12` tests / deleting failing test, `"Right a lot"` disconfirmation) | Compressed bullet line | `sequenceDiagram` (Agent Code Wave -> External Forced Test Route `[Outside LLM]` -> Human Disconfirmation Audit -> Hard Boundary Block) + `xychart-beta` / `$$KaTeX$$` throughput-vs-verification equation. |
| Junior Talent Paradox (`Stanford` windows `Oct 2021–Nov 2022` vs `Nov 2022–Sep 2026`, `"judgment starts at L4"`, `11,000+` interns/grads, `1,500` flight hrs / `13` ATP / `2` yrs simulator) | Single metric chip / omitted context | `timeline` / visual funnel (`L4 -> L7 -> L8 -> L11` judgment cultivation via *Fault Injection Simulator*, *On-Call*, *COE*) + `"I don't know"` humility + senior IC burnout warning. |
| ALL `13` Named Amazon Team Models & `~40`-Person `"Pizza Parlor"` Container (`1 in 3/4` -> `1 in 40` on-call, `1B req/s` IAM, `Mantle`/`Weber`) | Contained stale ungrounded labels (`Autonomous/Assisted Pods`) | **100% Transcript-Grounded `flowchart` + Matrix** covering ALL real named models (`Citizen Developer`, `Strike Team` [`Mantle`/`Weber`], `Squads`, `Two-Pizza`, `Service Squad`, `Op Squads`, `Form & Hand Back`, `Home & Away`, `Mission Squads`, `Tiger Teams`, `Volunteer Pods`, `Frontier Pod`, `No-Pager Delivery Squad`, `Pizza Parlor`)! |
| Announcement Markdown Body (`01_agentic_org...`) | **Silently Discarded** by `build_announcements_catalog` (`_`) | Rendered cleanly inside expanded Broadcast Panel so announcements showcase visual diagrams, crisp story hooks, social drafts & Agent Pack seamlessly. |
| Session Assistant Prompts (`V2 Generic` + `Topic Probe`) | Unstandardized; lives only in user's chat history | Committed inside `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` for repeatable multi-session curation. |

---

## 4. Prioritized Requirements (`FR-1 .. FR-7`) & Editorial Constitution

### Must Have (Blocking Release Criteria)
- **FR-1 (`Visual-First Editorial & Skill Upgrade`)**: Upgrade `.agents/skills/reinvent-content-curator/SKILL.md` to codify the **5-Beat Story Arc** (`Cold Open -> Pictorial Truth -> Theory & Logic -> Layman Analogy -> Code & Agent Pack`), strict **3–4 sentence paragraph prose cap**, **Diagram Selector Matrix** (`quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `flowchart`, `xychart-beta`, `timeline`, `KaTeX`), and **Epistemic Data Honesty** (`Observed` vs `[Structural Model]`, `0` fake percentages).
- **FR-2 (`Documented Session-Assistant Prompt Ecosystem`)**: Create `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` containing:
  1. The **Master V2 Session Assistant Extractor Prompt** (improvised from `@vadde`'s 7-step cognitive extractor to surface speaker quotes, exact chart numbers/axes, Mermaid diagram blueprints, Theory/Logic/Layman triads, and explicit `[Absent in source]` gaps).
  2. The **Interactive Pair-Programmer Probe Protocol** (how & when the agent pauses to ask `@vadde` surgical follow-up questions for a specific session assistant).
  3. A **Mermaid Visual Pattern Cookbook** tested safely against `sanitize_mermaid`.
- **FR-3 (`Zero Day-N & Level-as-Label-Only Invariant`)**:
  - Update `scripts/build-docs.py` so `day` is never extracted from folder names or rendered in breadcrumbs/manifest/HTML; fallback & explicit `session_id` / `mod_id` / `public_slug` strip any `Day-\d+` and `L\d{3}` tokens so `#session-...` and `#topic-...` routes depend solely on year + timeless topic slug (upgrading a post from `L300` -> `L400` preserves exact URL permanence!).
  - Remove `"day:"` and literal `day-1` / `L300` prefixes from both curated posts' headings, body prose, IDs, and cross-links. Keep `level` purely as an informational pill label (`L300`, `Keynote`, `L400`).
  - Strengthen `scripts/audit_year_clustering.py` (`Gate 18`) to fail CI if `day-\d+` or `day-\d+-l\d{3}` leaks into any rendered card `id`, topic `id`, title, breadcrumb, or `manifest.json` public slug.
- **FR-4 (`Broadcast Body & Pictorial Support`)**: Update `build_announcements_catalog` & `_render_announcements_section` in `scripts/build-docs.py` cleanly so an Announcement post's Markdown body (compact story hook, visual diagram/callout, or Agent Context details) compiles and renders cleanly inside the expanded `.broadcast-panel` without altering the compact collapsed row height or breaking `Gate 17` (`audit_broadcast_funnel.py`).
- **FR-5 (`Overhaul Flagship Post #1 — Launch Broadcast`)**: Rewrite `2026/announcements/01_agentic_org_and_on_the_loop_control.md` with an arresting keynote opening, explicit cross-link to clean canonical ID `session-2026-agentic-team-models`, pictorial architecture summary, refined LinkedIn/X social posts, and a structured `5`-part `Agent Context Capsule`.
- **FR-6 (`Overhaul Flagship Post #2 — Modular Pictorial Workbench`)**: Re-architect `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/` into:
  - **`README.md`**: Magnetic visual story (`James Greenfield`, `AWS CEO Matt Garman`, `Matt Toohey`), `4+` distinct pictorials (`quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `flowchart TD`), crisp `$$KaTeX$$` theoretical laws, vivid **Layman Examples** (`Airline Simulator`, `Virginia Tech Grass Paths`, `Challenger Deviance`), zero walls of English commentary.
  - **Modular Sub-Cards (`deep_dive_*.md`)**: Split heavy reference tables (*Tension Matrix*, *Practical Field Diagnostic Playbook*) into modular expandable `.problem-card` sub-sections via clean slug IDs (`topic-2026-agentic-team-models-...`), paired with verified `on_the_loop_ownership_gate.py`.

### Should Have
- **FR-7 (`Gate 17 / Mermaid Audit Safety`)**: Ensure all new Mermaid diagram syntaxes (`quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `xychart-beta`) compile with zero syntax/console errors across all `4` Glass themes (`liquid`, `mica`, `holo`, `matrix`) in headless Playwright verification.

### Deferred (Strictly Outside `PRD-005`)
- Curating or migrating any of the `6` remaining `2026/` sessions (`Developer Keynote`, `Data Foundation`, `Modernizing Systems`, `Predicting & Proving AI Value`, `AgentCore`, `Proof-of-Concept Purgatory`) -> starts cleanly under `TASK-007+` once flagship refactors ship!

---

## 5. Explicit Non-Goals & Hard Freezes

1. **Frozen New Sessions**: Zero edits inside the `6` uncurated `2026/` directories.
2. **Frozen Portal Shell**: Zero changes to top HUD (`52px`), `1240px` stage container, filter bar structure, or zoom stepper shipped in `TASK-005`.
3. **Zero Folder Destructiveness on Uncurated Evidence**: Local screenshot captures inside `2026/Day-1__L300 - .../` stay completely intact locally and git-ignored; compiler normalization removes `Day-1__L300` cleanly from all routes, titles, HTML, and `manifest.json` without relocating untracked PNGs.

---

## 6. Risks, Guardrails & Privacy Boundaries

- **Mermaid `10.9.1` Syntax Drift Risk**: Custom diagram types (`quadrantChart`, `xychart-beta`) can fail silently if labels contain unescaped colons, brackets, or parser ambiguities. *Mitigation*: Audit `sanitize_mermaid` in `SPEC-007` and verify `document.querySelectorAll('pre.mermaid svg').length` + `0` console errors live in Playwright headless Chromium.
- **Permalinks / Cross-Link Breakage**: Changing `#session-2026-day-1-l300-...` to clean `#session-2026-agentic-team-models` must update BOTH `01_agentic_org...` (`linked_sessions`) and `README.md` (`id` + `linked_announcements`) atomically so `Gate 17` bidirectional link checks pass 100%.
- **Epistemic Integrity**: Never guess missing numbers on Stanford curves or team taxonomies; label logical visuals `[Structural Model]` unless exact values are supplied by `@vadde` via Session Assistant query.
- **Security**: Maintain zero raw image paths, screenshot counts, real account IDs (`111122223333`), or local `/Users/` paths in all committed files (`Gate 15`).

---

## 7. Gate 2 Review & Approval Checklist

- [x] `@vadde` approves `PRD-005` personas, Forensic Data-Point Inventory, `Day-N` removal / `Level`-as-label-only contract, Visual-First Editorial Constitution, and MoSCoW scope (`FR-1`..`FR-7`).
- [x] Optional: `@vadde` supplied complete verified Session 1 transcript truth (`Jonathan Allen` & `Carrie Wood`, `26k` agents, `93%` approve deviance, `1 in 40` Pizza Parlor, all `13` transcript models — purging stale synthetic pod labels completely!).
- [x] Unlocks **Controller 3 (`ArchitectController`) -> `specs/SPEC-007-content-strategy-and-flagship-posts.md` (Gate 3)**.
