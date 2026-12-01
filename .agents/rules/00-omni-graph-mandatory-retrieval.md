# Rule 00: Omni-Graph AST & Context-Efficient Retrieval (`re-Invent`)

> **Precedence**: Specializes and extends global Rule `00-omni-graph-mandatory-retrieval.md` (`~/.gemini/config/rules/`) and Superpower 101 Pillar IV (Extreme Tool & Computational Maximalism).

---

## 1. Mandatory Graph-First Operations

1. **Locate Before Reading**: Query Omni-Graph (`/api/workspaces`, `/api/galaxies`, `/api/search`, `/api/query`) before inspecting files cleanly.
2. **Bounded Read Ceilings**: Enforce global hook limits strictly — `<= 150` lines per targeted slice for source code files and `<= 450` lines for Markdown docs. Never dump large code files wholesale.
3. **Caller Blast-Radius Verification**: Before altering shared compiler functions (`scripts/`), DOM contracts, CSS tokens, or JS handlers (`docs/site/`), query `/api/references?symbol=<name>&workspace=re-Invent` and `/api/condense?symbol=<name>&hops=2` whenever indexed.

---

## 2. Partial-Index Coverage Pre-Check & Sibling-Workspace Protocol

Empirical workspace verification matters. Even when Omni-Graph live watch reports `total_nodes > 0`, indexed files may represent only a subset of the repository (`files[]` check):

1. **Inspect Live Coverage First**: Query `GET /api/workspaces` and inspect `re-Invent`'s `files[]` list alongside `GET /api/galaxies?workspace=re-Invent` before trusting an empty search/reference result.
2. **Report Partial Coverage Transparently**: When target directories (`scripts/`, `docs/`, `specs/`, `.agents/`) are missing from `files[]`, state that exact coverage boundary openly in chat and docs rather than assuming *"no callers exist"*.
3. **Zero Redundant Ingestion**: Obey global Rule D strictly — **NEVER** call `POST /api/ingest` while `re-Invent` has active live watch and `total_nodes > 0`.
4. **Cross-Workspace Reference Lookup & Safe Fallback**:
   - Query indexed sibling workspaces (`DSA`, `AWS`, `GenAI`) via Omni-Graph when comparing shared static portal physics, CSS/DOM contracts, or AWS patterns.
   - Read unindexed local `re-Invent` source files exclusively via targeted `<= 150`-line slices (`StartLine` / `EndLine`), checking downstream audit scripts (`scripts/audit_*.py`) before finalizing changes.
