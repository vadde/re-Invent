# TaskManifest: TASK-001 — Repo Constitution, Metaprompt Control Plane & Vision 2500 Master Plan

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-001
  slug: constitution-and-vision-2500-portal
  createdAt: 2026-12-01T15:24:10-05:00
  owner: "@vadde"
  branch: docs/constitution-sdlc-vision-2500
  status: DEPLOYED # Ratified by @vadde and shipped via PR #6
specRefs:
  - .agents/rules/00-repo-constitution.md
  - .agents/rules/01-metaprompt-control-plane-protocol.md
  - .agents/rules/02-sdlc-reconciliation-lifecycle.md
  - .agents/rules/03-uiux-vision-2500-standards.md
  - .agents/rules/04-security-sanitization-mandate.md
  - specs/SPEC-002-vision-2500-experience-and-architecture.md
```

---

## 1. Raw Prompt (Verbatim Input)

> "let's no mimic as is ok. i'm still envisioning this ui/ux experience and behaviors.
> like how to cluster them by year, how to cpature announcements MAJOR that we see in my area of epxertise and genai as viable items to post about and then some session wheer i will deep dive in the docs.
> like a press release and posts and on top we have dep dive session simialr to some of the stufff i already captured for reference incase how they will look like.
>
> i think we need to write up agents rules/skills on how to go abour ui/ux with a b=vision of year 2500 in mind and think 199 year ahead with ui/ux and try to lure users to my posts and docs.
> i will prvodei you with the posts and stuff in detail as we go over but that vision to design , plan and scale this is where I need your help and focus and unmatched analytical and logical skills to be invested in and come up wiht a kickass plan . alos if there neeeds ot be a proprer consitiution SDLC guideoilnes on who we shoudl go baout handling every task, feel free to setup at the repo level.
>
> until we get our rules constitution guidelines rules skills in place, let's not get into coding of anything.
> let's also improve the metaprompting when i prompt you becas, if it's not accurate or clear or crisp with context or details you need, that should be the first thign we should work on , improve prompt and gurarails aorund how agents hould focus on prompt improvements and gaining clarity and context before gettingto the actual work. real world product owners where they gain isights first before write up any features/epics/stories before technical teams evaluate adn go about collab or design from there on down to the leafs who implement it. but lets' docus on the top levles of the tree/graph where the prompting should be improved and laso make sure we capture the prompt that is improved and finally approved that we will take fwd and serves aas the manifest for the tassk. thin of it like a prrof of record that k8s treats and stores in etcd. i want us to oeprate in that pattern of orchestrator who have controllers rung in reconcilation loops that focuses on every aspect startign with prompting to deployments all the way.
>
> hope i made myself clear before you get to work. wear the right roles hats/glassess for each domain in question and curate and guide both of us in the right direction. super powers 101 i believe should have already been in place and availabel globally for you. somethign built on top of the claude superpowers to help us act in some cadence"

---

## 2. Level-0 Metaprompt Audit & Clarifications

### 6-Dimension Prompt Audit
1. **Goal & Strategic Intent**: Pause all portal coding immediately; establish repo-level Constitution, Metaprompting Guardrails, K8s Control-Plane SDLC, Vision 2500 UI/UX Rules/Skills, and a rigorous Master Plan before writing code.
2. **Audience & Lure Funnel**: Two interconnected audiences — social/executive readers (LinkedIn, X, portfolio visitors) lured by Major Announcements & Press-Release briefs, and principal architects/engineers converting into Deep-Dive Session documentation.
3. **Domain Precision & Scope**: Separate `TASK-001` (Governance, Rules, Skills, `etcd` Manifests, Master Plan — NO coding) from `Phase 2` (implementing `SPEC-002` portal refactor once ratified).
4. **UX Divergence from `vadde/DSA`**: Keep `DSA`'s speed and core UX physics (4 themes, halos, zoom stepper, `⌘K`, Theater modal, 16 gates), but redesign the information architecture and experience around Year Clustering + Broadcast Announcements + Deep-Dive Sessions.
5. **Security & Privacy Boundaries**: Raw screenshots stay local/git-ignored; zero private capture metadata, real AWS account IDs, or local filesystem paths ever reach public docs.
6. **Exit Criteria**: All governance rules, skills, `sdlc/` artifacts, `TASK-001` manifest, and `SPEC-002` pass `make ci` cleanly on a docs branch, with zero portal code modified prematurely.

### Tie-Breaker Broker Decisions (User Votes)
| Question | Chosen Option | Rationale |
|---|---|---|
| 1. Multi-Year IA | **Unified Year-Switchable Hub (`All \| 2026 \| ...`)** | Houses linked Major Announcements + Deep-Dive Sessions inside one cohesive Year cockpit |
| 2. Lure Funnel | **Built-in Social Broadcast Studio + Deep-Link Funnel** | 1-click LinkedIn/X post copy + canonical `#announce-...` URL + direct Deep-Dive CTAs |
| 3. DSA Parity vs Evolution | **Keep DSA Physics, Reinvent Experience Layer** | Preserves zero-toolchain speed/zoom/themes/gates while replacing SIFT/LeetCode framing |
| 4. K8s `etcd` Manifests | **Layered Control-Plane Tree (`sdlc/manifests/` + `status-board.md`)** | Immutable manifests for substantive tasks + fast-track rule for trivial typo fixes |
| 5. Governance Packaging | **Modular Superpower 101 Extension (`.agents/rules/` + `.agents/skills/` + `sdlc/`)** | Clean separation of Constitution, Metaprompting, SDLC Reconciler, UI/UX 2500, and Security |

---

## 3. Approved Prompt Manifest (Immutable Desired State)

