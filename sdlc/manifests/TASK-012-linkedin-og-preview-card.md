# TaskManifest: `TASK-012` — LinkedIn & Social OpenGraph Link Preview Card (`og:image` `1200x630`)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-012
  slug: linkedin-og-preview-card
  createdAt: 2026-12-03T10:35:00-05:00
  owner: "@vadde"
  branch: feat/og-linkedin-preview-card
  status: VERIFIED # Gate 4 build, 18/18 CI Gates, Security Guard, 1200x630 PNG & Playwright verified
specRefs:
  - specs/PRD-011-linkedin-og-preview-card.md
  - specs/SPEC-013-linkedin-og-preview-card.md
```

---

## 1. Raw Prompt & Tie-Breaker Clarifications (Verbatim)

> `should we add a link preview card for our website ? so that when i paste link the front face appers ? chcek vadde.github.io how i used preview card to enrich the user interactions. prolly we shoudl do one by the keynotes as focused in our preview card here.`
> `post sounds good. if you can bring in ceo stuff that wil be great too. continuum and greel=nlight are real gamechangers. alk about them a bit in siimilar spirits to others you captured already.`
> `weel exlcude what we have _internal and have the preview card in the docs site and make it suitabel for linked posts. what the big fuss about in there ?`

---

## 2. Level-0 Metaprompt Audit & Omni-Graph Grounding

### 7 Role Hats & All 7 Cognitive Protocols (`CoG / CoT / ToT / GoT / Self-Ask / ReAct / Reflexion`)
- **Active Roles**: `Kindergarten Simplifier`, `Metaprompt Architect`, `Product Owner`, `UI/UX Visionary (Vision 2500)`, `Systems Architect`, `Security Auditor`, `Senior Pair Programmer`.
- **Observed Baseline Inspection (`ReAct` + Omni-Graph)**:
  - **Omni-Graph (`re-Invent`)**: `1,134` indexed AST nodes (`audit_compiled_html`, `specs`, `sdlc/manifests` verified).
  - **Comparison vs `https://vadde.github.io/`**: `https://vadde.github.io/` serves full OpenGraph v1.0 & Twitter Card tags (`og:type`, `og:url`, `og:title`, `og:description`, `og:image: https://vadde.github.io/assets/preview.png?v=...`, `1200x630`, `image/png`, `twitter:card: summary_large_image`), whereas `docs/site/index.html` (`build-docs.py` lines `2190-2198`) currently emits only `<title>` and `<meta name="description">`.
  - **Security Hygiene Boundary (`security-check.sh` + `pre-commit.sh` + `.gitignore`)**: All `*.png` files are blocked globally to guarantee raw conference screenshots (`Screenshot*.png`, `_internal/`) never enter Git. Supporting LinkedIn's mandatory raster `1200x630` `og:image` cleanly without weakening raw-capture enforcement requires an explicit, single-path allowlist strictly for the authored storefront graphic `docs/site/assets/preview.png` (generated from authored vector `docs/site/assets/preview.svg`).

### 6-Dimension Metaprompt Audit
1. **Goal & Strategic Intent**:
   - Equip `https://vadde.github.io/re-Invent/` with a crisp, Keynote-focused **`1200x630` LinkedIn / Social Link Preview Card** (`og:*`, `twitter:*`, canonical URL, `docs/site/assets/preview.svg`, and `docs/site/assets/preview.png`) so pasting the link into LinkedIn renders a high-impact storefront card matching `vadde.github.io` — while excluding all `_internal/` and raw capture media strictly.
   - Reconcile `TASK-011` row in `sdlc/status-board.md` from `VERIFIED` to `DEPLOYED` (`PR #16` merged cleanly at `b95a22e`, live `HTTP 200`).
