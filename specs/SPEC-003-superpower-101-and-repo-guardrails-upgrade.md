# SPEC-003: Superpower 101 & Repository Guardrails Technical Specification

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-003
  parentManifest: TASK-002
  parentPrd: PRD-001
  owner: "@vadde"
  status: RATIFIED # Approved at Gate 3 by @vadde; unlocking Gate 4 implementation
  branch: docs/human-ai-pair-programming-guardrails
  hardFreeze:
    - "Zero edits to scripts/, docs/site/, 2026/, specs/SPEC-002-vision-2500-experience-and-architecture.md, or ~/.gemini/config/hooks.json"
```

---

## 1. Architecture & Layering Blueprint

To satisfy [`PRD-001`](PRD-001-human-ai-pair-programming-and-genai-standards.md) (`FR-1`..`FR-7`) without polluting pure-backend repositories or creating conflicting directives across rule files, governance changes follow a strict **3-Tier Non-Overlapping Architecture**:

```text
Tier 0 (Always-Loaded Global Constitution): ~/.gemini/config/rules/
|-- 00-superpower-101-agent-constitution.md   [FR-1..FR-4, Pillar I..IX, Rollback Rule]
|-- 00-omni-graph-mandatory-retrieval.md      [FR-6 Partial-Index Resilience Extension]
`-- 01-ban-browser-subagent.md                [UNCHANGED]
         |
         | (Lazy-Loaded On UI/UX Tasks Only — Zero Noise on Backend/CLI Repos)
         v
Tier 1 (Global Reusable Design Skill): ~/.gemini/config/skills/
`-- isomorphic-glass-genai-ux/SKILL.md       [FR-4 Isomorphic Glass + Agent Context]
         |
         | (Specializes Global Principles Without Contradiction)
         v
Tier 2 (Repository Control Plane & Templates): vadde/re-Invent/
|-- AGENTS.md + .agents/rules/00..03          [Strict 4-Gate + Smart Tiering + PRD Gate]
|-- .agents/skills/metaprompt-refiner         [1-by-1 Layman Q&A + Role/Reasoning Ledger]
|-- .agents/skills/reinvent-uiux-2500         [Isomorphic Glass Depth + Progressive Density]
|-- .agents/skills/reinvent-content-curator   [Forensic Data Inventory + Agent Context Pack]
`-- specs/PRD-TEMPLATE.md + sdlc/             [Formal PRD Layer + TASK-TEMPLATE Alignment]
```

### Intellectual Honesty Quadrant (`ToT / Anti-Yes-Man Review`)

| Option Evaluated | Decision | Blast Radius & Rationale |
|---|---|---|
| **Put Isomorphic Glass CSS details into global `rules/` vs a global `skill/` (`~/.gemini/config/skills/`)** | **CHOSE Global `skill/` + Repo Rule `03`** | Global `rules/` inject into *every* conversation (`AWS`, `DSA`, `PolyTuring`, CLI/backend repos). Placing reusable Isomorphic Glass specs in a global skill loads them automatically on *any* UI task while keeping global `rules/` crisp and backend-safe. |
| **Trigger `POST /api/ingest` on `re-Invent` vs Partial-Index Protocol** | **CHOSE Partial-Index Protocol** | Global Rule D (`00-omni-graph-mandatory-retrieval.md` line 46) explicitly forbids `POST /api/ingest` on watched workspaces with `total_nodes > 0` (`re-Invent` live-watch rose from `78 -> 118` nodes automatically on edits). Repo Rule `00` enforces `/api/workspaces` coverage checks + sibling lookups + safe `<=150L` reads instead. |
| **Run full `make docs-build` on local dirty tree vs isolated `make ci` verification** | **CHOSE Isolated Verification + Zero `docs/site/` Diff** | `scripts/test-docs.sh` lines 23-26 invoke `scripts/build-docs.sh` if `_site/` is absent, which would scan untracked local `2026/` markdown drafts and mutate tracked `docs/site/`. Gate 4 verification must run `make security-check`, `make test-boxes`, `make test`, `make lint`, verify `test-docs.sh` in a clean temp worktree (no untracked drafts), and assert `git diff docs/site/ scripts/` is empty. |

