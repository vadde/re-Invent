"""
Title: Enterprise AI Cost-Lever Stacking, Unit Economics & Quarterly Matrix Gate (Python 3.12+)
Level: L300
Services: Amazon Bedrock (Intelligent Prompt Routing, Prompt Caching, Batch Inference), FinOps Chargeback Telemetry
Summary: Executable model implementing Lindsey Drake & Chris Hennesey's AI Value framework: proves 1.00x -> 0.48x -> 0.36x -> 0.27x stacked inference compression, validates transaction-level unit economics with P&L labor reallocation and counterbalancing quality metrics, replaces flat caps with Cape-Cod role-tiered guardrails, and evaluates Quarterly Investment Matrix Stop/Continue/Double-Down decisions.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum


class ConsumptionStage(StrEnum):
    AI_FOR_ME = "AI for Me ($/seat + meter · individual)"
    AI_FOR_TEAM = "AI for Team (workflow consumption · variable)"
    AI_FOR_ORG = "AI for Org (consumption x business volume · production)"


class MatrixDecision(StrEnum):
    DOUBLE_DOWN = "DOUBLE_DOWN — Attributable ROI Proven Inside Window · Scale Wedge"
    CONTINUE = "CONTINUE — On Track Within Time-Box · Keep Measuring"
    STOP = "STOP — Halt Bet & Reallocate Team/Budget"


@dataclass(frozen=True, slots=True)
class CostStackProfile:
    """Bottom-up cost-lever stacking model matching Slide 12 methodology."""

    routine_workload_share: float = 0.70          # Routed to smaller model vs frontier
    frontier_to_light_price_ratio: float = 4.0    # e.g., Opus = 4x Haiku
    effective_cached_cost_share: float = 0.28     # Share of prompt cost hitting 0.1x cache
    cache_hit_price_multiplier: float = 0.10      # 90% discount on cached input tokens
    off_path_batch_share: float = 0.50            # Non-urgent batchable volume
    batch_price_multiplier: float = 0.50          # ~50% batch discount


@dataclass(frozen=True, slots=True)
class UnitEconomicsProposal:
    initiative_name: str
    stage: ConsumptionStage
    baseline_captured: bool
    baseline_cycle_days: float
    projected_cycle_days: float
    ai_cost_per_outcome_usd: float
    monthly_outcomes: int
    counterbalancing_metric_name: str
    quality_delta_pct: float                      # e.g., FTR / CSAT change (>= 0 expected)
    reallocated_labor_savings_monthly_usd: float  # Actual budget/headcount freed vs paper time


@dataclass(frozen=True, slots=True)
class GuardrailTelemetry:
    role_tier: str
    monthly_spend_usd: float
    role_tier_budget_usd: float
    agent_steps: int
    max_agent_steps: int = 12


@dataclass(frozen=True, slots=True)
class PortfolioCandidate:
    project_name: str
    baseline_captured: bool
    data_ready: bool
    process_mature: bool
    tech_ready: bool
    metric_moved: bool
    value_attributable: bool
    inside_timebox: bool


def compute_stacked_cost_multiplier(profile: CostStackProfile) -> dict[str, float]:
    """
    Calculate progressive spend multipliers starting from 1.00x all-frontier baseline.
    Default Slide 12 inputs yield: 1.00x -> ~0.48x (model) -> ~0.36x (+cache) -> ~0.27x (+batch).
    """
    frontier_share = 1.0 - profile.routine_workload_share
    light_multiplier = 1.0 / profile.frontier_to_light_price_ratio
    after_model_choice = frontier_share * 1.0 + profile.routine_workload_share * light_multiplier

    cache_factor = (
        (1.0 - profile.effective_cached_cost_share)
        + profile.effective_cached_cost_share * profile.cache_hit_price_multiplier
    )
    after_caching = after_model_choice * cache_factor

    batch_factor = (
        (1.0 - profile.off_path_batch_share)
        + profile.off_path_batch_share * profile.batch_price_multiplier
    )
    after_batching = after_caching * batch_factor

    return {
        "frontier_baseline": 1.00,
        "after_model_choice": round(after_model_choice, 2),
        "after_prompt_caching": round(after_caching, 2),
        "after_batch_inference": round(after_batching, 2),
    }


def evaluate_unit_economics(proposal: UnitEconomicsProposal) -> tuple[bool, str, float]:
    """
    Enforce pre-pilot baselines, counterbalancing quality metrics, and P&L reallocation truth:
    'You're getting more productive. But if my income statement doesn't change, cost doesn't come down.'
    """
    if not proposal.baseline_captured:
        return False, "BLOCK_MISSING_BASELINE", 0.0

    if not proposal.counterbalancing_metric_name.strip() or proposal.quality_delta_pct < 0.0:
        return False, "BLOCK_QUALITY_REGRESSION_OR_UNPAIRED_KPI", 0.0

    monthly_ai_spend = proposal.ai_cost_per_outcome_usd * proposal.monthly_outcomes
    net_monthly_pnl_usd = proposal.reallocated_labor_savings_monthly_usd - monthly_ai_spend

    if net_monthly_pnl_usd <= 0.0:
        return False, "WARN_PHANTOM_SAVINGS_NO_PNL_REALLOCATION", round(net_monthly_pnl_usd, 2)

    return True, "PROVEN_NET_POSITIVE_PNL", round(net_monthly_pnl_usd, 2)


def check_role_tiered_guardrail(telemetry: GuardrailTelemetry) -> tuple[bool, str]:
    """
    Cape Cod Lifeguard Rule: Replace flat freeze-outs with role-tiered spend alerts and loop bounds.
    """
    if telemetry.agent_steps > telemetry.max_agent_steps:
        return False, f"CAP_LOOP_STEPS_EXCEEDED ({telemetry.agent_steps} > {telemetry.max_agent_steps})"
    if telemetry.monthly_spend_usd > telemetry.role_tier_budget_usd:
        return False, f"ALERT_SPOTTER_ROLE_BUDGET_EXCEEDED ({telemetry.role_tier})"
    return True, "WITHIN_LIFEGUARD_GUARDRAILS"


def review_portfolio_investment(candidate: PortfolioCandidate) -> tuple[MatrixDecision, str]:
    """
    Quarterly Investment Matrix Review router enforcing Continue / Double Down / Stop rules.
    Root stop causes verified from session: Data Readiness, Process Maturity, Technology Readiness.
    """
    missing_prereqs = [
        label
        for label, ok in (
            ("data readiness", candidate.data_ready),
            ("process maturity", candidate.process_mature),
            ("technology readiness", candidate.tech_ready),
        )
        if not ok
    ]
    if missing_prereqs:
        return MatrixDecision.STOP, f"Stop trigger: missing {', '.join(missing_prereqs)}."

    if not candidate.baseline_captured or (not candidate.metric_moved and not candidate.inside_timebox):
        return MatrixDecision.STOP, "Stop trigger: metric did not move within time-box or baseline absent."

    if candidate.metric_moved and candidate.value_attributable:
        return MatrixDecision.DOUBLE_DOWN, "Proven wedge with clear attribution—expand scope."

    if candidate.inside_timebox:
        return MatrixDecision.CONTINUE, "In-window tracking active—hold time-box until attribution confirms."

    return MatrixDecision.STOP, "Value unattributable past time-box—free resources and reinvest."


if __name__ == "__main__":
    # 1. Verify exact Slide 12 stacked cost progression: 1.00x -> 0.48x -> 0.36x -> 0.27x
    stacked = compute_stacked_cost_multiplier(CostStackProfile())
    assert stacked == {
        "frontier_baseline": 1.00,
        "after_model_choice": 0.48,
        "after_prompt_caching": 0.36,
        "after_batch_inference": 0.27,
    }, f"Unexpected cost stack: {stacked}"

    # 2. Verify Mortgage Review unit economics ($0.10/tx, 10d->4d) & P&L reallocation requirement
    unbacked_pilot = UnitEconomicsProposal(
        initiative_name="Shiny Pilot Without P&L Shift",
        stage=ConsumptionStage.AI_FOR_ORG,
        baseline_captured=True,
        baseline_cycle_days=5.0,
        projected_cycle_days=3.0,
        ai_cost_per_outcome_usd=0.25,
        monthly_outcomes=10_000,
        counterbalancing_metric_name="CSAT",
        quality_delta_pct=2.0,
        reallocated_labor_savings_monthly_usd=1_500.0,  # < $2,500 spend -> net negative P&L!
    )
    ok_u, code_u, pnl_u = evaluate_unit_economics(unbacked_pilot)
    assert not ok_u and code_u == "WARN_PHANTOM_SAVINGS_NO_PNL_REALLOCATION" and pnl_u < 0

    mortgage_case = UnitEconomicsProposal(
        initiative_name="Mortgage Application Review",
        stage=ConsumptionStage.AI_FOR_ORG,
        baseline_captured=True,
        baseline_cycle_days=10.0,
        projected_cycle_days=4.0,
        ai_cost_per_outcome_usd=0.10,
        monthly_outcomes=50_000,      # $5,000 AI cost vs reallocated underwriter capacity
        counterbalancing_metric_name="Auto-Validation & Underwriter Accuracy",
        quality_delta_pct=4.5,
        reallocated_labor_savings_monthly_usd=42_000.0,
    )
    ok_m, code_m, pnl_m = evaluate_unit_economics(mortgage_case)
    assert ok_m and code_m == "PROVEN_NET_POSITIVE_PNL" and pnl_m == 37_000.0

    # 3. Verify Cape Cod lifeguard loop cap & role-tiered budget guardrails
    assert check_role_tiered_guardrail(GuardrailTelemetry("PowerAnalyst", 450.0, 1200.0, agent_steps=6)) == (True, "WITHIN_LIFEGUARD_GUARDRAILS")
    assert check_role_tiered_guardrail(GuardrailTelemetry("PowerAnalyst", 450.0, 1200.0, 19))[0] is False
    assert check_role_tiered_guardrail(GuardrailTelemetry("StandardSeat", 120.0, 80.0, 4))[0] is False

    # 4. Verify Quarterly Investment Matrix decisions (Double Down, Continue, Stop on Data/Process/Tech)
    work_center = PortfolioCandidate("FinOps Work Center", True, True, True, True, True, True, True)
    early_pilot = PortfolioCandidate("Anomaly Pre-Close Pilot", True, True, True, True, False, False, True)
    stalled_bet = PortfolioCandidate("Ad-Hoc Approvals Flow", True, False, False, True, False, False, True)

    assert review_portfolio_investment(work_center)[0] == MatrixDecision.DOUBLE_DOWN
    assert review_portfolio_investment(early_pilot)[0] == MatrixDecision.CONTINUE
    assert review_portfolio_investment(stalled_bet)[0] == MatrixDecision.STOP

    print("All AI Cost-Stacking (1.00x->0.27x), P&L Unit Economics, Guardrail, and Matrix checks passed cleanly!")