2. **Audience & Dual Consumption**:
   - *Social Preview Scrapers & Human Scrollers (`LinkedInBot`, X, Slack, Discord)*: Instantly grasp the value proposition (`3 Flagship Keynotes`, `Amazon Ergo`, `AWS Context`, `Aurora Branching`, `AWS Green Light`, `AWS Continuum + Cedar`, `AI-Native Delivery`) in a single `1200x630` Liquid/Holo visual preview card.
   - *Developers & Agents Opening the Site*: No bloat added to UI runtime; existing `docs/site/app.js`, `style.css`, and curated `2026/` sessions remain unchanged.
3. **Domain Precision, Scope & Hard Freezes**:
   - **In Scope (`Tier 1: Substantive`)**:
     - `docs/site/assets/preview.svg` (authored `1200x630` vector source) + `docs/site/assets/preview.png` (deterministic rasterized `1200x630` OpenGraph card).
     - `scripts/build-docs.py` (`<html prefix="og: https://ogp.me/ns#">`, OpenGraph, Twitter Card, canonical URL, and rebuilt `docs/site/index.html` / `_site/`).
     - Strict 1-file allowlist solely for `docs/site/assets/preview.png` across `.gitignore`, `scripts/security-check.sh`, and `scripts/pre-commit.sh` (keeping all other `*.png`, `Screenshot*`, and `_internal/` hard-blocked!).
     - `scripts/test-docs.sh` OpenGraph + `1200x630` banner existence & PNG dimension assertions.
     - `specs/PRD-011`, `specs/SPEC-013`, `sdlc/status-board.md`, `sdlc/CHANGELOG.md`.
   - **Hard Freezes**: Zero edits to `docs/site/app.js`, `docs/site/style.css`, or curated `2026/` Markdown content; zero force-adding (`git add -f`) of any un-allowlisted media or `_internal/` directory.
4. **Banner Content Inventory (*"No Data Point Left Behind"*)**:
   - Header Badge: `AWS re:Invent 2026 · Engineering & Leadership Playbook`
   - Primary Headline: `Keynotes, Agentic Guardrails & AI-Native Delivery`
   - Keynote Pillars Highlighted:
     - **Matt Garman (CEO)**: `Amazon Ergo · AWS Green Light · Bedrock Budgets · IAM + CloudTrail · Trainium4`
     - **Swami Sivasubramanian (Data & AI)**: `AWS Context (54%->97%) · Aurora Branching · DuckDB 3B/2s`
     - **Marc Brooker (Developer)**: `Strands (245k->77k) · Kiro Crews · AWS Continuum/Cedar · Project C2`
     - **Matthias Patzak (Leadership)**: `AI Speed Trap (25.5x->1.3x) · Value Streams · 158 Leaders`
   - Telemetry Strip: `3 Keynotes · 4 Broadcasts · 4 Workbenches · Interactive Diagrams · AI Rules Packs`
   - Domain Stamp: `vadde.github.io/re-Invent`
5. **Security & Privacy Guardrails**:
   - `.gitignore`, `security-check.sh`, and `pre-commit.sh` reject every `*.png`, `Screenshot*`, and `_internal/` file **except** the explicit exact path `docs/site/assets/preview.png`. Zero local filesystem paths, zero AWS keys, zero EXIF screenshot artifacts.
6. **Verifiable Exit Criteria**:
   - `Gate 1 (TASK-012) -> Gate 2 (PRD-011) -> Gate 3 (SPEC-013) -> Gate 4`: Playwright visual inspection of rendered `1200x630` card, clean `make ci` (18/18 Gates + `ruff` + `security-check.sh`), live HTTP/meta verification after PR merge.

---

## 3. Gate 1 Decision & Architecture Choice

- **Selected Pattern (`User Tie-Breaker Settled`)**: Store the authored vector master (`docs/site/assets/preview.svg`) and rasterized `1200x630` storefront PNG (`docs/site/assets/preview.png`) directly in `docs/site/assets/` via a **strict single-path exemption** across `.gitignore`, `scripts/security-check.sh`, and `scripts/pre-commit.sh`, matching `vadde.github.io/assets/preview.png` without relaxing raw screenshot or `_internal/` protections anywhere else.
