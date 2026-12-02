# TaskManifest: `TASK-006` — Visual-First Editorial Strategy, Curation Skill Upgrade & Flagship Posts Refinement

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-006
  slug: content-strategy-and-flagship-posts
  createdAt: 2026-12-02T13:30:00-05:00
  owner: "@vadde"
  branch: feat/content-strategy-and-flagship-posts
  status: MANIFEST_LOCKED # Ratified via @vadde "proceed" + Day/Level invariant ruling
specRefs:
  - specs/PRD-005-content-strategy-and-flagship-posts.md
  - specs/SPEC-007-content-strategy-and-flagship-posts.md
```

---

## 1. Raw Prompt (Verbatim Input)

> `ship it. when we are done let's shift our core focus on to our posts . first lets'refine the existing two posts and then we cna tsrat dive into new ones`
>
> `full deep, should be story telling, charts, diagrams to pictorially represent thigns and expose the truth and matter via charts, doagrams pictorially rather than writing 100s of lines of english commentary. focus on the theoretical and logicla aspects and add layman examples to explain a goo section of it in the posts and sessions.`
> `should you write up a reusbale skill/agent to help you with this like what content, how where and when blah blah`
> `also fo the sessions i have a chat agent for every session where i can ask and get you what you need in depth details of specific topis.`
> `my current prompt to those session assistan agents to help get you the info - the smae i used to feed you the first session info ok` *(followed by the user's Session Extractor Prompt)*
>
> `i want you to wear the glasses/hats pf cnetn creatore and technical blogs adn come up with a kickass startegy and instructions and guidelins on how to go about presenting the posts adn curaitng the sessions.`
> `you will dirve it with authority and confidence follwing our sdlc guideliens and guardrails and master hats/lenses of evry role`

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**: Codify an authoritative, reusable **Visual-First Technical Blogging & Curation System** (storytelling + pictorial truth via charts/diagrams + first-principles theory & logical invariants + everyday layman analogies), upgrade our reusable curation skill + session extractor prompt, and refine **only the existing two flagship posts** first (`2026/announcements/01_agentic_org_and_on_the_loop_control.md` and `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/`) **before** curating any of the `6` remaining `2026/` sessions.
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**:
   - *Human Reader (Time-Crunched Skimmer to Principal Architect)*: Grasps tension, mental models, and trade-offs in `< 30s` through high-contrast charts, sequence/state diagrams, and concrete layman analogies instead of prose walls.
   - *Modern GenAI / Coding Agent Consumer*: Receives copy-ready, deterministic `Agent Context Capsules` structured as enforceable contracts (`Trigger`, `Invariants`, `Decision Matrix`, `Anti-Patterns`, `Verification Commands`).
3. **Domain Precision, Smart Tier & Hard Freezes**:
   - **Smart Tier**: **Tier 1 Substantive** (cross-cutting editorial architecture, reusable `.agents/skills/` upgrade, potential renderer inspection, and full flagship content refactoring).
   - **Explicit Hard Freeze**: Do **NOT** touch or publish any of the `6` uncurated `2026/` sessions (`Developer Keynote`, `data foundation`, `modernizing systems`, `predicting and proving AI value`, `AgentCore`, `escaping proof-of-concept purgatory`) under `TASK-006`. Do **NOT** invent quantitative chart values absent from observed notes.
4. **Data Inventory & Creative UX Constraints**:
   - Observed compiler inspection of `scripts/build-docs.py` confirms `mermaid@10.9.1` (`flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `quadrantChart`, `xychart-beta`, `timeline`), `KaTeX` math (`$$...$$`), `tree`/`matrix`/`memory`/`trace` semantic monospace blocks, `<blockquote class="callout-glass">`, `<details>`, and multi-file modular `deep_dive_*.md` `.problem-card` sub-sections all compile cleanly.
   - Audit of existing two posts (`01_agentic_org_and_on_the_loop_control.md` and `README.md`) vs raw `session_highlights.md` exposed stripped attributions (`James Greenfield`, `AWS CEO Matt Garman`, `Matt Toohey`), stripped analogies (`Challenger`, `Virginia Tech`, `airline first-officer simulator`, `Stanford Digital Economy`), thin prose-heavy framing, and hidden/unpreviewed social drafts.
