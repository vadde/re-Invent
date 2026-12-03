# Product Requirements Document (`PRD-009`) — Vision 2500 Keynote & Announcement Studio

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-009
  parentManifest: TASK-010
  owner: "@vadde"
  status: RATIFIED # Autonomous local prototype approved for review before PR
  scope:
    targetDirectories:
      - 2026/keynotes/
      - 2026/announcements/
      - docs/site/
      - scripts/build-docs.py
  hardFreeze:
    - 2026/Day-1__L300 - */
    - 2026/Day-2__*/
    - 2026/Day-3__*/
    - scripts/security-check.sh
```

---

## 1. Executive Problem Statement & North Star Outcome
- **Problem**: `2026/` contains `3` flagship Keynote captures (**CEO Matt Garman** — `19` launches, **Data & AI Dr. Swami Sivasubramanian** — `10` data/agent pillars, **Developer Dr. Marc Brooker** — `13` engineering blueprints + `9` trade-offs + `10`-step playbook), while coupling Keynotes inside Launch Broadcasts and labeling export pills `Agent (.md)` obscures their top-class status and utility, and hardcoding `AWS` prefixes in portal logos blocks multi-lab (`Google`, `Anthropic`, `OpenAI`) expansion.
- **North Star**: Establish a vendor-neutral **`re:Invent`** Command Deck featuring a **Top HUD Workspace Switcher** (`🌌 All | 🎙️ Keynotes | 📣 Broadcasts | 🏛️ Sessions`) separating **`1. Keynotes & Vision Theater`** (`2026/keynotes/`), **`2. Launch Broadcasts`** (`2026/announcements/`), and **`3. Curated Sessions`** cleanly across every page tier. Keynotes feature a bespoke **Observatory Hero**, **Constellation Pillar Shortcuts**, holographic speaker portraits, and a **Frosted Top-Layer Spotlight Overlay** (`<dialog closedby="any">`) containing flip flashcards, grounded comparators, and self-explanatory **`🤖 AI Rules (.md)`** exports—preserving compact page scroll and full sync with `TASK-009`'s Architecture Overview (`#sec-overview-drawer`).

## 2. Target Personas & Dual Consumers
1. **Executive & Technical Practitioners (`Human Layer`)**:
   - **Under `15s` Stage Scan**: At-a-glance holographic executive portrait medallion, headline thesis, `3–4` headline empirical deltas, speaker role, and `Keynote · L000` badge above Session Briefs (`L300`).
   - **Interactive Exploration (`1–3 min` Flow)**: Domain filter chips, click/keyboard-flippable Launch Tiles (`Problem Solved` / `Mechanism`), interactive benchmark/harness comparators (`0` fake metrics), and cross-keynote navigation pills.
2. **GenAI Agents & Human Sharers (`Dual-Consumer Capsule`)**:
   - **AI Export (`🤖 Copy AI Rules (.md)` + `👁 Preview`)**: Copies structured coding rules/anti-patterns for `AGENTS.md`, Cursor, Kiro, or Claude Code AND lets users inspect formatted Markdown or line-numbered raw syntax inside a PolyTuring-inspired top-layer File Viewer modal (`#artifact-viewer-modal`, supporting rendered Markdown, Python `.py` baselines, Find-in-File `Cmd+F`, Wrap, and full syntax highlighting).
   - **Universal Share Popover (`🔗 Share ▾`)**: Replaces noisy per-platform `LinkedIn / X / Deep Link` button clutter with a clean native `[popover]` action menu offering **Copy Live Route** (preserving active Keynote pillar filter), **Copy / Preview Executive Brief (.md)** for Slack/Notion/Teams/social, and OS **System Share Sheet** (`navigator.share`).