---

## 2. Exact File-by-File Change Matrix (`Gate 4 Execution Plan`)

### Track A — Pre-Edit Backup Snapshot (`FR-7` Non-Git Global Safety)
Because `~/.gemini/config` is `GLOBAL_NOT_GIT_REPO`:
1. Before editing any global file, snapshot existing `~/.gemini/config/rules/` and `~/.gemini/config/skills/` to `~/.gemini/config/backups/TASK-002-pre-upgrade-<UTC_TS>/`.
2. After edits, verify exact delta via `diff -ruN ~/.gemini/config/backups/TASK-002-pre-upgrade-<UTC_TS>/rules ~/.gemini/config/rules` so zero unintended deletions occur and instant rollback exists.

### Track B — Global Superpower 101 & Skills (`~/.gemini/config/`)

| Target File | Planned Additions & Structural Deltas | Preserved Invariants |
|---|---|---|
| `~/.gemini/config/rules/00-superpower-101-agent-constitution.md` | 1. **Pillar I (7-Hat Role-Play)**: Expand 4 lenses to explicit Turn-0 Role Hats (`Kindergarten Simplifier`, `Metaprompt & Intake Architect`, `Product Owner`, `GenAI UX & Context Futurist`, `Systems & K8s Architect`, `Forensic Security & Quality Auditor`, `Senior Pair Programmer / Research Scientist`).<br>2. **Pillar II (Collaboration Contract)**: Add **(a)** *One-by-One Plain-English Tie-Breaker Law* (strictly 1 layman question at a time unless user requests a batch), **(b)** *Explicit Stop-and-Raise-Hand Triggers*, **(c)** *Full Proof in Chat & Artifacts* (compact Role-by-Role + ToT/GoT + graph trace), and **(d)** *Non-Git Snapshot Rule* before mutating external configs.<br>3. **Pillar III (`GoT` Added)**: Add #7 **Graph of Thoughts (`GoT`)** covering cross-module dependencies, feedback loops, and non-linear blast radius.<br>4. **Pillar VI (SDD + PRD + 4-Gate Smart Tiering)**: Update flow to `Level-0 Prompt -> PRD -> Tech Spec -> Test -> Implement -> Verify -> Living Doc`; define **Smart Tiering** (`Substantive = 4-Gate Checkpoints`, `Isolated Bugfix = Inline Micro-Spec`, `Pure Typo/Formatting = Fast-Track Chore`).<br>5. **New Pillar IX (Future-First GenAI UX & Forensic Data Law)**: Codify *"Think 100+ Years Ahead"*, *"Every Data Point Counts"* (mandatory data inventory before UI/artifact design), and *"Dual Human + AI-Agent Context First"*.<br>6. **Battlecard Row Additions**: Add rows for `Questioning`, `Proof Transparency`, and `Data & Context Readiness`. | Keep ALL existing Rumsfeld Matrix rules, Pillars I–VIII core invariants, Zero-Yes-Man mandate, and Zero-Hallucination test rules intact. |
| `~/.gemini/config/rules/00-omni-graph-mandatory-retrieval.md` | Add **Section 5.E — Partial-Index Coverage & Sibling-Workspace Protocol**: check `/api/workspaces` & `/api/galaxies` before assuming empty results mean missing symbols; report partial coverage explicitly; consult indexed sibling repos when cross-referencing patterns; use targeted `<=150L` `read_file` without running `POST /api/ingest` on active watched workspaces (`total_nodes > 0`). | Preserve all `PreToolUse` gates (`<=150L` code, `<=450L` docs, banned recursive grep, `/api/references` check, Rule D zero-ingest ban, Fail-Safe Section 5). |
| `~/.gemini/config/skills/isomorphic-glass-genai-ux/SKILL.md` *(NEW)* | Create reusable design skill covering **Isomorphic Glass Physics** (`Mica`, `Acrylic`, `Aero`, `Holo`, `Matrix`, `Liquid Glass` — directional specular rim lighting, surface hierarchy, theme contrast contrast-lock), **Progressive Signal Density**, **Forensic Data-Point Inventory Workflow**, and **Dual Human + AI-Agent Context Capsule Patterns**. | Pure lazy-loaded skill metadata (`SKILL.md` YAML frontmatter); zero overhead on backend/CLI sessions. |

