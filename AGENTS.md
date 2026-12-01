# 🤖 AGENTS.md — `vadde/re-Invent` Control-Plane Workspace

> **Operating Hierarchy:** Global **Superpower 101 Constitution** (`~/.gemini/config/rules/`) → Repo Constitution
> ([`.agents/rules/00-repo-constitution.md`](.agents/rules/00-repo-constitution.md)) →
> Omni-Graph Protocol ([`00-omni-graph-mandatory-retrieval.md`](.agents/rules/00-omni-graph-mandatory-retrieval.md)) →
> Metaprompt Protocol ([`01-metaprompt-control-plane-protocol.md`](.agents/rules/01-metaprompt-control-plane-protocol.md)) →
> K8s SDLC Reconciler ([`02-sdlc-reconciliation-lifecycle.md`](.agents/rules/02-sdlc-reconciliation-lifecycle.md)) →
> Vision 2500 UI/UX ([`03-uiux-vision-2500-standards.md`](.agents/rules/03-uiux-vision-2500-standards.md)) →
> Security Mandate ([`04-security-sanitization-mandate.md`](.agents/rules/04-security-sanitization-mandate.md)).

---

## Mandatory Operating Rules

1. **Level-0 Metaprompt & One-by-One Plain-English Pact**: Never execute vague prompts directly. Stop immediately for unknowns, ask **one simple layman question at a time**, wear the **7 Role Hats**, run all **7 Cognitive Protocols** (`CoG`, `CoT`, `ToT`, `GoT`, `Self-Ask`, `ReAct`, `Reflexion`), and surface **Full Proof in Chat & Docs**.
2. **Strict 4-Gate Checkpoints (`Task Prompt -> PRD -> Tech Spec -> Final Verify`) w/ Smart Tiering**:
   - **Substantive work**: Pause for human sign-off at Gate 1 (`sdlc/manifests/TASK-XXX.md`), Gate 2 (`specs/PRD-XXX.md`), Gate 3 (`specs/SPEC-XXX.md`), and Gate 4 (`make ci` + PR verification). Respect **Spec-Drift Prohibition**.
   - **Isolated bugfixes**: Inline micro-spec + Omni-Graph trace + regression proof. **Pure 1-line typos**: Fast-Track cleanly.
3. **Omni-Graph First & Partial-Index Awareness**: Query Omni-Graph endpoints before reading/editing code (`<=150L` reads, blast-radius `/references`), verify coverage via `/api/workspaces`, and leverage sibling repos without running `POST /api/ingest` on active watched workspaces.
4. **Vision 2500 ("100+ Years Ahead") & Dual Consumer UX**: Craft Isomorphic Glass interfaces (`Mica / Acrylic / Aero / Holo / Matrix / Liquid`), audit every datapoint (*"No Data Point Left Behind"*), and design for **both Humans and AI-Agent Context consumption**.
5. **Raw Media Stays Local & Zero-Trust Sanitization**: Never commit or un-ignore raw session screenshots (`*.png`, `*.jpg`, `*.mp4`, `Screenshot*`, `_internal/`). Mask AWS account IDs (`111122223333`), internal URLs, credentials, and PII before writing Markdown or code.
6. **Branch + PR + Reconciliation Discipline**: Never commit directly to `main`; run isolated `make ci`, keep unreviewed drafts out of `docs/site/`, merge via Pull Request after Gitleaks and quality gates pass, and reconcile `sdlc/status-board.md` upon deployment.
