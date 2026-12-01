# TaskManifest: TASK-002 — Human-AI Pair-Programming Pact, Role-Play Standards & Guardrails Upgrade

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-002
  slug: human-ai-pair-programming-guardrails
  createdAt: 2026-12-01T17:25:00-05:00
  owner: "@vadde"
  branch: docs/human-ai-pair-programming-guardrails
  status: DEPLOYED # Ratified across Gates 1-4 by @vadde and shipped via PR #7
specRefs:
  - specs/PRD-001-human-ai-pair-programming-and-genai-standards.md
  - specs/SPEC-003-superpower-101-and-repo-guardrails-upgrade.md
```

---

## 1. Raw Prompt (Verbatim Input)

> **Directive A (Metaprompting, Role-Play & Cognitive Standards):**
> "before we dive in - reagrds to metaprompting
>
> can we also impsoe role play and certain standards . i see we have superpower standards 101 default global level stuff. but make sure we have accounted for things like these
>
> As I always say - Think out of the box unconditionally. make it futuristic design ui/ux experience. outpace and think 100 years ahead and curate and craft these beautiful isomorphic mica acrylic aero holo matrix liquid glass displays with subtle innovation and creativity.
>
> Impress me with your innovation, analytical and unbounded logical thinking capabilities and invest every physical resource to design and implement this with perfection, clarity and atmost sensitivity corelating things in the larger picture and goal with modern day genai engineers expect from tools for rapid development and staying in touch with agents/llms context closely. if you think any additional ui/ux enhancements or additional capabilities that we could show in these aspects or different aspects based on the data analysis you carried out surface them and talk about them. you have most forensic level insights on the session data and how to make use of the data points adn surface on the ui with great ui/ux experience and feed them with ease to the user. not data point is useless unless the time comes. so i want you to think out of thebox when you are dealing with certain aspects and domains and come up with creative ways to present data to users with best ui/ux futuristic designs and interactions.
>
> i need your 100% attention, resources and skills invested here to the BEST possible manner to produce highly effective forensic level response with no halluciantion at every step.
> stay honest and grounded - make use of every goddamn tool/resource and think through 100 times in agentic loop with retrospection and introspection at every step again and again if needed as you write code.
> The BEST way to understand and correlate in bigger picture is to put omni graph tools/resoruces to use at every step in the process and observe real world effects pros and cons as you motor along here with the superpower golden rules and sdd constitution guidelines
>
> make sure to honor the best practices at every step and produce the spec and prd docs for me to review.
> follow 101 superpower golden rules and sdd constitution guidelines at every step and every action.
> make use of the omni graph tools and resources to understand the codebases to make effective changes.
>
> echoing again - wear the right roles hats/glasses and honor the superpower golden rules 101 and act smart with proven supporting artifacts.
>
> think smart and think hard. follow CoT, GoT, ToT, ReAct, Reflexion and Self-Ask reasoning paradigms or agentic loops possibel to deriev at best curated response with all the data and context at hand. if somethign is needed additionally, raise your hand adn ask for it before doing anythign else. ask one by one in simpe layman terms rather than dumping everytigin in one go."
>
> **Directive B (Scope Lock):**
> "do not plan or work anythign related to reinvent as of yet. we need to finalized and strenghten our guidelines and guardrails first before we touch any technical code related to the actual project. i repeat focus first on building the guideliens, gurarails and best rpatcices between ai agents and humans , pair progrmaming stuff."

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Prompt Audit
1. **Goal & Strategic Intent**: Pause all `re-Invent` website/portal planning and coding (`Hard Freeze`). Upgrade both global Superpower 101 rules and `re-Invent` repo governance so human-AI collaboration operates under explicit role-play, multi-paradigm reasoning (`CoT`, `GoT`, `ToT`, `ReAct`, `Reflexion`, `Self-Ask`), strict Omni-Graph verification, and formal `Manifest -> PRD -> Spec -> Verify` gating.
2. **Audience & Collaboration Ergonomics**: Human owner + coding agents pairing together across terminal/IDE sessions, requiring full reasoning/graph proof in both chat and docs without getting overwhelmed by multi-question technical dumps (`1` simple layman question at a time).
3. **Domain Precision & Layering**: Separate universal cross-repo principles (Global Superpower 101 in `~/.gemini/config/rules/`) from project-specific visual/domain implementations (e.g., Isomorphic `Mica / Acrylic / Aero / Holo / Matrix / Liquid Glass` tokens and AWS re:Invent editorial curation in `re-Invent/.agents/`).
4. **Data & GenAI-Engineer Philosophy**: Codify **"Every Data Point Matters"** and **"Dual Human + AI-Agent Context First"** so future UI/UX and tooling PRDs automatically design for both human skimming/craft and LLM/agent context consumption.
5. **Security & Rollback Safety**: Because `~/.gemini/config/` is not Git-tracked (`GLOBAL_NOT_GIT_REPO`), any edit to global rules requires an explicit snapshot/backup diff before modification; repo rule updates flow cleanly through a feature branch, `make ci`, and PR review.
6. **Exit Criteria**: Strict 4-Gate sign-off cycle completed (`Gate 1: Task Prompt -> Gate 2: PRD -> Gate 3: Tech Spec -> Gate 4: Verification + PR`), zero project code touched (`scripts/`, `docs/`, `2026/` untouched), zero contradiction between global and repo rules.

### Role-by-Role, Reasoning & Omni-Graph Trace (Verified Empirical State)
| Hat / Role | Reasoning Lens (`CoT/ToT/GoT/Reflexion`) | Observed Tool & Omni-Graph Facts |
|---|---|---|
| **Metaprompt Architect** | **Self-Ask + ToT**: Diagnosed earlier friction (dumping 3 dense backend questions at once) -> elevated *"ask one by one in simple layman terms"* into a first-class protocol invariant. | Verified `.agents/rules/01-metaprompt-control-plane-protocol.md` (66 lines) & `sdlc/manifests/TASK-TEMPLATE.md` (86 lines) currently jump straight from `Manifest -> Spec`, omitting a formal **PRD** stage and omitting structured reasoning/role ledgers. |
| **Product Owner** | **CoT**: Separated **Governance Hardening (`TASK-002`)** completely from **Homepage Portal Refactor (`PARKED`)** so neither scope leaks into the other. | Verified `sdlc/status-board.md` (`TASK-000`, `TASK-001` deployed; `EPIC-02..04` frozen in `DRAFT`) and `sdlc/ROADMAP.md` (`Phase 1` governance active). |
| **GenAI UX Futurist** | **GoT**: Connected two complementary threads — futuristic subtle glass physics + modern GenAI engineers needing structured, LLM-ready context exports & zero wasted session datapoints. | Verified `.agents/rules/03-uiux-vision-2500-standards.md` (40 lines) covers LinkedIn/X sharing + 4 themes, but omits **Dual Human/Agent Context UX** and **Forensic Data-Point Inventories**. |
| **Systems Architect** | **Omni-Graph AST Trace + Safety**: Checked workspace topology before touching files; uncovered non-git global state and partial repo indexing. | Omni-Graph `/api/workspaces` & `/api/watch/fidelity`: global `~/.gemini/config/rules/` holds 3 files (`00-superpower-101-agent-constitution.md`, `00-omni-graph-mandatory-retrieval.md`, `01-ban-browser-subagent.md`) outside Git (`GLOBAL_NOT_GIT_REPO`); `re-Invent` has `78` nodes (`13` root/session entries) while sibling `DSA` (`6900`), `AWS` (`1336`), and `GenAI` (`467`) are indexed. |
| **Pair-Programming & Security Auditor** | **Reflexion**: Audited global `00-omni-graph-mandatory-retrieval.md` rule D (forbids `POST /api/ingest` on active watched workspaces with `total_nodes > 0`) so repo rules must define clean **partial-index fallback** rather than redundant ingestion or blind whole-file reads. | Verified repo `.agents/rules/00-omni-graph-mandatory-retrieval.md` (7 lines) lacks fallback rules for unindexed subdirectories (`scripts/`, `docs/`, `specs/`, `.agents/`) and lacks sibling-workspace cross-reference patterns. |

### Tie-Breaker Broker Decisions (User Votes — 1-by-1 Layman Q&A)
| Question | Chosen Option | Rationale |
|---|---|---|
| 1. Scope of Upgrade | **Upgrade BOTH repo rules AND global Superpower 101 (`~/.gemini/config/rules/`)** | Ensures improved collaboration, reasoning, PRD, and Omni-Graph habits hold across all workspaces as well as `re-Invent`. |
| 2. Approval Checkpoints | **Strict 4-Gate Checkpoints (`Task Prompt -> PRD -> Tech Spec -> Final Verify before merge`)** | Guarantees transparent human green-lighting at every major abstraction boundary before implementation. |
| 3. Reasoning & Graph Proof Visibility | **Show Full Proof in Chat Too** *(Role breakdown, Option comparison, Omni-Graph trace in chat + docs)* | Gives immediate forensic visibility in conversation while preserving `one-by-one` layman clarifying questions. |
| 4. Creative GenAI UX & Glass Layering | **Clean Split** *(Universal "100 Years Ahead / Every Data Point Counts / Dual Human+Agent Context" in Global 101; Isomorphic `Mica/Acrylic/Aero/Holo/Matrix/Liquid Glass` specs in UI repo rules/skills)* | Prevents backend/CLI repos from breaking on frontend glass mandates while enforcing high creativity on every UI project. |
| 5. Small-Fix vs Full-Process Boundary | **Smart Tiering** *(Full 4-Gate cycle for features, UI/UX, or multi-file changes; inline fix-plan + verification for isolated bugfixes; fast-track ONLY for typos/formatting with zero logic change)* | Preserves velocity on typos/typos without allowing silent spec drift or architectural shortcuts. |

---

## 3. Approved Prompt Manifest Candidate (Pending Gate 1 Ratification)

```text
ROLE / HATS:
  - Metaprompt Architect + Pair-Programming Coach + Systems Architect + GenAI UX Futurist + Forensic Security & Quality Auditor