5. **Security, Rollback & Privacy Guardrails**:
   - Strict feature branch (`feat/content-strategy-and-flagship-posts`), clean zero-`main` discipline, clean-worktree `make ci`, `111122223333` redaction, zero raw media (`*.png`, `Screenshot*`) or local highlight files (`session_highlights.md`) staged or linked, and strict separation between **Observed Session Figures** and **Illustrative Logical Models**.
6. **Verifiable Exit Criteria**:
   - Strict 4-Gate sequence (`Gate 1: TASK-006 -> Gate 2: PRD-005 -> Gate 3: SPEC-007 -> Gate 4: make ci + Playwright MCP + PR`).
   - All upgraded Mermaid diagrams verified to render with `0` console/syntax errors in Playwright headless Chrome across Liquid, Aero Mica, Holo, and Matrix themes.

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace
| Hat / Role | Reasoning Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Tool & Omni-Graph Evidence |
|---|---|---|
| `Content Creator & Storyteller` | `CoG + Self-Ask`: Replaced "dense executive bullet memo" model with **5-Beat Visual Blog Arc**: *Cold Open Story -> Pictorial Truth (Chart/Diagram) -> Theory & Logic Formula -> Layman Example -> Action & Agent Pack*. | Audited `01_agentic_org_and_on_the_loop_control.md` (`64L`), `README.md` (`125L`), `session_highlights.md` (`124L`). |
| `Kindergarten Simplifier` | `Self-Ask`: Verified every architectural abstraction (`On-the-Loop`, `Normalization of Deviance`, `Paving Desire Paths`, `Two-Pizza Pod Splitting`) gets a 3-sentence everyday analogy before heavy cloud terminology. | Verified `<blockquote class="callout-glass">` support in `scripts/build-docs.py:406-425`. |
| `Systems Architect` | `ToT + GoT`: Rejected creating a duplicate custom subagent (causes prompt drift vs repo rules). Selected upgrading `.agents/skills/reinvent-content-curator/` (`SKILL.md` + `SESSION-EXTRACTOR-V2.md`) and modularizing `README.md` via `deep_dive_*.md` `.problem-card` files. | Verified `build_sessions_catalog` (`scripts/build-docs.py:728-889`), `render_markdown` (`285-579`), and `.agents/skills/` inventory. |
| `Forensic Auditor & Scientist` | `ReAct + Reflexion`: Confirmed `mermaid@10.9.1` CDN and `sanitize_mermaid` regex boundaries (`128-148`) safely preserve `quadrantChart`, `xychart-beta`, `stateDiagram-v2`, `sequenceDiagram`, and `timeline`. Flagged missing quantitative bounds (`Stanford` hiring slope numbers, full `6`-model matrix) for explicit `Observed` vs `Structural Model` labeling or optional Session Chat Assistant query. | Verified Omni-Graph (`ws: re-Invent`: `747` nodes, `1432` edges, `fidelity_score: 1.0`, converged; `files: []` empty for Markdown docs, so direct `<=150L` reads performed). Verified `PR #10` (`95eaf84`) live deploy HTTP 200. |

