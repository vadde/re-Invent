# 📊 SDLC Control-Plane Status Board

> **Single Source of Truth** reconciling Desired State (`sdlc/manifests/` + `specs/`)
> with Observed State (`main` + GitHub Actions + `https://vadde.github.io/re-Invent/`).

---

## Active Tasks & Manifests

| Task ID | Title | Branch | Desired State | Observed State | Spec / Manifest |
|---|---|---|---|---|---|
| `TASK-000` | Repo Bootstrap, Security Baseline & Initial Static Shell | `main` (`a0f9aac`) | `DEPLOYED` | `DEPLOYED` (CI + Pages live) | [`SPEC-001`](../specs/SPEC-001-reinvent-living-docs-portal.md) |
| `TASK-001` | Repo Constitution, Metaprompt Control Plane, Vision 2500 UI/UX Rules & Plan | `main` (`PR #6`) | `DEPLOYED` | `DEPLOYED` (PR #6 verified & merged) | [`TASK-001`](manifests/TASK-001-constitution-and-vision-2500-portal.md) |
| `TASK-002` | Human-AI Pair-Programming Pact, Role-Play Standards & Guardrails Upgrade | `docs/human-ai-pair-programming-guardrails` | `DEPLOYED` | `VERIFIED` (Gates 1-3 ratified; Track A/B/C complete; Gate 4 final PR review pending) | [`TASK-002`](manifests/TASK-002-human-ai-pair-programming-guardrails.md) |

---

## Epics & Roadmap Convergence (From `TASK-001`)

| Epic ID | Epic Name | Current State | Target Spec | Notes |
|---|---|---|---|---|
| `EPIC-01` | Metaprompting & Kubernetes SDLC Control Plane | `DONE` | [`01-metaprompt-control-plane-protocol.md`](../.agents/rules/01-metaprompt-control-plane-protocol.md) | Ratified & shipped via PR #6 |
| `EPIC-02` | Temporal Year-Clustered Hub (`All \| 2026 \| ...`) | `DRAFT` | [`SPEC-002`](../specs/SPEC-002-vision-2500-experience-and-architecture.md) | Coding frozen pending ratification of `SPEC-002` |
| `EPIC-03` | Major Announcements Broadcast Studio & Lure Funnel | `DRAFT` | [`SPEC-002`](../specs/SPEC-002-vision-2500-experience-and-architecture.md) | Press releases + 1-click social copy + deep-dive CTAs |
| `EPIC-04` | Session Deep-Dive Workbench & Cross-Link Constellation | `DRAFT` | [`SPEC-002`](../specs/SPEC-002-vision-2500-experience-and-architecture.md) | Replaces DSA SIFT/LeetCode framing with re:Invent workbenches |
| `EPIC-05` | Initial 2026 Announcements & First Deep-Dive Topic | `BACKLOG` | Pending user input | Unblocks once rules/skills/plan ratified |