## 3. Forensic Data-Point Inventory ("No Data Point Left Behind")
| Keynote Source | Empirical Signals Harvested | Interactive UI Surface |
|---|---|---|
| **Matt Garman (CEO, AWS)** | `19` Front/Back launches (`Ergo` `400 tok/s`, `$1/$3`, `Ergo Turbo 2,200 tok/s`, `Bedrock Gateway`, `IAM for Agents`, `Green Light`, `AWS Assurance 15+`, `AWS Context +40% / BBVA 54%->89%->97%`, `Athena DuckDB 2x / -50%`, `Trainium3/4`, `P7 Vera Rubin`, `Nitro V7 1.6 Tbps`, `Graviton 9th 600 Gbps / 3 TB`, `Quick Workspace`, `Continuum` gap transparency) | Keynote Stage Card + `5`-Domain Pillar Filter (`Models`, `Agent Safety`, `Data & DuckDB`, `Silicon`, `Workspace`) + `19` Flip Holo-Cards + Interactive Inference/Accuracy Comparator + Constellation links |
| **Dr. Swami Sivasubramanian (VP Agentic AI, AWS)** | `10` data/agent shifts (`AWS Context` GA free + MCP, `Aurora DB Branching` CoW + masking, `Data & Cluster Groups`, `Aurora->S3 Tables` zero-ETL Iceberg, `Athena DuckDB` **3B rows in 2s** w/ Andy Warfield & Hannes Mühleisen, `AWS Greenlight` **Delta Air Lines** pre-flight, `Bedrock Gateway`, `AI Factories`, **Cox Automotive `+40%` delivery across `8,000` staff**, **BBVA `54%->89%->97%`**) + `3` structural tensions | Keynote Stage Card + `4`-Pillar Filter (`Semantic Context`, `Aurora Engine`, `Embedded Analytics`, `Safety & Scale`) + Interactive `Agentic Data Stack` Pipeline Selector + `10` Flip Holo-Cards + Trade-offs deck |
| **Dr. Marc Brooker (VP & Distinguished Engineer, AWS)** | `13` engineering blueprints + `9` trade-offs + `10`-step playbook: trajectory (`11K` UCT Radar `2006-08` -> `77K` Lambda `2016` -> `300K+` agentic), `Amplify` (`10%` `30m` canary), `Kiro Crew` + `Shared Crews` (`5m/daily/2h` bots), `Amazon 10 Frontier Principles` (`10x` vs `10-30%`), `Strands` (`94,000` trials, `245k->77k` tokens, `3.2s->1.8s`), `AgentCore Gateway + Cedar` + `AWS Continuum` red-team test, `Project C2` Lean model checking (`22` OSS DBs, ~`800` bugs, `3`-node Paxos `>90,000` orderings) | Keynote Stage Card + `4`-Pillar Filter (`Velocity & Principles`, `Crews & Deploy`, `Harness Economics`, `Containment & Proofs`) + Interactive Trajectory & Harness Cost Explorer + `13` Flip Holo-Cards + `10`-Step Builder Playbook |

## 4. Prioritized Requirements (`FR-1 .. FR-7`)
- **FR-1 (Speaker Portraits — Safe Vector Craft)**: Render bespoke Vision-2500 Holographic Portrait SVGs (`./assets/speakers/matt-garman.svg`, `swami-sivasubramanian.svg`, `marc-brooker.svg`) cleanly inside keynote headers and cards, passing `security-check.sh` with zero tracked raster binaries.
- **FR-2 (Separated Keynote & Dispatch Catalogs)**: Compile curated Keynotes strictly from `<YEAR>/keynotes/` (`build_keynotes_catalog`, raw captures safely in `2026/keynotes/_internal/`), Launch Broadcasts from `<YEAR>/announcements/`, and Sessions from `<YEAR>/<Session Folder>/`, excluding `keynotes` from `build_sessions_catalog` and powering tri-counts (`Keynotes · Broadcasts · Sessions`) across `manifest.json` & `#sec-overview-drawer`.
- **FR-3 (HUD Workspace Switcher + Collapsible Glass Pillar Chambers + Vendor-Neutral Chrome)**: Expose `🌌 All | 🎙️ Keynotes | 📣 Broadcasts | 🏛️ Sessions` in `#hud-jump-nav` (`0ms` view filtering + organic URL routing + `All`-mode ScrollSpy), wrap all 3 Pillars (`1. Keynotes & Vision Theater`, `2. Launch Broadcasts`, `3. Curated Sessions`) in uniform Isomorphic Glass `<details open class="pillar-stage-drawer">` chambers with `🎯 Focus Section` solo toggles, compact Topic shortcuts (without internal UI meta-jargon blocks above keynotes), drop `AWS` prefixes from portal logos/titles (`re:`, `🌌 re:Invent`, `re:Invent Architecture Feed`), and clarify `Agent (.md)` -> **`🤖 AI Rules`**.
- **FR-4 (In-Card Domain Pillar Filter w/ Scoped Transitions)**: Filter individual Keynote launch flashcards smoothly by pillar badge + inline search filter using feature-detected `element.startViewTransition()`.
- **FR-5 (Dual-Lens Interactive Launch Holo-Cards)**: Every launch card flips/morphs smoothly (mouse, touch, `Enter`/`Space`) from **Front Lens** (*What Shifted + Hero Metric*) to **Back Lens** (*Architectural Mechanism + Problem Solved + Copy Rule*), plus `"Reveal All Backs"` toggle and accessible searchability.
- **FR-6 (Interactive Grounded Benchmark & Stage Simulators)**: Embed deterministic interactive comparators (`Inference/Context Comparator`, `Agentic Data Stack Pipeline`, `Strands Harness & Trajectory Optimizer`) strictly driven by real keynote numbers.
- **FR-7 (Cross-Keynote Constellation + CI Integrity)**: Render clickable cross-links (`Greenlight`, `AWS Context`, `Bedrock Gateway`, `Continuum`, `DuckDB`) resolving across announcements, passing `18/18` CI Gates and `4`-theme Playwright desktop/mobile verification (`0px` overflow, `0` console errors).

## 5. Explicit Non-Goals & Hard Freezes
- Zero edits to curated session folders (`2026/Day-1__L300 - */` or `Day-2/Day-3` WIP folders).
- Zero edits to `scripts/security-check.sh` binary-media guard; zero fabricated telemetry/ratings.
- Do not open a PR until `@vadde` inspects the local preview (`make docs-serve`) and confirms readiness.
