---
name: metaprompt-refiner
description: >-
  Level-0 Metaprompt Refinement and Product-Owner Intake skill for vadde/re-Invent.
  Transforms conversational or underspecified user requests into crisp,
  unambiguous, verifiable ApprovedPrompt manifests stored as immutable
  etcd-style records in sdlc/manifests/TASK-XXX.md before downstream epics,
  specs, or code execution begin.
---

# 🎯 Metaprompt Refiner Skill (Level-0 Control-Plane Intake)

Use this skill at **Turn 0 of every substantive task** before writing features,
epics, stories, specs, or application code.

---

## 1. Execution Loop

1. **Inspect Observed State First**: Verify current repo structure, git state,
   existing `sdlc/status-board.md`, and `specs/` using tools.
2. **Audit the Raw Prompt (6 Dimensions)**:
   - **Goal & Strategic Intent**: Is the target outcome crystal clear?
   - **Audience & Conversion ("Lure")**: Who consumes this output and what action should it trigger?
   - **Scope & Explicit Non-Goals**: What is deferred or frozen right now?
   - **UX / Domain Architecture**: Are there hidden assumptions (e.g., mimicking `DSA` vs custom experience)?
   - **Security & Privacy Boundaries**: Are raw captures, account IDs, or PII protected?
   - **Exit Criteria**: How do deterministic tests/CI prove `ObservedState == DesiredState`?
3. **Run Tie-Breaker Broker (When Gaps Exist)**:
   - Never guess silently on architectural forks.
   - Surface 2–3 crisp options per fork with pros/cons and a clear `(Recommended)` choice.
4. **Synthesize the Improved Prompt Candidate**:
   - Rewrite the raw input into structured sections: `Role/Hats`, `Objective`,
     `User Outcome / Lure Metric`, `In Scope`, `Explicit Non-Goals`,
     `Hard Constraints`, and `Verifiable Acceptance Criteria`.
5. **Persist the `etcd` Proof-of-Record (`sdlc/manifests/TASK-XXX.md`)**:
   - Record `RawPrompt` verbatim + `Tie-Breaker Decisions` + `ApprovedPrompt` +
     `Top-Down Tree (Initiative -> Epics -> Stories -> Specs)`.
   - Lock `status: MANIFEST_LOCKED` once ratified by the user.
6. **Hand Off Downward**:
   - Update `sdlc/status-board.md` and pass the locked manifest to the
     **ProductOwner** and **Architect** controllers (`specs/SPEC-XXX.md`).

---

## 2. Anti-Patterns (Strictly Forbidden)

- Jumping straight into editing `.py`, `.js`, `.css`, or `.html` from an unrefined prompt.
- Erasing or rewriting the raw prompt without keeping the original input for audit traceability.
- Inventing Epics/Stories before gaining user clarity on audience and UX intent.
- Treating governance as ceremony for 1-line typo fixes (respect the Fast-Track Chore exemption in `sdlc/README.md`).
