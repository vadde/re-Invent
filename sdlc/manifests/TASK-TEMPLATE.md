# TaskManifest Template (`etcd` Proof-of-Record)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-XXX
  slug: short-kebab-slug
  createdAt: YYYY-MM-DDTHH:MM:SS-05:00
  owner: "@vadde"
  branch: feat/short-kebab-slug
  status: INTAKE # INTAKE | CLARIFIED | MANIFEST_LOCKED | PRD_REVIEW | PRD_RATIFIED | SPEC_REVIEW | PLANNED | IN_PROGRESS | VERIFIED | DEPLOYED
specRefs:
  - specs/PRD-XXX-short-kebab-slug.md
  - specs/SPEC-XXX-short-kebab-slug.md
```

---

## 1. Raw Prompt (Verbatim Input)

> _Paste the user's exact initial request here without rewriting it._

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**: ...
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**: ...
3. **Domain Precision, Smart Tier & Hard Freezes**: ...
4. **Data Inventory & Creative UX Constraints**: ...
5. **Security, Rollback & Privacy Guardrails**: ...
6. **Verifiable Exit Criteria**: ...

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace
| Hat / Role | Reasoning Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Tool & Omni-Graph Evidence |
|---|---|---|
| `Metaprompt Architect` | ... | Checked `/api/workspaces` coverage + repo rules |
| `Product Owner` | ... | ... |
| `Systems & Security Auditor` | ... | ... |

### Tie-Breaker Broker Decisions (One-by-One Layman Q&A)
| Question | Chosen Option | Rationale |
|---|---|---|
| 1. ... | ... | ... |

---

## 3. Approved Prompt Manifest (Immutable Desired State)

> **LOCKED CONTRACT:** Once ratified by `@vadde` at Gate 1, this improved prompt is the
> immutable Desired State reconciled across Gate 2 (`PRD`), Gate 3 (`SPEC`), and Gate 4 (`Verify`).

```text
ROLE / HATS:
  - ...

OBJECTIVE:
  ...

USER OUTCOME / LURE METRIC:
  ...

IN SCOPE:
  - ...

EXPLICIT NON-GOALS (HARD FREEZES):
  - ...

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - ...

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [ ] Gate 1: TASK-XXX Manifest ratified (MANIFEST_LOCKED).
  - [ ] Gate 2: PRD-XXX approved (Personas, Forensic Data Inventory, Scope).
  - [ ] Gate 3: SPEC-XXX approved (Design Matrix, Conflict Check, Rollback Plan).
  - [ ] Gate 4: Verification suite + PR checks green; ready for final merge confirmation.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: ...
|-- Epic E1: ...
|   |-- Story S1.1: ... -> PRD-XXX / SPEC-XXX
|   `-- Story S1.2: ... -> PRD-XXX / SPEC-XXX
`-- Epic E2: ...
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `YYYY-MM-DD` | `IntakeController` | `INTAKE -> CLARIFIED` | ... |
