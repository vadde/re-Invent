# SPEC-001: AWS re:Invent Living Documentation Portal & Security Architecture

> **Document ID:** SPEC-001-REINVENT-PORTAL  
> **Author:** Appa Rao Vadde (`@vadde`)  
> **Canonical Repository:** `vadde/re-Invent` (`https://vadde.github.io/re-Invent/`)  
> **Reference Standard:** 1:1 UX, design-token, and 16-gate parity with `vadde/DSA`

---

## 1. Executive Summary

`vadde/re-Invent` hosts multi-year AWS re:Invent conference intelligence (`2026/`, `2027/`, ...) while maintaining a strict **Dual-Zone Security Boundary**:

1. **Private Raw Capture Zone (Git-Ignored)**: Local slide screenshots (`*.png`, `*.jpg`, `*.heic`, `Screenshot*`), recordings (`*.mp4`, `*.mov`), and `_internal/` notes stay strictly on local disk and never enter Git history.
2. **Public Living Documentation Portal (Portfolio)**: Sanitized session syntheses, Well-Architected trade-offs, Mermaid architecture diagrams, KaTeX equations, and typed reference baselines compile via zero-dependency Python into a **Year 2500 Cosmic Liquid-Glass Command Deck** deployed to GitHub Pages.

---

## 2. Architecture & Parity with `vadde/DSA`

Every visual, interactive, and verification invariant matches `vadde/DSA` (Phases 1–20):

- **4 Themes**: Deep Space Liquid Glass (`liquid`), Fluent Aero Mica (`mica`), Holo 2050 (`holo`), Matrix Obsidian (`matrix`), plus Aero Mica pointer-tracking ambient halos.
- **Navigation & Layout**: Draggable sidebar resizer (`240px`–`560px`), collapsible icon-only squircle toggle (`⌘B` / `[`), floating back-to-top guider (`> 350px`), 24px inter-chapter spacing (`#all-pattern-chapters`), and Commute Gadget mobile drawer (`<= 1024px`).
- **Reading & Search Engines**: Dynamic adaptive content zoom & stage width stepper (`#hud-zoom-stepper` + `Alt+=`/`Alt+-`/`Alt+0`/`Alt+F`), `⌘K` fuzzy search modal (`./catalog/manifest.json`), Interactive Architecture Triage Radar (`#sec-sift`), 7 Architecture Family filter chips, lazy `IntersectionObserver` Mermaid + KaTeX rendering, native `<dialog id="theater-modal">` fullscreen diagram workbench, and `HapticAudio` Web Audio synthesis.
- **Relative Addressing**: Strictly `./` asset and manifest URLs so `https://vadde.github.io/re-Invent/` resolves with zero 404s.

---

## 3. Security & Collaboration Controls

1. **Repository & Branch Governance**: Public repository on `main` protected by Pull Request requirement, strict CI status checks, `enforce_admins: true`, `required_conversation_resolution: true`, `allow_force_pushes: false`, `allow_deletions: false`, and `CODEOWNERS` (`@vadde`).
2. **Secret & Raw Media Guardrails**:
   - `.gitignore` excludes all raw screenshots/media and credential files.
   - `scripts/pre-commit.sh` blocks direct `main` commits, raw image/video staging, credential patterns, and `/Users/` path leaks.
   - `.github/workflows/ci.yml` and `security-audit.yml` enforce **Gitleaks**, **Ruff security rules**, `scripts/security-check.sh`, and the **16-Gate Headless Verification Suite** running on **Node 24-native** GitHub Actions (`checkout@v7`, `setup-python@v7`, `upload-pages-artifact@v5`, `deploy-pages@v5`, `gitleaks-action@v3`) across Python `3.12`/`3.13`.
3. **GitHub Platform Protections**: Secret Scanning, Push Protection, Dependabot Vulnerability Alerts & Automated Security Fixes, and `.github/dependabot.yml` weekly Actions updates.

---

## 4. The 16-Gate Verification Suite (`scripts/test-docs.sh`)

| Gate | Invariant Verified |
|---|---|
| 1 | Core assets (`index.html`, `style.css`, `app.js`, `catalog/manifest.json`) |
| 2 | Catalog completeness and non-empty search manifest |
| 3 | Mermaid node label `<` / `>` escaping |
| 4 | CSS SVG sizing (no `width: auto !important` collapse) |
| 5 | KaTeX stylesheet, auto-render, and `renderMathInElement` |
| 6 | Draggable sidebar resizer, collapsible rail & `HapticAudio` |
| 7 | Mobile drawer & sticky-safe `overflow-x: clip` |
| 8 | `.table-wrapper` touch scrolling & `min-width` containment |
| 9 | Relative `./` subpath integrity for `/re-Invent/` |
| 10 | Static bundle footprint (`< 25MB`) |
| 11 | Unique Mermaid diagram IDs & zero legacy navigation leaks |
| 12 | Unicode UAX #11 box-drawing alignment (`audit_ascii_boxes.py`) |
| 13 | Collapsible `<details class="md-details">` & zero raw `&lt;details&gt;` leaks |
| 14 | Content-aware `.dna-label-*` semantic badges & ASCII tree centering |
| 15 | Hyperlink integrity, zero `file://`/`/Users/`, and 100% `#anchor` resolution |
| 16 | Dynamic adaptive zoom stepper & multi-viewport math invariants |
