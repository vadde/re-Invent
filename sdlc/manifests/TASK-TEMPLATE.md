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
  status: INTAKE # INTAKE | CLARIFIED | MANIFEST_LOCKED | PLANNED | IN_PROGRESS | VERIFIED | DEPLOYED
specRefs:
  - specs/SPEC-XXX.md
```

---

## 1. Raw Prompt (Verbatim Input)

> _Paste the user's exact initial request here without rewriting it._

---

## 2. Level-0 Metaprompt Audit & Clarifications

### Gaps & Ambiguities Identified
1. **Goal / Value Gap**: ...
2. **Audience & Conversion / UX Gap**: ...
3. **Architectural / Data Boundary Gap**: ...
4. **Security / Non-Functional Constraint**: ...

### Tie-Breaker Broker Decisions (User Q&A)
| Question | Chosen Option | Rationale |
|---|---|---|
| 1. ... | ... | ... |

---

## 3. Approved Prompt Manifest (Immutable Desired State)

> **LOCKED CONTRACT:** Once ratified by the user, this improved prompt is the
> authoritative Desired State reconciled by downstream controllers.

```text
ROLE / HATS:
  - Product Owner + ...

OBJECTIVE:
  ...

USER OUTCOME / LURE METRIC:
  ...

IN SCOPE:
  - ...

EXPLICIT NON-GOALS:
  - ...

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - ...

ACCEPTANCE CRITERIA (EXIT GATES):
  - [ ] ...
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: ...
├── Epic E1: ...
│   ├── Story S1.1: ... -> Spec: ...
│   └── Story S1.2: ... -> Spec: ...
└── Epic E2: ...
```

---

## 5. Reconciliation Log (`ObservedState` → `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `YYYY-MM-DD` | `IntakeController` | `INTAKE -> CLARIFIED` | ... |
