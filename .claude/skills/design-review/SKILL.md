---
name: design-review
description: Review a specified view or flow for UI consistency and usability.
---

# Design Review

## Inputs

A target view, change or release candidate, acceptance criteria and any constraints. If absent, inspect the current working tree and state assumptions.

## Steps

1. Read `CLAUDE.md` and the relevant project documentation.
2. Inspect the implementation and design docs; run locally and inspect desktop and mobile; check hierarchy, spacing, states, focus and contrast. Report prioritised findings with file references and reproducible steps.
3. Check that the demo remains synthetic and no action can send outreach or access a production service.

## Constraints and output

Do not invent test results, introduce real data, publish, deploy or incur costs without approval. Return the scope, evidence, commands and outcomes, actionable findings and unverified items.
