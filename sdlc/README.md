# 🎛️ SDLC Control Plane & Reconciliation Architecture

`vadde/re-Invent` operates as a **Kubernetes-inspired Control Plane** with explicit
reconciliation loops from raw user intent all the way through live GitHub Pages deployment.

---

## 1. The Control-Plane Tree & Reconciliation Loop

```text
Level 0: Raw Prompt (Intent)
   │
   ▼  [Controller 1: Intake & Metaprompt Reconciler]
   │  Audit clarity, surface Known Unknowns, refine Prompt, get Tie-Breaker approval
   ▼
etcd Proof-of-Record: sdlc/manifests/TASK-XXX.md  (Immutable ApprovedPrompt)
   │
   ▼  [Controller 2: Product Owner Controller]
   │  Decompose ApprovedPrompt -> Initiative -> Epics -> Features/Stories -> Acceptance Criteria
   ▼
   ▼  [Controller 3: Principal Architect & UX Visionary Controller]
   │  Author/Update Specs (specs/SPEC-XXX.md), run Praise vs Critique Quadrant
   ▼
   ▼  [Controller 4: Leaf Implementation Controller]
   │  Execute atomic branch changes strictly conforming to Spec + Skill invariants
   ▼
   ▼  [Controller 5: Verification, Security & Deployment Reconciler]
   │  Reconcile ObservedState == DesiredState via make ci, PR review, & Pages CD
```

---

## 2. Directory Layout

- `sdlc/manifests/TASK-TEMPLATE.md` — Canonical `TaskManifest` schema (`reinvent.vadde.dev/v1alpha1`)
- `sdlc/manifests/TASK-XXX-*.md` — Immutable approved prompt manifests & reconciliation logs
- `sdlc/status-board.md` — Observed vs Desired state board across tasks, epics, and specs
- `sdlc/ROADMAP.md` — Multi-year phased evolution of the Vision 2500 portal & content
- `sdlc/CHANGELOG.md` — Semantic release and governance history

---

## 3. Reconciliation States

Every non-trivial task progresses monotonically through these control-plane states:

| State | Meaning | Exit Gate |
|---|---|---|
| `INTAKE` | Raw prompt received; gaps audited | Clarity check + Tie-Breaker questions |
| `CLARIFIED` | User answered architectural forks | Draft `ApprovedPrompt` synthesized |
| `MANIFEST_LOCKED` | Approved prompt persisted to `sdlc/manifests/` | User ratifies prompt & master plan |
| `PLANNED` | Epics, Stories & Specs ratified | `specs/SPEC-XXX.md` complete |
| `IN_PROGRESS` | Leaf implementation active on feature branch | Zero spec drift (`Spec-First`) |
| `VERIFIED` | `make ci` + security + browser checks green | Exit code `0` & clean `git status` |
| `DEPLOYED` | Merged via PR to `main`; GitHub Pages live | HTTP 200 on live portal & `status-board.md` synced |

---

## 4. Fast-Track Exemption Boundary

To avoid bureaucratic drag, pure single-line typo corrections, link text edits, or
dependency patch bumps with **zero behavioral, UX, security, or schema changes** may
use a **Fast-Track Chore** commit without creating a new `TASK-XXX` manifest. Every
feature, UI/UX change, architectural shift, or new session workflow **MUST** run the full
Control-Plane loop.
