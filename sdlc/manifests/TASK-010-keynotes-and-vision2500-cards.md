# TaskManifest: `TASK-010` — Vision 2500 Futuristic Keynote & Announcement Cards + 3 re:Invent 2026 Keynotes

```yaml
apiVersion: reinvent.vadde.dev/v1alpha1
kind: TaskManifest
metadata:
  id: TASK-010
  slug: keynotes-and-vision2500-cards
  createdAt: 2026-12-02T18:45:00-05:00
  owner: "@vadde"
  branch: feat/keynotes-and-vision2500-cards
  status: VERIFIED # 18/18 CI Gates, Ruff, Security & Playwright verified -> shipping PR #15
specRefs:
  - specs/PRD-009-keynotes-and-vision2500-cards.md
  - specs/SPEC-011-keynotes-and-vision2500-cards.md
```

---

## 1. Raw Prompt (Verbatim Input)

> `next up we need to focus on announcements`
> `i have ceo of aws keynote, developer keynote in announcemnts to tackle and shape our ui/ux accoridnlgy.`
> `i will haev the data and agentic ai swami sivasubramian keynote hihgolights soon. we can tackle it later.`
> `i want you to wear deep ui/ux arhoctect adn resarch engineer lenese as your master skill states and design a futuristic cards for the announcements with year 2500 in mind and think ahead always. impress me with your innovation and anlytical skills and come up wiht a kickass experience and bind users to interact with the ui/ux.`
>
> *(Follow-up upload, Spotlight Overlay & Keynote-separation green-light)*:
> `feel free to add images of matt garman and swami sivasubramnian and curate content.`
> `FYI - i just uploaded the data adn ai keynote from swami as wel fro you to tackle.`
> `instead of expandin gthe keynotes broadly on same page, can we create another screen with home screen udner overlay awhile overlay screen shows the kyenotes specials ?`
> `another big thing, shoudl we separate the keynotes and have separate from the broadcats adn sessions ? ... i would let your role plays hats/glasses to asnwer it how futuristic design with vision year 2500 and modern day users like it to be. also what is this Agent.md in the keynote. what is it for ?`
> `also i woudl love to just call re:Invent everywhere and not aws prefix on the logos. let the content speak to themselves. i may add google , anthropic, openai content at later point .`

---

## 2. Level-0 Metaprompt Audit & Omni-Graph Grounding

1. **Omni-Graph & Workspace Audit**:
   - Audited raw files originally under `2026/announcements/` (`ceo_keynote_by__Matt_Garman.md`, `data_and_ai_keynote_by__Swami_Sivasubramanian.md`, `developer_keynote.md`) and relocated Keynotes into their own top-level catalog `2026/keynotes/` (`k1_*`, `k2_*`, `k3_*`) while storing raw captures cleanly in git-ignored `2026/keynotes/_internal/`.
   - `scripts/security-check.sh:47` & `.gitignore`: strictly ban tracked binary `.png`/`.jpg`/`.webp` assets repo-wide (`BAD_MEDIA`). Decision: craft clean **Vision-2500 Vector Holographic Speaker Portraits (`docs/site/assets/speakers/*.svg`)** passing zero-binary CI rules transparently while keeping HTML/CSS compatible with `<img>` portrait frames should the user ever request an allowlisted photo exception before PR.
   - Verified keynote speaker identities from transcript clues & external lookup: **Matt Garman (`CEO, AWS`)**, **Dr. Swami Sivasubramanian (`VP of Agentic AI, AWS`)** alongside **Andy Warfield (`VP, AWS`)**, **Hannes Mühleisen (`DuckDB Co-Creator`)**, **Brittany Doncaster (`Chief Architect, Delta Air Lines`)**, **Marianne Johnson (`EVP & CPO, Cox Automotive`)**, and **Dr. Marc Brooker (`VP & Distinguished Engineer, AWS`)** for the Developer Keynote (`2006–2008` radar PhD -> `2016` AWS Lambda -> `300K+` agentic LOC).
