---
title: "Deep Dive: Complete 13-Model Amazon Topology & Pizza Parlor Catalog"
level: L300
services: Team Topology, Pizza Parlor Container, Project Mantle, Project Weber, Op Squads
---

# Complete `13`-Model Topology Catalog

Instead of inventing one-size-fits-all labels, Jonathan Allen and Carrie Wood detailed **`13` distinct delivery topologies** operating inside shared **containing structures**—spanning **`27` Amazon job families** unified under the title **Builder**.

```tree
Amazon Agentic Org Map (13 Delivery Topologies Inside Pizza Parlor Containers)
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

| # | Model / Structure Name | Verified Structural Traits & Examples | Ownership Boundary | Selection Context |
|---|---|---|---|---|
| **1** | **Two-Pizza Team** | `~10–11` engineers dedicated to one service (*"You build it, you run it"*). | Single-threaded owner owns code + operations. | Default durable service unit. |
| **2** | **Service Squad (AI-Augmented)** | Two-pizza service squad scaling output by embedding agents into delivery. | *"They still own it"* end-to-end. | Existing service owners scaling delivery. |
| **3** | **Strike Team / Frontier Team** | One senior engineer hand-picks peers for an *"outrageous project"* otherwise taking a large org months (**Project Mantle** Bedrock inference, **Project Weber** Prime Video). | The chosen senior engineer leads & selects the team. | High-ambition frontier bets with a chosen senior lead. |
| **4** | **Frontier Pod** | Senior-heavy group structured cleanly around an outcome rather than a static function. | Outcome-aligned delivery leadership. | Uncertain greenfield product bets. |
| **5** | **Delivery Squad w/ No Pager** | Dedicated strictly to shipping capabilities rapidly without carrying operational alert fatigue. | A separate dedicated service team holds the production pager. | Fast feature delivery backed by an established service team. |
| **6** | **Op Squads** | Specialized engineering teams created specifically to absorb and automate operational toil. | Focused directly on operational toil reduction. | High-toil production estates slowing feature squads. |
| **7** | **Home & Away Teams** | Home team needs another org's platform change; *"away"* engineers detach to build inside the host repo. | Host team enforces its own code review and acceptance before away engineers return. | Eliminating cross-team roadmap starvation. |
| **8** | **Tiger Teams** | Strike-style group builds an architectural capability strictly to production code standard, then hands off. | A receiving service team formally adopts long-term ownership. | Jumpstarting shared capabilities safely before handoff. |
| **9** | **Form It, Then Hand It Back** | Ephemeral intent pod forms cleanly around one deliverable and transfers ownership upon completion. | Temporary intent ownership followed by structured handback. | Bounded cross-cutting deliverables. |
| **10** | **Mission Squads** | Co-led mission where builders step out of regular squads to ship one shared intent, then return. | Multiple collaborating leaders during execution. | Multi-team initiatives needing synchronized convergence. |
| **11** | **Squads *(Brownfield Lesson)*** | Small AI-augmented squads embedded in legacy orgs; **`500+` builders** spiked briefly then **returned to baseline**. | Legacy organizational and review bottlenecks stayed untouched. | Cautionary benchmark against tool-only rollouts. |
| **12** | **Volunteer Pods** | Cross-org engineers passionate about a nagging internal problem ship PRs through standard review. | Receiving codebase maintainers enforce normal code review gates. | Organic bottom-up engineering pain fixes. |
| **13** | **Citizen Developer** | Empowered domain experts across **`27` non-traditional job families** solving workflow problems directly with AI. | Local functional workflow ownership. | Self-serve automation across business functions. |
| **Container A** | **`~40`-Person "Pizza Parlor"** | Director-led multi-squad container solving **`1-in-3` burnout**; runs **`1` primary + secondary + tertiary** on-call (including graduates). | **`1 in 40`** shared container on-call rotation; members unblock cross-squad dependencies directly. | Replaces unsustainable `4`-person rotations *(James Greenfield)* while training L4s safely. |

> **Architect's Structural Lesson:** Don't hunt for one "magic" pod template. Amazon pairs fast ephemeral strikers (`Strike Teams`, `Frontier Pods`, `Tiger Teams`, `No-Pager Delivery`) with durable operational containers (**`~40`-Person Pizza Parlor**, **Two-Pizza / Service Squads**) so shipping speed never bankrupts reliability.
