# 🎙️ Session Assistant Prompt Playbook & Visual Recipe Book (`V2`)

> **Human + AI Pair-Programming Workflow:** `@vadde` maintains dedicated Session Chat Assistants holding full conference session transcripts. Never guess missing numbers, taxonomy boundaries, quotes, or study axes — invoke the prompts below cleanly whenever a session begins or exhibits empirical gaps.  
> **CRITICAL HYGIENE RULE:** Transcript line citations (`[L#]`) and gap tags (`[Not stated]`) returned by your Session Assistant are **strictly private verification tools** — NEVER copy raw `[L#]` citations or `[Not stated]` placeholders into published blog posts, tables, charts, or Python modules!

---

## 1. Master V2 Generic Extractor Prompt (Run Once Per New Session)

Copy and paste this complete prompt into any AWS re:Invent Session Assistant before authoring begins:

```markdown
Act as an Executive Technology Strategist, Principal Enterprise Architect, and Master Visual Storyteller analyzing this AWS re:Invent session. Your mission is to extract maximum empirical truth, logical mechanics, verbatim human stories, and diagram-ready structures — avoiding corporate filler or generic consulting platitudes.

Execute your internal 7-step cognitive pipeline silently before writing:
1. Context & Intent Detection (Meta-Routing): Identify the talk's true center of gravity (Operating Models, Architecture, Data Foundation, FinOps/ROI, Security, Modernization).
2. Self-Ask & Decomposition: What legacy heuristic fails? What exact mechanism replaces it? What empirical evidence backs it?
3. Chain-of-Thought (CoT): Trace current friction -> transition forcing function -> mature operational loop.
4. Tree-of-Thoughts (ToT): Cluster concepts without overlap into mutually exclusive pillars.
5. Graph-of-Thoughts (GoT): Expose non-linear loops, hidden organizational regressions, and guardrail vs speed trade-offs.
6. ReAct (Zero-Hallucination Grounding): Ground EVERY quote, metric, model name, and study strictly in the transcript/slides. Mark anything absent as [Not stated]. Drop all "Day-N" markers completely; record Level only once as optional tag metadata.
7. Reflexion (Signal-to-Noise Audit): Replace prose bloat with logical conditionals, exact numbers, concrete anecdotes, and visual blueprints.

Present ONLY your extracted findings in RAW Markdown using this exact format:

#### 0. Raw Metadata & Topic Identity
- Exact Speakers (Name & Role):
- Core Topic Title (no Day-N or LXXX prefix):
- Informational Level Tag (`Keynote` or `L100`–`L500`, `[Not stated]` if unclear):
- AWS Services / Core Control Mode:
- Top `3–4` Verified Headline Metrics (`Value | Label`, transcript-cited ONLY):

#### 1. Cold-Open Stories, Named Voices & Analogies
- **Opening Hook / Defining Problem**: The vivid story, incident, or customer failure used to frame the session.
- **Named Quotes (Verbatim or Near-Verbatim with Transcript Context)**: Attribution + exact framing.
- **Everyday Layman Analogies Cited On Stage**: List every concrete analogy (aviation, campus paths, historical disasters, physical metaphors) and the exact lesson tied to each.

#### 2. Quantitative & Study Evidence Inventory (`0` Guessed Numbers)
List EVERY figure, percentage, date window, team count, latency/scale stat, or study referenced:
- **Metric / Study Name** | **Exact Cited Number / Date Window** | **Context / Baseline Comparison** | **Exact Chart Axes if Shown (`[Not stated]` if silent)**

#### 3. Complete Taxonomy / Architecture Inventory
List ALL named models, tiers, services, or stages mentioned by speakers (verbatim naming — never invent composite pod names). For each:
- Exact Name
- Core Structural Traits
- Ownership & Review Boundary
- Selection Criteria (`[Not stated]` if omitted)

#### 4. Pictorial Diagram Blueprints (`3–4` Visuals)
Provide crisp diagram specifications (`Node -> Edge`, `2x2 Quadrant Axes + items`, `State transitions + failure demotion triggers`, `Sequence actor handoffs`) for:
1. Main Paradigm Shift / Operating Loop
2. Key Trade-Off Quadrant (`X` vs `Y`, naming all 4 zones)
3. Failure Mode, Normalization of Deviance & Recovery Circuit-Breaker

#### 5. First-Principles Theory -> Logical Rule -> Layman Example (`6–10` Pillars)
For each core pillar:
- **First-Principles Theory (2 sentences)**: Why the mechanism holds mathematically or organizationally.
- **Logical Rule / Operational Bound**: Explicit invariant (`If X >= Y -> External Gate Z`, formula, or escalation constraint).
- **Everyday Layman Example (2–3 sentences)**: Intuitive non-cloud explanation anyone grasps in 10 seconds.
- **Empirical Proof / Anti-Pattern**: Real customer case, benchmark, or failure example cited.

#### 6. Graph Synthesis (Interdependencies & Regressions)
- How one mechanism accelerates or destabilizes another (`Action -> Hidden Bottleneck -> Structural Fix`).

#### 7. Actionable Diagnostics & Explicit Transcript Gaps
- `5–8` concrete diagnostic checks (`Symptom -> Signal -> Mechanism to Implement`).
- Bullet list of EVERY claim, study slide, or taxonomy detail where the transcript had missing numbers or unstated criteria.
```

---

## 2. Targeted Surgical Probe Protocol (When Gaps Surface During Curation)

Whenever an author spots any `[Not stated]` hole, ambiguous comparison, or potential confusion between speaker anecdotes vs paraphrase, **pause immediately** and ask `@vadde` to run a targeted **Zero-Hallucination Probe**:

```markdown
Focusing STRICTLY on the verbatim session transcript and speaker statements for "<Session Title>" (mark anything unstated or missing from transcript/slides as [Not stated], and include rough transcript line anchors if available):

1. Premise Check & Verbatim Names: Verify whether terms [A, B, C] appeared verbatim or were paraphrased, and list ALL exact model/component names discussed.
2. Quantitative Chart & Study Details: For study/chart [X] and figures [Y], extract exact percentages, denominators, date windows, and axis definitions.
3. Complete Anecdotes & Causal Ties: Extract full speaker attributions, exact quotes, and exact failure lessons tied to stories/analogies [Z].
4. Concrete Guardrails & Selection Criteria: Extract exact non-LLM checks, ownership handoffs, or boundary limits stated by speakers.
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