```text
ROLE / HATS:
  - Level-0 Metaprompt Architect + Product Owner + Vision 2500 UI/UX Designer
  - Kubernetes Control-Plane Systems Architect + Zero-Trust Security Auditor

OBJECTIVE:
  Establish a repo-level Constitution, Metaprompt Control-Plane Protocol (etcd-style
  TaskManifests + reconciliation lifecycle), Vision 2500 ("2026 + 199 years ahead")
  UI/UX and Content Curation Rules/Skills, and a scalable Master Plan (SPEC-002) for
  vadde/re-Invent — WITHOUT writing or modifying any application/portal code yet.

USER OUTCOME / LURE METRIC:
  Transform vadde/re-Invent from a generic DSA clone into a multi-year Cloud & GenAI
  Broadcast + Deep-Dive platform where Major Announcements / Press Releases lure social
  readers directly into high-signal, interactive technical session workbenches.

IN SCOPE (TASK-001):
  - sdlc/ Control-Plane framework (README, status-board, ROADMAP, CHANGELOG, TASK-TEMPLATE, TASK-001)
  - .agents/rules/ (Constitution, Metaprompt Protocol, K8s SDLC Reconciler, UI/UX 2500, Security)
  - .agents/skills/ (metaprompt-refiner, reinvent-uiux-2500, reinvent-content-curator, updated docs-portal)
  - specs/SPEC-002-vision-2500-experience-and-architecture.md (Comprehensive Master Plan)
  - Updated AGENTS.md tying global Superpower 101 to repo-level controllers

EXPLICIT NON-GOALS (HARD FREEZE):
  - Zero edits to docs/site/app.js, docs/site/style.css, docs/site/index.html, or scripts/build-docs.py
  - Zero curation of 2026 session content or announcements until TASK-001 & SPEC-002 are approved

HARD CONSTRAINTS & SECURITY INVARIANTS:
  - Must extend (never contradict) global Superpower 101 Constitution
  - All 133 local screenshots under 2026/ remain strictly git-ignored
  - All governance docs must pass make ci (box alignment, link safety, Ruff, security-check)

ACCEPTANCE CRITERIA (EXIT GATES):
  - [x] User Tie-Breaker answers captured and reconciled into ApprovedPrompt
  - [x] Repo Constitution, Control-Plane SDLC, Metaprompt, UI/UX 2500, and Security rules authored
  - [x] Focused skills authored for Metaprompting, Vision 2500 UI/UX, and Content Curation
  - [x] SPEC-002 Master Plan delivers full Epic -> Story -> Schema -> Wireframe -> Scaling blueprint
  - [x] make ci passes 100% on branch docs/constitution-sdlc-vision-2500
  - [x] User reviews and ratifies TASK-001 & SPEC-002 before Phase 2 portal coding unlocks
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: AWS re:Invent Vision 2500 Broadcast & Deep-Dive Intelligence Platform
├── EPIC-01: Metaprompting & K8s SDLC Control Plane (TASK-001 — Current Governance Phase)
│   ├── Story S1.1: Level-0 Metaprompt Audit & etcd TaskManifest Store -> .agents/rules/01 + sdlc/manifests/
│   ├── Story S1.2: 5-Controller Reconciliation Lifecycle & Status Board -> .agents/rules/02 + sdlc/
│   └── Story S1.3: Vision 2500 UI/UX & Content Curation Rules/Skills -> .agents/rules/03 + .agents/skills/
├── EPIC-02: Temporal Year-Clustered Cockpit (Phase 2 — SPEC-002)
│   ├── Story S2.1: Year Switcher (All | 2026 | ...) + Dynamic Telemetry Counters
│   └── Story S2.2: Year-Aware Sidebar Tree & Manifest Filtering
├── EPIC-03: Major Announcements Broadcast Studio & Lure Funnel (Phase 2 — SPEC-002)
│   ├── Story S3.1: Executive Launch Brief Cards (Hook, Contrarian Take, Delta, Impact Tags)
│   ├── Story S3.2: 1-Click Social Broadcast Composer (LinkedIn / X Copy + Canonical Deep Link)
│   └── Story S3.3: Bidirectional Cross-Link Constellation (Announcement <-> Deep-Dive Session)
├── EPIC-04: Deep-Dive Session Workbenches & Extended Gates (Phase 2 — SPEC-002)
│   ├── Story S4.1: Replace DSA SIFT/LeetCode Metaphors with Cloud Architecture & Radar Views
│   └── Story S4.2: Implement Gates 17-18 (Broadcast Funnel + Year Clustering Audits)
└── EPIC-05: 2026 Content & Major Announcements Launch (Phase 3 — Post Portal Refactor)
    ├── Story S5.1: Curate Major GenAI / AgentCore / AWS Announcements (user material)
    └── Story S5.2: Curate 2026 Deep-Dive Sessions (from user material + local raw captures)
```

---

## 5. Reconciliation Log (`ObservedState` → `DesiredState`)

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-01` | `IntakeController` | `INTAKE -> CLARIFIED` | 5 Tie-Breaker Broker answers collected from `@vadde` |
| `2026-12-01` | `ProductOwner + Architect` | `CLARIFIED -> MANIFEST_LOCKED (Draft)` | Authored rules, skills, `sdlc/`, `TASK-001`, and `SPEC-002` with zero app code edits |
| `2026-12-01` | `ReconcilerController` | `DRIFT_FIXED (CI & Dependabot)` | Merged Dependabot PRs #1–#5 (Node 24 Actions); fixed cross-Python ASCII wireframe; synced rules/specs with GitHub runtime |
| `2026-12-01` | `ReconcilerController` | `MANIFEST_LOCKED -> DEPLOYED` | Ratified by `@vadde` ("ship it. reviewed"); reconciled `status-board.md`, `CHANGELOG.md`, and shipped via PR #6 |
