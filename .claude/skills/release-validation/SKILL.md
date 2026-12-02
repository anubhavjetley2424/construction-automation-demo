---
name: release-validation
description: Validate a candidate build before a release decision.
---

# Release Validation

## Inputs

A target view, change or release candidate, acceptance criteria and any constraints. If absent, inspect the current working tree and state assumptions.

## Steps

1. Read `CLAUDE.md` and the relevant project documentation.
2. Run lint, typecheck, build, browser tests and dependency audit; inspect desktop and mobile; inspect tracked files, assets, history, URLs and fixtures for secrets, privacy and ownership; report results and blockers. Never publish or deploy without explicit approval.
3. Check that the demo remains synthetic and no action can send outreach or access a production service.

## Constraints and output

Do not invent test results, introduce real data, publish, deploy or incur costs without approval. Return the scope, evidence, commands and outcomes, actionable findings and unverified items.
