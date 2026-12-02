# Rule 00: Omni-Graph AST & Agentic Triad Retrieval (`re-Invent`)

> **Precedence**: Extends Global Rule `00-omni-graph-mandatory-retrieval.md` (`~/.gemini/config/rules/`) and Global Skill `~/.gemini/config/skills/omni-graph/SKILL.md`.

---

## 1. The Agentic Triad Execution Order (Tier 1 -> Tier 2 -> Tier 3)

Always query Omni-Graph BEFORE reading files >150 lines or running shell searches, honoring the deterministic fallback hierarchy:

1. **Tier 1 — Native MCP Tools (`omni-graph` server, FIRST CHOICE)**:
   - `omni_galaxies(workspace="re-Invent", limit=15)` — subsystem coupling & instability indices.
   - `omni_search(query="...", include_docs=true|false, exclude_tests=true|false, path_prefix="...", workspace="re-Invent", k=10)` — vector search (**partitioned by default to code-only; pass `include_docs=true` explicitly when querying `.md` specs/notes**).
   - `omni_definition(symbol="...", workspace="re-Invent")` — AST line bounds + in-band code body.
   - `omni_references(symbol="...", workspace="re-Invent")` — incoming callers, importers, and test coverage before refactoring.
   - `omni_condense(symbol="...", hops=2, workspace="re-Invent")` — PPR call slice (`< 1,490` tokens).
   - `omni_query(prompt="...", include_docs=true|false, workspace="re-Invent")` — hybrid Graph-RAG synthesis.
   *(MCP automatically uses `wait_for_sync=true` to avoid torn reads during live edits.)*
2. **Tier 2 — Ergonomic CLI Wrapper (Fallback if MCP unavailable)**:
   - Execute `~/.gemini/config/skills/omni-graph/scripts/omni.sh <workspaces|galaxies|symbol|references|condense|search|query|watch status|watch fidelity|worktrees sync>`.
3. **Tier 3 — REST / Curl API Floor (`http://localhost:8080/api/`)**:
   - Inspect `/api/workspaces`, `/api/watch/status`, `/api/watch/fidelity?workspace=re-Invent` (`fidelity_score: 1.0`), or `/api/relationships` edge augmentation cleanly from any shell.

---

## 2. Partial-Index Coverage Pre-Check & Sibling-Workspace Protocol

1. **Verify Indexed File Coverage First**: Inspect `GET /api/workspaces` (`files[]` list) + `/api/watch/fidelity?workspace=re-Invent` before treating empty search results on unindexed subdirs (`scripts/`, `docs/site/`) as proof of zero callers.
2. **Declare Partial Coverage Transparently**: Always report exact indexed vs unindexed coverage boundaries in chat and manifests.
3. **Zero Redundant Ingestion (Rule D)**: NEVER invoke `POST /api/ingest` while `re-Invent` reports `total_nodes > 0` under active live watch.
4. **Git Worktree Hygiene**: When verifying PR builds inside isolated detached `git worktree` checkouts, run `worktrees sync` (`POST /api/worktrees/sync`) if analyzing the worktree graph, or inspect scoped `<=150L` reads (`StartLine` / `EndLine`).
5. **Cross-Workspace Reference Lookup**: Query indexed siblings (`DSA`, `AWS`, `GenAI`, `DesignPatterns`, `vadde.github.io`) via `workspace="..."` when comparing shared static portal physics or cloud blueprints.