OBJECTIVE:
  Strengthen and align BOTH Global Superpower 101 (`~/.gemini/config/rules/`) and `vadde/re-Invent` governance rules, skills, and SDLC templates (`.agents/`, `AGENTS.md`, `sdlc/`, `specs/`) around disciplined human-AI pair programming, explicit role-play, multi-paradigm reasoning loops, Omni-Graph verification, Strict 4-Gate checkpoints (`Task Prompt -> PRD -> Spec -> Verify`), and future-ready GenAI-engineer + forensic data standards — BEFORE designing or writing any `re-Invent` website/product code.

HUMAN <-> AI PAIR-PROGRAMMING OUTCOME:
  Every substantive task operates as an honest, zero-hallucination, checkpointed collaboration: the agent grounds itself in Omni-Graph + tool checks first, thinks through Role Hats and `CoT / GoT / ToT / ReAct / Reflexion / Self-Ask`, shows full reasoning + blast-radius proof cleanly, asks unresolved questions one at a time in simple layman terms, produces a human-reviewed PRD + Spec before coding, and enforces Smart Tiering.

IN SCOPE:
  - Upgrade `~/.gemini/config/rules/` (with verified pre-edit snapshot/backup because `~/.gemini/config/` is not a Git repo):
    - Global Superpower 101 constitution (explicit Role-Play Hats, 6-paradigm reasoning discipline, Stop-and-Raise-Hand + 1-by-1 layman Q&A law, 4-Gate checkpoint + Smart Tiering rule, "Think 100 Years Ahead / Every Data Point Counts / Dual Human+Agent Context" universal pillar).
    - Global + Repo Omni-Graph alignment (`re-Invent/.agents/rules/00-omni-graph-mandatory-retrieval.md` harmonized cleanly without violating global rules).
  - Upgrade `re-Invent/.agents/rules/00..04`, `.agents/skills/`, `AGENTS.md`, `sdlc/manifests/TASK-TEMPLATE.md`, and introduce `specs/PRD-TEMPLATE.md`:
    - Formalize PRD (`PRD-XXX`) stage before `SPEC-XXX`.
    - Codify Isomorphic Glass (`Mica / Acrylic / Aero / Holo / Matrix / Liquid Glass`), Dual Human+Agent Context UX, and Forensic Data-Point Inventory rules inside repo UI/UX & curator rules/skills.
    - Reconcile `sdlc/status-board.md`, `sdlc/CHANGELOG.md`, and `sdlc/ROADMAP.md` cleanly.

