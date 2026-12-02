"""
Title: On-the-Loop Ownership & External Hard-Gate Simulator (Python 3.12+)
Level: L300
Services: On-the-Loop Hard Gates, Shadow A/B Parity, Test Monotonicity, Pizza Parlor Container
Summary: Typed reference gate proving the three non-negotiable transcript invariants: (1) ban 93% blind prompt fatigue via Shadow A/B + named human ownership, (2) block agent test deletion strictly outside the LLM, and (3) enforce deterministic external limits + ~40-person Pizza Parlor on-call sustainability.
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum


class GovernanceMode(StrEnum):
    IN_THE_LOOP = "in_the_loop"      # Anti-pattern: 93% blind click-approve deviance
    SHADOW_MODE = "shadow_mode"      # A/B parity & quality sampling alongside human baseline
    ON_THE_LOOP = "on_the_loop"      # Named owner + external hard limits outside the LLM
    NO_PAGER_FEDERATED = "no_pager"  # Delivery squad ships fast; Service squad holds pager


@dataclass(frozen=True, slots=True)
class AgentControlContract:
    """Immutable boundary contract validated strictly outside any LLM context window."""

    workflow_id: str
    mode: GovernanceMode
    named_human_owner: str
    on_call_pool_size: int            # e.g., 40 for Pizza Parlor (1-in-40), vs fragile 4 (1-in-4)
    external_refund_cap_usd: float    # Hard ceiling outside the prompt (L571-575)
    baseline_test_count: int          # Prevents agent from deleting failing tests (L235-236)
    shadow_ab_parity_passed: bool     # Shadow A/B + quality sampling sign-off (L557-559)
    max_auto_blast_radius: float = 0.35


@dataclass(frozen=True, slots=True)
class GateVerdict:
    allowed: bool
    decision: str
    reason: str


def evaluate_on_the_loop_action(
    contract: AgentControlContract,
    *,
    action_blast_radius: float,
    requested_refund_usd: float,
    submitted_test_count: int,
    tests_passed_count: int,
) -> GateVerdict:
    """
    Deterministic external control-plane evaluator (zero LLM self-grading).
    Replaces prompt-click fatigue (93% rubber-stamping) with verifiable invariants.
    """
    if not contract.named_human_owner.strip():
        return GateVerdict(False, "BLOCK_ORPHAN_AGENT", "Requires a named accountable human owner.")

    if contract.mode == GovernanceMode.IN_THE_LOOP:
        return GateVerdict(
            False,
            "BLOCK_DEVIANCE_POPUP_MODE",
            "High-frequency click-approve loops fail (~93% blind approval rate). Promote via Shadow A/B -> On-the-Loop.",
        )

    # Anti-cheating Virginia-Tech gate: never let agent shrink or bypass external tests
    if submitted_test_count < contract.baseline_test_count or tests_passed_count < contract.baseline_test_count:
        return GateVerdict(
            False,
            "BLOCK_TEST_TAMPERING_OR_FAILURE",
            f"External CI requires all {contract.baseline_test_count} baseline tests passing (received {tests_passed_count}/{submitted_test_count}).",
        )

    # Pizza-Parlor sustainability check (unless pager is explicitly delegated cleanly)
    if contract.mode != GovernanceMode.NO_PAGER_FEDERATED and contract.on_call_pool_size < 10:
        return GateVerdict(
            False,
            "BLOCK_UNSUSTAINABLE_ON_CALL",
            f"Pool size {contract.on_call_pool_size} risks 1-in-4 burnout; pool ops inside a ~40-person Pizza Parlor container.",
        )

    # Hard quantitative ceiling evaluated strictly outside model prompt (L571-575)
    if requested_refund_usd > contract.external_refund_cap_usd:
        return GateVerdict(
            False,
            "ESCALATE_EXTERNAL_HARD_CAP",
            f"Requested ${requested_refund_usd:.2f} exceeds deterministic cap ${contract.external_refund_cap_usd:.2f}.",
        )

    if not contract.shadow_ab_parity_passed or action_blast_radius > contract.max_auto_blast_radius:
        return GateVerdict(
            False,
            "HOLD_IN_SHADOW_A_B",
            "Verify Shadow A/B quality sampling and blast-radius bounds before automated mutation.",
        )

    return GateVerdict(
        True,
        "ALLOW_WITH_TELEMETRY",
        f"Approved On-the-Loop for owner '{contract.named_human_owner}' inside 1-in-{contract.on_call_pool_size} container.",
    )


if __name__ == "__main__":
    # 1. Catch Challenger-style 93% Human-in-the-Loop prompt fatigue
    popup_contract = AgentControlContract(
        workflow_id="wf-popup-approve",
        mode=GovernanceMode.IN_THE_LOOP,
        named_human_owner="owner-on-call",
        on_call_pool_size=40,
        external_refund_cap_usd=250.0,
        baseline_test_count=12,
        shadow_ab_parity_passed=True,
    )
    assert evaluate_on_the_loop_action(
        popup_contract, action_blast_radius=0.1, requested_refund_usd=10.0, submitted_test_count=12, tests_passed_count=12
    ).decision == "BLOCK_DEVIANCE_POPUP_MODE"

    # 2. Catch LLM deleting 11 failing tests out of 12 (Transcript L235-236)
    parlor_contract = AgentControlContract(
        workflow_id="wf-refund-guard",
        mode=GovernanceMode.ON_THE_LOOP,
        named_human_owner="service-owner-alpha",
        on_call_pool_size=40,
        external_refund_cap_usd=250.0,
        baseline_test_count=12,
        shadow_ab_parity_passed=True,
    )
    assert evaluate_on_the_loop_action(
        parlor_contract, action_blast_radius=0.1, requested_refund_usd=50.0, submitted_test_count=1, tests_passed_count=1
    ).decision == "BLOCK_TEST_TAMPERING_OR_FAILURE"

    # 3. Enforce hard external refund limit strictly outside LLM prompt
    assert evaluate_on_the_loop_action(
        parlor_contract, action_blast_radius=0.1, requested_refund_usd=999.0, submitted_test_count=12, tests_passed_count=12
    ).decision == "ESCALATE_EXTERNAL_HARD_CAP"

    # 4. Reject 4-person on-call exhaustion unless pager is federated cleanly
    tiny_squad = AgentControlContract(
        workflow_id="wf-tiny-squad",
        mode=GovernanceMode.ON_THE_LOOP,
        named_human_owner="lead-engineer",
        on_call_pool_size=4,
        external_refund_cap_usd=250.0,
        baseline_test_count=12,
        shadow_ab_parity_passed=True,
    )
    assert evaluate_on_the_loop_action(
        tiny_squad, action_blast_radius=0.1, requested_refund_usd=25.0, submitted_test_count=12, tests_passed_count=12
    ).decision == "BLOCK_UNSUSTAINABLE_ON_CALL"

    # 5. Healthy Pizza-Parlor On-the-Loop pass
    verdict = evaluate_on_the_loop_action(
        parlor_contract, action_blast_radius=0.15, requested_refund_usd=120.0, submitted_test_count=12, tests_passed_count=12
    )
    assert verdict.allowed and verdict.decision == "ALLOW_WITH_TELEMETRY"
    print("All On-the-Loop ownership, test-monotonicity, and Pizza-Parlor checks passed cleanly!")
