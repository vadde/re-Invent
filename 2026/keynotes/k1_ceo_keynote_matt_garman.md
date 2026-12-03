---
type: announcement
id: announce-2026-ceo-keynote-matt-garman
format: keynote
year: 2026
level: L000
title: "AWS CEO Keynote: Amazon Ergo, Green Light Safety, DuckDB Analytics & Trainium4 Silicon"
tagline: "19 Production Launches Across Models, Agentic Governance, Open Analytics, Custom Silicon & Workspace"
impact: Flagship CEO Keynote · 19 Launches
family: Agentic AI
avatar: ./assets/speakers/matt-garman.svg
speakers:
  - "Matt Garman (CEO, AWS)"
control_mode: Deterministic Budgets + Runtime Agent Identity
services: Amazon Ergo, Bedrock Gateway, IAM for Agents, AWS Green Light, AWS Assurance, AWS Context, Athena DuckDB, Trainium3/4, P7 Vera Rubin, Nitro V7, Amazon Quick
read_time: 5 min
cross_links:
  - "announce-2026-data-ai-keynote-swami | Data & AI Keynote (Swami) →"
  - "announce-2026-developer-keynote-marc-brooker | Developer Keynote (Marc Brooker) →"
metrics:
  - "2,200 tok/s | Ergo Turbo on Trainium3 SR (>5x)"
  - "+40% / 97% | AWS Context Lift & BBVA Accuracy"
  - "2x / -50% | Athena DuckDB TPC-DS & >=100GB Cost"
  - "10x / 1.6 Tbps | Trainium4 FP4 & Nitro V7 Fabric"
pillars:
  - Models
  - Agent Safety
  - Data & DuckDB
  - Silicon
  - Workspace
hook: "Matt Garman opened re:Invent 2026 with a clear thesis: enterprise agents only scale when model speed, pre-flight deterministic boundaries, governed semantic context, and silicon economics move together—unveiling 19 launches spanning Amazon Ergo (2,200 tok/s Turbo), AWS Green Light reasoning guardrails, runtime IAM for agents, DuckDB inside Athena, Trainium4 (10x FP4), and 1.6 Tbps Nitro V7."
deltas:
  - "Frontier Reasoning & Open Weights: Amazon Ergo delivers 400 tok/s ($1/$3 per M tokens) on Trainium3, open weights on Hugging Face, and 2,200 tok/s Ergo Turbo (>5x speed) in limited preview."
  - "Hard Non-LLM Agent Control: Bedrock Gateway enforces upfront dollar caps; IAM issues runtime agent identities tied to CloudTrail; Green Light mathematically verifies policies outside the agent harness."
  - "Free Semantic Grounding + DuckDB Speed: AWS Context GA lifted internal Amazon accuracy +40% and BBVA loan-risk precision from 54% to 89% (up to 97%); Athena on DuckDB runs up to 2x faster and cuts >=100GB costs up to 50%."
  - "Custom Silicon & Fabric Ceiling: Trainium3 beats GB300 by >2x tokens/dollar ahead of Trainium4 (10x FP4 in 2H 2027), alongside P7 Vera Rubin Ultra (2.5x inference), 1.6 Tbps Nitro V7 (4x V6), and 9th-Gen Graviton."