### Authoritative Strategic Decisions (Delegated Editorial Mandate)
| Strategic Fork | Authoritative Resolution | Rationale |
|---|---|---|
| **1. Separate Agent vs Skill Upgrade** | Upgrade existing `.agents/skills/reinvent-content-curator/` + add companion `SESSION-EXTRACTOR-V2.md`; zero duplicate custom subagent. | Prevents instruction drift with `AGENTS.md` while embedding strict editorial, diagram-selection, and gap-query standards directly where authoring runs. |
| **2. Prose vs Pictorial Truth** | Enforce **Visual-First Budget**: maximum `3-4` crisp sentences per prose paragraph before a `Mermaid` diagram, `quadrantChart`, `stateDiagram-v2`, `sequenceDiagram`, `tree`, `KaTeX` formula, or truth-exposing comparison table. | Exposes causal mechanics and trade-offs instantaneously in the `1240px` interactive canvas rather than burying readers in `100s` of lines of commentary. |
| **3. Theory + Logic + Layman Triad** | Require explicit separation of **First-Principles Theory**, **Formal/Logical Rule (`KaTeX` or `decision gate`)**, and **Layman Real-World Example** in every deep-dive pillar. | Bridges `L000`–`L400` mastery: executives/beginners understand intuitively via story, while Staff/Principal engineers inspect deterministic bounds and code. |
| **4. Missing Session Numbers** | Strictly label qualitative shapes *(Structural Model)* or issue a **Session Assistant Follow-Up Query Pack** before plotting any quantitative values—never fabricate metrics. | Preserves forensic credibility and Epistemic Boundary compliance (`0` hallucinated data). |
| **5. `Day-N` & `Level` Architecture (`@vadde` Ruling)** | Remove `Day-1` / `Day-N` completely from posts, badges, search breadcrumbs, IDs, and routes; treat `Level` (`L100`–`L500`/`Keynote`) strictly as an informational label pill only—upgrade existing posts in place rather than spawning multi-level duplicates, and never embed `day-1__l300` in URL anchors, IDs, or prose. | Same topic can span multiple conference days and evolve in depth over time; permalink URLs (`#session-2026-...`, `#topic-2026-...`) must remain timeless and day/level-invariant. |
| **6. Prompt Packs & Broadcast Pictorials** | Document both the upgraded Master Session Extractor Prompt (`SESSION-EXTRACTOR-V2.md`) and ad-hoc per-topic deep-probe questions cleanly, AND enable Broadcast cards (`build_announcements_catalog` / `_render_announcements_section`) to render Markdown stories + Mermaid pictorials rather than dropping announcement bodies. | Fulfills dual editorial workflow (Human Pair-Programmer -> Session Assistant -> Pictorial Portal) across both Broadcast posts and Session Workbenches. |

---

## 3. Approved Prompt Manifest (Immutable Desired State)

> **LOCKED CONTRACT:** Once ratified by `@vadde` at Gate 1, this improved prompt is the
> immutable Desired State reconciled across Gate 2 (`PRD-005`), Gate 3 (`SPEC-007`), and Gate 4 (`Verify`).

