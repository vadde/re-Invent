# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| `main`  | :white_check_mark: |

## Reporting a Vulnerability or Sensitive Data Leak

We take security, secret hygiene, and conference/customer privacy seriously. If
you discover a security vulnerability in the portal generator, CI workflows,
or scripts—or accidentally spot sensitive data (credentials, account IDs, PII,
or unredacted internal artifacts)—please report it responsibly.

### How to Report

1. **DO NOT** open a public GitHub issue for security vulnerabilities or sensitive leaks.
2. Submit a private report via **GitHub Private Vulnerability Reporting**:
   [Report a Security Vulnerability](https://github.com/vadde/re-Invent/security/advisories/new)
3. Include the following details:
   - Affected file, script, workflow, or static portal artifact
   - Description of the vulnerability or exposure
   - Minimal reproduction steps or impact assessment
   - Suggested remediation (if available)

### What to Expect

- **Acknowledgment**: Within 48 hours of submission
- **Assessment**: Within 5 business days
- **Resolution**: Critical issues or secret/data exposures prioritized immediately
- **Disclosure**: Coordinated after a verified fix is deployed

## Scope

This security policy covers all assets in `vadde/re-Invent`:

- Static portal engine in `docs/site/`
- Catalog compiler and quality audit scripts in `scripts/`
- GitHub Actions CI/CD and security workflows in `.github/workflows/`
- Curated session documentation and reference code samples

## Security & Privacy Standards for Contributors

Every pull request must uphold these non-negotiable standards:

1. **Never commit raw screenshots or recordings** — Raw slide images and videos
   (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`, `raw/`, `screenshots/`) are strictly
   git-ignored for internal curation only.
2. **Sanitize all curated examples** — Never include real AWS account IDs, IAM
   access keys, session tokens, internal corporate URLs, speaker emails, or NDA
   material. Use canonical placeholder identifiers (`111122223333`, `example.com`).
3. **Never commit secrets** — Enforced locally via `pre-commit` / `.git/hooks/pre-commit`
   and in CI via **Gitleaks** and **GitHub Secret Scanning + Push Protection**.
4. **Principle of least privilege** — All GitHub Actions workflows must declare
   explicit minimal `permissions:` blocks and avoid unpinned arbitrary execution.
5. **Safe HTML & XSS prevention** — `scripts/build-docs.py` escapes untrusted text
   and strictly enforces relative `./` URLs and zero local filesystem path leaks.
6. **Code owner review on sensitive paths** — Changes to `.github/`, `scripts/`,
   `specs/`, and `SECURITY.md` require maintainer review via `CODEOWNERS`.

## Automated Security Controls

- **Gitleaks Secret Scanning** — Enforced on every push, PR, and weekly schedule
- **GitHub Secret Scanning & Push Protection** — Blocks accidental secret pushes at Git edge
- **Dependabot Alerts & Weekly Action Updates** — Keeps GitHub Actions up to date
- **Raw Media & Local Path Guard** — Blocks tracked screenshots and local filesystem path leaks
- **16-Gate Portal Audit Suite** — Validates HTML integrity, link containment, and escaping
