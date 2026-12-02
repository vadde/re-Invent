# 🎙️ Session Assistant Prompt Playbook & Visual Recipe Book (`V2`)

> **Human + AI Pair-Programming Workflow:** `@vadde` maintains dedicated Session Chat Assistants holding full conference session transcripts. Never guess missing numbers, taxonomy boundaries, quotes, or study axes — invoke the prompts below cleanly whenever a session begins or exhibits empirical gaps.  
> **CRITICAL HYGIENE RULE:** Transcript line citations (`[L#]`) and gap tags (`[Not stated]`) returned by your Session Assistant are **strictly private verification tools** — NEVER copy raw `[L#]` citations or `[Not stated]` placeholders into published blog posts, tables, charts, or Python modules!

---

## 1. Modular Micro-Prompt Relay (`<= 700` Chars Each — Assistant-Safe)

Per-session chat assistants enforce a strict query-length cap (`"Your query exceeds the maximum length"` on multi-kilobyte prompts). Never paste a monolithic extractor. Run these **three short micro-prompts sequentially** (`each <= 690 chars`) against any new session:

### Micro-Prompt `1/3` — Speakers, Frameworks, Zones & AWS Toolchain (`~620` chars)
```text
Use ONLY exact <SESSION_TITLE> transcript/slides. Where silent, write [Not stated]. Quote exact terms.

Answer these 5 items cleanly:
1. Speakers & exact stated roles/companies.
2. Core Thesis & "Before -> After" paradigm shift.
3. Named Frameworks, Matrices, Zones, or Pillars (ALL axis labels, quadrant names, steps, and selection rules verbatim).
4. Every AWS service, open-source tool, or model named and exact pipeline flow.
5. Verbatim closing takeaways / sequence keys.
```

### Micro-Prompt `2/3` — Stories, Benchmarks, Architectures & Quotes (`~650` chars)
```text
Use ONLY exact <SESSION_TITLE> transcript/slides. Where silent, write [Not stated]. Never invent numbers.

Answer these 5 items cleanly:
1. Opening cold-open story or customer pain point used to frame the talk.
2. ALL customer case studies (company/sector, problem, action, before->after numbers & timeframes).
3. Step-by-step architecture comparisons (legacy vs AI-native, bottlenecks vs target layout).
4. ALL analogies, failure stories, and regulatory/cost warnings.
5. Top 6 verbatim speaker quotes with speaker attribution.
```

### Micro-Prompt `3/3` — Operating Decisions, Cadence, Anti-Patterns & Gaps (`~600` chars)
```text
Use ONLY exact <SESSION_TITLE> transcript/slides. Where silent, write [Not stated].

Answer these 5 items cleanly:
1. Team topology, role split, and ownership / delegation boundaries (AI vs Partners vs Leadership).
2. Governance checks, go-live gates, and rollout sequencing decisions.
3. Funding model, estimate accuracy ranges, and delivery cadence ("days/weeks/months").
4. Named anti-patterns ("what stalls") and prerequisites ("need vs do not need").
5. Explicit gaps: slide charts/lists without spoken numbers or missing items.
```

---

## 2. Targeted Surgical Probe Protocol (`<= 600` Chars)

Whenever an author spots a missing slide item or ambiguous term during curation, **pause immediately** and ask `@vadde` to run this compact zero-hallucination probe:

```text
Use ONLY exact <SESSION_TITLE> transcript/slides. Where silent, write [Not stated]. Quote exact terms:

1. Verify verbatim whether [TERM_A, TERM_B] appeared vs paraphrased.
2. Slide check for [LIST_OR_GRID]: exact axes, item count, and missing item names.
3. Quantitative baseline/before->after numbers & source attributions for [CASE_X].
4. Exact human ownership boundary or non-LLM guardrail stated for [WORKFLOW_Y].
```

---

## 3. Tested `mermaid@10.9.1` Pictorial Cookbook (`build-docs.py` Safe)

All diagrams below compile cleanly through `sanitize_mermaid` (`scripts/build-docs.py:128-148`) and render across `liquid`, `mica`, `holo`, and `matrix` glass themes:

1. **`quadrantChart` (2×2 Strategic Truth Map)**:
   - Keep quadrant headers (`<= 18` chars), Y-axis bounds (`<= 16` chars per side), and point labels compact so labels never cross axes; place `[x, y]` between `0.08` and `0.90`.
2. **`xychart-beta` (Verified Empirical Comparisons)**:
   - Plot discrete verified values (`bar [...]`, `line [...]`) with ultra-short tick strings (`<= 12` chars, e.g., `"93% Clicks"`) so X-axis labels never collide horizontally. Split incomparable units into dedicated metrics or cards!
3. **`stateDiagram-v2` (Autonomy Promotion & Deviance Rollback)**:
   - Write edge labels cleanly **without surrounding quotes** (`StateA --> StateB: Reason label`) because Mermaid renders quotes literally on transition text! Avoid colons inside state descriptions.
4. **`sequenceDiagram` (Control-Plane vs LLM vs Human Gate)**:
   - Write `participant Gate as External Non-LLM Gate` **without surrounding quotes** (Mermaid prints quotes literally in sequence actor boxes!); represent forced rejections with `--x` or `-->>`.
5. **`flowchart TD` / `LR` (Causal Loops, States & Team Topologies)**:
   - Wrap box copy using `<br/>` (`<= 28–32` chars per line) and keep arrow labels `<= 24` chars so boxes breathe naturally with generous padding rather than stretching across `1700px+`.
   - Always prefer dual-lane `flowchart TD` with descriptive `<br/>` titles (`subgraph`) when `stateDiagram-v2` would otherwise display cryptic CamelCase identifiers or tightly sandwiched arrow text.
   - Always quote node text containing `/`, `(`, `)`, `:`, or `%` (`A["Human Clicks Approve<br/>(93% Deviance)"]`). When a single parent fans out to **`>= 3` multi-line leaf nodes**, use **`flowchart LR`** (instead of `flowchart TD`) so the SVG stacks vertically at crisp readable scale rather than shrinking into a flat horizontal ribbon! Use `≤` / `≥` instead of raw `<` / `>`.
6. **Display Equations (`$$KaTeX$$`)**:
   - Place on isolated blank-line-separated blocks so `render_markdown` (`lines 348–356`) emits `.katex-display` wrappers safely.
