# 📊 SDLC Control-Plane Status Board

> **Single Source of Truth** reconciling Desired State (`sdlc/manifests/` + `specs/`)
> with Observed State (`main` + GitHub Actions + `https://vadde.github.io/re-Invent/`).

---

## Active Tasks & Manifests

| Task ID | Title | Branch | Desired State | Observed State | Spec / Manifest |
|---|---|---|---|---|---|
| `TASK-000` | Repo Bootstrap, Security Baseline & Initial Static Shell | `main` (`a0f9aac`) | `DEPLOYED` | `DEPLOYED` (CI + Pages live) | [`SPEC-001`](../specs/SPEC-001-reinvent-living-docs-portal.md) |
| `TASK-001` | Repo Constitution, Metaprompt Control Plane, Vision 2500 UI/UX Rules & Plan | `main` (`PR #6`) | `DEPLOYED` | `DEPLOYED` (PR #6 verified & merged) | [`TASK-001`](manifests/TASK-001-constitution-and-vision-2500-portal.md) |
| `TASK-002` | Human-AI Pair-Programming Pact, Role-Play Standards & Guardrails Upgrade | `main` (`PR #7`) | `DEPLOYED` | `DEPLOYED` (PR #7 verified & merged; project code frozen until next manifest) | [`TASK-002`](manifests/TASK-002-human-ai-pair-programming-guardrails.md) |
| `TASK-003` | External Vision 2500 Homepage & First 2026 Spotlight | `main` (`PR #8`) | `DEPLOYED` | `DEPLOYED` (PR #8 merged at `001d319`; Pages live HTTP 200 w/ 18/18 Gates) | [`SPEC-004`](../specs/SPEC-004-external-homepage-and-first-2026-spotlight.md) |
| `TASK-004` | No-Sidebar Two-Section Social & Editorial Canvas | `main` (`PR #9`) | `DEPLOYED` | `DEPLOYED` (PR #9 merged at `dc33f03`; Pages live HTTP 200 w/ 18/18 Gates) | [`SPEC-005`](../specs/SPEC-005-no-sidebar-editorial-canvas.md) |
| `TASK-005` | Holistic Blog Scale, Compact Gaps & Down-Sizable Zoom UX | `main` (`PR #10`) | `DEPLOYED` | `DEPLOYED` (`PR #10` merged at `95eaf84`; Pages live `HTTP/2 200` w/ `Docs Publish & Deploy` green) | [`SPEC-006`](../specs/SPEC-006-holistic-blog-scale-and-zoom-ux.md) |
| `TASK-006` | Visual-First Editorial Strategy, Skill Upgrade & Flagship Posts | `main` (`PR #11`) | `DEPLOYED` | `DEPLOYED (PR #11 merged at e469931; Pages live HTTP/2 200 w/ 18/18 Gates)` | [`SPEC-007`](../specs/SPEC-007-content-strategy-and-flagship-posts.md) |
| `TASK-007` | Curate SNR315 Modernizing Systems for AI & Modularize Short Extractor Prompts | `main` (`PR #12`) | `DEPLOYED` | `DEPLOYED (PR #12 merged at c068122; Pages live HTTP/2 200 w/ unified pill colors & speaker labels)` | [`SPEC-008`](../specs/SPEC-008-modernizing-systems-for-ai.md) |
| `TASK-008` | Curate *A Leader's Guide to Predicting and Proving AI Value* (`L300`) | `main` (`PR #13`) | `DEPLOYED` | `DEPLOYED (PR #13 merged at 5ce6159; Pages live HTTP/2 200 w/ Docs Publish & Deploy green)` | [`SPEC-009`](../specs/SPEC-009-predicting-and-proving-ai-value.md) |
| `TASK-009` | Dynamic Filter-Reactive Architecture Overview, Explorer, Family Grid & Synthesis Engine | `main` (`PR #14`) | `DEPLOYED` | `DEPLOYED (PR #14 merged at 6837c13; Docs Publish & Deploy 46994052774 green)` | [`SPEC-010`](../specs/SPEC-010-dynamic-architecture-overview.md) |
| `TASK-010` | Vision 2500 Separated Keynotes Observatory, Top-Layer Spotlight Overlay & Multi-Lab `re:Invent` Branding | `main` (`PR #15`) | `DEPLOYED` | `DEPLOYED (PR #15 merged at c6f1c07; Pages live HTTP/2 200 w/ Docs Publish & Deploy green)` | [`SPEC-011`](../specs/SPEC-011-keynotes-and-vision2500-cards.md) |
| `TASK-011` | Curate *A Leader's Guide to Master AI-Native Software Development* (`SNR307` / `L300` — Capstone Session) | `main` (`PR #16`) | `DEPLOYED` | `DEPLOYED (PR #16 merged at b95a22e; Pages live HTTP/2 200 w/ 18/18 Gates)` | [`SPEC-012`](../specs/SPEC-012-ai-native-software-development.md) |
| `TASK-012` | LinkedIn & Social OpenGraph Link Preview Card (`1200x630` Keynotes + Broadcasts Storefront) | `feat/og-linkedin-preview-card` | `VERIFIED` | `VERIFIED (1200x630 PNG, OG/Twitter tags, 18/18 CI Gates, Security Guard & Playwright)` | [`SPEC-013`](../specs/SPEC-013-linkedin-og-preview-card.md) |

---

## Epics & Roadmap Convergence (From `TASK-001`)

| Epic ID | Epic Name | Current State | Target Spec | Notes |
|---|---|---|---|---|
| `EPIC-01` | Metaprompting & Kubernetes SDLC Control Plane | `DONE` | [`01-metaprompt-control-plane-protocol.md`](../.agents/rules/01-metaprompt-control-plane-protocol.md) | Ratified & shipped via PR #6 |
| `EPIC-02` | Temporal Year-Clustered Hub (`All \| 2026 \| ...`) | `DONE` | [`SPEC-004`](../specs/SPEC-004-external-homepage-and-first-2026-spotlight.md) | Shipped in PR #8 (`001d319`); layout refinement queued in `TASK-004` |
| `EPIC-03` | Major Announcements Broadcast Studio & Lure Funnel | `DONE` | [`SPEC-004`](../specs/SPEC-004-external-homepage-and-first-2026-spotlight.md) | Shipped in PR #8 (`001d319`); collapsible feed layout queued in `TASK-004` |
| `EPIC-04` | Session Deep-Dive Workbench & Cross-Link Constellation | `DONE` | [`SPEC-004`](../specs/SPEC-004-external-homepage-and-first-2026-spotlight.md) | Shipped in PR #8 (`001d319`); sidebar removal queued in `TASK-004` |
| `EPIC-05` | Initial 2026 Announcements & First Deep-Dive Topic | `IN_PROGRESS` | [`PRD-009`](../specs/PRD-009-keynotes-and-vision2500-cards.md) | `4` session pairs deployed + `3` Keynote Decks (`CEO`, `Data & AI`, `Developer`) + `1200x630` OpenGraph card in `TASK-012`; `4` sessions remain in backlog |
