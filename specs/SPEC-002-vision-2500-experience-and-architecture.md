# SPEC-002: Vision 2500 Experience Architecture & Scaling Master Plan

> **Document ID:** SPEC-002-VISION-2500-EXPERIENCE  
> **Parent Manifest:** [`TASK-001`](../sdlc/manifests/TASK-001-constitution-and-vision-2500-portal.md)  
> **Status:** RECONCILED BY [`SPEC-004`](SPEC-004-external-homepage-and-first-2026-spotlight.md) (Master Blueprint; Homepage & First `2026` Spotlight Detailed Under `SPEC-004`)  
> **Horizon:** Year 2500 UX Vision ("2026 + 199 Years Ahead") · Multi-Year AWS re:Invent Platform

---

## 1. Executive Thesis & Anti-Yes-Man Diagnosis

Our Phase 0 bootstrap copied `vadde/DSA` faithfully to prove the GitHub Pages and
security pipeline. **However, treating `DSA` as the final UX is a strategic mistake:**

| Dimension | Why `DSA` Layout Breaks for `re-Invent` (Critique) | What `re-Invent` Keeps vs Transforms (Vision 2500) |
|---|---|---|
| **Time Axis** | `DSA` algorithms are timeless (`00–43`); no year axis exists | **First-class Year Clustering (`All \| 2026 \| 2027 ...`)** reshaping the cockpit per conference |
| **Attention Funnel** | `DSA` expects motivated learners already studying LeetCode | **Dual-Tier Funnel**: Major Announcements & Press Releases *lure* social readers into deep technical docs |
| **Hero Surface** | Algorithm SIFT dropdown + LeetCode problem-count telemetry | **Conference Pulse + Broadcast Spotlight + Architecture Family Radar** |
| **Chapter Cards** | `.problem-card` with Easy/Medium/Hard & LeetCode links | **Executive Launch Cards** (Announcements) + **L000–L400 Session Workbenches** (Deep Dives) |
| **UX Physics (KEEP)** | Sub-100ms pure static rendering, 4 themes, halos, dynamic zoom, `⌘K`, Theater mode, `HapticAudio`, 16 gates | **100% Preserved & Extended** with Gates 17–18 |

---

## 2. Information Architecture & Multi-Year Source Layout

Every conference year becomes a self-contained, dual-zone intelligence capsule while
raw screenshots stay git-ignored in place:

```text
re-Invent/
├── 00 - Compendium/                  # Evergreen Playbooks, Security Contracts & Architecture Reference
├── 2026/                             # Conference Year Capsule (auto-discovered via ^\d{4}$)
│   ├── year.json                     # Optional year theme/tagline ("2026: Agentic Production & Zero-Trust")
│   ├── announcements/                # TIER 1: Major Announcements & Shareable Press Releases
│   │   ├── 01_agentcore_zero_trust.md
│   │   └── 02_enterprise_data_agents.md
│   └── Day-1__L300 - Securing AI Agents on AgentCore/   # TIER 2: Deep-Dive Session Workbench
│       ├── README.md                 # Primary architecture synthesis, diagrams, trade-offs
│       ├── deep_dive_01_*.md         # Optional expandable sub-modules
│       ├── policy_guardrail.py       # Optional sanitized Python / IaC baseline
│       └── Screenshot *.png          # STRICTLY GIT-IGNORED LOCAL EVIDENCE
└── 2027/                             # Future years drop in cleanly with zero code changes
```

---

## 3. Metadata Contracts (Stdlib-Only YAML-Lite Frontmatter)

To stay 100% zero-dependency (zero `PyYAML` or `npm`), `scripts/build-docs.py` will
parse lightweight frontmatter blocks (`--- ... ---`) at the top of curated `.md` files:

### Tier 1 Contract — Major Announcement (`<YEAR>/announcements/*.md`)
```yaml
---
type: announcement
id: announce-2026-agentcore-security
year: 2026
title: "Amazon Bedrock AgentCore Introduces Deterministic Tool-Level Policy Boundaries"
impact: Keynote Launch # Keynote Launch | GenAI Breakthrough | Security Shift | Data & Silicon
family: Security       # Matches one of the 7 Architecture Families
services: Amazon Bedrock AgentCore, AWS IAM, Cedar
read_time: 2 min
linked_sessions:
  - session-2026-day-1-l300-securing-ai-agents-on-agentcore
hook: "Prompt instructions are not access control. AWS moved agent authorization out of the LLM context window into Cedar/IAM at the runtime gateway."
linkedin_post: |
  The biggest security takeaway from AWS re:Invent 2026: stop trusting prompts to enforce authorization.
  Here is how AgentCore separates reasoning from deterministic Cedar/IAM tool boundaries:
  -> Deep Dive + Architecture Diagrams: https://vadde.github.io/re-Invent/#announce-2026-agentcore-security
x_post: |
  re:Invent 2026 shift: Stop enforcing agent auth inside LLM prompts. AgentCore moves policy checks to Cedar/IAM before tool execution. Architecture breakdown -> https://vadde.github.io/re-Invent/#announce-2026-agentcore-security
---
```

### Tier 2 Contract — Deep-Dive Session (`<YEAR>/<Session>/README.md`)
```yaml
---
type: session
id: session-2026-day-1-l300-securing-ai-agents-on-agentcore
year: 2026
level: L300
family: Security
services: Amazon Bedrock AgentCore, AWS IAM, Cedar, OpenTelemetry
read_time: 8 min
linked_announcements:
  - announce-2026-agentcore-security
tldr: "Control-plane vs data-plane architecture for isolating multi-tenant autonomous agent tools."
---
```

---