launches_json: |
  [
    {"id":"ergo","pillar":"Models","status":"GA · Bedrock","title":"Amazon Ergo Reasoning Model","metric":"400 tok/s · $1 / $3 per M tok","front":"Enterprise reasoning model built specifically for long-horizon business agents and software development workflows.","mechanism":"Runs natively at 400 tokens/sec on AWS Trainium3 infrastructure inside Amazon Bedrock with introductory $1 input / $3 output per million tokens.","solves":"Breaks the enterprise capability-vs-latency-vs-cost deadlock blocking multi-step agent loops.","rule":"Evaluate Amazon Ergo for multi-step coding/enterprise agents where $1/$3 unit economics and 400 tok/s throughput unlock production Viability."},
    {"id":"ergo-open","pillar":"Models","status":"Open Weights","title":"Amazon Ergo Open Weights","metric":"Hugging Face · vLLM · SGLang","front":"Trusted US-built open-weight model portable from managed Bedrock down to self-managed clusters.","mechanism":"Distributed with weights on Hugging Face, optimized inference containers for vLLM and SGLang, and turnkey deployment on Amazon SageMaker.","solves":"Eliminates lock-in for teams needing sovereign or on-hardware model hosting without sacrificing coding capability.","rule":"Package self-hosted Ergo containers with vLLM/SGLang on Trainium or EC2 GPU pools when data residency requires private weights."},
    {"id":"ergo-turbo","pillar":"Models","status":"Limited Preview","title":"Ergo Turbo on Trainium3 SR","metric":"2,200 tok/s (>5x Standard)","front":"Sub-second agentic decoding breakthrough pushing Ergo past interactive human reading speed.","mechanism":"Executes Ergo in a specialized hardware-co-designed runtime mode on Trainium3 SR hardware inside Amazon Bedrock.","solves":"Eliminates the decode latency bottleneck across interactive multi-turn and synchronous customer-facing agents.","rule":"Route latency-critical agent loops and real-time voice/UI coprocessors to Ergo Turbo once out of limited preview."},
    {"id":"bedrock-gw","pillar":"Agent Safety","status":"Platform Control","title":"Bedrock Gateway & Dollar Budgets","metric":"IAM · Okta · Entra + Pre-Request Caps","front":"Unified inference control plane attributing every token back to an authenticated identity and enforcing budget gates pre-flight.","mechanism":"Built into Bedrock and wired to IAM, Okta, or Entra; logs spend by principal + model and blocks over-budget calls before inference runs.","solves":"Fixes unpredictable agent inference spend—named in the keynote as a top blocker to enterprise production rollouts.","rule":"Enforce per-principal dollar budgets at Bedrock Gateway prior to dispatch rather than reacting to post-hoc billing alerts."},
    {"id":"iam-agents","pillar":"Agent Safety","status":"IAM Primitive","title":"AWS IAM for Agents","metric":"Ephemeral Runtime Agent Identity","front":"Stops autonomous agents from inheriting overly broad personal human credentials.","mechanism":"Issues verifiable runtime cryptographic identities scoped per agent session on top of existing IAM roles and permission policies.","solves":"Prevents over-privileged persistent credentials and makes every autonomous tool call attributable to a specific agent.","rule":"Ban shared human API tokens; require per-agent runtime IAM identities with narrow task session policies."},
    {"id":"green-light","pillar":"Agent Safety","status":"Reasoning Guardrail","title":"AWS Green Light","metric":"Delta Air Lines Proof","front":"Automated mathematical reasoning verifying business rules strictly outside the model prompt.","mechanism":"Validates rule sets for internal contradictions and enforces hard deterministic invariants outside the harness (e.g., Strands Box).","solves":"Closes the compliance gap between probabilistic LLM agents and hard regulatory/safety policies that must always hold.","rule":"Move non-negotiable business constraints out of system prompts and into AWS Green Light deterministic verification gates."},
    {"id":"aws-assurance","pillar":"Agent Safety","status":"Compliance Engine","title":"AWS Assurance","metric":"15+ Frameworks Mapped","front":"Replaces manual pre-audit screenshot hunts with continuous versioned posture evidence.","mechanism":"Continuously scans AWS accounts, inventories each agent's configuration and network reach, and compiles evidence across 15+ compliance frameworks.","solves":"Eliminates months of manual spreadsheet and screenshot compliance prep before external audits.","rule":"Connect agent deployment pipelines to AWS Assurance to auto-version agent reachability and posture evidence."},
    {"id":"cloudtrail-agents","pillar":"Agent Safety","status":"Audit Spine","title":"Agent Identity with CloudTrail","metric":"Full Auth Chain Traceability","front":"Connects every autonomous infrastructure mutation straight back to who authorized the agent.","mechanism":"Pairs Agent Identity telemetry directly with AWS CloudTrail logs showing authorizing human principal, session scope, and executed actions.","solves":"Satisfies forensic governance questions: who granted this agent permission and what did it touch?","rule":"Index CloudTrail agent-identity attribution streams for security incident forensics and change attribution."},
    {"id":"aws-continuum","pillar":"Agent Safety","status":"Named Reference","title":"AWS Continuum","metric":"Enterprise Security Agent","front":"Internal security automation agent named during the keynote's autonomous security portfolio overview.","mechanism":"Referenced alongside AWS's internal security agents; specific architectural implementation details are omitted in this keynote transcript.","solves":"Part of Amazon's broader push to automate continuous cloud security operations (details unstated in keynote).","rule":"Cross-reference Developer Keynote containment findings when evaluating AWS Continuum behavior bounds."},
    {"id":"aws-context","pillar":"Data & DuckDB","status":"GA · Free Store","title":"AWS Context (Generally Available)","metric":"Free Create & Store · +Snowflake/Databricks","front":"Enterprise semantic graph binding business terms to governed SQL, join keys, and metric truth.","mechanism":"Maps ambiguous domain terms (e.g. 'active customer') to canonical joins across AWS Glue, Snowflake, and Databricks; code repos coming early next year.","solves":"Prevents agents from hallucinating ad-hoc metric definitions or invalid table joins.","rule":"Ground all analytical and coding agents in AWS Context definitions rather than raw table schemas alone."},
    {"id":"context-proof","pillar":"Data & DuckDB","status":"Enterprise Proof","title":"AWS Context Accuracy Proof","metric":"+40% Internal · 54% -> 89% -> 97% BBVA","front":"Empirical evidence that semantic context lifts accuracy faster than model scaling alone.","mechanism":"Amazon agents improved accuracy +40% internally; BBVA loan-risk agents jumped from 54% on raw tables to 89% with Context and 97% after specialist feedback.","solves":"Overcomes production reliability ceilings where frontier LLMs fail on messy institutional jargon.","rule":"Expect +35 to +43 point reliability leaps when adding feedback-refined context graphs on top of existing enterprise models."},
    {"id":"athena-duckdb","pillar":"Data & DuckDB","status":"Engine Upgrade","title":"Amazon Athena Powered by DuckDB","metric":"2x TPC-DS · -50% Cost >=100GB","front":"Single-node vectorized columnar SQL directly inside serverless Amazon Athena.","mechanism":"Replaces cold distributed query startup penalties with modern DuckDB vectorized execution over S3 datasets.","solves":"Removes slow interactive query latency and high compute cost for bursty analytics and iterative agent SQL calls.","rule":"Route interactive agent exploratory SQL and >=100GB analytical queries through Athena's DuckDB engine."},
    {"id":"dist-duckdb","pillar":"Data & DuckDB","status":"Open Source","title":"Distributed DuckDB","metric":"1 SQL · Multi-Node Scale","front":"Scale a single open-source DuckDB query smoothly across a cluster of machines without changing SQL.","mechanism":"Extends DuckDB's identical engine, SQL dialect, and local install across distributed compute nodes as open source.","solves":"Eliminates re-engineering queries into a separate distributed engine when dataset size exceeds one machine.","rule":"Preserve identical DuckDB local-to-distributed SQL parity for growing analytical workloads."},
    {"id":"duckdb-suite","pillar":"Data & DuckDB","status":"Roadmap + Graviton","title":"DuckDB in EMR/Redshift + Glue Graviton + Redshift Serverless","metric":"Glue +30% Perf / -30% Cost","front":"Unified DuckDB analytics parity paired with faster Glue workers and near-instant Redshift provisioning.","mechanism":"Brings DuckDB to EMR and Redshift over the coming year, adds Graviton Glue workers (+30% perf, -30% cost), and instant-provision Redshift Serverless.","solves":"Unifies interactive SQL semantics across services while trimming ETL/warehouse idle and compute costs.","rule":"Migrate AWS Glue batch transforms to Graviton workers immediately for +30%/-30% baseline savings."},
    {"id":"trainium-roadmap","pillar":"Silicon","status":"Trainium3 GA · T4 2H27","title":"Trainium3 & Trainium4 Silicon Roadmap","metric":">2x tok/$ (T3) · 10x FP4 (T4 2H27)","front":"Custom inference and training accelerators engineered directly for token-per-dollar unit economics.","mechanism":"Trainium3 powers most Bedrock traffic today (>2x tok/$ vs GB300); Trainium4 targets 10x FP4 compute shipping in production UltraServers in 2H 2027.","solves":"Lowers sustained unit inference costs so production multi-agent workloads remain margin-positive.","rule":"Benchmark production Bedrock workloads on Trainium3 before locking long-term GPU reservations."},
    {"id":"vera-rubin","pillar":"Silicon","status":"GA Today","title":"P7 Vera Rubin EC2 UltraServers","metric":"2.5x Inference · ~2x Training vs GB300","front":"Highest-density GPU UltraServers available immediately on Amazon EC2.","mechanism":"Delivers 2.5x inference throughput and nearly 2x training throughput compared to GB300 UltraServers.","solves":"Breaks frontier training and high-concurrency GPU inference supply bottlenecks today.","rule":"Provision P7 Vera Rubin UltraServers when custom model fine-tuning or ultra-large GPU inference saturates cluster limits."},
    {"id":"nitro-v7","pillar":"Silicon","status":"Gen-7 Fabric","title":"AWS Nitro V7 Card","metric":"1.6 Tbps · 4x V6 · 10x ML Msg Rate","front":"Hardware-isolated hypervisor offload card architected for extreme distributed AI fabrics.","mechanism":"Scales network bandwidth to 1.6 Tbps (4x Nitro V6), adds 50% more PPS, and accelerates ML message passing 10x while maintaining hardware isolation.","solves":"Prevents east-west fabric saturation across distributed tensor-parallel inference and multi-agent clusters.","rule":"Select Nitro V7-backed instances for low-tail-latency RDMA/ML collective communication without sacrificing multi-tenant isolation."},
    {"id":"graviton-9","pillar":"Silicon","status":"9th-Gen Graviton","title":"9th-Gen Graviton C / I9G / Memory","metric":"600 Gbps Net · 3 TB Memory","front":"General compute, storage-optimized I9G, and 3 TB memory hosts pushing cloud price-performance.","mechanism":"C instances reach 600 Gbps (cloud-leading general bandwidth), I9G maximizes real-time storage price-perf, and Memory editions scale up to 3 TB.","solves":"Lifts throughput ceilings on context caching, vector indexing, and state-heavy agent microservices.","rule":"Standardize container fleets, Redis/in-memory stores, and IO-heavy microservices on 9th-Gen Graviton families."},
    {"id":"amazon-quick","pillar":"Workspace","status":"Live + 6 Mo Free QR","title":"Amazon Quick Native Docs, Sheets & Slides","metric":"Unified AI Workspace","front":"Turns Amazon Quick from chat Q&A into a collaborative document, spreadsheet, and deck creation workspace.","mechanism":"Natively authors and edits formatted documents, financial spreadsheets, and presentations inline (attendees unlocked 6 months free via QR).","solves":"Stops knowledge workers from copy-pasting AI snippets back and forth across disconnected office apps.","rule":"Consolidate team drafting and data-table synthesis inside governed Amazon Quick workspaces tied to Bedrock security."}
  ]
