# Product Requirements Document: `PRD-006` — SNR315 (*Modernizing Systems for AI, with AI*) & Short Micro-Prompt Playbook

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-006
  parentManifest: TASK-007
  owner: "@vadde"
  status: RATIFIED # Approved autonomously by @vadde ("approved. proceeed autom=nomously") -> SPEC-008 locked
  scope:
    targetDirectories:
      - .agents/skills/reinvent-content-curator/
      - .gitignore
      - 2026/announcements/
      - "2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/"
      - sdlc/
  hardFreeze:
    - "Do NOT edit or publish any of the 5 remaining uncurated 2026 sessions in PRD-006."
    - "Do NOT alter core portal layout, CSS/JS theme tokens, or navigation controls (reuse TASK-006 fluidity & Mermaid auto-sizing)."
    - "Do NOT fabricate Bridgestone or Rachel Laycock case stories (appear only as slide footnote citations with zero spoken detail)."
    - "Do NOT emit Day-N strings, day-1-l300 slugs, [L#] citations, [Not stated] tags, raw media filenames, or local paths anywhere in rendered HTML/Markdown."
```

---

## 1. Executive Problem Statement & North Star Outcome

1. **Tooling Friction Caught Live**: Our `V2` Session Assistant prompt (`SESSION-EXTRACTOR-V2.md`) hit `"Your query exceeds the maximum length"` inside per-session assistants, and plural `sessions_highlights.md` was `NOT_IGNORED` in `.gitignore`.
2. **Untapped High-Density Session**: **SNR315** (*A leader's guide to modernizing systems for AI, with AI* — **Sree Ratnasinghe** & **Matthias Patzak**) combines `53` visual slides and verified customer metrics covering the **Four-Act Route (`SORT -> UNLOCK -> DECIDE -> START`)**, the **Six Keys to the Vault**, Cyber Monday **Agent Storming (`10-day -> 1-day` returns)**, **Monolith MCP vs. Decoupled Gateway**, the **`3×3` Context Engineering Matrix**, and hard enterprise benchmarks (`ADP`, `BCG`, `Southwest`, `Airline`, `German Bank`, `UK Bank`).

**North Star Outcome**: Permanently fix prompt modularity (`<= 700`-char tested slices) and highlight-file ignore rules, then transform SNR315 into a punchy **Broadcast Launch Card**, a **Visual-First Session Workbench**, an **Operating-Model Deep Dive**, and a **Tested Python Modernization Classifier & Parallel-Run Gate** cleanly cross-linked to Jonathan Allen's `#session-2026-agentic-team-models`.

---

## 2. Target Personas & Dual Consumers

| Persona / Consumer | Core Job-to-be-Done | Success Signal (`< 30s` & Deep Dive) |
|---|---|---|
| **C-Suite / VP Engineering Skimmer (Human)** | Break the false deadlock between *"fix foundations first"* and *"show AI results first"*. | Cyber Monday hook + Vault Six Keys + BCG `~30% -> 85%` chart + `£81M` delegation warning deliver instant clarity without prose bloat. |
| **Principal Architect / Tech Lead (Human)** | Triage legacy estates cleanly (`Zones A–D`), wire safe MCP boundaries, structure repo context files (`3×3` matrix), and govern parallel production runs. | Crisp `quadrantChart` grids, `flowchart` MCP gateway comparison, `$$KaTeX$$` invariants, Everyday Layman analogies, `7` Pre-Scale Gates, and runnable Python engine. |
| **AI Coding / Strategy Agent (Machine)** | Ingest deterministic triage rules, context-file taxonomy (`portfolio.md`..`task.md`), and escalation boundaries. | Structured `5`-part **Agent Context Capsule** + runnable `modernization_triage_and_gate.py` verifier (`assert exit code 0`). |
| **Pair-Programmer Curator (`@vadde` + AI)** | Harvest future `2026/` sessions smoothly without hitting chat query character limits. | Modular `<= 700`-char `Part 1–3` prompts in `SESSION-EXTRACTOR-V2.md` + automatic `*highlights*.md` ignore hygiene. |

---

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")

Grounded **100%** in SNR315 transcript extractions + local session slide scan (`0` unverified filler):

