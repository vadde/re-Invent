# Product Requirements Document: `PRD-010` — *A Leader's Guide to Master AI-Native Software Development* (`SNR307` / `L300`)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-010
  parentManifest: TASK-011
  owner: "@vadde"
  status: RATIFIED # Approved via @vadde Gate 2 sign-off ('approved. move fwd')
  scope:
    targetDirectories:
      - 2026/announcements/
      - "2026/Day-3__L300 - A leader’s guide to master AI-native software development/"
      - sdlc/
  hardFreeze:
    - "Do NOT touch portal CSS/JS runtime layout (docs/site/style.css, docs/site/app.js) except compiled output."
    - "Do NOT fabricate numeric curves for the 'AI-native' phase of 'Organizations haven't gotten faster' where transcript metrics are absent; mark phase targets clearly as [Operating Target]."
    - "Do NOT invent customer company names beyond verbatim mentions (DoorDash / Tony Xu, Amazon, Google DORA / Nathan Harvey, SVPG / Marty Cagan, Barry O'Reilly, W. Edwards Deming)."
    - "Do NOT commit raw screenshots (*.png), session_highlights.md, [L#] citations, [Not stated] tags, or machine paths."
```

---

## 1. Executive Problem Statement & North Star Outcome

Engineering organizations are hitting the **"AI Speed Trap"**: developers write **`~25.5x` more code** (`+69%` task throughput, `+50%`–`54%` epics completed), yet customer releases barely budge (**`~1.3x`**) while **ROI stays flat**, **average PR size jumps `+72%`**, **median PR review time spikes `+441%`**, **commit-to-production lead time climbs `+337%`**, **incidents per PR jump `+50%`** (`+125` extra monthly incidents), and **Q2 worsens vs Q1** as teams add agentic PR review or merge unreviewed code. Meanwhile, across an AWS study of **`158` leaders**, organizations spend only **`9%` of total time building and `91%` planning and coordinating**.

**North Star Outcome**: Deliver the **4th and final `2026` flagship Broadcast + Deep-Dive Workbench Capstone** for `SNR307` (*"Your developers are faster with AI. Your organization isn't."* — **Matthias Patzak** & **Laura Tacho**) under `Modernization & DevEx`, equipping both human engineering executives and AI delivery agents with visual proofs, hypothesis/queue math, and executable blast-radius gates.

---

## 2. Target Personas & Dual Consumers

| Consumer | Job-to-be-Done | Success Signal (`< 30s` & Deep Dive) |
|---|---|---|
| **CTO / CPO / CFO Triangle (Human)** | Understand why individual developer speed fails to move ROI and steer the whole idea-to-customer value stream continuously. | Grasps the **`25.5x` code vs `1.3x` releases** cliff, **Bavaria glider winch (`1 km` / `400 m`)** cockpit gauges, **EM (`6`) vs CTO/Board (`6`)** metric translation, and **`Impact × Probability`** hypothesis portfolio bets. |
| **VP Eng / Principal Architect (Human)** | Unblock migrated bottlenecks (`PR review +441%`, `planning 91%`) without blowing up production incidents (`+50%` / PR). | Inspects **AI Adoption Phase Chart**, **Bottleneck Migration Flowchart**, **Dual-Track Innovation Loop**, and mandatory **Review + Feature Flag + Canary + Shadow Traffic** delivery controls. |
| **AI Coding / Delivery Agent (Machine)** | Block unreviewed merges, require measurable hypotheses before feature sprints, and favor small batched changes with progressive delivery. | Consumes structured **`5`-part `🤖 AI Rules`** capsules and runs **`value_stream_bottleneck_gate.py`** inside `#artifact-viewer-modal` (`assert exit code 0`). |

---

## 3. Forensic Data-Point Inventory (`"No Data Point Left Behind"`)

