# Product Requirements Document Template (`PRD-XXX`)

> **Control-Plane Gate 2 (`ProductOwnerController`)**: Always create and ratify a `PRD`
> (`specs/PRD-XXX-short-slug.md`) AFTER Gate 1 (`sdlc/manifests/TASK-XXX.md` = `MANIFEST_LOCKED`)
> and BEFORE authoring a Technical Specification (`specs/SPEC-XXX.md`) or editing code.

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-XXX
  parentManifest: TASK-XXX
  owner: "@vadde"
  status: DRAFT # DRAFT -> GATE_2_REVIEW -> RATIFIED
  scope:
    targetDirectories: []
  hardFreeze: []
```

---

## 1. Executive Problem Statement & North Star Outcome
- State the concrete user or engineering problem in plain language.
- Cite empirical evidence observed via Omni-Graph, files, or browser checks (zero guessed claims).

## 2. Target Personas & Dual Consumers
1. **Primary Human User / Reader**: Who they are, what `< 15s` hook and deep workflow outcome they need.
2. **Modern GenAI Engineer / Coding Agent Consumer**: How tooling, docs, or outputs support rapid human+LLM/agent context coupling.

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")
| Source Dimension / Signal | Availability in Real Inputs | Planned UI / Artifact Surface | Status |
|---|---|---|---|
| e.g., `Level / Day / Control Mode` | Real / Partial / Absent | Filter pill / Telemetry chip / Context Pack | Candidate |

*(Never invent synthetic scores or placeholder metrics; mark unavailable signals honestly.)*

## 4. Prioritized Requirements (`FR-1 .. FR-N`) & Creative UX Pillars
- Group requirements by priority (**Must Have**, **Should Have**, **Deferred**).
- Capture subtle **100+ Years Ahead** Isomorphic Glass (`Mica / Acrylic / Aero / Holo / Matrix / Liquid`), progressive density, and copy-ready Agent Context needs cleanly before technical specs.

## 5. Explicit Non-Goals & Hard Freezes
- State explicitly what is frozen or deferred to later phases.

## 6. Risks, Guardrails & Privacy Boundaries
- Raw capture firewall, `111122223333` redaction, non-Git rollback risks, or gate couplings.

## 7. Gate 2 Review & Approval Checklist
- [ ] Personas, Data-Point Inventory, Prioritized Scope, and Hard Freezes verified and ratified by `@vadde`.
- [ ] Unlocks Gate 3: Technical Specification (`specs/SPEC-XXX.md`).
