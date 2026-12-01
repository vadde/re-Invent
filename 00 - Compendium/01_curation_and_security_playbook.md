# 01. Curation & Security Playbook (Screenshot-to-Portfolio Pipeline)

> **Core Invariant:** Raw slide screenshots stay **100% private and git-ignored** on local disk. Only sanitized, structured architecture intelligence is published to the static portfolio.

---

## 1. Repository Trust & Artifact Boundary

```tree
                   [ re-Invent Repository ]
                  /                        \
    [ Tracked Public Layer ]        [ Git-Ignored Private Layer ]
    ├── 00 - Compendium/            ├── 2026/**/Screenshot*.png
    ├── 2026/**/README.md           ├── 2026/**/raw/
    └── docs/site/ + scripts/       └── _internal/ + _site/
```

Every session directory under a conference year (e.g. `2026/Day-1__L300 - Securing AI Agents on AgentCore/`) acts as a **dual-zone folder**:
- **Local Capture Zone (Ignored by `.gitignore`)**: Slide photos (`*.png`, `*.jpg`, `*.heic`, `Screenshot*`), recordings (`*.mp4`, `*.mov`), and working scratch notes (`_internal/`).
- **Published Portfolio Zone (Tracked in Git)**: Curated `README.md`, optional `deep_dive_*.md` modules, Mermaid architecture diagrams, KaTeX equations, and sanitized Python/IaC baselines.

---

## 2. End-to-End Curation Pipeline

```mermaid
flowchart TD
    A["📸 Attend Session\nCapture Raw Slides"] --> B["🧹 Redact & Distill\nStrip Account IDs & PII"]
    B --> C["🏗️ Author Markdown\nMermaid + KaTeX + Code"]
    C --> D["🧪 Local 16-Gate Suite\nmake ci"]
    D --> E["🔀 Protected PR\nGitleaks + CODEOWNERS"]
    E --> F["🚀 GitHub Pages\nvadde.github.io/re-Invent/"]
```

---

## 3. Quantitative Signal-to-Noise & Cost-Safety Formulation

When distilling a 60-minute re:Invent session into an executive and principal-engineer artifact, maximize architectural signal density $S$ per reading minute $T_{\text{read}}$ subject to zero secret exposure $E_{\text{leak}} = 0$:

$$S_{\text{portfolio}} = \frac{\sum_{i=1}^{k} \left( \text{Decisions}_i + \text{Boundaries}_i + \text{Tradeoffs}_i \right)}{T_{\text{read}}} \quad \text{s.t.} \quad E_{\text{leak}} = 0$$

```spec
INVARIANT-01: Zero raw screenshot/media blobs tracked in Git history
INVARIANT-02: Zero real AWS account IDs (canonical placeholder: 111122223333)
INVARIANT-03: Zero local filesystem URIs or home-directory paths in Markdown or HTML
INVARIANT-04: 100% pass across all 16 headless portal quality gates prior to merge
```

---

## 4. Mandatory Security & Privacy Redaction Checklist

<details>
<summary>🔒 Expand Pre-Commit Security & Sanitization Checklist (5 Non-Negotiable Rules)</summary>

1. **Zero Raw Media Binaries**: Confirm `git status` shows zero `*.png`, `*.jpg`, `*.mp4`, or `Screenshot*` files before committing.
2. **Canonical Account Placeholder**: Replace any 12-digit AWS Account ID observed on slides or console captures with `111122223333`.
3. **Zero Credentials or Tokens**: Strip `AKIA...`, `ASIA...`, `ghp_...`, bearer tokens, and presigned S3 URLs. Gitleaks enforces this in pre-commit and CI.
4. **Zero Internal Corporate Hostnames**: Replace private VPC endpoints or internal company domains with `example.internal` or `api.example.com`.
5. **SPA Link Containment**: Never write local filesystem URIs, home-directory paths, or raw `.md` links that break single-page navigation under `/re-Invent/`.

</details>
