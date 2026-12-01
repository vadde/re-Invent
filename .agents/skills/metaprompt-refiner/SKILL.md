---
name: metaprompt-refiner
description: >-
  Level-0 Metaprompt Refinement and Product-Owner Intake skill for vadde/re-Invent.
  Transforms conversational or underspecified user requests into crisp,
  unambiguous, verifiable ApprovedPrompt manifests stored as immutable
  etcd-style records in sdlc/manifests/TASK-XXX.md before PRD-XXX, SPEC-XXX,
  or code execution begin.
---

# 🎯 Metaprompt Refiner Skill (Level-0 Control-Plane Intake)

Use this skill at **Turn 0 of every Tier-1 substantive task** before creating PRDs,
epics, stories, specs, or application code.

---

## 1. Execution Loop (`Controller 1 -> Gate 1 -> Gate 2`)

1. **Query Omni-Graph Coverage & Inspect State First**:
   - Check `/api/workspaces` and `/api/galaxies?workspace=re-Invent` (declare partial coverage openly when directories are absent from `files[]`), `sdlc/status-board.md`, `specs/`, and `git status`.
   - Activate and list the relevant **7 Role-Play Hats** (`Kindergarten Simplifier`, `Metaprompt Architect`, `Product Owner`, `GenAI UX Futurist`, `Systems Architect`, `Forensic Auditor`, `Senior Pair Programmer / Scientist`).
2. **Audit the Raw Prompt (6 Dimensions) Across 7 Cognitive Protocols**:
   - Apply `CoG`, `CoT`, `ToT`, `GoT` (Graph of Thoughts), `Self-Ask`, `ReAct`, and `Reflexion` across:
     - **Goal & Strategic Intent**: Desired outcome right now vs explicitly frozen/deferred work.
     - **Audience & Dual Consumption**: Human readers (`Executive Skim` vs `Principal Architect`) AND coding agent/LLM context consumers.
     - **Scope, Smart Tier & Non-Goals**: Tier 1 Substantive vs Tier 2 Bugfix vs Tier 3 Fast-Track Typo; explicit `Hard Freezes`.
     - **Data Inventory & UX Depth**: Signals to harvest (*"No Data Point Left Behind"*) and subtle future-first design invariants.
     - **Security, Privacy & Rollback**: Raw media git-ignored, `111122223333` redaction, non-Git config backup snapshots.
     - **Exit Criteria**: Strict 4-Gate checkpoints + `make ci` + isolated checks proving completion.
3. **Run One-by-One Plain-English Tie-Breaker Broker (When Gaps Exist)**:
   - **NEVER** guess silently or dump multi-part technical questionnaires at once.
   - Surface unresolved forks **one question at a time in simple layman terms**, listing concise options with pros/cons and a `(Recommended)` default, waiting for user reply before raising the next fork (unless the user explicitly requests a batch).
4. **Synthesize ApprovedPrompt + Full Proof in Chat & Disk**:
   - Structure `ApprovedPrompt` with `Role/Hats`, `Objective`, `Outcome`, `In Scope`, `Explicit Non-Goals (Hard Freezes)`, `Hard Constraints`, and `Acceptance Criteria (Gates 1-4)`.
5. **Persist `etcd` Proof-of-Record (`sdlc/manifests/TASK-XXX.md`)**:
   - Preserve `RawPrompt` verbatim + `Role-by-Role, Reasoning & Omni-Graph Trace` + `Tie-Breaker Votes` + `ApprovedPrompt` + `Top-Down Tree (Initiative -> Epics -> Stories -> PRDs/Specs)`.
   - Pause at **Gate 1** until user ratifies (`status: MANIFEST_LOCKED`).
6. **Hand Off to Formal PRD Stage (Gate 2)**:
   - Update `sdlc/status-board.md` and instantiate [`specs/PRD-TEMPLATE.md`](../../../specs/PRD-TEMPLATE.md) (`specs/PRD-XXX.md`) BEFORE authoring technical specs (`specs/SPEC-XXX.md`).

---

## 2. Anti-Patterns (Strictly Forbidden)

- Jumping straight into `.py`, `.js`, `.css`, or `.html` edits from an unrefined prompt.
- Dumping 3+ complex technical questions at once instead of **one simple layman question at a time**.
- Skipping the formal **PRD (`Gate 2`)** layer between Prompt Manifest (`Gate 1`) and Tech Spec (`Gate 3`).
- Violating an active user **Hard Freeze** (e.g., editing website code while governance hardening is in progress).
- Omitting Role-by-Role & Omni-Graph reasoning proof in chat or saved manifests.
