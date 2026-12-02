---
title: "Deep Dive: Two-Track Operating Model, £81M Governance & The 3 Decisions"
level: L300
services: AWS Transform (ARA & MODA), Parallel Shadow Run, Experience-Based Acceleration (EBA), 3-Role Modernization Pod
---

# Two-Track Delivery, Parallel Verification & Leadership's 3 Calls

> **"What you cannot delegate is decision making—and the decisions you have to make are what is the first system we want to modernize, how to fund it, and how to organize... Become ready by starting, not wait until you feel ready."** — *Sree Ratnasinghe & Matthias Patzak*

Most modernization failures are **not** compiler failures—they happen when organizations weld AI code velocity onto waterfall governance, vague ownership, and multi-year blind budgets.

---

## 1. The AI-Native Dual-Track Lifecycle & Parallel Proof

Instead of a single waterfall queue, high-performing teams run two tightly coupled continuous loops: **Discovery (`hours to days`, validated with real users)** and **Delivery (`continuous verification + production telemetry`)**.

```mermaid
flowchart LR
    subgraph DISC["Track 1: AI Discovery (Building Right Things)"]
        direction LR
        D1["Ideate KPI<br/>(Real Pain)"] --> D2["Reverse Engineer<br/>(Code + Rules)"]
        D2 --> D3["Prototype Live<br/>(Hours / 1 Day)"]
        D3 --> D4["Validate w/ Users<br/>(Not Just Managers)"]
    end

    subgraph DELIV["Track 2: AI Delivery (Building Things Right)"]
        direction LR
        B1["Forward Build<br/>(3x3 Context Files)"] --> B2["Generated Tests<br/>(External Suite)"]
        B2 --> B3["Parallel Verification<br/>(Old vs New Parity)"]
        B3 --> B4["Deploy + Monitor<br/>(Observability = Testing)"]
    end

    D4 -->|"Spec Contract"| B1
```

In regulated production, **parallel runs double compute cost temporarily to buy regulator-grade certainty**: route real customer requests simultaneously through legacy and modernized services until parity is proven statistically—just as a **German Bank** proved a modernized mortgage flow across **`12,000` historical requests** and **`6` months** of live dual execution where AI-native performance matched or exceeded legacy.

> **Layman Example — Dual-Bridge Load Trial:** You don't dynamite the old river bridge the morning new concrete dries. You open a parallel sensor lane, mirror **`12,000` cars** across both spans while comparing every vibration reading, and close the old span only after the busiest holiday rush proves zero drift.

---

## 2. Lesson 6: Who Owns What — And the `£81M` Delegation Trap

AI accelerates reading code, extracting rules, and writing tests. Partners accelerate moving data, converting batch schedules, and mapping network security. **What happens when leadership delegates the third column—decisions?**

| AI Executes | Partners Support | **YOU Must Own (Zero Delegation)** |
|---|---|---|
| Reading legacy codebases & dependencies | Moving petabyte data safely | **Which system & business slice goes first** |
| Extracting & tracing business rules | Converting legacy batch job schedules | **Evidence-based `3`-month funding tranches** |
| Generating functional specs & tests | Infrastructure & security migration | **Team structure (`3-Role Pod`) & cutover trigger** |

In **2008**, a **UK Bank** suffered **`£81M` in FCA/PRA fines and redress** after a broken platform migration—not merely because code failed, but because executives lost control of partners/suppliers and stopped managing decisions directly.

### Mandatory Checklist: Seven Questions Before You Scale

Before promoting any parallel run into sole production cutover, verify every named answer (`0` blank owners allowed):

| Pillar | Mandatory Go-Live Sign-Off Question |
|---|---|
| `1. DATA` | Which system is the authoritative **system of record** while both run in parallel? |
| `2. BATCH SCHEDULER` | Who proves the **busiest processing night** still closes cleanly on time? |
| `3. INTERFACES & REPORTS` | Who signs off that **every downstream interface feed & report matches** legacy? |
| `4. IDENTITY` | Who independently verifies that **IAM roles and permissions didn't drift**? |
| `5. OPERATIONS` | Who **carries the pager on day one** with full authority to act? |
| `6. CUTOVER` | What **exact anomaly triggers a rollback**, and how far back can state unwind? |
| `7. PEOPLE` | Who stays **committed through the very last cutover** before decommissioning? |

---

## 3. Act III (`DECIDE`): Leadership's `3` Non-Delegable Calls

