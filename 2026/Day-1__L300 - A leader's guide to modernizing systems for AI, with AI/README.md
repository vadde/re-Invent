---
id: session-2026-modernizing-systems-for-ai
year: 2026
level: L300
title: "A Leader's Guide to Modernizing Systems for AI, with AI"
family: Leadership & Value
control_mode: Sort-Unlock-Decide-Start · Context + MCP Gateway
services: AWS Transform (ARA & MODA), Amazon Bedrock AgentCore, Kiro, MCP Gateway, Apache Spark, AWS Lambda
read_time: 6 min
linked_announcements:
  - announce-2026-modernizing-for-ai-with-ai
tldr: "Up to 70% of Fortune 500 software is older than 20 years, yet 'fix foundations first' vs 'show AI first' is a false deadlock. Sree Ratnasinghe and Matthias Patzak prove AI jumps from ~30% to 85% code accuracy only when leaders triage Zones A-D, run Cyber Monday-style Agent Storming, decouple monoliths behind an MCP gateway, map 3x3 context files, and own parallel cutover decisions."
metrics:
  - "70% | Fortune 500 Software >20 Yrs Old"
  - "30% -> 85% | BCG Accuracy After Context Map"
  - "90%+ / 80% | ADP Rule Effort & Time Cut"
  - "3 mo -> 42 min | Airline 500-Test Pipeline"
  - "3 yrs | Southwest Kiro Acceleration"
  - "£81M | UK Bank Delegation Fine"
agent_context: |
  TRIGGER: Classifying legacy estates for AI modernization, deciding between deterministic rules vs autonomous agents, designing MCP gateways, or structuring enterprise repository context files.
  INVARIANTS:
    1. Triage every system first into Zone A (Accelerate), Zone B (Recursive Unlock), Zone C (Wrap & Extend), or Zone D (Document & Contain) after retiring unused software.
    2. Use 2-filter Agent Storming: keep "if A do B then C" logic in deterministic rules (not tokens), pause agents if data is unready, and gate autonomy on Reversibility x Verifiability.
    3. Satisfy all 6 Agent-Readiness foundations (API-first, Observability, Identity & Trust, Discoverability, Externalized Rules, Governance & Policy) and enforce ARA's "One High blocks the agent" rule before production.
    4. Provide structured 3x3 context files (Org / Team / Individual across Product, Technology, Project) rather than context-blind code prompts (30% -> 85% accuracy jump).
    5. Decompose monoliths into bounded domain services behind an MCP Gateway instead of wrapping one blurry monolith API.
  ESCALATION_BOUNDARIES:
    - Hard-to-undo or hard-to-verify actions (blocking customers, uncapped refunds, blind parallel cutovers) must block autonomous writes or route to named human policy owners.
  HARD_ANTI_PATTERNS:
    - Committing enterprise programs from a vendor demo or coding before architecture and domain understanding exist.
    - Exposing an unsplit monolith directly over MCP ("too much context, guessed boundaries, latency, cascading failure").
    - Delegating system order, tranche funding, or parallel cutover decisions to external suppliers.
  VERIFICATION_TARGET: Execute `modernization_triage_and_gate.py` inside `#session-2026-modernizing-systems-for-ai` (`assert exit code 0`).
---

## Cold Open: Cyber Monday, the False Binary & the Six Keys to the Vault

**Sree Ratnasinghe** *(AWS Strategic Software Business Lead, Raleigh)* and **Matthias Patzak** *(AWS Executive in Residence & former CTO of AutoScout24, Munich)* opened with the boardroom deadlock stalling **82%** of organizations planning agentic integration: engineers insist *"fix the foundations first,"* while finance demands *"show AI results first."*

In reality, up to **`70%` of Fortune 500 software is older than `20` years** (McKinsey), and understanding legacy business rules has always cost more than typing new code. Both camps lose when forced into series:

> **"AI is an amplifier. It amplifies the strengths and weaknesses of your organization... Coding isn't really the primary bottleneck, but still such projects—they are a beast."** — *Sree Ratnasinghe & Matthias Patzak*

Their core playbook breaks modernization into a **Four-Act Route (`SORT -> UNLOCK -> DECIDE -> START`)** powered by **The Six Keys to the Vault**:

