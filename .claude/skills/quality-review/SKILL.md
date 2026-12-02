---
name: quality-review
description: Review a specified change or flow for release quality.
---

# Quality Review

## Inputs

A target view, change or release candidate, acceptance criteria and any constraints. If absent, inspect the current working tree and state assumptions.

## Steps

1. Read `CLAUDE.md` and the relevant project documentation.
2. Inspect code and run relevant checks; examine keyboard, responsive behavior, performance, input handling and accidental external operations. Prioritise actionable findings with evidence and distinguish untested risks.
3. Check that the demo remains synthetic and no action can send outreach or access a production service.

## Constraints and output

Do not invent test results, introduce real data, publish, deploy or incur costs without approval. Return the scope, evidence, commands and outcomes, actionable findings and unverified items.
