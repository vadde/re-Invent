# 📜 Changelog

All notable architectural, governance, and portal changes in `vadde/re-Invent` are
recorded here alongside their Control-Plane Task Manifest and Pull Request.

---

## [Unreleased]
### Added (`TASK-001` — Governance & Vision 2500 Blueprint)
- Kubernetes-inspired SDLC Control Plane (`sdlc/README.md`, `status-board.md`, `ROADMAP.md`, `manifests/TASK-TEMPLATE.md`, `manifests/TASK-001-*`).
- Layered Repo Constitution & Rules extending global Superpower 101 (`.agents/rules/00..04`).
- Specialized Skills (`metaprompt-refiner`, `reinvent-uiux-2500`, `reinvent-content-curator`).
- Vision 2500 Experience & Scaling Master Plan (`specs/SPEC-002-vision-2500-experience-and-architecture.md`).

## [0.1.0] — 2026-12-01 (`a0f9aac` — Initial Repository Bootstrap)
### Added
- Initialized `vadde/re-Invent` public repository with `main` branch protection, Gitleaks CI, Secret Scanning, Push Protection, Dependabot, `CODEOWNERS`, and GitHub Pages workflow deployment (`https://vadde.github.io/re-Invent/`).
- Configured `.gitignore` and `scripts/security-check.sh` / `scripts/pre-commit.sh` keeping all raw slide screenshots local and untracked.
- Ported baseline Year 2500 portal shell and 16-gate verification suite from `vadde/DSA` (`SPEC-001`).