2. **Design Strategy (`Vision 2500` + `Modern Web Guidance`)**:
   - **Vendor-Neutral `re:Invent` Branding**: Removed `AWS` prefixes from the favicon (`re:`), HUD logo (`🌌 re:Invent`), Masthead (`re:Invent Architecture Feed`), Family titles, and Keynote Spotlight chrome so future **Google, Anthropic, and OpenAI** keynotes & sessions sit natively beside AWS talks without UI rework.
   - **Clean 3-Pillar Separation + HUD Switcher**: Separated **`1. Keynotes & Vision Theater`** (`2026/keynotes/`), **`2. Launch Broadcasts`** (`2026/announcements/`), and **`3. Curated Sessions`** across the filesystem, top HUD (`🌌 All | 🎙️ Keynotes | 📣 Broadcasts | 🏛️ Sessions` `0ms` workspace lenses), Overview Explorer tri-counts, and CSS.
   - **Frosted Top-Layer Keynote Spotlight + Constellation Jump**: Added a Keynote Observatory Hero above the `3`-column Keynote Stage Bento cards with **Constellation Shortcuts** launching `<dialog id="keynote-spotlight-modal" closedby="any">` directly into the chosen pillar (`Models`, `Semantic Context`, `Harness Economics`, etc.), preserving Home Feed scroll and exposing interactive Flip Holo-Cards, Grounded Proof Simulators, and clear **`🤖 AI Rules` (`AGENTS.md` / Cursor / Kiro)** export with inline explanation (`#ai-rules-explainer`).
3. **Hard Gate Before PR**: Deliver local preview first (`make docs-build && make ci`), inspect desktop/mobile viewports + light/dark glass themes via Playwright, and wait for `@vadde`'s visual sign-off (plus optional AWS Continuum details) before opening PR `#15`.

---

## 3. Reconciliation Log

| Timestamp | Controller | Transition | Evidence / Artifact |
|---|---|---|---|
| `2026-12-02 18:23` | `Reconciler (PR #14)` | `VERIFIED -> DEPLOYED` | `PR #14` (`6837c13`) merged; `Docs Publish & Deploy` (`46994052774`) live (`HTTP 200`) |
| `2026-12-02 18:45` | `Intake, PO & Architect` | `INTAKE -> SPEC_EXECUTING` | Created `feat/keynotes-and-vision2500-cards`, audited all 3 raw keynotes + `security-check.sh` + `modern-web-guidance`, authored `TASK-010`, `PRD-009`, `SPEC-011` |
| `2026-12-02 18:55` | `UX Architect & QA` | `SPEC_EXECUTING -> READY_FOR_LOCAL_REVIEW` | Curated CEO, Data & AI, Developer Keynotes w/ Holo Vector Portraits; added Frosted Top-Layer Spotlight Overlay (`closedby="any"`); initial 4-theme Playwright inspection passed |
| `2026-12-02 19:23` | `UX Architect & Pair` | `ITERATED -> READY_FOR_LOCAL_REVIEW` | Replaced meta-jargon Keynote hero block w/ streamlined collapsible **Isomorphic Glass Pillar Chambers** (`<details open class="pillar-stage-drawer">` + smooth `::details-content` transitions, compact 1-line Topic shortcuts, & per-stage `🎯 Focus Section` + batch expand/collapse across all 3 tiers), organic bidirectional URL router (`syncRouteToURL` / `applyRouteFromURL` + `Cmd+K` Keynote search), vendor-neutral `re:Invent` branding, & clarified `🤖 AI Rules` labels |
| `2026-12-02 19:42` | `PolyTuring + Vision 2500` | `ITERATED -> READY_FOR_LOCAL_REVIEW` | Replaced social button sprawl (`Copy LinkedIn/X Post` / `Deep Link`) w/ **Unified Export & Share UX** (**`🤖 AI Rules` + `👁 Preview`**, anchored native **`🔗 Share ▾` Popover** w/ Live Route + Executive Brief `.md` + System Share), and ported **PolyTuring-inspired IDE File Viewer Modal (`<dialog id="artifact-viewer-modal">`)** featuring rendered Markdown preview, `SplitHighlightedIntoSafeLines` gutter hover sync, `highlight.js` multi-language tokenization (Python/Markdown/YAML/JSON/Bash/SQL w/ Dark + Light Mica parity), line-wrap, and in-file Find (`Cmd+F`) |
| `2026-12-02 19:57` | `QA & Release Gate` | `READY_FOR_LOCAL_REVIEW -> VERIFIED` | Applied Option A capability gating (`.share-item-btn[hidden]`, synchronous `navigator.share` user activation + clipboard fallback flashing `🔗 Share ▾` trigger), fixed wrapped gutter CSS Grid row-lock + toolbar SVG spacing, and verified `make docs-build && make ci` (`18/18` Gates + Ruff + Security) + Playwright checks before opening PR |