| Signal / Slide Truth | Verified Empirical Content | Target Surface (`PRD-006`) |
|---|---|---|
| **Speakers & Cross-Session Link** | **Sree Ratnasinghe** *(AWS Strategic Software Business Lead, Raleigh)* & **Matthias Patzak** *(AWS Executive in Residence, ex-CTO AutoScout24, Munich)*; explicitly cross-references colleague Jonathan Allen (`advanced team structures`). | Broadcast hook + Workbench Cold Open + Cross-Link (`#session-2026-agentic-team-models`) |
| **False Binary & Industry Baseline** | *"Fix foundations first vs. show AI first"* -> False binary (`"AI is an amplifier"`). McKinsey: **`70%`** Fortune 500 software `>20 yrs` old; **`82%`** orgs plan agentic integration; coding isn't the bottleneck (`1.1M` clients / complex rules are). | Broadcast delta + Workbench Cold Open & `KaTeX` invariant |
| **The Six Keys to the Vault (`Slide 52`)** | `01` Modernization Triage Matrix · `02` Event/Agent Storming · `03` Agentic Readiness Analysis (`ARA`) · `04` Modernization Analysis (`MODA`) · `05` Cross-Functional Pair · `06` AI-Ready Infrastructure | Broadcast summary + Workbench **SORT -> START** roadmap |
| **Modernization Triage Matrix (`Slide 6`)** | `Y`: Business Pressure vs `X`: Code Understood -> **`Zone A • Accelerate`** (Java/.NET/VMware/SQL via AWS Transform), **`Zone B • Recursive Unlock`** (Mainframe/proprietary: reverse-engineer -> prove -> forward-engineer), **`Zone C • Wrap and Extend`** (Well-understood low pressure -> wrap API, leave core), **`Zone D • Document and Contain`** (Old low pressure -> reverse-engineer spec & park). | Workbench Section 1 (`quadrantChart` + table + City Plumbing analogy) |
| **Cyber Monday Agent Storming & 2-Filter Grid (`Slides 12–15`)** | Returns crunch `10 days -> 1 day` (`returns`, `customer`, `order` slices). Filter 1 (`Judgment vs Rule`) × Filter 2 (`Data Ready`): `Is it eligible?` (`Rule -> Automate`), `Which store restocks?` (`Data first`), `Refund/exchange/credit?` (`Agent now`), `Condition / Fraud?` (`Agent after data`). Autonomy by **Can I Undo It × Can I Verify It**: `Draft reply` (`Go fast`), `Issue refund` (`Go carefully`), `Flag fraud` (`Go w/ guardrails`), `Block customer` (`Don't automate`). | Broadcast lure + Workbench Section 2 (`quadrantChart` + `flowchart` + Store Counter analogy) |
| **6 Agent-Readiness Pillars (`Slide 17`) & Monolith vs Gateway (`Slides 19–20`)** | 6 Needs vs Legacy Gaps: `API-first` vs UI-only · `Observability` vs black box · `Identity & trust` vs hardcoded auth · `Discoverability` vs no registry · `Externalized rules` vs embedded code · `Governance & policy` vs non-existent (`AgentCore`: Identity/Observability/Policy). Wrapping monolith w/ MCP hits context bloat/latency/cascading failure; splitting `Promotions`, `Order fulfillment`, `Supply chain` behind **MCP Gateway** fixes latency & boundaries. | Workbench Section 3 (`flowchart LR` Monolith vs Decoupled MCP Gateway + Pillar-Gap table) |
| **Context Engineering, `ARA`/`MODA` & Enterprise Benchmarks (`Slides 21–38`)** | **BCG**: `~30%` -> **`85%`** AI code accuracy after mapping deps/data flows (`3×3` Matrix: `portfolio/product/process/feature.md`, `architecture/software-design/tech.md`, `initiative/project/task.md`). **AWS Transform** (`ARA` read-vs-write `"One High blocks the agent"`, `MODA`, `5–30 min / 12k LOC`). **ADP** (**Anuradha Verma**, `1.1M` clients, `77M` statements): **`90%+`** less rule effort, **`80%`** less time (`Spark + Lambda`, `Kiro`); `300+` Zone A DC exit: discovery `weeks -> hrs`, provisioning `3–4 wk -> 2 days` (`~90%` faster) w/ continuous Well-Architected checks. **Airline (`600` apps)**: `500` manual tests `3 mo -> 42 min`. **Southwest** (CIO Lauren Woods): `-3 yrs` w/ **Kiro**. **Manufacturing**: `7 mo` mainframe exit. **Continuous Engine (`5` teams -> `1` engine)**: `2 weeks` vs months, `5 mo` vs `18 mo`, `36` Java PRs. | Workbench Section 4 (`xychart-beta` + Benchmark table + `3×3` Context Card) |
| **Operating Model, `£81M` Risk, `3 Decisions`, `7 Questions`, `8 Traps`, `3-3-3` (`Slides 40–51`)** | **2-Track Lifecycle** (`Discovery` vs `Delivery` — monitoring = new testing). **Parallel Run**: German bank `12,000` reqs + `6 mo`. **Delegation**: AI codes, Partners move data, **YOU decide** (`UK Bank £81M FCA/PRA fine`). **7 Pre-Scale Questions**: `Data`, `Batch Scheduler`, `Interfaces & Reports`, `Identity/IAM`, `Operations`, `Cutover`, `People`. **Decision 1 (`01->05`)**: `Bootstrapping -> Core features -> Innovation -> Value delivery -> Depreciation`. **Decision 2**: Estimates off `2x–4x` -> `3-month` evidence tranches. **Decision 3**: `Domain Expert + AI Engineer + Legacy Verifier`. **8 Sabotage Traps (`01–04` New w/ AI, `05–08` Old)**. **`"3, 3, 3"` Cadence** (`3d / 3w / 3mo`, shipping in `5–9 mo`) + **What You Need / Don't Need**. | Deep Dive Module (`deep_dive_operating_model_and_decisions.md`) + Python Validator (`modernization_triage_and_gate.py`) |

