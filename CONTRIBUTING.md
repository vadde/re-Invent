# Contributing to AWS re:Invent Compendium (`vadde/re-Invent`)

Thank you for contributing! This repository transforms AWS re:Invent sessions into
a high-signal, interactive **Year 2500 Living Documentation Portal** deployed to
[https://vadde.github.io/re-Invent/](https://vadde.github.io/re-Invent/).

To preserve engineering rigor, portfolio quality, and security hygiene, every
contribution follows the workflow below.

---

## 1. Guiding Principles

1. **Zero Raw Screenshots in Git**: Raw session screenshots, photos, and videos
   are strictly git-ignored (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`, `raw/`,
   `screenshots/`). Always distill slide insights into structured Markdown,
   Mermaid architecture diagrams, KaTeX equations, and sanitized code samples.
2. **Zero Sensitive Data**: Never commit AWS account IDs (use `111122223333`),
   IAM keys, bearer tokens, internal endpoints, or PII.
3. **100% Parity with Living Portal Standards**: Follow
   [`.agents/skills/reinvent-docs-portal/SKILL.md`](.agents/skills/reinvent-docs-portal/SKILL.md)
   and [`specs/SPEC-001-reinvent-living-docs-portal.md`](specs/SPEC-001-reinvent-living-docs-portal.md).
4. **Deterministic Quality Gates**: Every change must pass all 16 automated
   verification gates (`make ci`) before merge.

---

## 2. Getting Started

### Prerequisites

- Git `2.40+`
- GNU Make `3.81+`
- Python `3.12+` (zero third-party pip dependencies required for building/testing)
- Optional recommended dev tools: `ruff`, `pre-commit`, `gitleaks`

### Local Setup

```bash
git clone https://github.com/vadde/re-Invent.git
cd re-Invent
make hooks        # Installs local .git/hooks/pre-commit safety gate
# Optional if pre-commit is installed:
pre-commit install --hook-type pre-commit --hook-type commit-msg
```

---

## 3. Adding or Updating a Session

### Directory Convention

Curated content lives under `<YEAR>/<Day-N__Level - Session Title>/` (for
example `2026/Day-1__L300 - Securing AI Agents on AgentCore/`):

```text
2026/Day-1__L300 - Securing AI Agents on AgentCore/
├── README.md                 # Primary session synthesis, takeaways & Mermaid diagrams
├── deep_dive_01_*.md         # Optional collapsible deep-dive modules
├── code_*.py                 # Optional sanitized Python / IaC samples
└── Screenshot ...png         # Git-ignored local-only raw captures
```

### Content Authoring Rules

- Escape `<` and `>` inside Mermaid node labels (use `≤`, `≥`, or `&lt;` / `&gt;`).
- Wrap every Unicode box-drawing card/table cleanly using pure ASCII text inside `┌─...─┐` boxes (avoid BMP emojis like `☁️` inside box borders so Python `3.12`–`3.15` East Asian Width tables match identically) and validate with `make test-boxes`.
- Ensure all `<details><summary>...</summary></details>` pairs are balanced (`make test-details`).
- Never introduce local filesystem URIs, home-directory paths, or relative `.md`/`.py` links that break SPA containment (`make test-links`).

---

## 4. Branching, Commits & Pull Request Workflow

Direct pushes to `main` are blocked by branch protection.

### Branch Naming

```text
feat/<scope>-<short-description>     # New session curation or portal feature
docs/<short-description>             # Compendium, README, or spec updates
fix/<scope>-<short-description>      # Portal bug, rendering, or diagram fix
ci/<short-description>               # Workflow or audit gate improvements
security/<short-description>         # Hardening or policy updates
```

### Conventional Commits

Format: `type(scope): concise imperative description`

| Type | Purpose |
|------|---------|
| `feat` | New session curation or portal capability |
| `fix` | Rendering, link, layout, or script fix |
| `docs` | Documentation, specs, or README updates |
| `security` | Security hardening or secret-hygiene improvements |
| `ci` | GitHub Actions or audit pipeline updates |
| `refactor` | Non-functional code restructuring |
| `test` | Audit script or test enhancements |
| `chore` | Maintenance or dependency updates |

### Local Pre-PR Verification

```bash
make docs-build   # Compiles catalog and _site/
make ci           # Runs Python AST check, Ruff lint, security check, and 16-Gate Suite
make docs-serve   # Preview locally on http://localhost:4000
```

Open a Pull Request targeting `main`, complete the PR checklist, and verify all
CI checks (including Gitleaks Secret Audit and the 16-Gate Verification Suite)
pass before merging.
