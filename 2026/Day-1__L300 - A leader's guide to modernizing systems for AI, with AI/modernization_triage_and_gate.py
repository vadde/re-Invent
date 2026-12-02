"""
Title: Enterprise AI Modernization Triage, Agent Screener & Parallel-Run Scale Gate (Python 3.12+)
Level: L300
Services: AWS Transform (ARA & MODA), Amazon Bedrock AgentCore, MCP Domain Gateway
Summary: Deterministic classifier and readiness gate operationalizing SNR315 ("A leader's guide to modernizing systems for AI, with AI"): maps workloads into Triage Zones A-D, applies the 2-filter Agent Storming screener, blocks HIGH-risk ARA capabilities unless gated by reversibility rules, and verifies all 7 pre-scale parallel-run owners.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum


class TriageZone(StrEnum):
    ZONE_A_ACCELERATE = "Zone A · Accelerate (AI Speeds the Build)"
    ZONE_B_RECURSIVE_UNLOCK = "Zone B · Recursive Unlock (AI Reads First, Then Modernizes)"
    ZONE_C_WRAP_AND_EXTEND = "Zone C · Wrap and Extend (Wrap API, Leave Core)"
    ZONE_D_DOCUMENT_AND_CONTAIN = "Zone D · Document and Contain (Reverse-Engineer Spec & Park)"


class CandidateDecision(StrEnum):
    AUTOMATE_RULE = "Deterministic Rule Engine (Do Not Burn Agent Tokens)"
    DATA_PLATFORM_FIRST = "Pause Agent — Build Governed Data Platform First"
    AGENT_AFTER_DATA_WORK = "High Judgment — Sequence Agent After Data Formatting"
    AGENT_NOW = "Strong Agent Candidate (Judgment + Ready Data)"


class RiskLevel(StrEnum):
    LOW = "low"
    HIGH = "high"


class AutonomyTier(StrEnum):
    GO_FAST = "Go Fast (Low Risk · Reversible & Verifiable)"
    GO_CAREFULLY = "Go Carefully (Policy-Capped · Human Escalation)"
    GO_WITH_GUARDRAILS = "Go With Guardrails (Advisory Flagging Only)"
    DO_NOT_AUTOMATE = "Do Not Automate (High Cost of Error · Unverifiable)"


@dataclass(frozen=True, slots=True)
class WorkloadProfile:
    name: str
    high_business_pressure: bool
    code_well_understood: bool
    retire_unused: bool = False


@dataclass(frozen=True, slots=True)
class ProcessStep:
    step_name: str
    needs_judgment: bool       # False => deterministic "if A do B then C" business rule
    data_ready: bool           # Governed, secure, digital (not "on a piece of paper")
    easy_to_undo: bool
    easy_to_verify: bool
    ara_write_risk: RiskLevel = RiskLevel.LOW


@dataclass(frozen=True, slots=True)
class SixFoundationsStatus:
    api_first: bool
    observability: bool
    identity_and_trust: bool
    discoverability: bool
    externalized_rules: bool
    governance_and_policy: bool

    def missing_foundations(self) -> tuple[str, ...]:
        checks = {
            "API-first interfaces": self.api_first,
            "Observability": self.observability,
            "Identity & trust": self.identity_and_trust,
            "Discoverability": self.discoverability,
            "Externalized business rules": self.externalized_rules,
            "Governance & policy": self.governance_and_policy,
        }
        return tuple(label for label, ok in checks.items() if not ok)


@dataclass(frozen=True, slots=True)
class ParallelRunSignOff:
    system_of_record_owner: str
    batch_night_close_verifier: str
    feed_reconciliation_signer: str
    iam_integrity_verifier: str
    day_one_pager_owner: str
    rollback_trigger_defined: bool
    cutover_completion_lead: str


@dataclass(frozen=True, slots=True)
class GateOutcome:
    approved: bool
    code: str
    detail: str


def classify_triage_zone(workload: WorkloadProfile) -> str:
    """SORT • TRIAGE: Map workload onto Zones A-D before touching transformation code."""
    if workload.retire_unused:
        return "Retire First · Decommission Unused System Before Modernizing"
    if workload.high_business_pressure and workload.code_well_understood:
        return TriageZone.ZONE_A_ACCELERATE
    if workload.high_business_pressure and not workload.code_well_understood:
        return TriageZone.ZONE_B_RECURSIVE_UNLOCK
    if not workload.high_business_pressure and workload.code_well_understood:
        return TriageZone.ZONE_C_WRAP_AND_EXTEND
    return TriageZone.ZONE_D_DOCUMENT_AND_CONTAIN


def screen_agent_candidate(step: ProcessStep) -> CandidateDecision:
    """SORT • AGENT OR AUTOMATION: Separate judgment + data readiness before building agents."""
    if not step.needs_judgment:
        if step.data_ready:
            return CandidateDecision.AUTOMATE_RULE
        return CandidateDecision.DATA_PLATFORM_FIRST
    if step.data_ready:
        return CandidateDecision.AGENT_NOW
    return CandidateDecision.AGENT_AFTER_DATA_WORK


def route_autonomy_tier(step: ProcessStep, max_ara_risk: RiskLevel) -> AutonomyTier:
    """
    SORT • LESSON 2 & ARA: Autonomy is governed by Reversibility x Verifiability,
    and per AWS Transform ARA ("One High blocks the agent"), any HIGH-risk write cap blocks free flight.
    """
    if not step.easy_to_undo and not step.easy_to_verify:
        return AutonomyTier.DO_NOT_AUTOMATE
    if max_ara_risk == RiskLevel.HIGH and not step.easy_to_undo:
        return AutonomyTier.GO_CAREFULLY
    if step.easy_to_undo and step.easy_to_verify:
        return AutonomyTier.GO_FAST
    if not step.easy_to_undo and step.easy_to_verify:
        return AutonomyTier.GO_CAREFULLY
    return AutonomyTier.GO_WITH_GUARDRAILS


def evaluate_scale_readiness(
    foundations: SixFoundationsStatus,
    signoff: ParallelRunSignOff,
    *,
    ara_findings: tuple[RiskLevel, ...],
    mapped_context_slices: bool,
) -> GateOutcome:
    """
    UNLOCK • PRODUCTION GATE: Enforce 6 agent foundations, mapped architectural context (30% -> 85%),
    ARA high-risk blocking, and all 7 pre-scale governance questions before switchover.
    """
    if not mapped_context_slices:
        return GateOutcome(
            False,
            "BLOCK_MISSING_CONTEXT_MAP",
            "Map application dependencies, data paths, and Org/Team/Individual steering docs first (avoid ~30% blind accuracy).",
        )

    missing = foundations.missing_foundations()
    if missing:
        return GateOutcome(
            False,
            "BLOCK_INCOMPLETE_FOUNDATIONS",
            f"All 6 production foundations required before scale; missing: {', '.join(missing)}.",
        )

    if RiskLevel.HIGH in ara_findings:
        return GateOutcome(
            False,
            "BLOCK_ARA_HIGH_RISK",
            "ARA invariant triggered ('One High blocks the agent'): enforce external policy bounds or read-only scoping.",
        )

    named_owners = {
        "Data record owner": signoff.system_of_record_owner,
        "Batch night-close verifier": signoff.batch_night_close_verifier,
        "Interface/report reconciliation signer": signoff.feed_reconciliation_signer,
        "IAM change verifier": signoff.iam_integrity_verifier,
        "Day-one pager owner": signoff.day_one_pager_owner,
        "Last-cutover retention lead": signoff.cutover_completion_lead,
    }
    vacant = [role for role, person in named_owners.items() if not person.strip()]
    if vacant or not signoff.rollback_trigger_defined:
        gaps = vacant + ([] if signoff.rollback_trigger_defined else ["Explicit rollback trigger & horizon"])
        return GateOutcome(
            False,
            "BLOCK_PRE_SCALE_GOVERNANCE",
            f"Unanswered Seven Questions Before You Scale: {', '.join(gaps)}.",
        )

    return GateOutcome(
        True,
        "READY_FOR_PARALLEL_SCALE",
        "Verified 6/6 foundations, mapped context architecture, zero unmitigated ARA High risks, and all 7 scale owners signed off.",
    )


if __name__ == "__main__":
    # 1. Verify Triage Zones A-D + Unused Retirement
    assert classify_triage_zone(WorkloadProfile("DC Exit Java App", True, True)) == TriageZone.ZONE_A_ACCELERATE
    assert classify_triage_zone(WorkloadProfile("40-Year Mainframe Tax", True, False)) == TriageZone.ZONE_B_RECURSIVE_UNLOCK
    assert classify_triage_zone(WorkloadProfile("Stable Internal Ledger", False, True)) == TriageZone.ZONE_C_WRAP_AND_EXTEND
    assert classify_triage_zone(WorkloadProfile("Opaque Low-Priority Utility", False, False)) == TriageZone.ZONE_D_DOCUMENT_AND_CONTAIN
    assert classify_triage_zone(WorkloadProfile("Dead Batch Report", False, False, retire_unused=True)).startswith("Retire First")

    # 2. Verify Cyber Monday 10-Day -> 1-Day Agent Storming Steps
    eligible = ProcessStep("Is it eligible?", needs_judgment=False, data_ready=True, easy_to_undo=True, easy_to_verify=True)
    restock = ProcessStep("Which store restocks it?", needs_judgment=True, data_ready=False, easy_to_undo=True, easy_to_verify=True)
    paper_rule = ProcessStep("Legacy store tally", needs_judgment=False, data_ready=False, easy_to_undo=True, easy_to_verify=True)
    refund_credit = ProcessStep("Refund, exchange, or credit?", needs_judgment=True, data_ready=True, easy_to_undo=False, easy_to_verify=True, ara_write_risk=RiskLevel.HIGH)
    block_fraud = ProcessStep("Block customer for fraud", needs_judgment=True, data_ready=True, easy_to_undo=False, easy_to_verify=False, ara_write_risk=RiskLevel.HIGH)

    assert screen_agent_candidate(eligible) == CandidateDecision.AUTOMATE_RULE
    assert screen_agent_candidate(paper_rule) == CandidateDecision.DATA_PLATFORM_FIRST
    assert screen_agent_candidate(restock) == CandidateDecision.AGENT_AFTER_DATA_WORK
    assert screen_agent_candidate(refund_credit) == CandidateDecision.AGENT_NOW

    # 3. Verify Reversibility x Verifiability Autonomy Routing
    assert route_autonomy_tier(eligible, RiskLevel.LOW) == AutonomyTier.GO_FAST
    assert route_autonomy_tier(refund_credit, RiskLevel.HIGH) == AutonomyTier.GO_CAREFULLY
    assert route_autonomy_tier(block_fraud, RiskLevel.HIGH) == AutonomyTier.DO_NOT_AUTOMATE

    # 4. Verify Pre-Scale Governance & ARA High-Risk Blocking
    complete_foundations = SixFoundationsStatus(True, True, True, True, True, True)
    partial_foundations = SixFoundationsStatus(True, True, True, True, False, False)
    complete_signoff = ParallelRunSignOff(
        system_of_record_owner="Platform Ledger Owner",
        batch_night_close_verifier="Batch SRE Lead",
        feed_reconciliation_signer="Finance Ops Controller",
        iam_integrity_verifier="IAM Principal SecOps",
        day_one_pager_owner="40-Person Domain On-Call",
        rollback_trigger_defined=True,
        cutover_completion_lead="Modernization VP Sponsor",
    )

    assert evaluate_scale_readiness(complete_foundations, complete_signoff, ara_findings=(RiskLevel.LOW,), mapped_context_slices=False).code == "BLOCK_MISSING_CONTEXT_MAP"
    assert evaluate_scale_readiness(partial_foundations, complete_signoff, ara_findings=(RiskLevel.LOW,), mapped_context_slices=True).code == "BLOCK_INCOMPLETE_FOUNDATIONS"
    assert evaluate_scale_readiness(complete_foundations, complete_signoff, ara_findings=(RiskLevel.LOW, RiskLevel.HIGH), mapped_context_slices=True).code == "BLOCK_ARA_HIGH_RISK"

    passed = evaluate_scale_readiness(
        complete_foundations,
        complete_signoff,
        ara_findings=(RiskLevel.LOW, RiskLevel.LOW),
        mapped_context_slices=True,
    )
    assert passed.approved and passed.code == "READY_FOR_PARALLEL_SCALE"
    print("All Triage Zones A-D, Agent Storming Filter, ARA Risk Block, and 7-Question Parallel-Run checks passed cleanly!")
