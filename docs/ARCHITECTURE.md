# Architecture

```mermaid
flowchart LR
  Page[Next.js page] --> Workspace[Interactive workspace]
  Fixtures[Typed fictional fixtures] --> Workspace
  Workspace --> State[In-memory session state]
  State --> Reset[Reset or reload]
```

`src/app` contains the route, metadata and global tokens. `src/components/workspace.tsx` owns category tabs, filters, illustrative map, detail drawer, mock research and approval state. `src/lib/demo.ts` defines the data and deterministic draft template. There are no application API routes, outreach service calls, authentication or shared database. The client requests public OpenStreetMap tiles for the map; those requests expose the visitor’s IP address to the tile provider and depend on its availability. MapLibre uses fictional marker coordinates, not real leads. Visitors enter the demo directly; state exists only in their browser tab and resets on reload. Inputs are bounded, rendered as text by React and checked for non-empty subject and body before approval.

Mock research updates the stage after a short delay and displays fixture text. Draft approval updates in-memory state only; it does not save edited content, send mail or call a model. The activity list combines labelled sample history with actions in the current session. This architecture is intentionally unsuitable for real contact data or multi-user use.