## 4. Vision 2500 Cockpit Wireframe & Interaction Mechanics

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ TOP HUD BAR: [Menu] [Rail] AWS RE:INVENT | PULSE: 2026 | [Cmd+K] | [Themes] | [Zoom]   │
├─────────────────┬──────────────────────────────────────────────────────────────────────┤
│ LEFT RAIL       │ STAGE WRAPPER (Dynamic Adaptive Zoom + 4 Themes + Aero Mica Halos)   │
│                 │                                                                      │
│ [Filter...] [X] │ 1. HERO COMMAND DECK + YEAR SWITCHER PILLS: [All] [2026 *] [2027]    │
│                 │    Telemetry: Years | Major Announcements | Deep Dives | Diagrams    │
│ Year Filter     │                                                                      │
│ 7 Family Chips  │ 2. CONFERENCE PULSE - MAJOR ANNOUNCEMENTS & PRESS RELEASES           │
│                 │    ┌──────────────────────────────────────────────────────────────┐  │
│ > 2026 Launches │    │ [Keynote Launch] [2026] [Security] [2 min]                   │  │
│   * Launch 1    │    │ Headline + Contrarian Hook + 3 Architectural Deltas          │  │
│   * Launch 2    │    │ [Copy LinkedIn Post] [Copy X Post] [Copy Link]               │  │
│                 │    │ [Explore Architecture Deep Dive ->]  (jumps to Session!)     │  │
│ > 2026 Sessions │    └──────────────────────────────────────────────────────────────┘  │
│   + Securing... │                                                                      │
│   + Data Found..│ 3. ARCHITECTURE FAMILY MATRIX + INTERACTIVE WORKLOAD RADAR           │
│                 │                                                                      │
│ > Compendium    │ 4. DEEP-DIVE SESSION WORKBENCHES (.pattern-chapter)                  │
│                 │    * Related Announcement Chips (bidirectional back-link!)           │
│                 │    * Control-Plane Mermaid Diagrams (Lazy + Fullscreen Theater)      │
│                 │    * Well-Architected Trade-Offs + KaTeX Bounds + Sanitized Code     │
└─────────────────┴──────────────────────────────────────────────────────────────────────┘
```

### Key UX Mechanics That Magnetize Readers
1. **1-Click Social Broadcast Studio**: Every Major Announcement card includes a compact action dock (`Copy LinkedIn Post`, `Copy X Post`, `Copy Deep Link`) that copies pre-formatted narrative + canonical hash URL (`https://vadde.github.io/re-Invent/#announce-...`) and emits a crisp `HapticAudio.copySuccess()` confirmation.
2. **Bidirectional Funnel (`Announcement <-> Deep Dive`)**: Clicking `Explore Architecture Deep Dive →` smooth-scrolls to the target session, auto-uncollapses the chapter, opens its synthesis body, triggers lazy Mermaid rendering, and highlights with `flash-focus`. Conversely, every session header displays clickable chips back to related Major Announcements.
3. **Deep-Link Permanence**: Landing directly on `https://vadde.github.io/re-Invent/#announce-2026-...` or `#session-2026-...` automatically switches the Year Switcher to include that year, expands the card, and scrolls cleanly below the 64px sticky header.
4. **Domain-Clean Language**: Zero `DSA`, `LeetCode`, `Problems`, or `SIFT` artifacts anywhere in the UI.

---

## 5. Multi-Year Scaling & Performance Architecture (Years 2026 → 2030+)

| Corpus Size | Build Strategy | Runtime Strategy | Latency SLA |
|---|---|---|---|
| **1–25 Sessions** (`2026`) | Hydrated single `index.html` + `./catalog/manifest.json` | `content-visibility: auto` + Lazy Mermaid `IntersectionObserver` | FCP `< 0.8s`, Bundle `< 2MB` |
| **25–150 Sessions** (`2027–2029`) | Year-grouped DOM sections + compact `manifest.json` | Year Switcher hides non-active years (`display: none` / skipped layout) + search index | Search `< 5ms`, Expand All `< 10ms` |
| **150+ Sessions** (`2030+`) | Split per-year JSON/HTML fragment shards (`./catalog/<year>.json`) loaded on year-pill switch | On-demand hydration of inactive years while keeping active year + all announcements instant | Bundle `< 25MB`, Memory bounded |

---

## 6. Verification & CI Runtime Evolution (Gates 17–18 + Node 24)

- **CI Runtime Baseline**: All workflows run exclusively on **Node 24-native** GitHub Actions (`actions/checkout@v7`, `actions/setup-python@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`, `gitleaks/gitleaks-action@v3`) and maintain cross-Python (`3.12`–`3.15`) box-width determinism by using pure ASCII inside Markdown `┌─...─┐` wireframes.

Upon Phase 2 implementation, `scripts/test-docs.sh` will expand from 16 to **18 Deterministic Quality Gates**:
- **Gate 17 (`scripts/audit_broadcast_funnel.py`)**: Validates every announcement's frontmatter, verifies zero raw HTML/script injection in social copy templates, and asserts 100% of `linked_sessions` and `linked_announcements` resolve to valid on-page DOM IDs.
- **Gate 18 (`scripts/audit_year_clustering.py`)**: Validates Year Switcher pills (`#year-filter-bar`), `data-year` attributes on announcements/sessions/sidebar groups, and zero residual `DSA`/`LeetCode` domain strings.

---

## 7. Next Action (Reconciliation Gate)

> **HARD FREEZE REMINDER:** Implementation of `SPEC-002` (`Phase 2`) does **NOT** begin until the user reviews and ratifies `TASK-001` (Constitution, Metaprompt Protocol, K8s SDLC Reconciler, UI/UX 2500 Rules/Skills) and this `SPEC-002` Master Plan.
