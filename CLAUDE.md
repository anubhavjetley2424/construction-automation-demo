# Construction Automation Hub engineering guide

This is a standalone Next.js App Router demo with typed fixtures and browser-only state. Read `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md` and the relevant skill before changing a workflow. Keep all records synthetic; do not add email, scraping, database or model integrations to the public demo without a separate design and approval. Treat scores as illustrative and require human review for outreach.

Use semantic HTML, labelled controls, keyboard focus and responsive layouts. Reuse the existing CSS tokens and component patterns. Avoid external assets and credentials. Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm test` after changes. For Next.js changes read the relevant installed `node_modules/next/dist/docs/` guide first. Never claim a check or deployment happened unless verified.
