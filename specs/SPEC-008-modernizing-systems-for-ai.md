# SPEC-008: SNR315 (*Modernizing Systems for AI, with AI*) & Short Micro-Prompt Architecture

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TechnicalSpecification
metadata:
  id: SPEC-008
  parentPRD: PRD-006
  parentManifest: TASK-007
  evolvesSpec: SPEC-007
  owner: "@vadde"
  status: RATIFIED # Approved autonomously via @vadde Gate 2 ratification
  branch: feat/modernizing-systems-ai
```

---

## 1. Executive Summary & Architectural Decisions

`SPEC-008` executes `PRD-006` without touching core portal layout CSS/JS or any of the `5` remaining uncurated `2026/` sessions:

1. **Modular `<= 700`-Char Session Assistant Extractor Playbook (`SESSION-EXTRACTOR-V2.md`) + `.gitignore` Hardening**:
   - Replace the oversized single-shot prompt in Section 1 of `.agents/skills/reinvent-content-curator/SESSION-EXTRACTOR-V2.md` with **3 compact sequential micro-prompts (`Part 1`, `Part 2`, `Part 3`)**, each programmatically verified `<= 700` characters so per-session assistants never reject queries for length.
   - Verify Section 2 Surgical Probe stays `<= 700` chars cleanly.
   - Add `*highlights*.md` to `.gitignore` so plural `sessions_highlights.md` stays excluded automatically alongside `session_highlights.md`.
2. **Timeless Broadcast Launch Card (`2026/announcements/02_modernizing_for_ai_with_ai.md`)**:
   - Canonical anchor `#announce-2026-modernizing-for-ai-with-ai` (`level: L300` pill only, zero `day:` field), bidirectional `linked_sessions: [session-2026-modernizing-systems-for-ai]`, `flowchart LR` contrast visual, verified metrics, LinkedIn/X social posts, and `5`-part `agent_context`.
3. **Visual Session Workbench (`README.md`) + Operating Model Deep Dive (`deep_dive_operating_model_and_decisions.md`)**:
   - Canonical anchor `#session-2026-modernizing-systems-for-ai` + `#topic-2026-modernizing-systems-for-ai-deep-dive-operating-model-and-decisions`, cross-linked to colleague Jonathan Allen's `#session-2026-agentic-team-models`.
   - Implements **`5` Mermaid visuals** following `TASK-006` dynamic auto-sizing cookbook rules (`<= 28` char wrapped box lines, `<= 12` char chart ticks, quoted special characters, zero raw `[L#]`/`[Not stated]` leaks), `KaTeX` equations on isolated lines, `<blockquote class="callout-glass">` layman examples, `3×3` Context Engineering Matrix, `6` Agent-Readiness Pillars vs Legacy Gaps, `6` Vault Keys, `7` Pre-Scale Questions, and `8` Sabotage Traps.
4. **Deterministic Python Modernization Engine (`modernization_triage_and_gate.py`)**:
   - Typed Python `3.12+` reference module implementing `Zone A–D` Triage classification, `2`-Filter Agent Candidate screening, `ARA` `"One High blocks the agent"` + Reversibility Policy gates, and all `7` Pre-Scale Parallel-Run governance checks.

---

## 2. Exact File-by-File Implementation Matrix

