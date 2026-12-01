# 🗺️ AWS re:Invent Compendium — Master Roadmap

> **Strategic Horizon:** Build a multi-year, Vision 2500 AWS re:Invent intelligence
> platform pairing high-conversion **Major Announcements & Press Releases** with
> deep-engineering **Session Workbenches** — governed by a zero-trust, spec-driven
> Kubernetes Control-Plane SDLC.

---

## Phase 0 — Repository Security & Portal Physics Bootstrap (`DONE`)
- Public repository `vadde/re-Invent` with `main` branch protection, `CODEOWNERS`, Secret Scanning, Push Protection, Dependabot, Gitleaks CI, and GitHub Pages CD.
- Strict `.gitignore` keeping all raw slide screenshots local and untracked.
- Inherited core Year 2500 UX physics (`style.css`, 4 themes, halos, dynamic zoom, collapsible rail, Theater modal, `HapticAudio`, 16-gate suite).

## Phase 1 — Repo Constitution, Metaprompt Control Plane & Vision 2500 Blueprint (`ACTIVE — NO CODING YET`)
- Establish repo-level Constitution, K8s Control-Plane reconciliation lifecycle, and Level-0 Metaprompt Refinement Protocol (`etcd` manifest store in `sdlc/manifests/`).
- Author Vision 2500 UI/UX Rules & Skills (`reinvent-uiux-2500`, `reinvent-content-curator`, `metaprompt-refiner`).
- Ratify [`SPEC-002`](../specs/SPEC-002-vision-2500-experience-and-architecture.md) Master Architecture & Experience Plan before touching portal code.

## Phase 2 — Vision 2500 Portal Refactor (`NEXT AFTER RATIFICATION`)
- Replace inherited `DSA` metaphors (SIFT algorithm quiz, LeetCode problem cards) with:
  - **Year Switcher (`All Years | 2026 | ...`)** reshaping telemetry and content streams cleanly.
  - **Conference Pulse & Major Announcements Broadcast Studio** (Executive Press-Release cards, impact badges, 1-click LinkedIn/X post copy with canonical deep links, and *"Explore Architecture Deep Dive →"* funnel CTAs).
  - **Deep-Dive Session Workbenches** with cross-link constellation pills (`Announcement ↔ Session ↔ Related Talks`), control-plane diagrams, trade-offs, and sanitized code.
  - **Extended Verification Gates** (Gates 17–18 validating announcement/session cross-links, social-share payload escaping, and year-filter integrity).

## Phase 3 — 2026 Launch Broadcasts & Deep-Dive Curation (`PLANNED`)
- Curate the user's Major GenAI / Agentic AI / Core AWS announcements as viral portfolio briefs.
- Curate the 6 staged `2026/Day-1__*` sessions from local raw captures + user insights.

## Phase 4 — Multi-Year Scaling (`2027+` Horizon)
- Per-year JSON manifest sharding (`./catalog/2026.json`, `./catalog/2027.json`) if corpus exceeds 50+ sessions, keeping cold First Contentful Paint `< 1.2s` and bundle `< 25MB`.
