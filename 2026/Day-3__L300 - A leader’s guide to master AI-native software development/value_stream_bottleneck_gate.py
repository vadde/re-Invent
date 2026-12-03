"""
Title: AI-Native Value-Stream Bottleneck, Hypothesis Bet & Blast-Radius Gate (Python 3.12+)
Level: L300
Services: Agentic PR Review, Feature Flags, Canary Releases, Shadow Traffic, Flow Telemetry
Summary: Executable model grounding Matthias Patzak & Laura Tacho's SNR307 framework: simulates why 25.5x coding throughput yields only ~1.3x releases when upstream planning consumes 91% of cycle time and +72% larger PRs saturate review (+441% latency), enforces Barry O'Reilly hypothesis prioritization by Impact x Probability of Success, translates Engineering Manager vs CTO/Board scorecards cleanly, and blocks unreviewed or un-isolated production promotions.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum


class OrganizationalPhase(StrEnum):
    PRE_AI = "Pre-AI Baseline (Sideways ROI, Controlled Cost)"
    AI_ADOPTION = "AI Adoption Trap (25.5x Code / 1.3x Releases / Flat ROI)"
    AI_NATIVE = "AI-Native Operating Model (Daily Deploys + Value Steering)"


class AudienceScope(StrEnum):
    ENGINEERING_MANAGER = "Engineering Manager (Tactical Development Efficiency)"
    BOARD_EXECUTIVE = "CTO / CPO / CFO Triangle (Business Impact)"


@dataclass(frozen=True, slots=True)
class ValueStreamProfile:
    """
    Captures end-to-end delivery time split & AI code magnification.
    Baseline defaults model the 158-leader study (9% building vs 91% coordination)
    paired with 25.5x raw coding velocity and +72% PR size saturation.
    """

    name: str
    phase: OrganizationalPhase
    build_time_share: float                 # Fraction of cycle time spent building code (0.09 baseline)
    upstream_coordination_share: float      # Planning, approvals, handoffs (0.91 baseline)
    coding_speedup_factor: float            # e.g., 25.5x local developer throughput
    review_throughput_factor: float         # Effective review & release pipeline multiplier
    pr_size_multiplier: float               # 1.72 reflects +72% avg PR size growth


@dataclass(frozen=True, slots=True)
class HypothesisBet:
    """Barry O'Reilly Hypothesis contract ranked by Impact x Probability when effort collapses."""

    title: str
    feature_change: str
    expected_outcome: str
    measurable_signal: str
    impact_score: float                     # 1.0 - 10.0 business value leverage
    probability_of_success: float           # 0.0 - 1.0 validated customer likelihood
    stale_years: int = 0                    # >2 yrs w/ zero recent signal triggers backlog retirement


@dataclass(frozen=True, slots=True)
class ProductionChangeGate:
    """Deterministic delivery controls keeping high-velocity pipelines from +50% incident surges."""

    change_id: str
    review_completed: bool
    reviewer_kind: str                      # "human" or "verified_agentic"
    has_feature_flag: bool
    canary_enabled: bool
    shadow_traffic_verified: bool
    pr_files_edited: int


@dataclass(frozen=True, slots=True)
class CollectiveMetrics:
    throughput_features_per_week: float
    lead_time_days: float
    defects_rework_rate: float
    innovation_experiments_per_qtr: int
    developer_experience_score: float
    ai_infra_cost_usd: float
    conversion_uplift_pct: float


def simulate_value_stream_throughput(profile: ValueStreamProfile) -> dict[str, float]:
    """
    Amdahl's-style organizational bound showing why speeding up coding 25.5x barely moves releases
    unless upstream 91% planning overhead and downstream PR review queues transform together.
    """
    assert 0.0 < profile.build_time_share < 1.0
    total_share = profile.build_time_share + profile.upstream_coordination_share
    assert abs(total_share - 1.0) < 1e-6, "Build + upstream coordination shares must sum to 1.0"

    effective_build_share = profile.build_time_share / profile.coding_speedup_factor
    raw_amdahl_gain = 1.0 / (profile.upstream_coordination_share + effective_build_share)

    # Larger PR batches (+72%) penalize downstream merge clearance if review capacity stays fixed.
    congestion_penalty = max(1.0, profile.pr_size_multiplier / profile.review_throughput_factor)
    net_release_multiplier = max(1.0, raw_amdahl_gain / congestion_penalty)

    return {
        "amdahl_upper_bound_x": round(raw_amdahl_gain, 2),
        "downstream_congestion_ratio": round(congestion_penalty, 2),
        "net_release_multiplier_x": round(net_release_multiplier, 2),
    }


def score_hypothesis_priority(bet: HypothesisBet) -> dict[str, object]:
    """
    Post-AI prioritization drops effort estimation in favor of Expected Value (Impact x Probability)
    while requiring measurable customer signals and retiring zombie multi-year backlog items.
    """
    has_contract = bool(
        bet.feature_change.strip() and bet.expected_outcome.strip() and bet.measurable_signal.strip()
    )
    if bet.stale_years >= 3:
        return {"rank_score": 0.0, "action": "RETIRE_BACKLOG — No recent customer demand"}
    if not has_contract:
        return {"rank_score": 0.0, "action": "REJECT — Missing measurable hypothesis signal"}

    expected_value = round(bet.impact_score * bet.probability_of_success, 2)
    action = (
        "BET_FIRST — Continuous Discovery + Prod Experiment"
        if bet.probability_of_success >= 0.55
        else "DE_RISK_PROTOTYPE — Hours/1-Day Validation Before Build"
    )
    return {"rank_score": expected_value, "action": action}


