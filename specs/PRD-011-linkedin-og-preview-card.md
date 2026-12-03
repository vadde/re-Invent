# Product Requirements Document: `PRD-011` — LinkedIn & Social OpenGraph Link Preview Card (`og:image` `1200x630`)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: ProductRequirementsDocument
metadata:
  id: PRD-011
  parentManifest: TASK-012
  owner: "@vadde"
  status: RATIFIED # Approved via @vadde Gate 2 sign-off -> Unlocking Gate 3 (SPEC-013)
  scope:
    targetFiles:
      - docs/site/assets/preview.svg
      - docs/site/assets/preview.png
      - scripts/build-docs.py
      - .gitignore
      - scripts/security-check.sh
      - scripts/pre-commit.sh
      - scripts/test-docs.sh
      - sdlc/status-board.md
      - sdlc/CHANGELOG.md
  hardFreeze:
    - "Do NOT modify interactive portal UI scripts or styles (docs/site/app.js, docs/site/style.css)."
    - "Do NOT modify or expose any curated or raw _internal/ files under 2026/."
    - "Do NOT relax raw screenshot blocking for any other *.png, *.jpg, *.mp4, or Screenshot* pattern; allowlist strictly the single exact path docs/site/assets/preview.png."
```

---

## 1. Executive Problem Statement & North Star Outcome

When `https://vadde.github.io/` is shared on LinkedIn, rich `1200x630` OpenGraph (`og:*`) + Twitter (`summary_large_image`) tags render a crisp storefront card immediately (`https://vadde.github.io/assets/preview.png`). By contrast, `https://vadde.github.io/re-Invent/` currently serves only `<title>` and `<meta name="description">`, causing LinkedIn shares to show no visual hero preview card.

**North Star Outcome**: Give `https://vadde.github.io/re-Invent/` an ultra-crisp, Keynote-focused **`1200x630` Isomorphic Glass Link Preview Card** (`preview.svg` master + `preview.png` OpenGraph image + full `og:*`/`twitter:*`/`canonical` metadata in `<head>`), matching `vadde.github.io`'s social polish while keeping `_internal/` and raw conference captures `100%` isolated and blocked.

---

## 2. Target Personas & Dual Consumers

| Consumer | Job-to-be-Done | Success Signal |
|---|---|---|
| **LinkedIn / X / Slack Bots (`LinkedInBot`)** | Parse OpenGraph & Twitter Card metadata in `<head>` reliably and fetch an `image/png` banner of valid social proportions (`1200x630`). | Finds `prefix="og: https://ogp.me/ns#"`, `og:title`, `og:description`, `og:url`, `og:image:secure_url`, `og:image:width=1200`, `og:image:height=630`, `twitter:card=summary_large_image`, and fetches `200 OK` PNG. |
| **Human Feed Scrollers (Staff Engineers / Execs)** | Immediately recognize keynote scope, gamechanging releases (`Green Light`, `Continuum`, `AWS Context`, `Ergo`, `Aurora Branching`), and portal value at mobile thumbnail scale (`~520px`). | Reads headline + 4 Keynote cards effortlessly without squinting at dense prose; clicks straight to `https://vadde.github.io/re-Invent/`. |
| **Repo Security & CI Gates (`security-check.sh`)** | Enforce zero-trust firewall against accidental raw screenshot commits (`*.png`, `Screenshot*`, `_internal/`). | Passes `100%` of security, Gitleaks, link-integrity, and SVG/PNG dimension gates with a tight 1-path allowlist (`docs/site/assets/preview.png` only). |

---

## 3. Forensic Data Inventory for the `1200x630` Storefront Card (`"No Data Point Left Behind"`)

Every element rendered on `docs/site/assets/preview.svg` -> `docs/site/assets/preview.png` mirrors the live portal's **Stage 01 Keynotes + Stage 02 Launch Broadcasts + Stage 03 Curated Sessions** front face (`1200x630` Vision 2500 Glass layout):