simulator_json: |
  {
    "title": "Interactive CEO Keynote Proof Explorer (100% Grounded Metrics)",
    "caption": "Switch lenses below to inspect empirical gains across Decode Speed, Context Accuracy, Silicon Economics & Analytics Cost.",
    "tabs": [
      {
        "id": "models",
        "label": "⚡ Ergo Speed & Cost",
        "headline": "Ergo Turbo hits 2,200 tok/s (>5x standard) while Ergo locks $1 / $3 M-token economics",
        "bars": [
          {"name": "Amazon Ergo (Standard · Trainium3)", "pct": 18, "value": "400 tok/s · $1 in / $3 out"},
          {"name": "Ergo Turbo (Trainium3 SR · Preview)", "pct": 100, "value": "2,200 tok/s (>5x decode speed)"}
        ],
        "takeaway": "Use standard Amazon Ergo ($1/$3) for background autonomous agents and reserve Ergo Turbo (2,200 tok/s) for ultra-low-latency synchronous workflows; deploy Open Weights on HF/vLLM/SGLang where private hosting is required."
      },
      {
        "id": "context",
        "label": "🧠 AWS Context Proof",
        "headline": "BBVA jumped +43 points (54% -> 97%) and internal Amazon agents rose +40% with AWS Context",
        "bars": [
          {"name": "BBVA Loan-Risk Agent (Raw Tables Only)", "pct": 54, "value": "54% accuracy"},
          {"name": "BBVA + AWS Context Semantic Graph", "pct": 89, "value": "89% accuracy (+35 pts)"},
          {"name": "BBVA + Specialist Feedback Loop", "pct": 97, "value": "97% accuracy (+43 pts total)"}
        ],
        "takeaway": "Creating and storing Context Graphs is free across supported AWS data stores (plus Snowflake & Databricks). Semantic grounding beats blind model swapping."
      },
      {
        "id": "silicon",
        "label": "🔬 Silicon & Fabric",
        "headline": "Trainium4 targets 10x FP4 as P7 Vera Rubin (2.5x inf) and Nitro V7 (1.6 Tbps) ship today",
        "bars": [
          {"name": "Trainium3 (Powering Bedrock Today)", "pct": 25, "value": ">2x tok/$ vs GB300"},
          {"name": "P7 Vera Rubin Ultra (Available Today)", "pct": 38, "value": "2.5x Inf · ~2x Train vs GB300"},
          {"name": "Nitro V7 Fabric Card (4x V6 Bandwidth)", "pct": 65, "value": "1.6 Tbps · 10x ML Msg Rate"},
          {"name": "Trainium4 UltraServers (2H 2027)", "pct": 100, "value": "10x FP4 Compute Roadmap"}
        ],
        "takeaway": "Pair Bedrock Gateway dollar caps + Trainium3 inference today, then leverage P7 Vera Rubin for extreme GPU clusters and Nitro V7 + Graviton 9th-Gen (600 Gbps / 3 TB) for stateful agent tiers."
      },
      {
        "id": "duckdb",
        "label": "🦆 DuckDB Analytics",
        "headline": "Athena on DuckDB runs 2x faster on TPC-DS while cutting >=100GB query cost in half",
        "bars": [
          {"name": "Glue on Graviton Workers", "pct": 60, "value": "+30% faster · -30% cost"},
          {"name": "Athena Powered by DuckDB (TPC-DS)", "pct": 85, "value": "Up to 2x query speed"},
          {"name": "Athena DuckDB (>=100GB Queries)", "pct": 100, "value": "Up to 50% cost cut + Open Distributed SQL"}
        ],
        "takeaway": "Agents run far more iterative exploratory queries than human analysts; DuckDB's in-process speed plus open Distributed DuckDB eliminates second-dialect rewrites across Athena, EMR, and Redshift."
      }
    ]
  }