### Track C — `vadde/re-Invent` Repo Rules, Templates & Skills

| Target File | Exact Planned Modifications | Verification Check |
|---|---|---|
| `AGENTS.md` | Update Operating Rules summary for **Gate 1 Manifest -> Gate 2 PRD -> Gate 3 Spec -> Gate 4 Verify**, Smart Tiering, 1-by-1 Layman Q&A, and Full Proof in Chat. | `audit_links_and_anchors.py` + `audit_ascii_boxes.py` |
| `.agents/rules/00-omni-graph-mandatory-retrieval.md` | Expand from 7 lines to full repo specialization of global Rule `00`: document partial-index verification (`/api/workspaces`, `/api/galaxies`), sibling workspace lookup (`DSA`, `AWS`, `GenAI`), and `<=150L` read bounds cleanly. | Markdown / YAML check |
| `.agents/rules/00-repo-constitution.md` | Align Multi-Hat table to the 7 Role Hats (adding `GenAI UX & Context Futurist`), add mandatory **Full Reasoning & Proof Standard (`CoG/CoT/GoT/ToT/Self-Ask/ReAct/Reflexion`)**, **1-by-1 Layman Q&A**, and **Non-Code Governance First** invariants. | ASCII table alignment |
| `.agents/rules/01-metaprompt-control-plane-protocol.md` & `.agents/skills/metaprompt-refiner/SKILL.md` | Upgrade control-plane diagram & loop: mandate `1-by-1 Plain-English Tie-Breaker Q&A`, Role/Reasoning Proof Table, and handoff into `specs/PRD-XXX.md` (Gate 2) before `SPEC-XXX.md` (Gate 3). | Pure ASCII inside diagram (`make test-boxes`) |
| `.agents/rules/02-sdlc-reconciliation-lifecycle.md` & `sdlc/README.md` | Upgrade K8s Controller flow to strict **4-Gate Checkpoints (`Manifest -> PRD -> Spec -> Verify & PR`)** and **Smart Tiering Table** (`Substantive`, `Isolated Bugfix`, `Fast-Track Typo`), plus Reconciliation State `PRD_REVIEW`. | Pure ASCII inside diagram (`make test-boxes`) |
| `specs/PRD-TEMPLATE.md` *(NEW)* & `sdlc/manifests/TASK-TEMPLATE.md` | Add canonical `PRD-TEMPLATE.md` (`Personas [Human + GenAI Agent]`, `Forensic Data Inventory`, `Creative UX & Telemetry Pillars`, `Must/Should/Won't Scope`, `Hard Freezes`, `Gate 2 Exit Criteria`); upgrade `TASK-TEMPLATE.md` with Role/Reasoning/Omni-Graph proof table and `PRD-XXX` refs. | Pure ASCII diagram + clean YAML |
| `.agents/rules/03-uiux-vision-2500-standards.md` | Preserve Laws 1–5 & `DSA` UX Physics; add **Law 6 — Dual Human + Agent-Context Output (`Copy Agent Context Pack`)** and **Law 7 — Forensic Data-Point Surfacing & Progressive Isomorphic Glass** (`Mica / Acrylic / Aero / Holo / Matrix / Liquid`). Note explicitly: rule/contract only (`SPEC-002` implementation remains frozen until `TASK-002` merges). | Table & link hygiene |
| `.agents/skills/reinvent-uiux-2500/SKILL.md` & `.agents/skills/reinvent-content-curator/SKILL.md` | Upgrade skill checklists for **Forensic Data-Point Inventory** (session Day, Level, Agent Control Loop mode, Failure/Pager bounds, Trade-off Constellation) + **Agent Context Pack (`.md`)** deliverable template alongside LinkedIn/X drafts. | YAML frontmatter + Pure ASCII box |
| `sdlc/ROADMAP.md`, `sdlc/status-board.md`, `sdlc/CHANGELOG.md` | Reconcile `TASK-002` governance milestone and note `PRD-001` / `SPEC-003` cleanly (`EPIC-02..05` remain frozen until post-merge kickoff). | `make test-boxes` |

