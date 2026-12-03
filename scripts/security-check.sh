#!/usr/bin/env bash
# ==============================================================================
# security-check.sh — Raw Media, Credential & Local Path Hygiene Guard
# Runs in CI, `make security-check`, and pre-commit hooks.
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${ROOT_DIR}"

RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}🛡️ Auditing repository hygiene (raw media, secrets, local paths)...${NC}"

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  TRACKED_FILES=$(git ls-files)
else
  # Fallback before git init (exclude ignored raw media extensions & build/cache dirs)
  TRACKED_FILES=$(find . -type f \
    -not -path './_site/*' \
    -not -path './_internal/*' \
    -not -path './.git/*' \
    -not -path './.playwright-mcp/*' \
    -not -path './.ruff_cache/*' \
    -not -path './.pytest_cache/*' \
    -not -path './.mypy_cache/*' \
    -not -path './.venv/*' \
    -not -path '*/__pycache__/*' \
    -not -name '*.png' \
    -not -name '*.jpg' \
    -not -name '*.jpeg' \
    -not -name '*.webp' \
    -not -name '*.heic' \
    -not -name '*.mp4' \
    -not -name '*.mov' \
    -not -name '.DS_Store' \
    | sed 's|^\./||')
fi

ERRORS=0

# 1. Zero tracked raw screenshots or media binaries (except single curated 1200x630 OG card)
BAD_MEDIA=$(printf '%s\n' "${TRACKED_FILES}" | grep -iE '\.(png|jpg|jpeg|webp|heic|heif|bmp|tif|tiff|gif|raw|mp4|mov|mkv|avi|webm|m4a|mp3|wav|pdf)$|(^|/)Screenshot' | grep -vxE '^docs/site/assets/preview\.png$' || true)
if [ -n "${BAD_MEDIA}" ]; then
  echo -e "${RED}❌ Tracked raw media/screenshot files detected (must remain git-ignored):${NC}"
  printf '%s\n' "${BAD_MEDIA}"
  ERRORS=$((ERRORS + 1))
fi

# Verify allowlisted OG card (if present) stays strictly a valid 1200x630 PNG storefront graphic
if [ -f "docs/site/assets/preview.png" ]; then
  if ! python3 -c "import pathlib, struct; d = pathlib.Path('docs/site/assets/preview.png').read_bytes(); assert d[:8] == b'\\x89PNG\\r\\n\\x1a\\n'; w, h = struct.unpack('>II', d[16:24]); assert (w, h) == (1200, 630), f'{w}x{h}'"; then
    echo -e "${RED}❌ docs/site/assets/preview.png failed strict 1200x630 PNG storefront validation.${NC}"
    ERRORS=$((ERRORS + 1))
  fi
fi

# 2. Zero tracked credential/env/internal files
BAD_ENV=$(printf '%s\n' "${TRACKED_FILES}" | grep -iE '(^|/)\.env(\.|$)|\.pem$|\.key$|\.p12$|\.pfx$|\.credentials$|^_internal/' || true)
if [ -n "${BAD_ENV}" ]; then
  echo -e "${RED}❌ Sensitive env/key/_internal files detected in tracked paths:${NC}"
  printf '%s\n' "${BAD_ENV}"
  ERRORS=$((ERRORS + 1))
fi

# 3. Scan tracked text files for AWS credential patterns, private keys, or local path leaks
while IFS= read -r f; do
  [ -z "${f}" ] && continue
  [ ! -f "${f}" ] && continue
  # Skip self-referential security patterns in scripts/docs explaining the guardrails
  case "${f}" in
    scripts/security-check.sh|scripts/pre-commit.sh|scripts/audit_links_and_anchors.py|SECURITY.md|CONTRIBUTING.md|.github/PULL_REQUEST_TEMPLATE.md|specs/*|.agents/*)
      continue
      ;;
  esac
  if grep -qE '(AKIA|ASIA)[0-9A-Z]{16}|BEGIN (RSA|EC|OPENSSH|DSA|PGP) PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}' "${f}" 2>/dev/null; then
    echo -e "${RED}❌ Potential credential/key pattern detected in ${f}${NC}"
    ERRORS=$((ERRORS + 1))
  fi
  if grep -qE 'file:///|/Users/[a-zA-Z0-9._-]+/' "${f}" 2>/dev/null; then
    echo -e "${RED}❌ Local filesystem path leak detected in ${f}${NC}"
    ERRORS=$((ERRORS + 1))
  fi
done <<< "${TRACKED_FILES}"

if [ "${ERRORS}" -gt 0 ]; then
  echo -e "${RED}❌ Security & Hygiene check failed with ${ERRORS} violation(s).${NC}"
  exit 1
fi

echo -e "${GREEN}✅ Security & Hygiene guard passed: 0 tracked raw screenshots, 0 secrets, 0 local path leaks.${NC}"