```text
ROLE / HATS:
  - Technical Content Creator & Editorial Storyteller, Kindergarten Simplifier,
    Principal Enterprise Architect, GenAI Agent-Context Engineer, Forensic Scientist,
    and Superpower-101 SDLC Enforcer.

OBJECTIVE:
  1. Establish an authoritative, reusable Visual-First Content & Curation Strategy
     (upgrading `reinvent-content-curator` + shipping `SESSION-EXTRACTOR-V2.md`).
  2. Apply this rubric immediately to transform our two existing published flagship
     posts (`01_agentic_org_and_on_the_loop_control.md` and `Day-1__L300` Teams
     Models Workbench) into storytelling, diagram-driven, theory-grounded,
     layman-accessible signature reads.

USER OUTCOME / LURE METRIC:
  - Human readers understand the central paradox, mental models, and real-world stakes
    within 20 seconds via clean pictorials + everyday analogies, while Staff engineers
    and coding agents gain executable invariants, failure-recovery logic, and copy-ready
    Agent Context Packs.

IN SCOPE:
  - Authoring & visual-diagram guidelines (`reinvent-content-curator/SKILL.md` v2).
  - Companion `SESSION-EXTRACTOR-V2.md` (updated Session Assistant prompt + reusable
    diagram/chart recipes + Session 1 optional deep-probe questions).
  - Complete overhaul of the 2 existing flagship posts (`2026/announcements/01_...` and
    `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/`),
    modularized cleanly (`README.md` + `deep_dive_*.md` modules + verified `.py` module).
  - Minimal deterministic `scripts/audit_*` or `build-docs.py` adjustments strictly if
    needed to preview Broadcast social cards cleanly or validate new diagram blocks without
    regressing existing `18` CI gates.

EXPLICIT NON-GOALS (HARD FREEZES):
  - Zero curation or publishing of the remaining 6 uncurated `2026/` sessions inside `TASK-006`.
  - Zero fabricated metrics, fake percentages, or unverified slide transcripts.
  - Zero changes to core portal navigation, filter rails, themes, or zoom physics shipped in `TASK-005`.
  - Zero `Day-N` badges/segments or `day-N__lXXX` tokens anywhere in posts, anchors, routes, or `manifest.json`.
  - Zero duplicate multi-level posts for the same topic (upgrade in-place cleanly).

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - Raw media (`*.png`, `Screenshot*`) and `session_highlights.md` remain untracked & unreferenced.
  - Strictly obey 4-Gate SDLC pause checkpoints (`TASK-006 -> PRD-005 -> SPEC-007 -> Gate 4`).
  - Verify every Mermaid diagram renders cleanly headless (`0` syntax/console errors) before PR.

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [x] Gate 1: `TASK-006` Manifest ratified by `@vadde` (`MANIFEST_LOCKED`).
  - [x] Gate 2: `PRD-005` approved (Persona rhythm, Visual-First Data Inventory, Content Constitution, Day/Level Invariants).
  - [x] Gate 3: `SPEC-007` approved (Diagram/Chart contracts, Post file architecture, Gate checks).
  - [x] Gate 4: Verification suite + PR checks verified locally; ready for PR & `@vadde` merge confirmation.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: Visual-First AWS re:Invent Content Engine & Flagship Refactors (TASK-006)
|-- Epic E1: Editorial Operating System & Reusable Skill Upgrade
|   |-- Story S1.1: Upgrade `.agents/skills/reinvent-content-curator/SKILL.md` (Story -> Pictorial -> Theory/Logic -> Layman) -> PRD-005 / SPEC-007
|   `-- Story S1.2: Create `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` (V2 Assistant Prompt + Chart Cookbook + Gap Protocol) -> PRD-005 / SPEC-007
`-- Epic E2: Flagship Two-Post Overhaul (Before New 2026 Sessions)
    |-- Story S2.1: Rewrite `2026/announcements/01_agentic_org_and_on_the_loop_control.md` (Punchy Story Hook, Visual/Delta Clarity, Deep Agent Briefing) -> PRD-005 / SPEC-007
    `-- Story S2.2: Modularize & Re-architect `2026/Day-1__L300 - .../` (`README.md` Story + Pictorial Core, `deep_dive_*.md` Modular Cards, `on_the_loop_ownership_gate.py`) -> PRD-005 / SPEC-007
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-02 13:18` | `Reconciler (PR #10)` | `GATE 4 REVIEW -> DEPLOYED` | `PR #10` (`95eaf84`) live on `vadde.github.io/re-Invent/` (`HTTP/2 200`, `Docs Publish & Deploy` green) |
| `2026-12-02 13:30` | `IntakeController` | `INTAKE -> CLARIFIED` | Created `feat/content-strategy-and-flagship-posts`, authored `TASK-006`, audited renderer & existing 2 posts |
| `2026-12-02 13:36` | `IntakeController` | `CLARIFIED -> MANIFEST_LOCKED` | Ratified via `@vadde` `"proceed"` + `Day-N` removal / `Level`-as-label-only + Prompt documentation mandate; unlocked `PRD-005` |
| `2026-12-02 13:37` | `ProductOwnerController` | `MANIFEST_LOCKED -> PRD_REVIEW` | Authored `specs/PRD-005-content-strategy-and-flagship-posts.md` with Forensic Data Inventory & FR-1..FR-7 |
| `2026-12-02 13:57` | `ReconcilerController` | `VERIFIED (GATE 4)` | Upgraded `reinvent-content-curator` v2 + `SESSION-EXTRACTOR-V2.md`, eradicated `Day-N` routes (`Gate 18`), enabled Broadcast pictorials, rebuilt both flagship posts strictly from transcript truth, verified `9/9` Mermaid SVGs + `4` KaTeX across `4` glass themes & mobile `390px` |