| Source Dimension / Signal | Availability in Inputs | Planned Surface in Portal | Status |
|---|---|---|---|
| Speakers (**Matthias Patzak**, Executive in Residence, AWS; **Laura Tacho**, Senior Principal Technologist, AWS) | Verified (`highlights + transcript`) | Uniform warm-amber `🎤 Speaker` pills + prose story attribution | Candidate |
| External Citations (**Tony Xu / DoorDash**, **Marty Cagan / SVPG**, **Nathan Harvey / Google DORA -> AWS**, **Barry O'Reilly / ThoughtWorks**, **W. Edwards Deming**) | Verified (`transcript`) | Cold open quote, Hypothesis Framework & System Governance sections | Candidate |
| Headline Ratios (`~25.5x` code vs `~1.3x` releases; `+69%` task throughput; `~50%–54%` epics) | Verified (`highlights + transcript`) | Broadcast metrics strip, `xychart-beta` / comparison visual, Session KPIs | Candidate |
| **Faros AI Engineering Report 2026** (`+72%` avg PR size, `+50%` files/PR, `+50%` incidents/PR, `+125` monthly incidents, Q2 > Q1 severity) + **`+441%` PR review**, **`+337%` lead time** | Verified (`highlights + transcript`) | Bottleneck Migration diagram (`flowchart LR`) & Python Queue Latency simulator | Candidate |
| **`158`-Leader Study (`9%` building vs `91%` planning/coordinating)** | Verified (`highlights + transcript`) | Upstream Waste vs Delivery Transformation visual + Deep Dive | Candidate |
| Slide 1 Curves (**`Organizations haven't gotten faster`**: `Pre-AI` vs `AI adoption` vs `AI-native` operating state) | Verified (`Slide 1 + transcript`, `AI-native` values unquantified) | `flowchart LR` Phase Evolution diagram (`AI-native` labeled honestly as operating model target) | Candidate |
| Dual Metric Sets: **EM Development Efficiency (`6`, incl. `Innovation rate`)** vs Slide 2 **Measuring Business Impact (`6`, incl. `Lead time` & `Return on Investment`)** | Verified (`Slide 2 + transcript`) | Two-Audience Metric Translation matrix & Situational Awareness section | Candidate |
| **Glider Analogy (`Bavaria`, `1 km` winch -> `400 m` / `1,200 ft` altitude)** + **3 Traps** + **Feature Factory** + **4 Production Blast-Radius Controls** | Verified (`highlights + transcript`) | Cold Open Layman Callout + Modular Deep Dive (`deep_dive_*.md`) + Python Gate | Candidate |

---

## 4. Prioritized Requirements (`FR-1 .. FR-4`)

1. **Must Have — Launch Broadcast (`2026/announcements/04_ai_native_software_development.md`)**:
   - Canonical `id: announce-2026-ai-native-software-development`, `family: Modernization & DevEx`, `level: L300`, `control_mode: Value-Stream Steering + Delivery Gates`, `linked_sessions: [session-2026-ai-native-software-development]`.
   - Concise hook comparing `25.5x` code vs `1.3x` releases, `flowchart LR` contrast (*Local Agent Speed Trap -> Value-Stream Steering + Review/Canary Gates*), Bavaria Glider layman callout, and structured `5`-part `agent_context`.
2. **Must Have — Session Workbench Core (`README.md`)**:
   - Canonical `id: session-2026-ai-native-software-development` (strictly Day-free route & title), linked back to `#announce-2026-ai-native-software-development`, `deep_dive_value_stream_and_delivery_gates.md`, and siblings (`#session-2026-agentic-team-models`, `#session-2026-modernizing-systems-for-ai`, `#session-2026-predicting-and-proving-ai-value`).
   - Structured in our **5-Beat Visual Story** (`4` Mermaid diagrams/charts + `$$KaTeX$$` Little's Law / Hypothesis Expected-Value law + Glider & `8-Lane Highway -> 1-Lane Toll Booth` analogies).
3. **Must Have — Modular Deep Dive (`deep_dive_value_stream_and_delivery_gates.md`)**:
   - Comprehensive taxonomy: **Three Traps**, **EM (`6`) vs CTO/Board (`6`) Audience-Tailored Metric Translation**, **Dual-Track AI Innovation Loop & `Impact × Probability of Success` Prioritization**, **Upstream Bureaucracy Reset (`9% -> daily deploys`)**, **Production Blast-Radius Controls**, and **Leader Diagnostic Questions**.
4. **Must Have — Executable Python `3.12+` Simulator (`value_stream_bottleneck_gate.py`)**:
   - Models SDLC bottleneck shift (`+72%` PR size -> `+441%` review wait vs small reviewed PR batches), validates Barry O'Reilly hypotheses (`conversion rate`, counterfactual quality), enforces mandatory review + feature-flag/canary/shadow-traffic gates, and asserts EM vs CTO/Board dashboard tradeoffs (`exit 0`).

---

## 5. Explicit Non-Goals & Risks

- **Non-Goals**: No changes to core web UI scripts (`docs/site/app.js`, `docs/site/style.css`); no synthetic benchmarks for `AI-native` ROI trajectories or Q1 baseline incident counts where transcript is silent.
- **Risks & Mitigations**: Strict `.gitignore` firewall keeps `session_highlights.md` and local `.png` screenshots excluded while `make ci` verifies zero `[L#]`/`[Not stated]`/`Day-N` leaks and Playwright renders every Mermaid diagram cleanly across Dark Glass & Light `Mica`.
