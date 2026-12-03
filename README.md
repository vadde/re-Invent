# 🌌 re:Invent Compendium — Multi-Cloud & AI Architecture Deck

[![Living Documentation Portal](https://img.shields.io/badge/Living_Docs_Portal-vadde.github.io%2Fre--Invent-00f2fe?style=for-the-badge&logo=githubpages&logoColor=black)](https://vadde.github.io/re-Invent/)
[![18-Gate Verification](https://img.shields.io/badge/18--Gate_Verification-100%25_Passing-10b981?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/vadde/re-Invent/actions)
[![Security Policy](https://img.shields.io/badge/Security-Gitleaks_%2B_Zero--Trust-a855f7?style=for-the-badge&logo=securityscorecard&logoColor=white)](SECURITY.md)

> 🚀 **Explore the Interactive Living Documentation Portal**: **[https://vadde.github.io/re-Invent/](https://vadde.github.io/re-Invent/)**  
> Vision 2500 Isomorphic Glass Editorial Feed compiling **Keynote Spotlights** (`<YEAR>/keynotes/`), **Launch Broadcasts** (`<YEAR>/announcements/`), and **Curated Sessions** (`L100–L500`) across AWS, Google, Anthropic, OpenAI & modern cloud infrastructure — featuring a Top HUD Workspace Switcher (`All | Keynotes | Broadcasts | Sessions`), Frosted Keynote Spotlight Overlays, Story-First Visual Essays (`Mermaid` + `KaTeX`), timeless routes (`#session-2026-...`), `75%–125%` bi-directional zoom, `1-Click AI Rules (.md)` packs for Cursor/Kiro/`AGENTS.md`, and `⌘K` search.

---

## 🏛️ Dual-Zone Architecture (Private Raw Evidence → Public Portfolio)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 📸 PRIVATE CAPTURE ZONE (100% Git-Ignored on Local Machine)                  │
│ Raw slide screenshots (*.png, *.jpg, Screenshot*), video/audio captures,     │
│ and _internal/ scratch notes stay strictly local for distillation.           │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🧠 CURATION & REDACTION BOUNDARY                                             │
│ Strip real AWS account IDs (use 111122223333), credentials, & PII.           │
│ Synthesize trade-offs, Well-Architected boundaries, Mermaid & KaTeX specs.   │
└──────────────────────────────────────┬───────────────────────────────────────┘
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🚀 PUBLIC LIVING PORTAL (vadde.github.io/re-Invent/)                         │
│ Zero-dependency Python compiler + 18-Gate Headless Verification Suite +      │
│ Gitleaks Secret Audit + Protected main PR workflow + GitHub Pages CD.        │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🗺️ Curation & Security Flow

```mermaid
flowchart TD
    RAW["📸 Local Session Captures\n& Session Assistant Transcripts"] --> SAN["🧹 Sanitize & Extract\nVisual Strategy V2 + Zero PII"]
    SAN --> DOC["📝 Author Story + Pictorials\nREADME.md + deep_dive_*.md + *.py"]
    DOC --> CI["🧪 Run make ci\n18-Gate Suite + Ruff + Hygiene Guard"]
    CI --> PR["🔀 Feature Branch -> PR to main\nCODEOWNERS + Gitleaks + Strict CI"]
    PR --> LIVE["🌐 GitHub Pages Portal\nhttps://vadde.github.io/re-Invent/"]
```

---

## 👨‍👩‍👧‍👦 The 7 re:Invent Architecture Families

| Family | Icon | Focus Areas |
|---|---|---|
| **Agentic AI** | 🤖 | Bedrock AgentCore, multi-agent orchestration, tool sandboxes, frontier reasoning |
| **Security** | 🛡️ | Zero-trust agent identity, Cedar policy boundaries, IAM least privilege, compliance |
| **Data & Analytics** | 🗄️ | Agentic data foundations, Iceberg lakehouses, zero-ETL, vector/graph RAG |
| **Compute & Serverless** | ⚡ | Nitro/Firecracker isolation, Lambda, EKS, Trainium & Inferentia silicon |
| **Networking & Edge** | 🌐 | VPC Lattice, PrivateLink, CloudFront, multi-region resilient routing |
| **Modernization & DevEx** | 🏗️ | AI-native SDLC, legacy modernization, IaC, OpenTelemetry observability |
| **Leadership & Value** | 💰 | Two-pizza agentic team models, FinOps unit economics, predicting/proving AI ROI |

---

## 🛠️ Quickstart & Developer Commands

```bash
# 1. Install local pre-commit safety gate (blocks main commits, raw images, secrets)
make hooks

# 2. Build static Living Documentation Portal into _site/
make docs-build

# 3. Serve portal locally on http://localhost:4000
make docs-serve

# 4. Run full local CI (hygiene check, AST compile, Ruff lint, and 18-Gate Audit Suite)
make ci
```

---

## 🔒 Security & Collaboration Standards

- **Privacy & Raw Media Protection**: All screenshot/media patterns (`*.png`, `*.jpg`, `*.heic`, `*.mp4`, `Screenshot*`, `raw/`, `screenshots/`, `_internal/`, `*highlights*.md`) are strictly `.gitignore`d and blocked by both `scripts/pre-commit.sh` and CI (`scripts/security-check.sh`).
- **Protected `main` Branch**: Direct pushes are disabled; all changes flow via feature-branch Pull Requests requiring green CI checks, Gitleaks secret scanning, and `CODEOWNERS` governance.
- **Zero Third-Party Runtime Toolchain**: Pure vanilla HTML5/CSS3/ES2022 + standard library Python `3.12+` compiler. See [`SECURITY.md`](SECURITY.md), [`CONTRIBUTING.md`](CONTRIBUTING.md), and [`specs/SPEC-001-reinvent-living-docs-portal.md`](specs/SPEC-001-reinvent-living-docs-portal.md).
- **Control-Plane SDLC Governance**: Governed by [`AGENTS.md`](AGENTS.md) and [`sdlc/README.md`](sdlc/README.md) (`4-Gate Checkpoints w/ Smart Tiering`, Omni-Graph retrieval verification, and formal PRDs/Specs before product code).