def evaluate_delivery_guardrails(change: ProductionChangeGate) -> tuple[bool, list[str]]:
    """Enforce SNR307 non-negotiable review & blast-radius isolation before production promotion."""
    reasons: list[str] = []
    if not change.review_completed or change.reviewer_kind not in {"human", "verified_agentic"}:
        reasons.append("Mandatory PR review missing (never skip review under AI volume)")
    if not change.has_feature_flag:
        reasons.append("Feature flag isolation required for instant kill-switch recovery")
    if not (change.canary_enabled or change.shadow_traffic_verified):
        reasons.append("Progressive blast-radius gate missing (enable canary release or shadow traffic)")
    if change.pr_files_edited > 25 and not change.canary_enabled:
        reasons.append("Oversized PR batch requires staged canary rollout")
    return (len(reasons) == 0, reasons)


def build_audience_scorecard(scope: AudienceScope, m: CollectiveMetrics) -> dict[str, object]:
    """Translate identical value-stream telemetry cleanly for Engineering Managers vs CTO/CPO/CFO."""
    if scope == AudienceScope.ENGINEERING_MANAGER:
        return {
            "audience": scope.value,
            "throughput": m.throughput_features_per_week,
            "time_to_market_days": m.lead_time_days,
            "quality_defect_rate": m.defects_rework_rate,
            "innovation_rate_experiments": m.innovation_experiments_per_qtr,
            "developer_experience": m.developer_experience_score,
            "cost_usd": m.ai_infra_cost_usd,
        }
    return {
        "audience": scope.value,
        "throughput_feature_delivery": m.throughput_features_per_week,
        "lead_time_idea_to_impact_days": m.lead_time_days,
        "quality_defects_and_rework": m.defects_rework_rate,
        "return_on_investment_conversion_pct": m.conversion_uplift_pct,
        "employee_experience": m.developer_experience_score,
        "ai_and_infra_cost_usd": m.ai_infra_cost_usd,
    }


if __name__ == "__main__":
    trap_org = ValueStreamProfile(
        name="Un-transformed AI Adoption (91% Planning + +72% PR Size)",
        phase=OrganizationalPhase.AI_ADOPTION,
        build_time_share=0.09,
        upstream_coordination_share=0.91,
        coding_speedup_factor=25.5,
        review_throughput_factor=1.45,
        pr_size_multiplier=1.72,
    )
    ai_native_org = ValueStreamProfile(
        name="AI-Native Value Stream (Dev Design Ownership + Daily Deploys)",
        phase=OrganizationalPhase.AI_NATIVE,
        build_time_share=0.55,
        upstream_coordination_share=0.45,
        coding_speedup_factor=6.0,
        review_throughput_factor=2.80,
        pr_size_multiplier=0.95,
    )

    trap_stats = simulate_value_stream_throughput(trap_org)
    native_stats = simulate_value_stream_throughput(ai_native_org)
    # Proves Amdahl ceiling (~1.09x) vs transformed org (>1.8x) when upstream coordination drops
    assert trap_stats["amdahl_upper_bound_x"] < 1.15
    assert native_stats["net_release_multiplier_x"] > 1.75

    strong_bet = HypothesisBet(
        title="One-Click Saved Payment Checkout",
        feature_change="adaptive token pre-fill on checkout drawer",
        expected_outcome="faster mobile checkout completion",
        measurable_signal="conversion rate up >= 3%",
        impact_score=9.0,
        probability_of_success=0.70,
    )
    zombie_ticket = HypothesisBet(
        title="Legacy 2021 Custom Report Theme",
        feature_change="theme export tweaks",
        expected_outcome="none",
        measurable_signal="none",
        impact_score=3.0,
        probability_of_success=0.20,
        stale_years=5,
    )
    assert score_hypothesis_priority(strong_bet)["rank_score"] == 6.3
    assert str(score_hypothesis_priority(zombie_ticket)["action"]).startswith("RETIRE_BACKLOG")

    unsafe_pr = ProductionChangeGate(
        change_id="PR-441",
        review_completed=False,
        reviewer_kind="none",
        has_feature_flag=False,
        canary_enabled=False,
        shadow_traffic_verified=False,
        pr_files_edited=38,
    )
    safe_pr = ProductionChangeGate(
        change_id="PR-442",
        review_completed=True,
        reviewer_kind="verified_agentic",
        has_feature_flag=True,
        canary_enabled=True,
        shadow_traffic_verified=True,
        pr_files_edited=9,
    )
    ok_bad, bad_reasons = evaluate_delivery_guardrails(unsafe_pr)
    ok_good, good_reasons = evaluate_delivery_guardrails(safe_pr)
    assert not ok_bad and len(bad_reasons) == 4
    assert ok_good and good_reasons == []

    telemetry = CollectiveMetrics(14.5, 1.8, 0.02, 18, 8.7, 4200.0, 3.2)
    em_view = build_audience_scorecard(AudienceScope.ENGINEERING_MANAGER, telemetry)
    board_view = build_audience_scorecard(AudienceScope.BOARD_EXECUTIVE, telemetry)
    assert "innovation_rate_experiments" in em_view
    assert board_view["return_on_investment_conversion_pct"] == 3.2

    print("✅ Value-stream bottleneck, hypothesis bet & guardrail simulator passed all assertions.")
    print("   Speed Trap Output :", trap_stats)
    print("   AI-Native Output  :", native_stats)
