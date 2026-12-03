# SPEC-013: LinkedIn & Social OpenGraph Link Preview Card (`TASK-012`)

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-013
  parentPRD: PRD-011
  parentManifest: TASK-012
  evolvesSpec: SPEC-012
  owner: "@vadde"
  status: RATIFIED # Approved via @vadde Gate 3 sign-off -> Implementing under LeafImplementationController
  branch: feat/og-linkedin-preview-card
```

---

## 1. Exact File-by-File Implementation Matrix

| Target File | Exact Technical Specification | Verification Invariant |
|---|---|---|
| **`docs/site/assets/preview.svg`** | Authored `1200x630` vector storefront banner faithfully mirroring the live portal's **Stage 01 Keynotes & Vision Theater** (`3` side-by-side glass cards w/ embedded `matt-garman.svg`, `swami-sivasubramanian.svg`, `marc-brooker.svg` portraits & crisp KPI tiles), **Stage 02 Launch Broadcasts** (`4` leadership/value brief cards covering `Matthias Patzak` & AWS execs), and **Stage 03 Curated Sessions** strip w/ live domain badge `vadde.github.io/re-Invent`. | Opens cleanly at `1200x630`; zero raw SVG syntax errors or clipped text boxes. |
| **`docs/site/assets/preview.png`** | Deterministically rasterized `1200x630` PNG rendered cleanly from `preview.svg` via Playwright Chromium (`deviceScaleFactor=1`, `clip={0,0,1200,630}`, zero camera EXIF tags, clean storefront banner matching `https://vadde.github.io/assets/preview.png`). | Valid PNG IHDR width=`1200`, height=`630`; visually verified via image reader (`0` clipped labels). |
| **`scripts/build-docs.py`** | Update `<html>` -> `<html lang="en" prefix="og: https://ogp.me/ns#" data-theme="liquid">` and enrich `<head>` (`lines 2189-2198`) with `<link rel="canonical" href="https://vadde.github.io/re-Invent/">`, `og:type=website`, `og:url=https://vadde.github.io/re-Invent/`, `og:title`, `og:description` (interpolating live counts `{len(keynotes)} Keynotes · {len(announcements)} Broadcasts · {len(sessions)} Workbenches`), `og:image` + `og:image:secure_url` (`https://vadde.github.io/re-Invent/assets/preview.png?v=20261203`), `og:image:width=1200`, `og:image:height=630`, `og:image:type=image/png`, `og:image:alt`, `og:locale=en_US`, `meta name="theme-color" content="#04060f"`, and full `twitter:*` (`summary_large_image`) tags. Recompile `docs/site/index.html` & `_site/`. | Zero broken URLs in Gate 15 (`audit_links_and_anchors.py`); `<head>` matches `ogp.me` & LinkedInBot rules cleanly. |
| **`.gitignore`, `scripts/security-check.sh`, `scripts/pre-commit.sh`, `.agents/rules/04-security-sanitization-mandate.md`** | Allowlist strictly the exact authored storefront asset `!docs/site/assets/preview.png` in `.gitignore` and exact-path filter `^docs/site/assets/preview\.png$` in `security-check.sh` & `pre-commit.sh` (verifying `preview.png` PNG dimensions `1200x630`), while keeping **every other `*.png`, `*.jpg`, `Screenshot*`, and `_internal/` file hard-blocked**. Document narrow single-path exception cleanly in `04-security-sanitization-mandate.md`. | Adding/tracking any arbitrary `foo.png` or `Screenshot.png` STILL fails `security-check.sh` and `pre-commit.sh` (`exit 1`); `docs/site/assets/preview.png` passes cleanly. |
| **`scripts/test-docs.sh`** | Extend `Gate 1` (Core Assets Presence) to assert `_site/assets/preview.svg`, `_site/assets/preview.png` PNG header geometry (`1200x630`), and required OpenGraph/Twitter tags (`og:image`, `og:title`, `twitter:card`) in `_site/index.html`. | Fails (`exit 1`) if `preview.png` is missing, wrong resolution, or stripped from `<head>`. |
| **`sdlc/status-board.md`, `sdlc/CHANGELOG.md`** | Reconcile `TASK-011` -> `DEPLOYED (PR #16 merged at b95a22e; Pages live HTTP/2 200)` and track `TASK-012` -> `VERIFIED -> PR #17`. | Full traceability from `TASK-012` -> `PRD-011` -> `SPEC-013`. |

---

## 2. Intellectual Honesty Quadrant (`ToT / GoT` Praise vs. Critique)

| Axis | Honest Assessment |
|---|---|
| **Architecture Wins (Praise)** | • **Exact `vadde.github.io` Storefront Parity**: Matches the proven `17`-tag OpenGraph + Twitter `1200x630` PNG blueprint on `vadde.github.io` (`LinkedInBot`-ready).<br/>• **Zero Runtime Surface Risk**: Pure `<head>` metadata + static asset pair (`preview.svg` / `preview.png`); interactive JS (`app.js`), themes (`style.css`), and all `2026/` sessions stay completely untouched.<br/>• **Tightest Possible Firewall Exemption**: Only literal exact path `docs/site/assets/preview.png` is exempted (`grep -vxE '^docs/site/assets/preview\.png$'`), never any folder wildcard or `git add -f`. |
| **Critical Risks & Honesty (Critique)** | • **Single Root URL Card on Static SPA**: Because all deep links (`#announce-...`, `#session-...`) are client-side hash routes, LinkedIn always fetches the single root `https://vadde.github.io/re-Invent/` metadata. Designing `preview.png` around the 3 Keynotes + Leadership & Values highlights solves universal click intent across all posts.<br/>• **Crawler Caching (`?v=20261203`)**: Social crawlers cache OG payloads aggressively by URL; versioning the image query parameter (`?v=20261203`) prevents stale crawls on launch and makes future banner refreshes trivial by bumping one version date string in `build-docs.py`. |

---

## 3. Verification Plan (`Gate 4 Exit Criteria`)
1. Visually inspect the rendered `docs/site/assets/preview.png` (`1200x630`) directly via `read_file` image viewer — confirm balanced spacing, high contrast, zero text clipping, and strong mobile-thumbnail legibility.
2. Verify `security-check.sh` strict enforcement (`grep -vxE '^docs/site/assets/preview\.png$'` rejects any hypothetical test PNG outside that exact path).
3. Run `make docs-build && make ci` (including clean-worktree `make docs-test`) and Playwright smoke check on local HTTP `docs/site/` serving -> assert `18/18` Quality Gates, `ruff`, Python compile, `0` console errors, and `HTTP 200` on `./assets/preview.png`.
4. After PR merge & Pages deploy, verify live `https://vadde.github.io/re-Invent/` OpenGraph HTML tags + `https://vadde.github.io/re-Invent/assets/preview.png?v=20261203` (`HTTP/2 200`, `content-type: image/png`).