| Canvas Zone | Exact Content (Verified Corpus Truth) | Mobile-Scale Readability Role |
|---|---|---|
| **Stage 01 Header & Topics Strip** | `STAGE 01 · 1. Keynotes & Vision Theater` (`3 Keynotes · 42 Launches`) + topic pills (`Ergo & Green Light`, `AWS Context & Aurora`, `DuckDB & AI Factories`, `Strands & Kiro Crews`, `Continuum + C2`, `IAM & Budgets`) | Immediate visual recognition of the portal & flagship topics |
| **Stage 01 Card 1 — Matt Garman** | Embedded `matt-garman.svg` portrait + `AWS CEO Keynote: Amazon Ergo, Green Light Safety, DuckDB & Trainium4` + KPI chips (`2,200 tok/s`, `Green Light`) | CEO platform pillars readable at mobile width |
| **Stage 01 Card 2 — Dr. Swami Sivasubramanian** | Embedded `swami-sivasubramanian.svg` portrait + `Data & AI: AWS Context Graphs, Aurora Branching, DuckDB & Pre-Flight` + KPI chips (`3B rows / 2s`, `54% → 97%`) | Data & context gamechangers with exact verified benchmarks |
| **Stage 01 Card 3 — Dr. Marc Brooker** | Embedded `marc-brooker.svg` portrait + `Frontier Eng: Strands, Kiro Crews, AWS Continuum & Project C2 Proofs` + KPI chips (`245k → 77k`, `~800 Bugs`) | Builder velocity, Continuum/Cedar containment & formal proofs |
| **Stage 02 Bar — Launch Broadcasts** | `STAGE 02 · 2. Launch Broadcasts` (`4 Broadcasts · Value Briefs`) showcasing `93% Approve -> On-the-Loop`, `30% -> 85% Modernize for AI`, `1.00x -> 0.27x Proving AI Value`, and `The AI Speed Trap (25.5x -> 1.3x · Matthias Patzak)` | Surfaces the 4 executive/engineering value sessions in one scannable strip |
| **Stage 03 Footer Anchor** | `STAGE 03 · 3. Curated Sessions` (`4 Workbenches · Mermaid Diagrams · Python Gates · AI Context Packs`) + live domain stamp `vadde.github.io/re-Invent` | Drives click-through directly to deep dives & Python gates |

---

## 4. Prioritized Requirements (`FR-1 .. FR-4`)

1. **Must Have (`FR-1`) — Vision 2500 Keynote Link Preview Card (`docs/site/assets/preview.svg` + `preview.png`)**:
   - Author clean `1200x630` vector artwork (`preview.svg`) in Deep Space Liquid Glass (`#050a18` canvas, cyan/violet/amber hairline gradients, high-contrast crisp typography) and deterministically rasterize `docs/site/assets/preview.png` (`1200x630` PNG, zero camera EXIF tags).
2. **Must Have (`FR-2`) — Full OpenGraph + Twitter Metadata (`scripts/build-docs.py`)**:
   - Add `prefix="og: https://ogp.me/ns#"` on `<html>`, `<link rel="canonical" href="https://vadde.github.io/re-Invent/">`, `og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:type` (`image/png`), `og:image:alt`, `og:locale`, and full `twitter:card` (`summary_large_image`) tags pointing cleanly with cache-busting `?v=20261203` matching `vadde.github.io` convention.
3. **Must Have (`FR-3`) — Strict Single-Path Security Exemption**:
   - Update `.gitignore` (`!docs/site/assets/preview.png`), `scripts/security-check.sh`, and `scripts/pre-commit.sh` to permit **strictly** the exact path `docs/site/assets/preview.png` (rejecting all other `*.png`, `Screenshot*`, and `_internal/` files unconditionally).
4. **Must Have (`FR-4`) — Automated Dimension/Meta Audit & Status Reconciliation**:
   - Extend `scripts/test-docs.sh` to validate `preview.svg` + `preview.png` presence inside `_site/assets/`, inspect PNG IHDR header asserting exact `1200x630` dimensions, and confirm `<meta property="og:image"` + `<meta name="twitter:card"` in compiled `index.html`.
   - Reconcile `sdlc/status-board.md` (`TASK-011 -> DEPLOYED`, `TASK-012 -> IN_PROGRESS/VERIFIED`) and `sdlc/CHANGELOG.md`.

---

## 5. Explicit Non-Goals & Risks

- **Non-Goals**: No dynamic per-section hash route OG rendering (GitHub Pages serves static HTML at `https://vadde.github.io/re-Invent/`); no changes to portal JS/CSS runtime or `2026/` sessions/announcements.
- **Risks & Mitigations**:
  - *Font / SVG clipping when rasterized to PNG*: Mitigated by rendering cleanly through headless Chromium / Playwright at explicit `1200x630` (`deviceScaleFactor=1`) AND visually inspecting the resulting PNG before commit.
  - *Link preview cache staleness on LinkedIn*: Adding `?v=20261203` on `og:image` ensures first-crawl freshness (plus LinkedIn Post Inspector can verify live after deploy).
  - *Gate 15 hyperlink linter (`audit_links_and_anchors.py`)*: `<meta property="og:..." content="...">` uses `content=`, and `<link rel="canonical" href="https://vadde.github.io/re-Invent/">` is clean external non-`/blob/`/`/tree/` URL; still verified deterministically via `make ci`.
