# Architecture

```mermaid
flowchart LR
  Projects[Project workspace] --> Fixtures[Static fictional fixtures]
  Outreach[Outreach workspace] --> Fixtures
  Projects --> State[In-memory client state]
  Outreach --> State
  Outreach --> Map[OpenStreetMap tiles]
  State --> Reset[Reset or reload]
```

`src/app/projects` renders the standalone landing page and one synthetic project. The rotating three-dimensional graph (with a static SVG fallback) is procedural decoration, not a data-driven knowledge graph. `src/components/project-demo.tsx` simulates document previews, fixed findings, review dispositions and role sections. Section runs use a short timer and return fixed content: no AI model or document analysis is performed. Scope edits and approvals exist only for the active session. The sample project screen is a representative workflow, not a full implementation of a production document system.

`src/components/workspace.tsx` owns outreach tabs, filters, map, mock research and approval state. `suggested-properties.tsx` renders fabricated assessment states: no photographs have been analysed and the tiles are not a real qualification score. There are no application API routes, outbound outreach services, shared database or authentication. The client requests public OpenStreetMap tiles, which expose the visitor's IP address to the tile provider and depend on its availability. Marker positions are invented. No email is sent.
