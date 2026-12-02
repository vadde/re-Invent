---
title: "Deep Dive: Complete 13-Model Amazon Topology & Pizza Parlor Catalog"
level: L300
services: Team Topology, Pizza Parlor Container, Project Mantle, Project Weber, Op Squads
---

# Complete `13`-Model Topology Catalog *(Transcript Grounded)*

Notice what was **actually** on stage vs generic industry buzzwords: Jonathan Allen and Carrie Wood named **`13` concrete delivery topologies** wrapped inside **`2` containing structures** (`27` job families were unified under the title **Builder** `[L528]`). Wherever speakers omitted ownership rules or selection thresholds, it is marked honestly as `[Not stated]`.

```tree
Amazon Agentic Org Map (13 Transcript Topologies inside Pizza Parlor Containers)
|-- CONTAINING LAYER (~40-Person "Pizza Parlor" Director Container | 1-in-40 On-Call)
|   |-- Two-Pizza Team (~10-11 devs | "You build it, you run it")
|   |-- Service Squad (Two-Pizza + agents | "They still own it")
|   `-- Op Squads (Absorb & burn down operational toil)
|-- FAST VELOCITY & EPHEMERAL PODS
|   |-- Strike / Frontier Team (1 senior picks crew -> Mantle / Weber)
|   |-- Frontier Pod (Outcome-organized, senior-heavy)
|   |-- Delivery Squad w/ No Pager (Service team owns pager)
|   |-- Tiger Teams (Build to code standard -> receiving team adopts)
|   `-- Form It, Then Hand It Back (Deliver one intent -> dissolve)
`-- CROSS-ORG & GRASSROOTS MOBILIZATION
    |-- Home & Away Teams (Detach -> pass host review -> return)
    |-- Mission Squads (Multi-leader temporary swarm)
    |-- Volunteer Pods (Passion PRs passing peer review)
    |-- Squads (Brownfield cautionary case: 500+ reverted to baseline)
    `-- Citizen Developer (All functions across 27 builder families)
```

| # | Model / Structure Name | Verified Traits & Real Amazon Examples | Ownership Boundary | Selection Criteria |
|---|---|---|---|---|
| **1** | **Two-Pizza Team** `[L439–446]` | `~10–11` engineers dedicated to one service (`"You build it, you run it"`). | Single-threaded owner owns code + ops. | `[Not stated]` |
| **2** | **Service Squad (AI-Augmented)** `[L465]` | Two-pizza service squad relying on autonomous agents for intent throughput. | `"They still own it"` end-to-end. | `[Not stated]` |
| **3** | **Strike Team / Frontier Team** `[L113–119]` | `1` senior engineer hand-picks peers for an `"outrageous project"` otherwise taking a huge org months (**Project Mantle** Bedrock inference, **Project Weber** Prime Video). | The chosen senior engineer leads & selects crew. | Outrageous scope + chosen senior lead. |
| **4** | **Frontier Pod** `[L490–494]` | Organized cleanly around a business/tech outcome instead of job function; senior-heavy. | `[Not stated]` | `[Not stated]` |
| **5** | **Delivery Squad w/ No Pager** `[L495–497]` | Dedicated strictly to shipping velocity without carrying operational alert fatigue. | Separate dedicated service team holds the pager (`[L496]`). | `[Not stated]` |
| **6** | **Op Squads** `[L467–468]` | Specialized pods focused specifically on burning down operational toil (`"slightly different, but still working"`). | `[Not stated]` | `[Not stated]` |
| **7** | **Home & Away Teams** `[L470–477]` | Home team needs another org's platform change; `"away"` engineers embed with host team temporarily. | Host team enforces code review & acceptance before away devs return. | Cross-team bottleneck blocking home squad. |
| **8** | **Tiger Teams** `[L480–483]` | Strike-style squad builds an initial solution strictly to production code standard, then hands off cleanly. | Receiving service team formally takes on long-term ownership (`[L483]`). | `[Not stated]` |
| **9** | **Form It, Then Hand It Back** `[L469]` | Ephemeral pod crystallizes around one specific intent, delivers, and returns work cleanly. | `[Not stated]` | `[Not stated]` |
| **10** | **Mission Squads** `[L478–479]` | Multi-leader convergent effort where builders leave squads temporarily for one mission, then return. | Multiple co-leading owners during intent. | `[Not stated]` |
| **11** | **Squads *(Brownfield Lesson)*** `[L122–127]` | Small AI-augmented squads inside legacy orgs; **`500+` builders** spiked briefly then **returned to baseline**. | Existing legacy boundaries stayed unadapted. | `[Not stated]` |
| **12** | **Volunteer Pods** `[L484–487]` | Cross-org builders with personal passion for a pain point push production PRs through peer code review. | Standard service code review gate. | `[Not stated]` |
| **13** | **Citizen Developer** `[L42–46, L528]` | Non-traditional builders across **`27` job families** solving internal workflow pain directly with AI. | `[Not stated]` | `[Not stated]` |
| **Container A** | **`~40`-Person "Pizza Parlor"** `[L267–275, L304–309]` | Director-led multi-squad container solving **`1-in-3` burnout**; runs **`1` primary + secondary + tertiary** on-call (including new grads). | **`1 in 40`** shared container on-call rotation; team unblocks dependencies directly. | Replaces unsustainable `4`-person rotations (`James Greenfield`). |

> **Architect's Structural Lesson:** Don't hunt for one "magic" pod template. Amazon intentionally pairs fast ephemeral strikers (`Strike Teams`, `Frontier Pods`, `Tiger Teams`, `No-Pager Delivery`) with durable operational containers (**`~40`-Person Pizza Parlor**, **Two-Pizza / Service Squads**) so velocity never bankrupts reliability.