---

## 4. Functional Requirements (`FR-1 .. FR-6`)

- **FR-1 (`Short Prompt Playbook & Ignore Hygiene`)**:
  - Update `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` Section 1 to replace the single oversized prompt with **three tested `<= 700`-char copy-paste micro-prompts** (`Part 1: Identity, Frameworks, Services & Taxonomy`, `Part 2: Cold-Open Stories, Benchmarks & Architecture`, `Part 3: Slide / Transcript Gap Probe`).
  - Add `*highlights*.md` to `.gitignore` and keep `TASK-006` reconciled as `DEPLOYED` on `sdlc/status-board.md`.
- **FR-2 (`Launch Broadcast Card — 02_modernizing_for_ai_with_ai.md`)**:
  - Canonical anchor `#announce-2026-modernizing-for-ai-with-ai`, `level: L300` pill only, cross-linked to `#session-2026-modernizing-systems-for-ai`, concise Markdown cold open + `flowchart LR` visual + `4` verified headlines (`~30% -> 85%`, `80% / 90%+`, `3 mo -> 42 min`, `£81M`), LinkedIn/X social copy, and `5`-part Agent Context Capsule.
- **FR-3 (`Primary Workbench — README.md`)**:
  - Canonical anchor `#session-2026-modernizing-systems-for-ai` (zero `Day-N`/`day-1-l300` anywhere), linked cleanly to `#announce-2026-modernizing-for-ai-with-ai` and Jonathan Allen's `#session-2026-agentic-team-models`.
  - Delivers the visual **5-Beat Story Arc**: `3–4` sentence max prose cap between pictorial visuals (`2 quadrantCharts`, `flowchart LR` Monolith-vs-Gateway MCP comparison, `xychart-beta` accuracy/benchmark view, `$$KaTeX$$` formulas, Layman analogies in callout boxes, `3×3` Context Engineering Matrix, and `6` Vault Keys summary).
- **FR-4 (`Modular Deep Dive — deep_dive_operating_model_and_decisions.md`)**:
  - Expands cleanly into its own `.problem-card` inside the session workbench with `Two-Track Lifecycle` flowchart, `5-Step Sequencing` flowchart (`01->05`), `UK Bank £81M` delegation boundary table, `7 Pre-Scale Questions`, `3-Role Pod`, `8 Sabotage Traps`, and `3, 3, 3` First-90-Days Blueprint.
- **FR-5 (`Executable Python Engine — modernization_triage_and_gate.py`)**:
  - Clean, self-contained Python module modeling Zone `A–D` Triage classification, `2`-Filter Agent Candidate screening, `Reversibility × Verifiability` autonomy policy checks (respecting `"One High blocks the agent"`), and the `7`-Question Parallel-Run Scale Gate — executable directly with `assert` verification (`exit 0`).
- **FR-6 (`Clean Gates & Multi-Theme Visual Verification`)**:
  - Full `make docs-build` + clean-worktree `make ci` (`18/18` Gates), standalone Python run, and Playwright headless Chromium verification (`1440×900` & `390×844` across `liquid`, `mica`, `holo`, `matrix`, `0` clipped SVGs, `0` console errors, `0` empty spans).
