# Fieldnote

A small outreach intelligence workspace for exploring fictional development opportunities, assessing project context and reviewing an introduction. The demo opens immediately, with no account or credentials.

**Live demo:** [fieldnote-outreach-demo.vercel.app](https://fieldnote-outreach-demo.vercel.app). **Repository:** not yet published.

![Overview of the Fieldnote demo](docs/screenshots/overview.png)

## What it does

- Explore, search, filter and sort fictional opportunities across three contact categories.
- Review project signals, indicative scores and fictional architecture contacts.
- Simulate research, edit a sample email and approve it locally. Nothing is sent.
- Inspect the simulated sent log and reset the session. Reloading also resets all changes.
- Use the workspace on desktop or mobile, including keyboard access to the detail panel.

## Run locally

Requires Node.js 20.9 or later and npm. No environment variables, database, account or API keys are required.

```sh
npm ci
npm run dev
```

Visit `http://localhost:3000`. To validate: `npm run lint`, `npm run typecheck`, `npm run build`, `npx playwright install chromium`, and `npm test`. CI runs these checks on pushes and pull requests. The browser tests start the previously built production server; run the build first.

## Architecture and design

Next.js App Router renders the page shell; a client component owns transient demo state and imports typed, static fixtures. Fonts are served with the application. The interactive map requests public OpenStreetMap tiles; it uses invented marker positions. No scraping, email, AI model or production service is involved. See [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [design decisions](docs/DESIGN_DECISIONS.md) and [demo data](docs/DEMO_DATA.md).

## Agent workflows

The `.claude/skills` directory contains project-aware review and delivery playbooks. Invoke one in Claude Code by name, such as `/design-review`. They are written instructions, not evidence of a previous Claude run; validation in Claude Code remains outstanding. See [AI workflows](docs/AI_WORKFLOWS.md) and [CLAUDE.md](CLAUDE.md).

## Deployment

After public release approval and a final ownership/privacy review, import the independent repository into Vercel and use the default Next.js build settings. No environment variables are needed. Verify the deployed site and core journeys on desktop and mobile. Hosting limits and costs depend on the chosen Vercel account and plan; review those before deploying.

## Privacy

All records and contacts are invented. The demo does not store visitor edits or connect to outreach systems. Scores and research are illustrative and should not be used for real decisions. No analytics are configured by this project.