---

## 3. Global vs. Repo Rule Conflict Audit Matrix

| Rule Concern | Global Anchor (`~/.gemini/config/rules/`) | Repo Extension (`re-Invent/.agents/`) | Conflict Check |
|---|---|---|---|
| **Code Read Limit** | `00-omni-graph`: `<=150L` code / `<=450L` docs; no blind grep; no `POST /api/ingest` on active watched repos | `.agents/rules/00-omni-graph`: Enforces identical limits + adds partial-index reporting & sibling lookup (`DSA`, `AWS`, `GenAI`) | **0 Conflicts** (Strict superset) |
| **Browser Automation** | `01-ban-browser-subagent`: Ban `browser_subagent`; use Playwright MCP or Chromium runner | Unchanged; Playwright checks obey `01-ban-browser-subagent` | **0 Conflicts** |
| **Workflow & Gates** | `00-superpower-101` Pillar VI: `Prompt -> PRD -> Spec -> Verify` + 4-Gate w/ Smart Tiering | `01-metaprompt` + `02-sdlc` + `AGENTS.md`: Concrete `TASK-XXX -> PRD-XXX -> SPEC-XXX -> make ci + PR` | **0 Conflicts** (Concrete instantiation) |
| **Design Craft** | `00-superpower-101` Pillar IX (`100 Years Ahead / Data / Dual Context`) + lazy `isomorphic-glass-genai-ux` skill | `03-uiux-vision-2500` + `reinvent-uiux-2500` + `reinvent-content-curator` | **0 Conflicts** (General -> Special) |
| **Site Security** | `00-superpower-101` Rumsfeld + Rollback | `04-security-sanitization-mandate`: Zero raw screenshots, `111122223333`, Node-24 Actions | **0 Conflicts** (Additive domain security) |

---

## 4. Gate 4 Verification & Acceptance Protocol

1. **Global Diff Verification**: `diff -ruN ~/.gemini/config/backups/TASK-002-pre-upgrade-<UTC_TS>/rules ~/.gemini/config/rules` confirms only intended additive enhancements exist and zero hook scripts were broken.
2. **Repo Hygiene & Box/Syntax Gates**: Run `make security-check`, `make test-boxes`, `make test`, `make lint`, and `python3 scripts/audit_links_and_anchors.py` (verifying zero local filesystem URI or machine path leaks, zero broken tables/ASCII boxes, and zero Python/Ruff failures).
3. **Hard-Freeze Verification**: Verify `git diff --name-only main` touches ONLY governance/spec/docs paths (`AGENTS.md`, `.agents/`, `sdlc/`, `specs/`) and `git diff -- docs/site scripts` outputs **zero bytes**.
4. **Isolated `make docs-test` Verification**: Run `scripts/test-docs.sh` in a temporary clean git worktree matching the feature branch (excluding untracked local `2026/` drafts) so the production 16-gate suite is proven green without polluting `docs/site/`.
5. **PR & Remote CI (`Gate 4` Final Review)**: Open Pull Request from `docs/human-ai-pair-programming-guardrails` to `main`, verify all CI jobs pass on GitHub, and pause before final merge confirmation.