### Decision 1 — Sequenced Portfolio Order (`01 -> 05`, Never Value-vs-Cost)

Plot initiatives on **Technical Challenge (`Y`) vs. Business Value (`X`)**, then execute strictly in this **`5`-step learning arc**:

```mermaid
flowchart LR
    S1["01 Bootstrapping<br/>(High Tech Challenge · Low Value)<br/>Prove Stack & Safe Setup"] --> S2["02 Core Features<br/>(High Challenge · High Value)<br/>Real Traffic + Named Owner"]
    S2 --> S3["03 Innovation<br/>(Fast Net-New Value)<br/>Parallel Customer Features"]
    S3 --> S4["04 Value Delivery<br/>(Scale Across Estate)"]
    S4 --> S5["05 Depreciation<br/>(Decommission Old Stack)"]
```

### Decision 2 — Funding From Evidence, Not Fantasy (`2x–4x` Reality Check)

Traditional upfront planning burns months estimating before writing a line—yet speaker empirical data shows enterprise estimates are off by **`2×` to `4×`**. Flip the financial loop: **discover logic in days -> prove one live slice -> fund in `3`-month increments** released as working features hit production (*each slice buys the next*).

### Decision 3 — Organize Around Three Cross-Functional Roles (Vault Key `05`)

Legacy COBOL or proprietary language scarcity stops being the bottleneck when AI extracts rules directly (`80%` faster). Structure delivery pods around three crisp roles *(and explore multi-pod scaling topologies with colleague **Jonathan Allen** in [A Leader's Guide to Advanced Teams Models in an Agentic World](#session-2026-agentic-team-models))*:

1. **Domain Expert**: Knows business edge cases, customer outcomes, and what the legacy process *actually means*.
2. **AI-Augmented Engineer**: Orchestrates `AWS Transform`, `Kiro`, `3×3` context files, and decoupled service builds.
3. **Legacy Verification Specialist**: Owns testing parity, behavioral proof against old runs, and sign-off that zero rules were dropped.

---

## 4. Act IV (`START`): `8` Sabotage Traps & The `"3, 3, 3"` First-90-Days Cadence

Sree and Matthias close with **eight guaranteed ways to stall modernization** (`4` brand-new AI traps + `4` timeless mistakes) alongside the minimum starting kit:

| AI-Era Sabotage Traps (`01–04`) | Classic Engineering Traps (`05–08`) |
|---|---|
| `01` **Commit budgets on a flashy demo** without checking context or `ARA` | `05` **Boil the ocean** instead of isolating one slice while the old system runs |
| `02` **Code before you design** target service & MCP boundaries | `06` **Big-bang releases** that hoard all integration & data risk until Day X |
| `03` **Code before you understand** (`~30%` accuracy cliff without mapping) | `07` **Measure lines of code** written instead of verified business rules & latency |
| `04` **Force one tool/model for every job** (`Transform + Kiro + Codex + Claude Code + Strands`) | `08` **Underestimate QA** (where monitoring & `500->42min` test pipelines must win) |

### Minimum Viable Start vs. Myths (`Become Ready by Starting`)

- **What you DO need on Monday morning**: Legacy source code running in production · Dedicated AI-enabled `3-role` team · Explicit testing strategy · Business sponsor tied directly to outcomes (`e.g., 10d -> 1d`).
- **What you DO NOT need first**: Full cloud lift-and-shift migration · Complete pre-written documentation · Rare legacy-language gurus deciphering code manually.
- **First 90 Days Cadence (`"3, 3, 3"`)**: **`3` Days Discover** *(Scan w/ `ARA` + `MODA`, align KPI, prototype slice via **Experience-Based Acceleration**)* -> **`3` Weeks Build** *(Slice behind Gateway/APIs w/ external tests)* -> **`3` Months Deliver** *(Production increment -> typically **`5–9` months** total even for heavy mainframes, vs multi-year rewrites)*.

```spec
CONTINUOUS GATE CONTRACT (modernization_triage_and_gate.py)
  1. CLASSIFY triage zone first (Retire unused -> Zones A, B, C, or D).
  2. SCREEN Agent Storming steps: Deterministic rule -> Rule Engine; Unready data -> Fix Data First.
  3. GATE autonomy by Reversibility x Verifiability AND block any unmitigated ARA HIGH write risk.
  4. REQUIRE 3x3 Context Map + ALL 6 Foundations + ALL 7 Pre-Scale Owners before parallel cutover.
```
