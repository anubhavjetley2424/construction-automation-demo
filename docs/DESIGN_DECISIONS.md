# Design decisions

The page groups contacts into selling agents, architecture opportunities and buyer agents, with a separate simulated sent log. Summary metrics give context before visitors scan opportunities grouped by area and contact. Scores are illustrative rather than predictive.

Selecting a record opens a two-column drawer with an editable outreach draft, simulated research and project context. Approval records a local status without sending. The interactive map uses public OpenStreetMap tiles and invented positions; it contains no real lead addresses. The search, tabs, dark/light switch and reset are available without authentication.

On narrow screens the map and drawer columns stack; the sent log scrolls horizontally. Keyboard focus is moved into the drawer, contained there and restored on close. Independent assistive-technology and contrast testing remains useful before relying on the UI in a production product.

The project workspace exposes a single fictional project with two role paths. Simulated findings are phrased as questions for a reviewer, with sample evidence and an explicit human disposition. The graph is decorative and does not represent real project relationships. Property assessment tiles show a categorical observation, while missing information is kept separate instead of being counted as a negative or a pass.
