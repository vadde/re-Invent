# 02. AWS Well-Architected & Session Level Taxonomy

> **Extraction Lens:** Every AWS re:Invent talk is distilled through two orthogonal lenses: **Session Depth (`L000`–`L400`)** and the **6 AWS Well-Architected Pillars**.

---

## 1. Session Depth & Expected Artifacts

| Level | Classification | Architectural Depth | Primary Output in Portal |
|---|---|---|---|
| `L000` / `L100` | Keynote / Foundations | Strategic launches, roadmap shifts, mental models | Executive summary & launch catalog table |
| `L200` | Intermediate | Service mechanics, API capabilities, integration fit | Reference topology & comparison matrix |
| `L300` | Advanced | Multi-service design, IAM boundaries, failure modes | Mermaid sequence/control-plane diagrams + code |
| `L400` | Deep Internals | Kernel/Nitro internals, p99 tail math, protocol traces | KaTeX analytical bounds & deep-dive accordions |

---

## 2. Control Plane vs Data Plane Security Boundary

```memory
┌─────────────────────────────────────────────────────────────────────────┐
│ CONTROL PLANE (Identity, Cedar/IAM Policy, Guardrails, Audit Ledger)    │
│   ├── Enforces least privilege BEFORE tool invocation                   │
│   └── Signs short-lived scoped credentials (STS / OAuth Token Vault)    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Scoped Capability Token (TTL ≤ 5m)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ DATA / EXECUTION PLANE (Micro-VM Sandbox, Bedrock, Lakehouse, VPC)      │
│   ├── Executes inside isolated Firecracker / AgentCore runtime          │
│   └── Emits immutable OpenTelemetry traces & token cost telemetry       │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Execution Telemetry Trace Standard

```trace
Step 1: [Ingress]       Verify caller OIDC/IAM identity & tenant context
Step 2: [Policy Gate]   Evaluate Cedar/IAM authorization outside LLM prompt
Step 3: [Sandbox Run]   Execute tool call inside ephemeral micro-VM boundary
Step 4: [Audit Sink]    Emit trace span + token/latency metrics to CloudWatch
```

---

## 4. Well-Architected Trade-Off Review Template

```blueprint
1. OPERATIONAL EXCELLENCE -> What telemetry, runbooks, and rollback gates exist?
2. SECURITY               -> Where is the trust boundary & credential TTL?
3. RELIABILITY            -> What happens on dependency timeout, throttle, or AZ loss?
4. PERFORMANCE EFFICIENCY -> What is the p50/p99 latency budget & concurrency ceiling?
5. COST OPTIMIZATION      -> What drives unit cost ($ / 1k requests or tokens)?
6. SUSTAINABILITY         -> Can right-sized silicon (Graviton/Trainium) reduce footprint?
```

<details>
<summary>📐 View Well-Architected Session Scoring Matrix</summary>

```matrix
┌─────────────────────────┬──────────────────────────────┬───────────────────────────┐
│ Pillar                  │ Primary Question             │ Minimum Evidence Required │
├─────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Security                │ Who can invoke what tool?    │ Trust boundary diagram    │
│ Reliability             │ How does blast radius stop?  │ Retry / circuit / DLQ     │
│ Performance & Cost      │ What scales vs bottlenecks?  │ Unit cost & latency math  │
└─────────────────────────┴──────────────────────────────┴───────────────────────────┘
```

</details>