| Vault Key | Exact Mechanism | Act | Core Payoff |
|---|---|---|---|
| `01` **Modernization Triage Matrix** | Plot Business Pressure vs Code Clarity (`Zones A–D`) | `SORT` | Stop over-modernizing Zone C/D; target Zone A & B first |
| `02` **Event / Agent Storming** | Map one pain KPI end-to-end (`10d -> 1d` returns) | `SORT` | Keep rules deterministic; isolate high-value agent candidates |
| `03` **Agentic Readiness Analysis (`ARA`)** | Repository scan (`5–30 min` per `~12,000` LOC) | `SORT` | Catch write risks early (*"One High blocks the agent"*) |
| `04` **Modernization Analysis (`MODA`)** | Cloud-native & pathway score per repository | `UNLOCK` | Pick right modernization path before rewriting code |
| `05` **Cross-Functional Pair** | `3-Role Pod`: Domain + AI Engineer + Legacy Verifier | `DECIDE` | Legacy language skills stop gating transformation speed |
| `06` **AI-Ready Infrastructure** | `6` production pillars + Decoupled Domain Gateway | `START` | Prevent cascading latency, opaque calls, and unmanaged risk |

*(Explore our companion deep dive on team ownership, `£81M` governance lessons, and colleague Jonathan Allen's multi-pod structures in [Two-Track Operating Model, £81M Governance & The 3 Decisions](#topic-2026-modernizing-systems-for-ai-deep-dive-operating-model-and-decisions) and [Jonathan Allen's Agentic Team Models](#session-2026-agentic-team-models).)*

---

## 1. Act I (`SORT`): The `4`-Zone Modernization Triage Matrix

Before touching a compiler, run Lesson 1: **retire what nobody uses**, then sort what remains across two axes—**how well the code is understood** vs. **business pressure to change**:

```mermaid
quadrantChart
    title Modernization Triage Matrix
    x-axis Well Understood --> Poorly Understood
    y-axis Low Pressure --> High Pressure
    quadrant-1 Zone B Unlock
    quadrant-2 Zone A Accelerate
    quadrant-3 Zone C Wrap/Extend
    quadrant-4 Zone D Contain/Park
    "Java/.NET/VMware": [0.22, 0.80]
    "ADP 300-App Exit": [0.30, 0.66]
    "40-Yr Mainframe": [0.78, 0.80]
    "Airline 600 Apps": [0.70, 0.64]
    "Wrap API Core": [0.24, 0.24]
    "Spec & Park": [0.76, 0.24]
```

| Zone | System Profile | Exact AI Action | Real-World Proof |
|---|---|---|---|
| **Zone A · Accelerate** | High pressure, well understood (`Java`, `.NET`, `VMware`, `SQL`) | AI speeds cloud-native rebuilds (`AWS Transform`) | **ADP (`300+` apps)**: discovery weeks -> hours; IaC weeks -> **`2` days** |
| **Zone B · Recursive Unlock** | High pressure, poorly understood (mainframes, proprietary apps) | Reverse-engineer -> prove behavior match -> forward-engineer | **ADP Tax (`1.1M` clients)**: **`90%+`** less rule effort, **`80%`** faster extraction |
| **Zone C · Wrap & Extend** | Low pressure, well understood | Put an API cleanly on top; leave the core untouched | Avoids burning modernization capital where core works stably |
| **Zone D · Document & Contain** | Low pressure, old/opaque | Let AI document specs & data flows, then **park for later** | Eliminates tribal-knowledge loss without risky big-bang rewrites |

### First-Principles Theory & Logical Invariant
Attempting an AI rewrite where understanding $U \to 0$ without first extracting deterministic specifications makes defect risk explode while ROI on low-pressure estates ($P \to 0$) yields near-zero business return:

$$\text{Action}(s) = \begin{cases} \text{Retire First}, & \text{Usage}(s) \approx 0 \\ \text{Zone B Recursive Unlock}, & P(s) = \text{High} \land U(s) = \text{Low} \\ \text{Zone C Wrap API / Zone D Park}, & P(s) = \text{Low} \end{cases}$$

> **Layman Example — City Plumbing Renovation:** If a neighborhood's kitchen sink leaks every morning (**Zone A**), modern PEX tools swap the pipe in hours. If the basement main feeds every floor behind unmarked brick walls (**Zone B**), you X-ray and map every valve before turning the wrench. And if a quiet guest-house faucet works fine (**Zone C**) or a shed isn't used all winter (**Zone D**), you add a shut-off valve or label the blueprint—you don't jackhammer the whole street!

---

## 2. Cyber Monday Agent Storming (`10d -> 1d`) & Risk-Gated Autonomy

Consider a retail peak nightmare cited by Sree and Matthias: it's **Cyber Monday**, customer **returns sit trapped for `10` days** inside a monolith (*Shopping Cart -> Orders -> Inventory -> Shipping*), and warehouse inspection queues are backing up. Instead of sprinkling chatbots everywhere, they run **Agent Storming**:

```mermaid
flowchart LR
    K["Align 1 KPI<br/>(Returns: 10d -> 1d)"] --> M["Map End-to-End<br/>(Warehouse + Store + Eng)"]
    M --> F1{"Filter 1: Needs<br/>Judgment?"}
    F1 -->|"if A do B then C"| R(["Business Rule Engine<br/>Zero LLM Tokens"])
    F1 -->|"Non-Deterministic"| F2{"Filter 2: Data<br/>Ready & Governed?"}
    F2 -->|"Data on Paper / Unclean"| D(["Fix Data Platform<br/>First"])
    F2 -->|"Governed Domains Ready"| A(["Deploy Agent Slice<br/>+ Reversibility Gate"])
```

Plotting those Cyber Monday return decisions on their **`2`-Filter Candidate Grid** prevents wasting LLM tokens on deterministic rules or deploying agents over unready paper logs:

```mermaid
quadrantChart
    title Agent or Automation Filter
    x-axis Deterministic Rules --> Needs Judgment
    y-axis Data Not Ready --> Data Ready
    quadrant-1 Agent Now
    quadrant-2 Automate Rules
    quadrant-3 Data Work First
    quadrant-4 Agent After Data
    "Refund Eligibility": [0.24, 0.78]
    "Refund/Exch/Credit": [0.74, 0.78]
    "Which Store Restocks": [0.24, 0.24]
    "Item Condition Check": [0.68, 0.34]
    "Fraud Triage": [0.78, 0.20]
```

And Lesson 2 answers **how much autonomy** to grant once an agent candidate clears both filters (`Can I undo it?` × `Can I verify it?`):

| Decision Scenario | Undoability | Verifiability | Permitted Autonomy Posture |
|---|---|---|---|
| **Draft customer reply** | Easy to undo | Easy to verify | **Go Fast** — agent drafts freely, human sends |
| **Issue refund or credit** | Hard to undo | Easy to verify | **Go Carefully** — policy caps auto-refund; larger sums escalate |
| **Flag possible fraud** | Easy to undo *(advisory)* | Hard to verify | **Go With Guardrails** — agent flags signals; humans investigate |
| **Block a customer** | Hard to undo | Hard to verify | **Go Slow / Do Not Automate** — high cost of error blocks automation |

---

## 3. Six Agent Foundations & Escaping the Monolith MCP Trap

Speakers warn teams building their first MCP integration: wrapping a giant retail monolith directly behind `API -> MCP` looks effortless in a sprint demo—then collapses under **context bloat, guessed domain boundaries, latency spikes, and cascading failures**.

```mermaid
flowchart LR
    subgraph SHORTCUT["Shortcut: Monolith + MCP (Fails Under Load)"]
        direction TB
        MA["Agent Calls<br/>(Restock Alert)"] -->|"Blurry Prompt"| MM["API + MCP Wrapper"]
        MM -->|"Too Much Context<br/>+ Cascading Risk"| MO["Single Monolith<br/>(Cart / Orders / Inventory / Ship)"]
    end

    subgraph DECOUPLED["Built for Agents: Bounded Gateway Split"]
        direction TB
        DA["Agents (Return / Restock / Offer)"] -->|"Identity + Policy<br/>(AgentCore)"| DG["MCP Domain Gateway"]
        DG --> P["Promotions Service"]
        DG --> O["Order Fulfillment Service"]
        DG --> S["Supply Chain Service"]
    end
```

Every enterprise system graduating from proof-of-concept into production must close all **six legacy gaps (`SORT • THE TARGET`)**—which **Amazon Bedrock AgentCore** addresses directly through identity, observability, and policy primitives:

| What Agents Need in Production | The Legacy Gap Blocking It | Target Engineering Countermeasure |
|---|---|---|
| **1. API-first interfaces** | Functions exposed only through human UI screens | Decouple core capabilities into typed service APIs (`returns`, `orders`, `customer`) |
| **2. Observability** | Black-box agent tool choices & execution flows | End-to-end tracing of model intent, tool selection, calls, and outcomes |
| **3. Identity & trust** | Auth hardcoded or brittle user session cookies | Cryptographic agent identity verified through AgentCore gateways |
| **4. Discoverability** | No central registry; zero machine-readable specs | Domain gateway registry + clean OpenAPI / MCP tool contracts |
| **5. Externalized business rules** | Business rules buried inside legacy code paths | Extract into configurable deterministic rules outside prompt guesswork |
| **6. Governance & policy** | Policies didn't exist when legacy systems shipped | Non-bypassable guardrails, refund caps, and `"One High blocks the agent"` (`ARA`) gates |

> **Layman Example — Store Counter vs. Open Warehouse:** Hooking an MCP adapter onto an unsplit monolith is like letting an eager new clerk run straight into a dark, unlabeled 10-acre warehouse carrying flashlights for every single question (`latency + wrong box`). Decomposing into **Promotions**, **Order Fulfillment**, and **Supply Chain** behind an **MCP Gateway** builds clean service counters with labeled menus and weight limits at each door.

---

## 4. Act II (`UNLOCK`): Context Creates Accuracy (`~30% -> 85%`) & Enterprise Proof

Why did AI code-change accuracy hover at **`~30%`** in a **Boston Consulting Group** study during Year 1—and then jump straight to **`85%`** when the enterprise mapped applications, dependencies, and data flows? Because **context creates accuracy**, and dumping huge raw files fails too (*Context Rot*): teams must organize a crisp **`3×3` Context File Architecture**:

| Organizational Scope | Product & Process | Technology | Project |
|---|---|---|---|
| **Org Context** | `portfolio.md` | `architecture.md` | `initiative.md` |
| **Team Context** | `product.md` / `process.md` | `software-design.md` | `project.md` |
| **Individual Context** | `feature.md` | `tech.md` | `task.md` |

Paired with **AWS Transform's deterministic pipeline**—scanning code/data paths, isolating business functions, linking **every extracted rule to source lines** (`"Target: zero rules unaccounted for"`), generating requirements/tests, and vetting readiness via **`ARA` + `MODA`** (`5–30 min` per `~12,000` lines of code)—enterprise teams moved from multi-year stagnation to verified production delivery:

```mermaid
xychart-beta
    title "Measured Enterprise Gains (% Improvement or Accuracy)"
    x-axis ["BCG Year1", "BCG +Map", "ADP Time", "ADP Effort", "ADP Prov"]
    y-axis "Percentage (%)" 0 --> 100
    bar [30, 85, 80, 90, 90]
```

| Enterprise / Study | Workload & Legacy Scope | Toolchain Used | Verified Production Outcome |
|---|---|---|---|
| **BCG Enterprise Study** | Large brownfield code-change program | Dependency + data-flow context map + agent | Code-change accuracy surged **`~30% -> 85%`** (`+55` pts) |
| **ADP (Zone B Compliance)** | `4-decade` COBOL tax platform (`1.1M+` clients, `77M` statements, `2-wk` peak) — *"not an A-to-B transform"* (VP Anuradha Verma) | **AWS Transform** + **Kiro** -> **Apache Spark** & **AWS Lambda** | **`90%+`** less manual effort, **`80%`** less rule-extraction time; simultaneous all-state filings |
| **ADP (Zone A DC Exit)** | **`300+` Java / `.NET` / `VMware`** enterprise apps | AI agents + AWS ProServe + compliant IaC + **Well-Architected** agent | Discovery `weeks -> hours`; env provisioning `3–4 weeks -> 2 days` (`~90%` faster) |
| **Global Airline** | **`600` critical apps**; rostering suite required **`500` manual tests** | AI rule extraction + generated functional specs & automated test suite | Full rostering test cycle collapsed **`3 months -> 42 minutes`** |
| **Southwest Airlines** | `southwest.com` migration (CIO Lauren Woods) | **Kiro** agentic engineering | Brought migration timeline **`3 years` forward** |
| **Enterprise Engine Pilot** | **`5` teams** (`1` eng each) sharing **`1`** modernization engine | Continuous modernization pipeline | Multi-month tasks in **`2 weeks`**; **`18-mo`** migration in **`5 mo`**; **`36` Java PRs** |

### Executable Modernization Readiness Engine (`modernization_triage_and_gate.py`)

Verify these exact **Zones A–D Triage rules**, **Cyber Monday Agent Storming filters**, **`ARA` `"One High blocks the agent"` invariant**, and all **7 Pre-Scale Governance Gates** in the paired companion script inside this workbench (`assert exit code 0`), then continue into the deep dive on leadership's three non-delegable decisions: **[Two-Track Operating Model, £81M Governance & The 3 Decisions](#topic-2026-modernizing-systems-for-ai-deep-dive-operating-model-and-decisions)**.
