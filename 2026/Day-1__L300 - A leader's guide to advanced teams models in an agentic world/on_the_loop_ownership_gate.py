"""
Title: On-the-Loop Agent Ownership, Pager Pool & Shadow Promotion Contract
Level: L300
Services: Amazon Bedrock, AgentCore, AWS IAM, Fault Injection Simulator
Summary: Sanitized Python 3.12+ reference contract encoding re:Invent 2026 Agentic Team governance invariants (named owner of record, 1-in-40 on-call floor, shadow-mode prerequisite barrier, and external ceiling checks).
"""

from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum


class AutonomyStage(StrEnum):
    """Progressive promotion stages preventing premature write authority."""

    SHADOW_READ_ONLY = "shadow_read_only"
    GATED_ON_THE_LOOP = "gated_on_the_loop"


MIN_SUSTAINABLE_PAGER_POOL = 40
UNVIABLE_SOLO_SQUAD_CEILING = 4


@dataclass(frozen=True, slots=True)
class AgentDeploymentContract:
    """Explicit pre-instantiation contract tying an agent to human accountability."""

    agent_id: str
    named_owner_handle: str
    successor_owner_handle: str
    on_call_pool_size: int
    autonomy_stage: AutonomyStage
    external_action_limit_usd: float
    prerequisites_verified: tuple[str, ...] = ()

    def validate_instantiation(self) -> tuple[bool, list[str]]:
        """Enforce AppSec/on-call pre-flight gates outside the LLM prompt."""
        violations: list[str] = []
        if not self.named_owner_handle.strip():
            violations.append("Missing named Owner of Record (SOX-style sign-off required).")
        if not self.successor_owner_handle.strip() or self.successor_owner_handle == self.named_owner_handle:
            violations.append("Distinct documented successor owner required for mobility resilience.")
        if self.on_call_pool_size <= UNVIABLE_SOLO_SQUAD_CEILING:
            violations.append(
                f"Squad size {self.on_call_pool_size} cannot sustain 24/7 on-call; attach to >= {MIN_SUSTAINABLE_PAGER_POOL}-eng container or Op Squad."
            )
        elif self.on_call_pool_size < MIN_SUSTAINABLE_PAGER_POOL:
            violations.append(
                f"Container pool {self.on_call_pool_size} sits below recommended 1-in-{MIN_SUSTAINABLE_PAGER_POOL} rotation floor."
            )
        return (len(violations) == 0), violations


def evaluate_external_action(
    contract: AgentDeploymentContract,
    requested_amount_usd: float,
    completed_checks: frozenset[str],
    shadow_qa_sampled: bool,
) -> tuple[bool, str]:
    """Deterministic On-the-Loop policy gate executed outside the reasoning model."""
    if contract.autonomy_stage is AutonomyStage.SHADOW_READ_ONLY:
        return False, "Shadow mode active: decision logged for A/B comparison only (zero side effects)."

    if not shadow_qa_sampled:
        return False, "Blocked: missing shadow A/B quality sampling clearance before gated execution."

    missing = [req for req in contract.prerequisites_verified if req not in completed_checks]
    if missing:
        return False, f"Blocked: incomplete prerequisite agent checks {missing}."

    if requested_amount_usd <= 0 or requested_amount_usd > contract.external_action_limit_usd:
        return (
            False,
            f"Blocked externally: requested ${requested_amount_usd:.2f} violates hard ceiling ${contract.external_action_limit_usd:.2f}.",
        )

    return True, f"Permitted under external On-the-Loop gate (owner={contract.named_owner_handle})."


if __name__ == "__main__":
    shadow_contract = AgentDeploymentContract(
        agent_id="sanctions-investigator-v1",
        named_owner_handle="owner-alpha",
        successor_owner_handle="owner-backup",
        on_call_pool_size=40,
        autonomy_stage=AutonomyStage.SHADOW_READ_ONLY,
        external_action_limit_usd=200.0,
        prerequisites_verified=("address_check", "watch_list_check"),
    )
    ok_init, errs = shadow_contract.validate_instantiation()
    assert ok_init and not errs

    permitted_shadow, _ = evaluate_external_action(
        shadow_contract, 150.0, frozenset({"address_check", "watch_list_check"}), shadow_qa_sampled=True
    )
    assert not permitted_shadow

    live_contract = AgentDeploymentContract(
        agent_id="refund-handler-v2",
        named_owner_handle="owner-alpha",
        successor_owner_handle="owner-backup",
        on_call_pool_size=40,
        autonomy_stage=AutonomyStage.GATED_ON_THE_LOOP,
        external_action_limit_usd=200.0,
        prerequisites_verified=("address_check", "policy_check"),
    )
    blocked_exception, _ = evaluate_external_action(
        live_contract, 350.0, frozenset({"address_check", "policy_check"}), shadow_qa_sampled=True
    )
    assert not blocked_exception

    allowed_ok, _ = evaluate_external_action(
        live_contract, 180.0, frozenset({"address_check", "policy_check"}), shadow_qa_sampled=True
    )
    assert allowed_ok
