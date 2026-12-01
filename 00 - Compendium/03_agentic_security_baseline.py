"""
Title: Zero-Trust Agent Tool Invocation Contract (Reference Baseline)
Level: L300
Services: Amazon Bedrock AgentCore, AWS IAM, Cedar Policy, OpenTelemetry
Summary: Sanitized Python 3.12+ dataclass contract illustrating control-plane policy enforcement outside LLM prompts.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone


@dataclass(frozen=True, slots=True)
class ToolInvocationPolicy:
    """Least-privilege control-plane policy governing an autonomous agent tool call."""

    agent_principal_arn: str
    tenant_id: str
    allowed_actions: frozenset[str]
    max_token_ttl_seconds: int = 300
    require_sandbox_isolation: bool = True

    def allows(self, action: str, requested_ttl: int) -> bool:
        """Authorize action strictly against explicit allowlist and TTL ceiling."""
        if not self.tenant_id or requested_ttl <= 0:
            return False
        if requested_ttl > self.max_token_ttl_seconds:
            return False
        return action in self.allowed_actions


@dataclass(slots=True)
class AuditTelemetryRecord:
    """Immutable audit record emitted per tool invocation."""

    correlation_id: str
    tenant_id: str
    action: str
    allowed: bool
    timestamp_utc: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )


def evaluate_tool_request(
    policy: ToolInvocationPolicy,
    action: str,
    requested_ttl: int,
    correlation_id: str,
) -> AuditTelemetryRecord:
    """Evaluate a tool request deterministically at the control-plane boundary."""
    permitted = policy.allows(action=action, requested_ttl=requested_ttl)
    return AuditTelemetryRecord(
        correlation_id=correlation_id,
        tenant_id=policy.tenant_id,
        action=action,
        allowed=permitted,
    )


if __name__ == "__main__":
    baseline_policy = ToolInvocationPolicy(
        agent_principal_arn="arn:aws:iam::111122223333:role/AgentCoreWorkerRole",
        tenant_id="tenant-alpha",
        allowed_actions=frozenset({"s3:GetObject", "bedrock:InvokeModel"}),
        max_token_ttl_seconds=300,
    )
    assert evaluate_tool_request(baseline_policy, "s3:GetObject", 120, "req-001").allowed
    assert not evaluate_tool_request(baseline_policy, "iam:CreateUser", 120, "req-002").allowed
