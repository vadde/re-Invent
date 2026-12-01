# ==============================================================================
# AWS re:Invent Living Documentation & Autonomous Engineering Makefile
# Unified automation for building, testing, linting, security hygiene & serving
# ==============================================================================

.DEFAULT_GOAL := help
SHELL := /usr/bin/env bash

# Terminal Colors
CYAN   := \033[0;36m
GREEN  := \033[0;32m
YELLOW := \033[1;33m
RED    := \033[0;31m
NC     := \033[0m

.PHONY: help hooks docs-build docs-serve docs-test test-zoom test-links test-trees test-details test-boxes format-boxes security-check test lint ci clean

help: ## Show this interactive help menu
	@printf "\n$(CYAN)AWS re:Invent Compendium — Autonomous Command Deck$(NC)\n\n"
	@printf "Usage:\n  make $(CYAN)<target>$(NC)\n\nTargets:\n"
	@awk 'BEGIN {FS = ":.*##"; printf ""} /^[a-zA-Z_-]+:.*?##/ { printf "  $(CYAN)%-18s$(NC) %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
	@printf "\n"

hooks: ## Install local pre-commit safety hook into .git/hooks/pre-commit
	@printf "$(CYAN)🔒 Installing local pre-commit safety gate...$(NC)\n"
	@if [ -d .git/hooks ] && [ -f scripts/pre-commit.sh ]; then \
		cp scripts/pre-commit.sh .git/hooks/pre-commit && \
		chmod +x .git/hooks/pre-commit && \
		printf "$(GREEN)✅ Installed .git/hooks/pre-commit.$(NC)\n"; \
	else \
		printf "$(YELLOW)⚠️ Initialize git repository first before installing hooks.$(NC)\n"; \
	fi

docs-build: ## Compile compendium and curated sessions into _site/
	@printf "$(CYAN)📚 Compiling AWS re:Invent Living Documentation into _site/...$(NC)\n"
	@bash scripts/build-docs.sh

docs-serve: docs-build ## Serve living documentation portal on http://localhost:4000
	@printf "$(CYAN)🚀 Serving AWS re:Invent Living Documentation on http://localhost:4000...$(NC)\n"
	@if command -v python3 >/dev/null; then \
		python3 -m http.server 4000 --directory _site; \
	elif command -v npx >/dev/null; then \
		npx -y serve _site -p 4000; \
	else \
		echo "$(RED)❌ Neither python3 nor npx found to serve static documentation.$(NC)"; \
		exit 1; \
	fi

docs-test: ## Run 16-gate automated headless verification suite
	@bash scripts/test-docs.sh

test-zoom: ## Audit dynamic adaptive content zoom and stage width fitting
	@printf "$(CYAN)🔍 Auditing dynamic adaptive content zoom and stage width fitting...$(NC)\n"
	@python3 scripts/audit_dynamic_zoom_engine.py

test-links: ## Audit universal hyperlink integrity, SPA containment, and zero local path leaks
	@printf "$(CYAN)🔗 Auditing hyperlink integrity & zero local path leaks...$(NC)\n"
	@python3 scripts/audit_links_and_anchors.py

test-trees: ## Audit monospace semantic badges and ASCII tree alignments
	@printf "$(CYAN)🌳 Auditing monospace semantic badges & ASCII tree alignments...$(NC)\n"
	@python3 scripts/audit_monospace_badging_and_trees.py

test-details: ## Audit collapsible details and raw HTML block invariants
	@printf "$(CYAN)📂 Auditing collapsible details and raw HTML block invariants...$(NC)\n"
	@python3 scripts/audit_collapsible_elements.py

test-boxes: ## Audit ASCII and Unicode box-drawing tables and cards alignment
	@printf "$(CYAN)📐 Auditing ASCII/Unicode box-drawing alignment...$(NC)\n"
	@python3 scripts/audit_ascii_boxes.py --check

format-boxes: ## Realign and format all ASCII/Unicode boxes in place
	@printf "$(CYAN)✨ Formatting and realigning all ASCII/Unicode boxes...$(NC)\n"
	@python3 scripts/audit_ascii_boxes.py --fix

security-check: ## Verify zero tracked raw screenshots, secrets, AWS keys, or local path leaks
	@printf "$(CYAN)🛡️ Running raw-media, secret, and privacy hygiene checks...$(NC)\n"
	@bash scripts/security-check.sh

test: test-boxes ## Run Python AST syntax and compilation checks
	@printf "$(CYAN)🧪 Compiling all Python modules and scripts...$(NC)\n"
	@python3 -m compileall -q .
	@printf "$(GREEN)✅ All Python files compiled successfully without SyntaxErrors.$(NC)\n"

lint: test-boxes ## Lint codebase with ruff and validate box alignment
	@printf "$(CYAN)🔍 Running ruff linter...$(NC)\n"
	@if command -v ruff >/dev/null; then \
		ruff check . --select=E9,F63,F7,F82,S105,S106,S107; \
	else \
		printf "$(YELLOW)⚠️ ruff not installed in local environment, skipping.$(NC)\n"; \
	fi

ci: security-check test lint docs-test ## Run full continuous integration & security audit suite locally
	@printf "\n$(GREEN)🎉 Full CI & security audit suite passed locally with 100%% compliance!$(NC)\n\n"

clean: ## Clean build output directory and pycache
	@printf "$(CYAN)🧹 Cleaning build artifacts...$(NC)\n"
	@rm -rf _site/
	@find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	@printf "$(GREEN)✅ Clean complete.$(NC)\n"
