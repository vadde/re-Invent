# Rule 02: Kubernetes-Style SDLC Reconciliation Lifecycle

> **Operating Pattern:** Top-down **Orchestrator → Domain Controllers → Leaf Executors**,
> running continuous reconciliation loops until `ObservedState == DesiredState`.

---

## 1. Control-Plane Hierarchy

```text
                        ┌───────────────────────────────┐
                        │  ORCHESTRATOR (Turn 0 Brain)  │
                        │  Reads etcd Manifest + Status │
                        └───────────────┬───────────────┘
                                        │
        ┌───────────────────────────────┼───────────────────────────────┐
        ▼                               ▼                               ▼
┌───────────────────┐         ┌───────────────────┐         ┌───────────────────┐
│ Controller 1 & 2  │         │   Controller 3    │         │  Controller 4 & 5 │
│ Intake & PO Tree  │────────►│ Architect & UX    │────────►│ Leaf Build & Gate │
│ (Prompt -> Epics) │         │ (Spec + Critique) │         │ (Code -> CI -> CD)│
└───────────────────┘         └───────────────────┘         └───────────────────┘
```

### Controller Responsibilities & Exit Gates

1. **Controller 1 — `IntakeController` (Level-0 Metaprompting)**:
   - Reads raw prompt and repo state; asks Tie-Breaker questions for Known Unknowns; drafts `sdlc/manifests/TASK-XXX.md`.
   - **Exit Gate**: User ratifies the improved prompt (`MANIFEST_LOCKED`).
2. **Controller 2 — `ProductOwnerController` (Top-of-Tree Decomposition)**:
   - Gains deep user/audience insight first.
   - Breaks `ApprovedPrompt` into **Initiative → Epics (`EPIC-XX`) → Features/Stories (`S-XX.Y`)** with explicit **Reader-Lure Funnel**, **Non-Goals**, and **Acceptance Criteria**.
   - **Exit Gate**: `sdlc/status-board.md` and `TASK-XXX` Product Tree reviewed.
3. **Controller 3 — `ArchitectController` (Spec & Dialectic Critique)**:
   - Authors/updates `specs/SPEC-XXX.md` with data contracts, UI wireframes, scaling bounds, failure modes, and the **Intellectual Honesty Quadrant** (Praise vs Critique).
   - **Exit Gate**: Spec reaches maturity (`RATIFIED` / `PLANNED`) with zero unresolved UX or security forks.
4. **Controller 4 — `LeafImplementationController` (Surgical Execution)**:
   - Branches from `main` (`feat/...`, `docs/...`, `fix/...`).
   - Implements strictly within the ratified spec; **Spec-Drift Prohibition** — if implementation discovers a gap or superior trade-off, STOP coding, update the Spec/Manifest first, then code.
   - **Exit Gate**: All spec acceptance criteria implemented cleanly without duplicated logic.
5. **Controller 5 — `ReconcilerController` (Verify, Secure & Deploy)**:
   - Runs `make ci` (Security Hygiene Guard, AST compile, Ruff lint, all 16+ headless gates), verifies live rendering via Playwright when UI/JS/CSS changes, merges via PR after all GitHub status checks pass, verifies HTTP 200 on live GitHub Pages, and reconciles `sdlc/status-board.md` + `sdlc/CHANGELOG.md` to `DEPLOYED`.

---

## 2. Continuous Documentation & Drift Audit

- Every PR that alters behavior, portal schemas, UX contracts, or verification gates **MUST** update `specs/`, `.agents/skills/`, `sdlc/status-board.md`, and `README.md` in the same PR.
- Stale documentation or mismatched `ObservedState` vs `DesiredState` is treated as a reconciliation failure.
