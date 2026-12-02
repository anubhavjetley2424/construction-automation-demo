# AI-assisted workflows

The `.claude/skills` playbooks standardise review and delivery steps for this repository. Each accepts a scoped task, identifies relevant files, states checks and specifies an evidence-based output. They do not call a model from the application. In Claude Code, open this repository and invoke `/design-review`, `/component-builder`, `/feature-delivery`, `/quality-review`, or `/release-validation` with the scope and constraints.

The skills are implemented as instructions and have not been validated in a Claude Code session. A human should test invocation and refine them before relying on them as a team process. Do not report checks as passed unless the commands were run. Public release still requires the owner's approval, a privacy/IP review and a deployment review.
