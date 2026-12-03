# Rule 04: Zero-Trust Security, Privacy & Redaction Mandate

> **Precedence**: Blocking security invariant across local hooks, PR reviews, CI, and GitHub Pages CD.

---

## 1. Dual-Zone Evidence Firewall
1. **Raw Captures Stay Strictly Local**: Slide screenshots (`*.png`, `*.jpg`, `*.webp`, `*.heic`, `Screenshot*`), recordings (`*.mp4`, `*.mov`), PDFs, and `_internal/` scratch directories MUST remain git-ignored and NEVER committed or force-added (`git add -f` is strictly forbidden). Only the single authored `1200x630` social OpenGraph storefront graphic (`docs/site/assets/preview.png`, derived from authored `docs/site/assets/preview.svg`) is explicitly allowlisted and verified by security guards.
2. **Never Leak Private Capture Metadata**: Public HTML, `manifest.json`, and Markdown must NEVER expose local screenshot filenames, screenshot counts, or local filesystem paths.

---

## 2. Mandatory Sanitization Before Writing Any Public Artifact
- **AWS Account IDs**: Replace any observed 12-digit AWS account ID with canonical placeholder `111122223333`.
- **Secrets & Tokens**: Zero AWS keys (`AKIA...`, `ASIA...`), GitHub tokens, OAuth bearer tokens, KMS key materials, or presigned URLs.
- **Internal Hosts & PII**: Mask internal corporate domains (`example.internal`), private IPs, and unpublished personal emails/attendee names.
- **Safe HTML Rendering**: Compiler outputs must escape untrusted angle brackets and enforce strictly relative `./` asset URLs so GitHub Pages subpath hosting never breaks or injects unsafe markup.

---

## 3. Pipeline & Supply-Chain Integrity
- All GitHub Actions workflows MUST declare minimal explicit `permissions:` and `persist-credentials: false` on checkouts.
- **Node 24 Native Actions Mandate**: Because GitHub deprecated Node 20 for Actions (removed Sept 2026), all workflows MUST use Node 24-native major action versions (`actions/checkout@v7+`, `actions/setup-python@v7+`, `actions/upload-pages-artifact@v5+`, `actions/deploy-pages@v5+`, `gitleaks/gitleaks-action@v3+`) and stay current via `.github/dependabot.yml`.
- `scripts/security-check.sh`, `scripts/pre-commit.sh`, and CI `Gitleaks Secret Audit` MUST remain strict (no `continue-on-error: true` bypassing secret detection).
- Direct pushes to `main` are permanently forbidden; all changes flow through feature branches and protected PRs gated by `CODEOWNERS` and `make ci`.