linkedin_post: |
  19 flagship launches from Matt Garman's AWS re:Invent 2026 CEO Keynote—organized into one clean engineering blueprint:

  🧠 Models: Amazon Ergo (400 tok/s, $1/$3 M tokens + Hugging Face Open Weights) & Ergo Turbo (2,200 tok/s >5x on Trainium3 SR).
  🛡️ Non-LLM Agent Control: Bedrock Gateway upfront dollar budgets, Ephemeral Runtime IAM for Agents + CloudTrail, AWS Green Light deterministic reasoning (Delta Air Lines), and AWS Assurance (15+ frameworks).
  ⚡ Semantic & Open Data: AWS Context GA (free create/store -> BBVA 54% to 89% to 97%) + Athena powered by DuckDB (2x TPC-DS, -50% >=100GB cost) + open Distributed DuckDB.
  🔬 Silicon Ceiling: Trainium3 (>2x tok/$) -> Trainium4 (10x FP4, 2H 2027), P7 Vera Rubin Ultra (2.5x inf), 1.6 Tbps Nitro V7, and 9th-Gen Graviton (600 Gbps / 3 TB).

  Explore the interactive 19-card Holo Launch Matrix & benchmark comparator:
  https://vadde.github.io/re-Invent/#announce-2026-ceo-keynote-matt-garman

  #AWSreInvent #AWS #AgenticAI #AmazonErgo #CloudArchitecture #Trainium
