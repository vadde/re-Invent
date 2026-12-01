# 📜 Changelog

All notable architectural, governance, and portal changes in `vadde/re-Invent` are
recorded here alongside their Control-Plane Task Manifest and Pull Request.

---

## [0.3.0] — 2026-12-01 (`TASK-002` — Human-AI Pair-Programming Guardrails & Global Superpower 101 Alignment)
### Added
- Upgraded Global **Superpower 101** (`~/.gemini/config/rules/` + `~/.gemini/config/skills/isomorphic-glass-genai-ux/SKILL.md`) with 7-Hat Role-Play, 7 Cognitive Disciplines (adding `GoT`), **One-by-One Plain-English Tie-Breaker Q&A**, **Full Proof in Chat & Docs**, **Strict 4-Gate Checkpoints (`Task Prompt -> PRD -> Spec -> Verify`) w/ Smart Tiering**, non-Git snapshot safety, Partial-Index Omni-Graph resilience, and **Pillar IX (Future-First GenAI UX & "Every Data Point Counts")**.
- Added canonical [`specs/PRD-TEMPLATE.md`](../specs/PRD-TEMPLATE.md), [`PRD-001`](../specs/PRD-001-human-ai-pair-programming-and-genai-standards.md), and [`SPEC-003`](../specs/SPEC-003-superpower-101-and-repo-guardrails-upgrade.md).
### Changed
- Aligned `AGENTS.md`, `.agents/rules/00..03`, `.agents/skills/{metaprompt-refiner,reinvent-uiux-2500,reinvent-content-curator}`, `sdlc/README.md`, `TASK-TEMPLATE.md`, `ROADMAP.md`, and `README.md` with **0 changes** to portal/project code (`scripts/`, `docs/site/`, `2026/` remain cleanly isolated).

## [0.2.0] — 2026-12-01 (`TASK-001` / PR #6 — Constitution, K8s Control Plane & Vision 2500 Plan)
### Added
- Kubernetes-inspired SDLC Control Plane (`sdlc/README.md`, `status-board.md`, `ROADMAP.md`, `manifests/TASK-TEMPLATE.md`, `manifests/TASK-001-*`).
- Layered Repo Constitution & Rules extending global Superpower 101 (`.agents/rules/00..04`), including the Node-24 Native GitHub Actions Mandate.
- Specialized Skills (`metaprompt-refiner`, `reinvent-uiux-2500`, `reinvent-content-curator`) and cross-Python Unicode box safety standards.
- Vision 2500 Experience & Scaling Master Plan (`specs/SPEC-002-vision-2500-experience-and-architecture.md`).

## [0.1.1] — 2026-12-01 (Dependabot PRs #1–#5 — Node-24 Actions Modernization)
### Changed
- Merged Dependabot PRs #1–#5 upgrading GitHub Actions to Node 24-native versions (`gitleaks/gitleaks-action@v3`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`, `actions/setup-python@v7`, `actions/checkout@v7`), eliminating all Node 20 deprecation warnings.

## [0.1.0] — 2026-12-01 (`a0f9aac` — Initial Repository Bootstrap)
### Added
- Initialized `vadde/re-Invent` public repository with `main` branch protection, Gitleaks CI, Secret Scanning, Push Protection, Dependabot, `CODEOWNERS`, and GitHub Pages workflow deployment (`https://vadde.github.io/re-Invent/`).
- Configured `.gitignore` and `scripts/security-check.sh` / `scripts/pre-commit.sh` keeping all raw slide screenshots local and untracked.
- Ported baseline Year 2500 portal shell and 16-gate verification suite from `vadde/DSA` (`SPEC-001`).
