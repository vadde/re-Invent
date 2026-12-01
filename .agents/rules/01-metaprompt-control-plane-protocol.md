# Rule 01: Level-0 Metaprompting & Control-Plane Intake Protocol

> **Core Analogy**: Just as Kubernetes stores the canonical **Desired State** in `etcd`
> before any controller reconciles cluster resources, `vadde/re-Invent` treats the
> **Improved & Approved Prompt Manifest** in `sdlc/manifests/TASK-XXX.md` as the
> immutable `etcd` proof-of-record before any PRD, Tech Spec, or code change begins.

---

## 1. Why Level-0 Metaprompting Comes First

Human prompts arrive fast, conversational, or dense with implicit vision. Jumping directly
to specs or code guarantees wrong UX abstractions and wasted rework. Therefore,
**Controller 1 (`IntakeController`)** executes BEFORE any PRD (`PRD-XXX`), Technical
Spec (`SPEC-XXX`), or code edit.

---

## 2. The 6-Dimension Metaprompt Audit

Before acting on any substantive request, wear the `Metaprompt Architect` + `Kindergarten Simplifier` hats and audit the raw prompt across:

1. **Goal & Strategic Intent**: Exact desired outcome now vs explicitly paused/deferred work.
2. **Audience & Dual Consumption**: Human readers (`Executive Skim` vs `Principal Architect`) AND modern GenAI engineering / AI-agent context consumers.
3. **Domain Precision & Scope**: Clear boundaries (`In Scope`, `Explicit Non-Goals`, `Hard Freezes`, and Task Tier under Smart Tiering).
4. **Data Inventory & Creative UX Constraints**: Useful structured signals to surface (*"No Data Point Left Behind"*) and future-first craft constraints.
5. **Security, Rollback & Privacy Guardrails**: Raw screenshots isolated locally; AWS IDs masked (`111122223333`); external non-Git config snapshots verified.
6. **Verifiable Exit Criteria**: Exact 4-Gate checkpoints, Omni-Graph checks, `make ci` gates, and browser proof.

---

## 3. One-by-One Plain-English Tie-Breaker Law

Whenever auditing surfaces Known Unknowns or competing trade-offs:
1. **Never Dump Multi-Part Technical Lists**: Surface unresolved forks **one question at a time in simple layman terms** (wait for user answer before asking the next, unless the user explicitly asks for a batch).
2. **Include Concise Context**: State why the fork matters and present crisp options with a `(Recommended)` default and trade-offs.

---

## 4. The Metaprompt Reconciliation Protocol (Gate 1 -> Gate 2)

```text
[Raw User Prompt]
       |
       v
1. Query Omni-Graph Coverage + Inspect Observed State + Audit 6 Dimensions
       |
       +--> Any Known Unknowns / Architectural Forks?
       |         YES --> STOP. Ask ONE simple layman Tie-Breaker question at a time.
       |                 Wait for User vote before raising next fork.
       |         NO  --> Proceed to synthesis.
       v
2. Synthesize ApprovedPrompt + Full Role/Reasoning Proof + Top-Down Product Tree
       |
       v
3. Persist to sdlc/manifests/TASK-XXX.md (status: CLARIFIED)
       |
       v
[GATE 1 PAUSE] --> User Ratifies Improved Prompt Manifest ("etcd commit": MANIFEST_LOCKED)
       |
       v
4. Unlock Controller 2 (ProductOwnerController -> specs/PRD-XXX.md -> Gate 2 Pause)
```

---

## 5. Mandatory Rules for `TASK-XXX` Manifests

- **Preserve Raw Prompt Verbatim**: Always capture the original user prompt unmodified under `## 1. Raw Prompt`.
- **Log Role-by-Role + Omni-Graph Proof**: Record `CoG/CoT/ToT/GoT/Self-Ask/ReAct/Reflexion` checks and verified workspace/file coverage directly in `## 2`.
- **Record Every Tie-Breaker Vote**: Preserve settled Q&A choices and rationale so later turns never re-litigate decided forks.
- **Lock `ApprovedPrompt` & Trace Downstream**: Every `PRD-XXX`, `SPEC-XXX`, PR, and commit traces cleanly to `TASK-XXX` (except Smart-Tiered isolated bugfixes / fast-track typos defined in `02-sdlc-reconciliation-lifecycle.md`).