x_post: |
  AWS re:Invent 2026 CEO Keynote (Matt Garman) distilled into 19 interactive launch cards:
  • Ergo Turbo: 2,200 tok/s (>5x) + Open Weights
  • Non-LLM Guardrails: Bedrock Budgets, Agent IAM + CloudTrail, Green Light
  • Data: AWS Context GA (BBVA 54%->97%), Athena DuckDB (2x / -50%)
  • Silicon: Trainium4 10x FP4, P7 Vera Rubin, 1.6 Tbps Nitro V7

  Interactive deck + Agent Context Pack:
  https://vadde.github.io/re-Invent/#announce-2026-ceo-keynote-matt-garman
agent_context: |
  TRIGGER: Architecting enterprise AWS agent platforms using 2026 AWS re:Invent CEO Keynote primitives (models, governance, semantic context, analytics, silicon).
  INVARIANTS:
    1. Enforce pre-request dollar budgets at Amazon Bedrock Gateway (tied to IAM/Okta/Entra) before inference runs.
    2. Never run production agents on personal human credentials; assign runtime AWS IAM Agent Identities audited in CloudTrail.
    3. Place immutable compliance/safety policies inside AWS Green Light deterministic reasoning gates strictly outside the agent harness.
    4. Ground enterprise data agents in AWS Context GA (shared across Glue, Snowflake, Databricks) rather than querying raw unlabeled schemas (BBVA +35 to +43 pt precision gain).
    5. Use Athena powered by DuckDB (up to 2x TPC-DS, -50% cost >=100GB) for agentic SQL loops and Trainium3 (>2x tok/$) or Ergo ($1/$3, 400 tok/s) for sustainable inference unit economics.
  HARD_ANTI_PATTERNS:
    - Relying only on system prompts for mandatory safety rules without Green Light / external policy checks.
    - Budgeting multi-agent workloads without Bedrock Gateway per-principal budget attribution.
    - Querying unlabeled enterprise data tables without an active semantic Context Graph.
