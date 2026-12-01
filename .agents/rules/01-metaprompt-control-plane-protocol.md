# Rule 01: Level-0 Metaprompting & Control-Plane Intake Protocol

> **Core Analogy**: Just as Kubernetes stores the canonical **Desired State** in `etcd`
> before any controller reconciles cluster resources, `vadde/re-Invent` treats the
> **Improved & Approved Prompt Manifest** in `sdlc/manifests/TASK-XXX.md` as the
> immutable `etcd` proof-of-record for every non-trivial task.

---

## 1. Why Level-0 Metaprompting Comes First

Human prompts arrive fast, conversational, or rich with implicit intent. Treating an
unrefined prompt directly as an engineering spec guarantees wasted turns, wrong UX
metaphors, and hidden scope mismatch.

Therefore, **Controller 1 (`IntakeController`)** executes BEFORE any Epic writing,
architecture spec, or code edit.

---

## 2. The 6-Dimension Metaprompt Audit

Before acting on any substantive request, the agent MUST audit the raw prompt across:

1. **Goal & Strategic Intent**: What exact outcome is desired right now vs deferred to later phases?
2. **Audience & Lure Funnel**: Who is reading (executives, cloud architects, LinkedIn/X readers, hiring managers), and how do posts funnel them into deep docs?
3. **Domain Precision & Scope**: Are boundaries explicit (`In Scope`, `Explicit Non-Goals`, `Hard Freezes`)?
4. **Information Architecture & UX Constraints**: Which existing behaviors should be preserved vs fundamentally redesigned?
5. **Security & Privacy Guardrails**: What internal assets (screenshots, account IDs, PII, drafts) must remain isolated?
6. **Verifiable Acceptance Criteria**: What deterministic tool checks, browser behaviors, or PR gates prove completion?

---

## 3. The Metaprompt Reconciliation Protocol

```text
[Raw User Prompt]
       │
       ▼
1. Audit Observed Repo State + 6 Prompt Dimensions
       │
       ├──► Any Known Unknowns / Architectural Forks?
       │         YES ──► STOP. Present crisp Options + Trade-offs via Tie-Breaker Q&A.
       │                 Wait for User vote.
       │         NO  ──► Proceed to synthesis.
       ▼
2. Synthesize Improved Prompt Candidate + Top-Down Epic/Story Tree
       │
       ▼
3. Persist to `sdlc/manifests/TASK-XXX.md` (status: CLARIFIED -> MANIFEST_LOCKED)
       │
       ▼
4. User Ratifies Improved Prompt Manifest ("etcd commit")
       │
       ▼
5. Unlock Downstream Controllers (ProductOwner -> Architect -> LeafBuilder -> Reconciler)
```

---

## 4. Mandatory Rules for `TASK-XXX` Manifests

- **Preserve Raw Prompt Verbatim**: Never erase the original user wording; record it under `## 1. Raw Prompt` so future audits can trace intent evolution.
- **Record Every Tie-Breaker Vote**: Capture why Option A beat Option B so future sessions never re-litigate settled decisions.
- **Lock the Approved Prompt**: Once ratified, the `ApprovedPrompt` section is immutable for that task unless superseded by a formal revision entry in the Reconciliation Log.
- **Top-Down Traceability**: Every Epic, Story, Spec (`SPEC-XXX`), PR, and Commit traces back to a `TASK-XXX` ID (except narrow Fast-Track Chore fixes defined in `sdlc/README.md`).
