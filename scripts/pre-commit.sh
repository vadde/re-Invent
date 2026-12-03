#!/usr/bin/env bash
# ==============================================================================
# pre-commit.sh — Local Pre-Commit Security, Hygiene & Portal Safety Gate
# Installed into .git/hooks/pre-commit via `make hooks`.
# ==============================================================================
set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "${REPO_ROOT}"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}🔒 Running re-Invent pre-commit safety gate...${NC}"

# 1. Block direct commits to main branch
CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [ "${CURRENT_BRANCH}" = "main" ]; then
  echo -e "${RED}❌ Direct commits to 'main' are blocked. Create a feature branch first:${NC}"
  echo -e "${YELLOW}   git checkout -b feat/<topic>${NC}"
  exit 1
fi

STAGED_FILES="$(git diff --cached --name-only --diff-filter=ACM || true)"
if [ -z "${STAGED_FILES}" ]; then
  exit 0
fi

# 2. Block staging raw screenshots, videos, or key/env files (except exact 1200x630 OG card)
BAD_MEDIA="$(printf '%s\n' "${STAGED_FILES}" | grep -iE '\.(png|jpg|jpeg|webp|heic|heif|bmp|tif|tiff|gif|raw|mp4|mov|mkv|avi|webm|m4a|mp3|wav|pdf|pem|key|p12|pfx|credentials)$|(^|/)Screenshot|(^|/)\.env(\.|$)|^_internal/' | grep -vxE '^docs/site/assets/preview\.png$' || true)"
if [ -n "${BAD_MEDIA}" ]; then
  echo -e "${RED}❌ Blocked: Raw screenshots, media, or secret files cannot be committed:${NC}"
  printf '%s\n' "${BAD_MEDIA}"
  exit 1
fi

# 3. Scan staged content for AWS keys, GitHub tokens, private keys, or /Users/ leaks
while IFS= read -r f; do
  [ -z "${f}" ] && continue
  case "${f}" in
    scripts/security-check.sh|scripts/pre-commit.sh|scripts/audit_links_and_anchors.py|SECURITY.md|CONTRIBUTING.md|.github/PULL_REQUEST_TEMPLATE.md|specs/*|.agents/*)
      continue
      ;;
  esac
  if git show ":${f}" | grep -qE '(AKIA|ASIA)[0-9A-Z]{16}|BEGIN (RSA|EC|OPENSSH|DSA|PGP) PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|file:///|/Users/[a-zA-Z0-9._-]+/'; then
    echo -e "${RED}❌ Blocked: Potential secret or local filesystem path detected in staged ${f}${NC}"
    exit 1
  fi
done <<< "${STAGED_FILES}"

# 4. Run box alignment & collapsible checks on staged Markdown if present
if printf '%s\n' "${STAGED_FILES}" | grep -q '\.md$'; then
  python3 scripts/audit_ascii_boxes.py --check
  python3 scripts/audit_collapsible_elements.py --source-only
fi

echo -e "${GREEN}✅ Pre-commit safety gate passed.${NC}"