| Target File | Exact Specification | Verification Invariant |
|---|---|---|
| **`.gitignore` & Highlight Exclusions** | Add `*highlights*.md` to `.gitignore`, AND ignore `sessions_highlights.md` / `*highlights*` inside `scripts/build-docs.py` & `scripts/audit_year_clustering.py` alongside `session_highlights.md`. | `git check-ignore -v ".../sessions_highlights.md"` succeeds (`exit 0`) & `build-docs.py` excludes raw private extracts cleanly. |
| **`.agents/skills/reinvent-content-curator/SKILL.md` & `SESSION-EXTRACTOR-V2.md`** | Document uniform semantic pill colors (`Emerald` Level, `Cyan` Family, `Amber` Speakers `🎤`, `Violet` Control Mode), speaker-free card titles w/ first-name prose rules, AND compact `<= 540`-char sequential prompts. | Prompt checks assert `max(len) <= 700`; Editorial standards enforced site-wide. |
| **`scripts/build-docs.py` & `docs/site/style.css` (Uniform Pills + Speakers)** | Add `_parse_speakers_list` & `_render_speaker_pills` parsing optional `"Full Name (Title)"` YAML; unify collapsed & expanded pills (`year-chip-tag` Emerald for Year/Level & `.problem-card` badges, `.hero-tag` Cyan for Family on BOTH Broadcasts & Sessions, `.speaker-pill` Warm Amber w/ titles when expanded, `.control-mode-pill` Violet) across `liquid`, `mica`, `holo`, and `matrix`. | Visual color parity verified identically between Broadcasts and Sessions via Playwright DOM style inspection. |
| **`2026/announcements/01_...` & `02_...` + Both `2026` Sessions** | Add structured `speakers:` YAML (`Full Name (Title/Role)`) to both `2026` Broadcasts and both `2026` Sessions; strip speaker names from Broadcast #2 title; use first names cleanly in body prose while keeping cited guests & standalone social copy fully attributed. | Passes `Gate 17` bidirectional links, `Gate 18` zero Day/scaffold leak, and speaker indexing in `manifest.json`. |
| **`2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/README.md`** | Author frontmatter (`id: session-2026-modernizing-systems-for-ai`, `linked_announcements: [announce-2026-modernizing-for-ai-with-ai]`) + 4-Beat Visual Story (`SORT` `quadrantChart` `Zones A–D`, `Cyber Monday 10d->1d` `flowchart LR`, `2`-Filter `quadrantChart`, `Monolith MCP vs Decoupled Gateway` `flowchart LR`, `BCG/ADP` `xychart-beta`, `3×3` Context Map, `6` Agent-Readiness Pillars, `6` Vault Keys, `$$KaTeX$$`, Layman analogies). | Compiles through `build-docs.py` with `0` Mermaid syntax errors, `0` `[L#]`/`[Not stated]`/`day-1` tokens, valid `#session-2026-agentic-team-models` cross-link. |
| **`2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/deep_dive_operating_model_and_decisions.md`** | Author `.problem-card` module covering Two-Track AI Lifecycle (`flowchart LR`), Decision 1 Sequencing (`flowchart LR` `01->05`), Decision 2 (`2x–4x` -> `3-month` evidence slices), Decision 3 (`3-Role Pod`), `UK Bank £81M` & `German Bank 12k/6mo`, `7` Pre-Scale Questions, `8` Sabotage Traps, & `"3, 3, 3"` cadence. | Compiles into `#topic-2026-modernizing-systems-for-ai-deep-dive-operating-model-and-decisions`. |
| **`2026/Day-1__L300 - A leader's guide to modernizing systems for AI, with AI/modernization_triage_and_gate.py`** | Write typed `StrEnum`/`dataclass` implementation covering Triage Matrix `Zones A–D`, 2-Filter screener, `ARA` `"One High blocks the agent"` + Reversibility router, and `7`-Question Parallel-Run Readiness validator with complete self-tests. | `python3 ".../modernization_triage_and_gate.py"` exits `0`; passes `ruff` & `bandit`. |
| **`sdlc/status-board.md`, `sdlc/CHANGELOG.md`, `sdlc/ROADMAP.md`, `README.md`** | Keep living documentation & SDLC reconciliation synchronized with `TASK-007` and live curated count (`2` of `7` `2026` sessions curated). | Verified up-to-date prior to PR creation. |

---

## 3. Verification Plan (`Gate 4 Exit Criteria`)
1. Verify all `4` prompt snippets in `SESSION-EXTRACTOR-V2.md` satisfy `len(p) <= 700` via Python test.
2. Verify `git check-ignore` ignores `sessions_highlights.md`.
3. Execute `python3 ".../modernization_triage_and_gate.py"` cleanly (`exit 0`).
4. Run `make docs-build`, `make security-check && make test-boxes && make test && make lint && ruff check scripts`, and clean-worktree `make ci && git diff --exit-code -- docs/site/` confirming all `18/18` CI Gates pass cleanly.
5. Inspect live rebuilt portal via headless **Playwright MCP** across `1440×900` desktop & `390×844` mobile (`liquid`, `mica`, `holo`, `matrix`):
   - Expand `#announce-2026-modernizing-for-ai-with-ai`, `#session-2026-modernizing-systems-for-ai`, and `#topic-2026-modernizing-systems-for-ai-deep-dive-operating-model-and-decisions`.
   - Assert ZERO console errors, ZERO unrendered `<pre class="mermaid">`, ZERO SVG box clipping, ZERO horizontal overflow, and ZERO `day-1-l300` strings anywhere in DOM or URLs.