---

# Inside the 5-Layer Agentic Cloud Architecture

Rather than shipping isolated AI point features, the CEO Keynote wired **five tightly coupled infrastructure layers**:

```mermaid
flowchart LR
    SIL["🔬 Silicon & Fabric<br/>Trainium3/4 · P7 Rubin · Nitro V7 1.6T"] --> DATA["🧠 Data & Semantic Truth<br/>AWS Context GA · Athena DuckDB"]
    DATA --> MOD["⚡ Frontier Reasoning<br/>Ergo 400 · Turbo 2,200 tok/s"]
    MOD --> GOV["🛡️ Deterministic Control Plane<br/>Bedrock Budgets · IAM · Green Light · CloudTrail"]
    GOV --> WORK["💼 Workspace & Audit<br/>Amazon Quick · AWS Assurance (15+ Frameworks)"]
```

> **Layman Analogy:** Putting a brilliant new reasoning model (`Amazon Ergo`) onto raw fragmented tables with personal admin logins is like giving a Formula-1 race driver (`2,200 tok/s`) a blindfolded map (`54%` accuracy), an unlimited corporate credit card (`no Gateway caps`), and rubber brakes (`prompt-only safety`). Matt Garman's 19 launches build the entire track: **AWS Context** paints crisp lane lines (`97%` accuracy), **Bedrock Gateway** caps fuel spend upfront, **IAM + CloudTrail** stamps every driver lap, and **Green Light** installs concrete guardrails outside the car.