EXPLICIT NON-GOALS (HARD FREEZE):
  - Zero `re-Invent` homepage, portal HTML/CSS/JS, `scripts/build-docs.py`, or `2026/` session content work right now.
  - Zero bypassing `main` branch protection or skipping `make ci` / PR review.
  - Zero speculative global edits without a reversible pre-edit backup snapshot.

HARD CONSTRAINTS & GUARDRAILS:
  - Strict 4-Gate Checkpoints enforced: Stop after Gate 1 (`TASK-002` Prompt), Gate 2 (`PRD-001`), Gate 3 (`SPEC-003`), and Gate 4 (Final Verification + PR).
  - Cross-Python ASCII box compatibility (`make test-boxes`) + sanitized repo links (`make test-links`) + `make ci` green.
  - Strictly obey global Omni-Graph rules (`<=150L` code reads, `references` blast-radius check, zero `POST /api/ingest` on active watched workspaces).

ACCEPTANCE CRITERIA (EXIT GATES):
  - [x] Gate 1: User ratifies `TASK-002` ApprovedPrompt Manifest (`MANIFEST_LOCKED`).
  - [x] Gate 2: `specs/PRD-001-human-ai-pair-programming-and-genai-standards.md` reviewed & approved by user.
  - [x] Gate 3: `specs/SPEC-003-superpower-101-and-repo-guardrails-upgrade.md` reviewed & approved by user.
  - [x] Gate 4: Global backup/diffs + `make ci` + PR #7 checks verified and approved to ship by `@vadde`.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: Strengthen Human <-> AI Pair-Programming, Metaprompt & Guardrail Control Plane (TASK-002)
