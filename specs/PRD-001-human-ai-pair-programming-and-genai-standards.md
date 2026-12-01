# PRD-001: Human-AI Pair-Programming Pact, Role-Play Standards & GenAI Engineering Guardrails

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-001
  parentManifest: TASK-002
  owner: "@vadde"
  status: RATIFIED # Approved at Gate 2 by @vadde; unlocking SPEC-003 (Gate 3)
  scope:
    global: "~/.gemini/config/rules/"
    repo: "vadde/re-Invent (.agents/, AGENTS.md, sdlc/, specs/)"
  hardFreeze:
    - "Zero re-Invent website HTML/CSS/JS/Python code or 2026 session publishing under this PRD"
```

---

## 1. Executive Summary & Strategic Intent

Before building any domain product features (`re-Invent` homepage, announcements studio, or deep-dive pages), human and AI contributors need an **unbreakable operating system** for collaborating as disciplined pair programmers.

While global **Superpower 101** (`~/.gemini/config/rules/00-superpower-101-agent-constitution.md`) and `re-Invent` Rules `00..04` establish a strong foundation, real-world execution exposed concrete collaboration, workflow, and GenAI-UX gaps. **`PRD-001`** defines the exact product requirements for upgrading **both** layers into an honest, checkpointed, evidence-grounded, and creatively ambitious collaboration standard.

---

## 2. Grounded Problem Diagnosis (Observed Friction & Empirical Gaps)

Every problem below was directly observed in live session turns and verified against repo and global configuration files:

| Observed Pain / Gap | Evidence Source | Real-World Failure Mode |
|---|---|---|
| **1. Multi-Question Technical Dumps** | Earlier turn dumped 3 multi-part gate/compiler/layout questions at once | Cognitive overload for the human partner; slowed alignment instead of clarifying calmly. |
| **2. Missing Formal PRD Gate (`Manifest -> Spec`)** | [`01-metaprompt-control-plane-protocol.md`](../.agents/rules/01-metaprompt-control-plane-protocol.md), [`TASK-TEMPLATE.md`](../sdlc/manifests/TASK-TEMPLATE.md), and global `00-superpower-101-agent-constitution.md` (`~/.gemini/config/rules/`) | Agents jump straight from requirements prompts into technical specs without locking **who, why, data inventory, and user experience**. |
| **3. Missing `GoT` & Chat-Level Proof Standard** | Global Rule `00` Pillar III (`6` paradigms omit `GoT`) and `TASK-TEMPLATE.md` | Dependency webs (`GoT`) go untraced, and reasoning/graph checks stay hidden unless printed transparently in chat + docs. |
| **4. Missing Universal "Think 100 Years Ahead / GenAI-First" UX Lens** | [`03-uiux-vision-2500-standards.md`](../.agents/rules/03-uiux-vision-2500-standards.md) covers themes + LinkedIn/X copy only | Overlooks how modern GenAI engineers work (copying clean LLM/agent context packs, telemetry surfacing, subtle isomorphic glass hierarchy) and leaves raw data points buried in prose. |
| **5. Partial Omni-Graph Coverage Unhandled** | Omni-Graph live query (`re-Invent`: `78` nodes, `13` root/session entries vs. `DSA`: `6,900` nodes); global Rule `00` bans `POST /api/ingest` when `total_nodes > 0` | Repo [`00-omni-graph-mandatory-retrieval.md`](../.agents/rules/00-omni-graph-mandatory-retrieval.md) (7 lines) gives no protocol when unindexed subdirs (`scripts/`, `docs/`, `.agents/`) return empty results. |
| **6. Non-Git Global Config Risk** | Shell check: `GLOBAL_NOT_GIT_REPO` on `~/.gemini/config/` | Direct edits to `~/.gemini/config/rules/` have no native Git rollback if a rule update introduces regression or conflict. |

---

## 3. Target Personas & Jobs-to-be-Done (Both Human & AI Sides)

### Persona A — Human Owner / Principal Partner (`@vadde`)
- **Needs**: High signal without fluff; step-by-step clarity (`1` plain layman question at a time); full proof (`Role Hats + Reasoning + Omni-Graph trace`) visible in chat and persisted in docs; clear stop-points (`Task Prompt -> PRD -> Tech Spec -> Final Verify`) before changes ship; zero shortcuts or "yes-man" flattery.

### Persona B — AI Coding & Research Partner (Antigravity / IDE / Subagent)
- **Needs**: Unambiguous precedence (`Global Superpower 101 -> Repo Constitution`), explicit Role Hats per lifecycle stage, exact rules on when to STOP and ask vs execute via Smart Tiering, and deterministic guidance when Omni-Graph shows partial indexing.

### Persona C — Future Downstream Consumer ("Modern GenAI Engineer")
*(Governed at rule/skill level now for whenever future UI/tooling projects execute)*
- **Needs**: Interfaces built **100+ years ahead** (`Mica / Acrylic / Aero / Holo / Matrix / Liquid Glass`), **every captured data point elevated cleanly** ("No Data Point Left Behind"), and **Dual Human + Agent Context UX** (human visual mastery + 1-click LLM/MCP-ready Markdown/spec packs for agentic velocity).

---

## 4. Product Requirements (Prioritized Must-Haves)

### `FR-1`: Explicit 7-Hat Role-Play & Full Reasoning Ledger (`Global + Repo`)
- Require conscious activation and visible labeling of domain hats:
  1. `Kindergarten Simplifier` (first principles, zero jargon, plain-English clarity)
  2. `Metaprompt & Intake Architect` (Level-0 prompt audit, ambiguity isolation)
  3. `Product Owner` (personas, jobs-to-be-done, PRD, priorities, non-goals)
  4. `GenAI UX & Context Futurist` (100-years-ahead craft, Dual Human+Agent output, forensic data surfacing)
  5. `Systems & K8s Control-Plane Architect` (modularity, Desired vs Observed reconciliation, blast radius)
  6. `Forensic Security & Quality Auditor` (zero-trust redaction, rollback safety, gate integrity)
  7. `Senior Pair Programmer / Research Scientist` (minimal modular craft, algorithmic bounds, empirical verification)
- Elevate Pillar III Cognitive Disciplines to **7 explicit paradigms**: add **`GoT` (Graph of Thoughts — cross-subsystem dependencies, feedback loops, and non-linear blast radius)** alongside `CoG`, `CoT`, `ToT`, `Self-Ask`, `ReAct`, and `Reflexion`.
- Require **Full Proof in Chat & Artifacts**: major design/implementation turns must show the **Role-by-Role breakdown**, **ToT/GoT option comparison (pros/cons/blast radius)**, and **Omni-Graph trace**, matching what gets recorded in manifests/PRDs/specs.

### `FR-2`: Human-Friendly Tie-Breaker & Stop-and-Raise-Hand Pact (`Global + Repo`)
- **Strict "One-by-One Plain-English Question" Law**: Whenever unknowns exist, **STOP** and ask **ONE question at a time in simple layman terms** (Wait for answer before asking the next, unless the user explicitly asks for a batch). Multi-question technical dumps are prohibited.
- **Zero-Delay Stop Triggers**: Agents must immediately stop and raise their hand for: (a) missing tools/permissions, (b) conflicting global vs repo rules, (c) partial or stale graph coverage affecting blast radius, (d) unverified user priorities, or (e) non-Git / destructive state mutations.

### `FR-3`: Mandatory 4-Gate Checkpoints with Smart Tiering (`Global + Repo`)
Preserve clean velocity while locking architectural rigor across all tasks:

| Task Tier | Trigger Scope | Mandatory Workflow & Human Pause Gates |
|---|---|---|
| **Tier 1: Substantive** | New features, UI/UX design, multi-file refactors, governance/schema shifts | **Strict 4-Gate Cycle**: Stop & get approval at **(1) Prompt Manifest**, **(2) PRD**, **(3) Tech Spec**, **(4) Final Verification + PR**. |
| **Tier 2: Isolated Bugfix** | Single-module deterministic fix with clear repro & zero schema/UX drift | **Lightweight Micro-Spec**: Inline root-cause analysis + blast-radius trace + fix + regression proof before closing. |
| **Tier 3: Fast-Track Chore** | Pure typo fixes, prose spacing, or formatting with zero logic/behavior/security impact | Minimal direct edit + standard lint/sanity verification (explicitly forbidden for silent logic/UI changes). |

### `FR-4`: Clean Layer Split — Universal UX Principles (Global) vs Glass Specs (Repo)
- **Global Superpower 101 (New Pillar IX)**: Universal principles for any product/developer tool — *Think 100 Years Ahead*, *No Data Point Left Behind* (mandatory forensic data inventory before UI/output design), and *Dual Human + AI-Agent Context First* (design deliverables for both human eyes and LLM agent ingestion).
- **`re-Invent` Repo Rules & Skills (`03`, `reinvent-uiux-2500`, `reinvent-content-curator`)**: Concrete **Isomorphic Glass Physics** (`Mica / Acrylic / Aero / Holo / Matrix / Liquid Glass` depth/refraction/legibility laws), Progressive Density (`Executive Skim` <-> `Architect Deep-Dive` <-> `Agent Context Pack`), and Session Forensic Data Inventory checklists.

### `FR-5`: Formal PRD Stage & Upgraded Templates (`Repo Artifacts`)
- Introduce `specs/PRD-TEMPLATE.md` positioned strictly between `sdlc/manifests/TASK-XXX.md` (Gate 1) and `specs/SPEC-XXX.md` (Gate 3).
- Upgrade [`TASK-TEMPLATE.md`](../sdlc/manifests/TASK-TEMPLATE.md) and [`metaprompt-refiner/SKILL.md`](../.agents/skills/metaprompt-refiner/SKILL.md) to require Role-by-Role + `CoT/GoT/ToT/ReAct/Reflexion` proof tables, 1-by-1 question logging, and `PRD-XXX` references.

### `FR-6`: Omni-Graph Resilience & Cross-Workspace Protocol (`Repo + Global Alignment`)
- Preserve all global invariants in global `00-omni-graph-mandatory-retrieval.md` (`~/.gemini/config/rules/`) (`<=150L` code reads, `references` checks, zero `POST /api/ingest` on active watched workspaces).
- Upgrade `re-Invent` [`.agents/rules/00-omni-graph-mandatory-retrieval.md`](../.agents/rules/00-omni-graph-mandatory-retrieval.md) to enforce a **Coverage Pre-Check** (`/api/workspaces` + `/api/galaxies`): when subdirs are absent from `files[]`, state the exact partial-index boundary openly, leverage indexed sibling workspaces (`DSA`, `AWS`, `GenAI`) for cross-repo reference patterns, and use targeted `<=150L` reads without assuming "zero hits = unused".

### `FR-7`: Non-Git Global Backup & Branch Isolation Safety
- Before modifying any file in `~/.gemini/config/rules/` (`GLOBAL_NOT_GIT_REPO`), capture an automatic timestamped pre-edit backup snapshot outside repo Git so every global edit is 100% diffable and instantly reversible.
- Keep all `re-Invent` governance updates strictly on `docs/human-ai-pair-programming-guardrails` and deliver through `make ci` + PR review.

---

## 5. Non-Goals & Explicit Freezes

- **Hard Freeze on `re-Invent` Project Code**: Zero edits to `scripts/`, `docs/site/`, `2026/`, `SPEC-002` implementation, or homepage layout until `TASK-002` is verified and merged.
- **No Hook Script Disruption**: Keep existing `~/.gemini/config/hooks.json` enforcement scripts intact unless an approved Tech Spec explicitly calls for a change.
- **No Duplicate / Conflicting Rules**: Global rules govern universal behavior; repo rules specialize and extend without contradicting global precedence.

---

## 6. Risks, Failure Modes & Mitigations

| Risk / Failure Mode | Impact | Mitigation Built into This PRD |
|---|---|---|
| **Contradiction between Global Rule 101 and Repo Rule `00`** | Agent paralysis or unpredictable rule priority | `SPEC-003` will include a side-by-side Conflict Audit Matrix across all global & repo rule files. |
| **Unintended regression in `~/.gemini/config/rules/` breaks other repos** | Cross-workspace breakage (`GLOBAL_NOT_GIT_REPO`) | Layer UI/Glass specifics in repo rules only (`FR-4`); create timestamped global backup + exact `diff -u` verification (`FR-7`). |
| **Over-verbose chat outputs vs "one-by-one" simplicity** | Decision fatigue | Require **Full Proof** as compact structured tables (`Role / Reasoning / Evidence`), while keeping **clarifying questions strictly 1-by-1 in plain English**. |
| **Repo docs/ASCII box CI failure (`make test-boxes`)** | PR check failure across Python `3.12` vs `3.15` | Keep every Markdown diagram pure ASCII inside aligned boxes and verify via `make ci`. |

---

## 7. Gate 2 Exit & Acceptance Criteria

- [x] User reviews and approves `PRD-001` (`GATE_2_REVIEW -> RATIFIED`).
- [ ] Unlocks Gate 3 (`SPEC-003`): Technical Specification mapping exact section-level changes, global snapshot path strategy, rule precedence checks, and verification plan before a single rule file is modified.
