# 🎛️ SDLC Control Plane & Reconciliation Architecture

`vadde/re-Invent` operates as a **Kubernetes-inspired Control Plane** with **Strict 4-Gate Checkpoints**, running continuous reconciliation loops from raw user intent through verified GitHub Pages deployment.

---

## 1. The 4-Gate Control-Plane Tree & Reconciliation Loop

```text
Level 0: Raw Prompt (Intent)
   |
   v  [Controller 1: Intake & Metaprompt Reconciler -- GATE 1]
   |  Query Omni-Graph coverage, ask 1-by-1 layman Tie-Breaker questions, log Role proof
   v
etcd Proof-of-Record: sdlc/manifests/TASK-XXX.md  (MANIFEST_LOCKED on user approval)
   |
   v  [Controller 2: Product Owner Controller -- GATE 2]
   |  Audit personas (Human + GenAI Agent), "Every Data Point Counts" inventory, Non-Goals
   v
Product Contract: specs/PRD-XXX.md                (RATIFIED on user approval)
   |
   v  [Controller 3: Principal Architect & UX Futurist Controller -- GATE 3]
   |  Design SPEC-XXX, conflict matrix, Intellectual Honesty ToT/GoT, rollback & test plan
   v
Technical Blueprint: specs/SPEC-XXX.md             (RATIFIED on user approval)
   |
   v  [Controller 4: Leaf Implementation Controller]
   |  Snapshot external configs if non-Git; execute atomic branch changes (zero spec drift)
   v
   v  [Controller 5: Verification, Security & PR Reconciler -- GATE 4]
   |  Verify via security-check, clean-worktree ci, PR checks & pause for merge approval
```

---

## 2. Directory Layout

- `sdlc/manifests/TASK-TEMPLATE.md` — Canonical `TaskManifest` schema (`reinvent.vadde.dev/v1alpha1`)
- `sdlc/manifests/TASK-XXX-*.md` — Immutable approved prompt manifests & reconciliation logs (`Gate 1`)
- `specs/PRD-TEMPLATE.md` & `specs/PRD-XXX-*.md` — Product Requirements Documents (`Gate 2`)
- `specs/SPEC-XXX-*.md` — Technical Specifications & Conflict Matrices (`Gate 3`)
- `sdlc/status-board.md` — Observed vs Desired state board across tasks, epics, PRDs, and specs
- `sdlc/ROADMAP.md` — Multi-year phased evolution of the Vision 2500 portal & governance
- `sdlc/CHANGELOG.md` — Semantic release and governance history

---

## 3. Reconciliation States

Every Tier-1 substantive task progresses monotonically through these control-plane states:

| State | Meaning | Gate / Exit Proof |
|---|---|---|
| `INTAKE` | Raw prompt received; Omni-Graph coverage & gaps audited | Clarity check + 1-by-1 Tie-Breaker questions |
| `CLARIFIED` | User answered forks one by one; `TASK-XXX` drafted | Full Role/Reasoning proof presented |
| `MANIFEST_LOCKED` | Gate 1 approved & locked in `sdlc/manifests/` | User ratifies `ApprovedPrompt` |
| `PRD_REVIEW` | `specs/PRD-XXX.md` drafted with Data Inventory & Personas | User reviews Gate 2 PRD |
| `PRD_RATIFIED` | Gate 2 approved; unlocks Technical Spec authoring | User approves `PRD-XXX` |
| `GATE_3_REVIEW` | `specs/SPEC-XXX.md` drafted with Conflict & Test Matrix | User reviews Gate 3 Spec |
| `IN_PROGRESS` | Leaf implementation active on feature branch | Non-Git backup (if global) + zero spec drift |
| `VERIFIED` | Security, boxes, lint, & clean-worktree `ci` green on PR | Pause at Gate 4 for user merge green-light |
| `DEPLOYED` | Merged via PR to `main`; Pages verified live | HTTP 200 (if site touched) + `status-board.md` synced |

---

## 4. Smart Tiering Exemption Boundary

| Tier | Scope | Required Process |
|---|---|---|
| **Tier 1: Substantive** | Features, UI/UX systems, schema/governance updates, multi-module shifts | Full 4-Gate Checkpoints (`TASK-XXX -> PRD-XXX -> SPEC-XXX -> Gate 4 PR Verify`). |
| **Tier 2: Isolated Bugfix** | Single-module deterministic fix with repro & zero UX/schema drift | Inline micro-spec (root cause + Omni-Graph trace) + fix + regression test. |
| **Tier 3: Fast-Track Chore** | Pure single-line typo, Markdown whitespace, or dependency patch bump with zero behavioral/security change | Direct branch fix + syntax/lint verification. Never disguise code/UI changes as Fast-Track. |