|-- Epic G1: Global Superpower 101 & Cross-Repo Pair-Programming Upgrade
|   |-- Story G1.1: Formalize Role-Play Hats + 6-Paradigm Reasoning Ledger (CoT/GoT/ToT/ReAct/Reflexion/Self-Ask)
|   |-- Story G1.2: Codify One-by-One Layman Q&A, Full-Proof-in-Chat & Smart-Tiered 4-Gate Checkpoints
|   `-- Story G1.3: Add Universal "100 Years Ahead / Every Data Point Counts / Dual Human+Agent Context" Pillar
|-- Epic G2: Repo Control-Plane, PRD Stage & Omni-Graph Resilience
|   |-- Story G2.1: Introduce Formal PRD Layer (specs/PRD-TEMPLATE.md) between TASK-XXX and SPEC-XXX
|   |-- Story G2.2: Upgrade TASK-TEMPLATE, 00..02 Repo Rules & metaprompt-refiner Skill
|   `-- Story G2.3: Harmonize Omni-Graph Repo Rule (partial-index detection & sibling-workspace queries)
`-- Epic G3: UI/UX & Forensic Data Standards Upgrade (Rules/Skills Only - Zero Site Code)
    |-- Story G3.1: Deepen 03-uiux-vision-2500 & reinvent-uiux-2500 (Isomorphic Glass + Progressive Density)
    `-- Story G3.2: Upgrade reinvent-content-curator (Forensic Data Inventory + Agent-Context Capsule Contract)
```

---

## 5. Reconciliation Log (`ObservedState` -> `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-01` | `IntakeController` | `INTAKE -> CLARIFIED` | Audited live rules, templates, and Omni-Graph (`78` nodes on `re-Invent`, `GLOBAL_NOT_GIT_REPO` on `~/.gemini/config`); captured 5 Tie-Breaker votes and synthesized `TASK-002` pending Gate 1 review. |
| `2026-12-01` | `IntakeController -> ProductOwnerController` | `CLARIFIED -> MANIFEST_LOCKED` | Gate 1 approved by `@vadde` (`"approved. proceed with caution and precision honiring the rules/guidelins we put in place"`); unlocking Gate 2 (`PRD-001`) drafting. |
| `2026-12-01` | `ProductOwnerController -> ArchitectController` | `PRD-001 RATIFIED` | Gate 2 (`specs/PRD-001-human-ai-pair-programming-and-genai-standards.md`) approved by `@vadde`; authored `specs/SPEC-003-superpower-101-and-repo-guardrails-upgrade.md` pending Gate 3 sign-off. |
| `2026-12-01` | `ArchitectController -> LeafImplementationController` | `MANIFEST_LOCKED -> IN_PROGRESS` | Gate 3 (`SPEC-003`) approved by `@vadde`; snapshotting global `~/.gemini/config/` and executing Track B & Track C guardrails upgrades. |
| `2026-12-01` | `LeafImplementationController -> ReconcilerController` | `IN_PROGRESS -> VERIFIED` | Global snapshot created, Track B & C applied, zero project code touched; paused at Gate 4 for final verification & merge confirmation. |
| `2026-12-01` | `ReconcilerController` | `VERIFIED -> DEPLOYED` | Isolated `make ci` (`16/16` gates) and PR #7 CI checks (`12/12`) passed; approved by `@vadde` to squash-merge PR #7 into `main`. |
