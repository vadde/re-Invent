# TaskManifest: `TASK-007` — Curate SNR315 (*Modernizing Systems for AI, with AI*) & Modularize Short Extractor Prompts

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-007
  slug: modernizing-systems-for-ai
  createdAt: 2026-12-02T14:37:00-05:00
  owner: "@vadde"
  branch: feat/modernizing-systems-ai
  status: VERIFIED # Clean-worktree make ci (18/18), Python validator & Playwright 17/17 SVGs verified -> Gate 4 PR ready
specRefs:
  - specs/PRD-006-modernizing-systems-for-ai.md
  - specs/SPEC-008-modernizing-systems-for-ai.md
```

---

## 1. Raw Prompt (Verbatim Input)

> `next topic would be - A leader's guide to modernizing systems for AI, with AI`
> `gettign the session highglights for you. we have some hicupps with the sessiosn assistant comlaining and erroring out on the prompt - "Your query exceeds the maximum length. Please shorten it and try again."`
>
> `i had to truncate prompt excluding th eoutput format.`
> `anywyas keep poking me with section specific prompts that I can query and get resposnes for you because looks like it is not ready to get us what we need in one shot`
>
> `2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/sessions_highlights.md` *(followed by Micro-Prompt #1 & #2 verified transcript extractions)*

---

## 2. Level-0 Metaprompt Audit & Grounded Role Proof

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**:
   - Curate **SNR315** (*A leader's guide to modernizing systems for AI, with AI* — **Sree Ratnasinghe**, AWS strategic software company business lead; **Matthias Patzak**, AWS Executive in Residence & former CTO of AutoScout24) across our dual-consumer **Broadcast Launch Card + Session Workbench + Modular Deep Dive + Runnable Python Gate** without waiting for Dec 7 slide uploads.
   - Permanently solve the Session Chat Assistant `"Your query exceeds the maximum length"` wall by refactoring `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` Section 1 from an oversized `~3.5k`-char monolith into **modular `<= 700`-char sequential micro-prompts**, AND harden `.gitignore` (`*highlights*.md`) so plural `sessions_highlights.md` files stay untracked.
2. **Audience & Dual Consumption (Human + GenAI Agent Context)**:
   - *Human Reader*: Understands within 20 seconds why *"fix foundations first vs. show AI results first"* is a false binary (`"AI is an amplifier"`), walks through the Cyber Monday **10-day -> 1-day** returns **Agent Storming** story, visually classifies legacy estates via the **Modernization Triage Matrix**, **2-Filter Agent Candidate Grid**, and **Monolith vs. Domain Gateway** diagram, and grounds leadership bets in verified ADP/Southwest/BCG/Airline/Bank case numbers.
   - *Modern AI Coding Agent*: Receives machine-actionable `agent_context` capsules (`TRIGGER`, `INVARIANTS`, `ESCALATION_BOUNDARIES`, `HARD_ANTI_PATTERNS`, `VERIFICATION_TARGET`) plus a deterministic Python triage/gate validator (`modernization_triage_and_gate.py`).
3. **Domain Precision, Smart Tier & Hard Freezes**:
   - **Smart Tier**: **Tier 1 Substantive** (skill tooling fix, `.gitignore` security patch, 1 Broadcast card, 1 full visual Session Workbench + deep dive + tested Python script, zero modifications to core portal JS/CSS layout).
   - **Explicit Hard Freezes**:
     - Do **NOT** modify or publish any of the `5` remaining uncurated `2026/` sessions (`Developer Keynote`, `data foundation`, `predicting and proving AI value`, `AgentCore`, `escaping proof-of-concept purgatory`) in `TASK-007`.
     - Do **NOT** invent slide facts missing from the spoken transcript (`bottom-left API-Wrapper quadrant letter`, `agent-readiness items 5 & 6`, unnamed company names for Airline / German Bank / UK Bank / BCG org).
     - Do **NOT** emit `Day-N`, `day-1-l300` route tokens, raw `[L#]` transcript line numbers, or `[Not stated]` strings anywhere in published prose, charts, diagrams, or `manifest.json`.
4. **Verified Empirical Data Inventory (100% Harvested Before Spec)**:
   - **Scale & Industry Baseline**: McKinsey (`up to 70%` Fortune 500 software `>20` years old); `82%` of orgs plan to integrate AI/agentic AI into processes/systems; delivery cadence `"3, 3, 3"` (`3 days` discovery, `3 weeks` build, `3 months` delivery cycle -> `6–9` months typical, `5–7` months fast cases; manufacturing mainframe exit `7` months); cost/effort estimates historically wrong by **`2x–4x`**.
   - **Empirical Case Benchmarks**:
     - *ADP* (`1.1M+` clients, `140+` countries, `4-decade` mainframe tax app, `77M` employee statements, `2-week` peak, millions of LOC; **Anuradha Verma**, VP Product Development, *"We are not doing an A to B transformation"* / *"results in weeks, not years"*): **`90%+`** less manual rule-extraction effort & **`80%`** less rule-extraction time via **AWS Transform** + **Kiro** -> rebuilt on **Apache Spark + AWS Lambda**, simultaneous all-state unemployment filings; **Zone A Data Center Exit (`300+` Java/.NET/VMware apps)**: discovery `weeks -> hours`, compliant IaC provisioning `3–4 weeks -> 2 days` (`approx. 90%` faster) w/ continuous **AWS Well-Architected** agent checks.
     - *Continuous Engine Enterprise Case (`Slide 38`)*: `5` teams (`1` engineer each) unified onto `1` continuous modernization engine -> multi-month projects compressed to **`2 weeks`**, **`18-month`** migration cut to **`5 months`**, and **`36` Java upgrade pull requests** landed with minimal intervention.
     - *BCG Large-Org Study*: AI code-change accuracy jumped from **`~30%`** (Year 1 context-blind) to **`85%`** after mapping application, dependencies, and data flows.
     - *Airline (`600` critical apps)*: Rostering update requiring **`500` manual tests** compressed from **`3 months` manual -> `42 minutes`** automated AI-native pipeline.
     - *Southwest (`southwest.com`)*: CIO Lauren Woods brought migration timeline **`3 years` forward** using **Kiro**.
     - *German Bank (Mortgages)*: Regulator-requested **`12,000`-customer-request** replay + **`6-month` parallel run**; AI-native matched or beat legacy.
     - *UK Bank (`2008`)*: **`£81M` fines & redress** (`FCA / PRA`) on failed modernization traced to poor supplier/partner control and abdicated leadership governance.
   - **Frameworks & Tooling Named (Transcript + Local Session Slides Verified)**:
     - *The Six Keys to Modernization Success ("Vault" Architecture)*: `01 Modernization triage matrix`, `02 Event storming` *(Agent Storming)*, `03 Agentic readiness analysis (ARA)`, `04 Modernization analysis (MODA)`, `05 Cross-functional pair` *(confirmed in transcript recap covering domain expert, AI-augmented engineer & business-rule verifier + live speaker cross-reference to colleague Jonathan Allen -> `#session-2026-agentic-team-models`)*, `06 AI-ready infrastructure`. *(Footnote-only citations on slides such as Bridgestone / Rachel Laycock have zero spoken details and remain strictly uninflated.)*
     - *Modernization Triage Matrix (`SORT • TRIAGE`)*: `Y: Business pressure to change` × `X: How well code is understood` — `Zone A • Accelerate` (*AI speeds the build*: Java, .NET, VMware, SQL -> AWS Transform); `Zone B • Recursive Unlock` (*AI reads first, then modernizes — biggest value, biggest risk*: Mainframes & proprietary systems); `Zone C • Wrap and Extend` (*Wrap it, leave the core*: well-understood, low pressure -> API wrapper); `Zone D • Document and Contain` (*Map it now, decide later*: old, low-pressure -> reverse-engineer spec & park).
     - *Six Agent-Readiness Requirements (`SORT • THE TARGET`) Paired with Legacy Gaps*: (1) `API-first interfaces` *(vs. UI-only functions)*, (2) `Observability` *(vs. black box)*, (3) `Identity & trust` *(vs. hardcoded/session auth)*, (4) `Discoverability` *(vs. no registry/machine-readable docs)*, (5) `Externalized business rules` *(vs. embedded in code)*, (6) `Governance & policy` *(vs. didn't exist when built)*.
     - *Cyber Monday Agent Storming (`10d -> 1d`)* & *2-Filter Candidate Grid (`SORT • AGENT OR AUTOMATION`)*: Top-Left `Is it eligible?` (`if A do B then C` rule -> automate, not tokens); Bottom-Left `Which store restocks it?` (needs judgment, data unready -> data platform first); Top-Right `Refund, exchange or credit?` (agent now); Bottom-Right `What condition is it in? / Does it look like fraud?` (high judgment, data unready -> agent after data work). Plus *Autonomy by Reversibility × Verifiability*: `Draft reply` (Go fast) -> `Issue refund/credit` (Go carefully) -> `Flag fraud` (Go with guardrails) -> `Block customer` (Go slow / don't automate).
     - *Context Architecture Matrix (`Chroma Context Rot, July 2025; Kiro steering docs, 2026`)*: Org (`portfolio.md`, `architecture.md`, `initiative.md`) × Team (`product.md` / `process.md`, `software-design.md`, `project.md`) × Individual (`feature.md`, `tech.md`, `task.md`).
     - *AWS Transform Pipeline*: `Code/Data/Activity -> Deterministic Data Paths -> Business Functions -> Rules w/ Source Lines -> Requirements & Tests -> Build & Verify` (*"Target: zero rules unaccounted for"*), plus early-access `ARA` (*reads vs writes; `"One High blocks the agent"`*) & `MODA` (`5–30 min` per `~12,000 LOC`), **Sequencing 5-Step Flow** (`01 Bootstrapping -> 02 Core features -> 03 Innovation -> 04 Value delivery -> 05 Depreciation`), **8 Sabotage Traps** (`01–04 New with AI`, `05–08 Old ways`), and **7 Questions Before You Scale** (`Data`, `Batch Scheduler`, `Interfaces & Reports`, `Identity/IAM`, `Operations`, `Cutover`, `People`).
     - *Monolith vs. Domain Gateway*: Wrapping monolith behind API + MCP hits context bloat, guessed boundaries, latency, cascading failure; decomposing into `Promotions`, `Order fulfillment`, and `Supply chain` behind an **MCP Gateway** unlocks low-latency agent readiness.
     - *Additional Tooling Named*: **AWS Bedrock AgentCore** (`identity`, `observability`, `policy`), **Kiro**, **OpenAI Codex**, **Claude Code**, **Strands-based agents**, **Apache Spark**, **AWS Lambda**, **AWS Graviton**, **Experience-Based Acceleration (EBA)**.
5. **Security, Rollback & Privacy Guardrails**:
   - Branch `feat/modernizing-systems-ai` created cleanly from `main` (`e469931`).
   - Patch `.gitignore` to exclude `*highlights*.md` (covering `sessions_highlights.md` plural) alongside existing `session_highlights.md`.
   - Zero raw screenshot files (`*.png`, `Screenshot*`), machine paths, or account IDs referenced.
6. **Verifiable Exit Criteria**:
   - Strict 4-Gate sequence (`Gate 1: TASK-007 -> Gate 2: PRD-006 -> Gate 3: SPEC-008 -> Gate 4: make ci + Playwright headless check + PR`).

### Role-by-Role, Cognitive Reasoning & Omni-Graph Trace
| Hat / Role | Reasoning Trace (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`) | Observed Evidence |
|---|---|---|
| `Content Creator & Storyteller` | `CoG + Self-Ask`: Centered narrative around Cyber Monday's `10-day` return bottleneck, *"AI is an amplifier"*, and the `30% -> 85%` BCG context cliff rather than abstract enterprise slides. | Verified against SNR315 local highlights & Micro-Prompts `#1` & `#2`. |
| `Kindergarten Simplifier` | `Self-Ask`: Designed concrete analogies for *API-wrapping monoliths vs decoupled gateways*, *Amplifier effect*, *3-role modernization pod*, and *two-track parallel run proving ground*. | Aligned to `reinvent-content-curator` v2 Triad (`Theory -> Rule -> Layman Example`). |
| `Systems Architect` | `ToT + GoT`: Rejected splitting SNR315 across generic boilerplate essays; structured into `1` Broadcast Launch card (`02_...`), `1` primary visual Workbench (`README.md`), `1` focused Operating Model & Decisions Deep Dive (`deep_dive_operating_model_and_decisions.md`), and `1` deterministic Python engine (`modernization_triage_and_gate.py`). | Mirrored verified layout conventions in `2026/announcements/` & `2026/Day-1__L300 - A leader's guide to advanced teams models in an agentic world/`. |
| `Forensic Auditor & Engineer` | `ReAct + Reflexion`: Caught `sessions_highlights.md` missing from `.gitignore` (`git check-ignore -> NOT_IGNORED`), preserved spoken silence on Triage bottom-left zone letter and Agent-Readiness items `5–6`, and sized compact `<= 700`-char extractor prompts (`604` & `660` chars tested cleanly). | Verified Omni-Graph `fidelity_score: 1.0` (`818` nodes, converged) & `main` clean baseline (`PR #11` live). |

---

## 3. Approved Prompt Manifest (Immutable Desired State)

> **100% SLIDE + TRANSCRIPT GROUNDING ACHIEVED (`0` Unverified Gaps Remaining):** Inspection of the local SNR315 session slides resolved all previously unspoken slide details (`Zone C • Wrap and Extend`, all `6` Agent-Readiness Requirements + Legacy Gaps, all `7` Pre-Scale Questions, all `8` Sabotage Traps, `3×3` Context Engineering Matrix, `ARA`/`MODA`, and all `6` Keys to the Vault). Ready for `@vadde` Gate 1 lock (`proceed`).

```text
ROLE / HATS:
  - Content Strategist, Kindergarten Simplifier, Enterprise Modernization Architect,
    GenAI Agent-Context Engineer, Forensic Auditor, Superpower-101 SDLC Enforcer.

OBJECTIVE:
  1. Refactor `SESSION-EXTRACTOR-V2.md` Section 1 into compact <= 700-char modular
     micro-prompts and ignore `*highlights*.md` in `.gitignore`.
  2. Curate SNR315 ("A leader's guide to modernizing systems for AI, with AI") as:
     - `2026/announcements/02_modernizing_for_ai_with_ai.md` (`announce-2026-modernizing-for-ai-with-ai`)
     - `2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/README.md` (`session-2026-modernizing-systems-for-ai`)
     - `deep_dive_operating_model_and_decisions.md`
     - `modernization_triage_and_gate.py` (tested standalone Python validator)

EXPLICIT NON-GOALS:
  - Zero edits to the remaining 5 uncurated `2026/` sessions.
  - Zero portal CSS/JS structural changes (`TASK-005`/`TASK-006` UX baseline preserved).
  - Zero fabricated company names, `[L#]` citations, `[Not stated]` tags, or raw screenshot leaks.

ACCEPTANCE CRITERIA (EXIT GATES 1-4):
  - [x] Gate 1: `@vadde` approves `TASK-007` (`MANIFEST_LOCKED`).
  - [x] Gate 2: `PRD-006` approved (story arc, verified data inventory, dual-consumer contract).
  - [x] Gate 3: `SPEC-008` approved (Mermaid specs, Python schema & tests, CI/Playwright gates).
  - [x] Gate 4: Clean-worktree `make ci` (18/18 Gates), standalone Python tests, Playwright visual verification (`0` clipped SVGs, `4` themes), and PR merge ready.
```

---

## 4. Top-Down Product & Control-Plane Tree

```text
Initiative: SNR315 Modernizing Systems for AI, with AI + Short Micro-Prompt Hygiene (TASK-007)
|-- Epic E1: Prompt Reliability & Security Hygiene
|   |-- Story S1.1: Modularize `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` (3 compact <= 700-char sequential prompts)
|   `-- Story S1.2: Add `*highlights*.md` ignore rule to `.gitignore` + reconcile `TASK-006 -> DEPLOYED` in `sdlc/status-board.md`
`-- Epic E2: SNR315 Visual Broadcast, Session Workbench & Executable Python Validator
    |-- Story S2.1: Author `2026/announcements/02_modernizing_for_ai_with_ai.md` (Cyber Monday + BCG 30%->85% lure + LinkedIn/X/Agent packs)
    |-- Story S2.2: Author `README.md` (Modernization Triage Quadrant, Cyber Monday Agent Storming, Monolith-vs-Gateway MCP flow, BCG/ADP/Airline chart)
    |-- Story S2.3: Author `deep_dive_operating_model_and_decisions.md` (3 Decisions, 2-Track Parallel Run, £81M Governance Failure, "3,3,3" Cadence, 7 Scale Questions, 8 Sabotage Traps)
    `-- Story S2.4: Implement & test `modernization_triage_and_gate.py` (Triage Zones A-D router + 2-Filter Agent Screener + Reversibility Policy + 7-Question Readiness Gate)
```

---

## 5. Reconciliation Log

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-02 14:25` | `Reconciler (PR #11)` | `GATE 4 REVIEW -> DEPLOYED` | `PR #11` (`e469931`) merged to `main`; live Pages verified `HTTP/2 200` (`zero day-1-l300 leaks`) |
| `2026-12-02 14:47` | `IntakeController` | `MANIFEST_REVIEW -> MANIFEST_LOCKED` | Gate 1 ratified by `@vadde` (`"approved and proceed with our startegy as finalized"`); unlocked `PRD-006` (`Gate 2`) |
| `2026-12-02 14:49` | `ProductOwner & Architect` | `PRD_REVIEW -> SPEC_EXECUTING` | `@vadde` ratified `PRD-006` & authorized autonomous execution; locked `SPEC-008` (`Gate 3`) |
| `2026-12-02 14:53` | `ReconcilerController` | `EXECUTING -> VERIFIED (GATE 4)` | Modularized `SESSION-EXTRACTOR-V2.md` (`476–533c` prompts), protected `*highlights*.md` across `.gitignore`/`build-docs.py`/`audit_year_clustering.py`, authored SNR315 Broadcast + Workbench + Deep Dive + Python validator (`exit 0`), passed `18/18` CI Gates and Playwright Chromium (`17/17` SVGs, `7` KaTeX, `0` clipped nodes/text, `0` console errors, `0px` overflow across `1440px` & `390px` in `4` themes) |
| `2026-12-02 15:13` | `UX & Editorial Harmonizer` | `PR #12 POLISH -> VERIFIED` | Unified semantic pill color contract (`Emerald` Year/Level, `Cyan` Family, `Warm Amber` Speakers w/ full names + optional titles, `Violet` Control Mode) across `build-docs.py`, `style.css`, `SKILL.md`, and both `2026` Broadcast + Session pairs (`#1` & `#2`); removed speaker names from titles, cleaned prose references, verified `true` RGB parity + `0px` overflow across `1440px` & `390px` in all `4` themes (`17/17` SVGs, `0` console errors) |
