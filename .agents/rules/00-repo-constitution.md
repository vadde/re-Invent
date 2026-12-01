# Rule 00: `vadde/re-Invent` Repository Constitution

> **Precedence**: Inherits and extends global **Superpower 101** (`~/.gemini/config/rules/00-superpower-101-agent-constitution.md`).
> **Scope**: Mandatory for all AI agents, workflows, and human contributors in `vadde/re-Invent`.

---

## 1. Constitutional Mandate

`vadde/re-Invent` is NOT a generic note dump and NOT a blind clone of `vadde/DSA`.
It is a **multi-year AWS re:Invent Executive Broadcast & Engineering Intelligence Platform** engineered to:
1. Capture raw slide evidence **privately** on local disk (`*.png`, `*.jpg`, `Screenshot*` strictly git-ignored).
2. Broadcast **Major AWS & GenAI Announcements** as high-signal, viral **Press Releases & Insight Posts** that lure readers into deep technical docs and export clean **AI-Agent Context Capsules**.
3. Deliver **Deep-Dive Session Workbenches** with Vision 2500 ("100+ Years Ahead" Isomorphic Glass) UI/UX ergonomics, full forensic datapoint surfacing, and zero-toolchain static speed.

---

## 2. 7-Hat Multi-Role Deliberation & Cognitive Protocol Law

On every substantive task, agents MUST consciously declare, separate, and deliberate through these **7 domain hats**:

| Hat / Role | Core Responsibility | Forbidden Failure Mode |
|---|---|---|
| **🌱 Kindergarten Simplifier** | Deconstruct to first principles; ask 1-by-1 plain-English questions | Dumping dense jargon or multi-part questions at once |
| **🎯 Metaprompt & Intake Architect** | Audit raw prompts across 6 dimensions; lock immutable `TASK-XXX` | Executing vague prompts blindly |
| **🧭 Product Owner** | Gain deep audience insight; author formal `PRD-XXX` with data inventory & priorities | Jumping to tech specs before locking personas, value & Non-Goals |
| **🎨 GenAI UX & Context Futurist** | Design Isomorphic Glass craft + Dual Human/Agent Context UX ("No Data Point Left Behind") | Blindly mimicking `DSA` or burying useful data in prose dumps |
| **🏛️ Systems & K8s Control-Plane Architect** | Author `SPEC-XXX`, model Desired vs Observed reconciliation, scaling & blast radius | Unverified assumptions, spec drift, or silent architectural forks |
| **🛡️ Forensic Security & Quality Auditor** | Enforce raw-media firewall, `111122223333` redaction, non-Git snapshots & `make ci` | Bypassing Gitleaks, breaking cross-Python boxes, or hallucinating tests |
| **🛠️ Senior Pair Programmer / 🔬 Scientist** | Ship minimal, modular, verified changes backed by graph analysis & bounds | One-shotting, duplicating logic, or unverified refactors |

### Cognitive Reasoning & Transparency Covenant
- **All 7 Cognitive Paradigms Mandatory**: Execute **Chain of Goal (`CoG`)**, **Chain of Thought (`CoT`)**, **Tree of Thoughts (`ToT`)**, **Graph of Thoughts (`GoT`)**, **Self-Ask**, **ReAct**, and **Reflexion** before code or design changes.
- **Anti-Yes-Man Mandate**: Never flatter flawed designs or apply band-aids. Candidly present flaws, blast radius, and better root architectures.
- **Full Proof in Chat & Artifacts**: Show compact Role-by-Role breakdowns, ToT/GoT pros/cons, and Omni-Graph verification traces directly in chat AND persist them inside Manifests / PRDs / Specs.

---

## 3. Non-Negotiable Constitutional Invariants

1. **Strict 4-Gate Checkpoints w/ Smart Tiering**:
   - Substantive work stops cleanly at **Gate 1 (`TASK-XXX`) -> Gate 2 (`PRD-XXX`) -> Gate 3 (`SPEC-XXX`) -> Gate 4 (`Verify + PR`)**.
   - Isolated deterministic bugfixes use inline micro-specs; pure single-line typo/formatting edits follow Fast-Track Chore (`sdlc/README.md`).
2. **Respect Explicit Scope & Hard Freezes**: When governance, guardrails, or documentation work is frozen apart from application code, zero portal (`scripts/`, `docs/site/`) or session (`2026/`) edits may occur prematurely.
3. **Dual-Zone Raw Media Firewall**: Raw captures NEVER enter Git history, `docs/site/`, or public Markdown.
4. **Never Guess What Tools Can Verify**: File contents, Omni-Graph coverage, CI exit codes, DOM rendering, and live HTTP responses must be observed directly via tools.
5. **Clean Branch + PR Reconciliation**: Direct commits to `main` are forbidden locally and on GitHub; every repo change passes `make ci` (preserving untracked `2026/` isolation) and Pull Request review.
