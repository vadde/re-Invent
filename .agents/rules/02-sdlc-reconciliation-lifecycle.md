# Rule 02: Kubernetes-Style SDLC Reconciliation Lifecycle

> **Operating Pattern:** Top-down **Orchestrator -> Domain Controllers -> Leaf Executors**,
> running strict **4-Gate Checkpoints** with continuous reconciliation loops until `ObservedState == DesiredState`.

---

## 1. Strict 4-Gate Control-Plane Hierarchy

```text
                       +-----------------------------------+
                       |   ORCHESTRATOR (Turn-0 Context)   |
                       | Reads Omni-Graph + Manifest Board |
                       +-----------------+-----------------+
                                         |
   +-------------------+-----------------+-----------------+-------------------+
   v                   v                                   v                   v
[GATE 1]            [GATE 2]                            [GATE 3]            [GATE 4]
IntakeController -> ProductOwnerController ----------> ArchitectController -> Leaf & Reconciler
TASK-XXX (Prompt)   PRD-XXX (Why/Personas/Data/UX)      SPEC-XXX (Design/Risk) Code -> CI -> PR
(User Approval)     (User Approval)                     (User Approval)       (User Merge Approval)
```

### Controller Responsibilities & Exit Gates

1. **Controller 1 — `IntakeController` (`Gate 1`: Level-0 Metaprompting)**:
   - Runs Omni-Graph coverage check + repo audit; resolves Known Unknowns **one simple layman question at a time**; writes `sdlc/manifests/TASK-XXX.md` (`CLARIFIED`) with Role/Reasoning proof.
   - **Gate 1 Pause**: User ratifies `ApprovedPrompt` (`MANIFEST_LOCKED`).
2. **Controller 2 — `ProductOwnerController` (`Gate 2`: Formal PRD & Data Inventory)**:
   - Establishes audience/personas (Human readers + Modern GenAI Engineers/Agents), runs **"No Data Point Left Behind"** forensic inventory, defines creative outcomes, MoSCoW scope, Hard Freezes, and acceptance targets in `specs/PRD-XXX.md`.
   - **Gate 2 Pause**: User approves `PRD-XXX` (`RATIFIED`).
3. **Controller 3 — `ArchitectController` (`Gate 3`: Technical Spec & Conflict Audit)**:
   - Authors `specs/SPEC-XXX.md` with architecture boundaries, exact file-by-file matrix, **Intellectual Honesty Quadrant (`ToT / GoT` Praise vs Critique)**, conflict check, rollback snapshot plan, and deterministic test protocol.
   - **Gate 3 Pause**: User approves `SPEC-XXX` (`RATIFIED`).
4. **Controller 4 — `LeafImplementationController` (Surgical Execution)**:
   - Branches cleanly from `main`; executes non-Git backups (if external config targeted) and implements strictly within ratified spec boundaries (**Spec-Drift Prohibition** — stop and update PRD/Spec first if reality shifts).
5. **Controller 5 — `ReconcilerController` (`Gate 4`: Verification, Security & PR Readiness)**:
   - Runs full local verification (`make security-check`, `make test-boxes`, `make test`, `make lint`, plus isolated clean-worktree `make docs-test` so untracked local `2026/` drafts never pollute `docs/site/`), checks Playwright on UI changes, opens PR, confirms remote CI green, and pauses for final human merge confirmation before updating `sdlc/status-board.md` & `CHANGELOG.md` to `DEPLOYED`.

---

## 2. Smart Tiering Boundary (Avoiding Ceremony Drag Without Shortcuts)

| Tier | Applies To | Required Governance Rigor |
|---|---|---|
| **Tier 1: Substantive** | New features, UI/UX design, schema/governance updates, multi-module changes | **Full 4-Gate Checkpoints** (`TASK-XXX -> PRD-XXX -> SPEC-XXX -> Gate 4 PR Verify`). |
| **Tier 2: Isolated Bugfix** | Single-module deterministic bug with reproducible failure & zero schema/UX drift | Inline root-cause + Omni-Graph blast-radius micro-spec, minimal fix, regression proof. |
| **Tier 3: Fast-Track Chore** | Pure single-line typo fixes, Markdown whitespace, or dependency patch bumps with zero behavior/security impact | Direct edit on branch + lint/sanity verify. Never disguise logic/UI edits as Fast-Track. |

---

## 3. Continuous Documentation & Full Proof Standard

- Print **Full Proof in Chat & Docs** at every substantive gate (Role-by-Role breakdown, `ToT / GoT` pros & cons, and verified Omni-Graph/tool outputs).
- Any PR modifying portal behavior, rules, skills, or gates MUST reconcile `specs/`, `.agents/`, `sdlc/status-board.md`, `sdlc/CHANGELOG.md`, and `README.md` in the same PR.
