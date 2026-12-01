# 🤖 AGENTS.md — `vadde/re-Invent` Control-Plane Workspace

> **Operating Hierarchy:** Global **Superpower 101 Constitution** → Repo Constitution
> ([`.agents/rules/00-repo-constitution.md`](.agents/rules/00-repo-constitution.md)) →
> Metaprompt Protocol ([`01-metaprompt-control-plane-protocol.md`](.agents/rules/01-metaprompt-control-plane-protocol.md)) →
> K8s SDLC Reconciler ([`02-sdlc-reconciliation-lifecycle.md`](.agents/rules/02-sdlc-reconciliation-lifecycle.md)) →
> Vision 2500 UI/UX ([`03-uiux-vision-2500-standards.md`](.agents/rules/03-uiux-vision-2500-standards.md)) →
> Security Mandate ([`04-security-sanitization-mandate.md`](.agents/rules/04-security-sanitization-mandate.md)).

---

## Mandatory Operating Rules

1. **Level-0 Metaprompt Gate First**: Never execute vague or underspecified prompts directly. Audit clarity, ask Tie-Breaker questions for Known Unknowns, synthesize an improved prompt, and lock it in `sdlc/manifests/TASK-XXX.md` (`etcd` proof-of-record) before descending `Epic -> Story -> Spec -> Leaf Implementation`.
2. **Spec-First, Zero Coding Without Ratified Spec**: No portal or script code changes without a ratified manifest and specification (`specs/SPEC-XXX.md`). Respect Spec-Drift Prohibition.
3. **Vision 2500 ("2026 + 199 Years Ahead") UX**: Preserve `vadde/DSA`'s sub-millisecond UX physics while building a Year-Clustered Conference Intelligence Hub featuring **Major Announcements Broadcast Cards** that lure readers into **Deep-Dive Session Workbenches**.
4. **Raw Media Stays Local**: Never commit or un-ignore raw session screenshots (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`, `_internal/`).
5. **Zero-Trust Sanitization**: Mask AWS account IDs (`111122223333`), internal URLs, credentials, and PII before writing Markdown or code.
6. **Branch + PR + Reconciliation Discipline**: Never commit directly to `main`; run `make ci`, merge via Pull Request after Gitleaks and all quality gates pass, and reconcile `sdlc/status-board.md` upon deployment.
