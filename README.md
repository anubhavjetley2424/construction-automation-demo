# Construction Automation Hub

A synthetic project and outreach workspace for exploring fictional development opportunities, project documents and human-reviewed workflows. The demo opens immediately, with no account or credentials.

**Live demo:** [fieldnote-outreach-demo.vercel.app](https://fieldnote-outreach-demo.vercel.app). **Source and design notes:** this repository.

![Overview of the construction automation demo](docs/screenshots/overview.png)

## Production interface screenshots

These are cropped screenshots from the original production application, included to show the actual interface. The outreach screenshots show a real property listing; the public demo itself continues to use fictional records and illustrative stock images. Account details, project identifiers, live outreach metrics and draft commercial terms are excluded from these captures.

**Outreach Hub: listing card**

![Production outreach listing card](docs/screenshots/production-outreach.png)

**Outreach Hub: opened property**

![Production property detail panel](docs/screenshots/production-property.png)

The property photograph and public listing information shown above originate from the [Ray White Double Bay listing](https://raywhitedoublebay.com.au/properties/sold-residential/nsw/bellevue-hill-2023/house/3567404).

**Pre-construction: timesheet check**

![Production pre-construction timesheet check](docs/screenshots/production-preconstruction.png)

**Interior design: client discovery**

![Production interior design client discovery](docs/screenshots/production-interior.png)

## What it does

- Open the [project workspace](https://fieldnote-outreach-demo.vercel.app/projects), explore an animated illustrative graph and review a fictional project across pre-construction and interior design sections.
- Preview fictional documents and run fixed sample workflows with review and approval controls.

- Explore, search, filter and sort fictional opportunities across three contact categories.
- Review project signals, indicative scores, fictional contacts.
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

## Design and build notes

This demo turns a construction team's document and outreach workflows into a browsable, fictional example. The landing page uses an animated Three.js graph to introduce the different roles; the workspace uses a restrained dark theme and role-specific navigation to make detailed information easier to scan. Inter and Manrope are bundled locally, and shared CSS tokens define the light and dark outreach themes. The interface is implemented in React, Next.js App Router, TypeScript and CSS. The map uses MapLibre and OpenStreetMap tiles.

The project and outreach flows put a person in control: sample research and findings are presented for review, draft text is editable, and approval only changes browser session state. The graph is decorative; project findings and AI research are fixed simulations, not live model output. Property photos are illustrative stock images and do not depict the fictional projects. The demo has no email, database or live AI integration. See [design decisions](docs/DESIGN_DECISIONS.md), [design system](docs/DESIGN_SYSTEM.md), [architecture](docs/ARCHITECTURE.md) and [image credits](docs/IMAGE_CREDITS.md).

## AI-assisted workflow and skills

The creator describes the original outreach project as built with Claude. The public demo has been adapted and iterated with OpenAI Codex, including the synthetic data, responsive UI, tests and deployment changes. As with any assisted development, review and validation are part of the workflow; tool use alone does not establish authorship of every original feature.

The repository contains project-specific Claude Code playbooks under [`.claude/skills`](.claude/skills), including [design review](.claude/skills/design-review/SKILL.md), component building, feature delivery, quality review and release validation. These are instruction files designed for use with Claude Code; they have not yet been validated in a Claude Code session. The design-review playbook was applied to the reviewer-link update using Codex. Impeccable is not included in this repository, and its use has not been verified. See [AI workflows](docs/AI_WORKFLOWS.md).

The project includes keyboard focus handling, mobile layouts, reduced-motion support and automated desktop/mobile browser tests. These checks are useful evidence, not a substitute for independent accessibility, security and performance audits.

## Deployment

The standalone demo is hosted on Vercel using the default Next.js build settings. No environment variables are needed. Verify the deployed site and core journeys on desktop and mobile. Hosting limits and costs depend on the chosen Vercel account and plan; review those before deploying.

## Privacy

All records and contacts in the live demo are invented. The production screenshots above include a real public property listing. The demo does not store visitor edits or connect to outreach systems. Scores and research are illustrative and should not be used for real decisions. No analytics are configured by this project.
