# 🤖 AGENTS.md — AWS re:Invent Curated Portal Workspace

> **Operating Protocol:** Follow [`specs/SPEC-001-reinvent-living-docs-portal.md`](specs/SPEC-001-reinvent-living-docs-portal.md) and [`.agents/skills/reinvent-docs-portal/SKILL.md`](.agents/skills/reinvent-docs-portal/SKILL.md) on every curation or portal task.

## Non-Negotiable Rules

1. **Raw Media stays Local**: Never commit or un-ignore raw session screenshots (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`).
2. **Sanitize Everything**: Mask any AWS account IDs (`111122223333`), credentials, or internal URLs before writing Markdown or code.
3. **Branch + PR Discipline**: Never commit directly to `main`; branch from `main`, run `make ci`, and merge via Pull Request after Gitleaks and all 16 gates pass.
4. **1:1 Living Docs Parity**: Keep `docs/site/style.css`, `docs/site/app.js`, `scripts/build-docs.py`, and `scripts/test-docs.sh` synchronized with all 16 quality gates.
