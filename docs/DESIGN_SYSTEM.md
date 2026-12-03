# Design system

The workspace uses a dark canvas (`#101010`), panel (`#1b1b1b`), border (`#353535`) and light text by default, with an optional light theme. Emerald highlights interactive research and approval actions; muted violet appears in the source mix chart. Text accompanies status colours. Inter Variable is used for interface text and Manrope Variable for headings; both are bundled locally. Spacing generally ranges from 8–24px with 8–12px radii.

The page contains a persistent top bar, six metric tiles, category tabs, grouped opportunity list, interactive map and a full-height review drawer. Shared controls use visible focus indicators. At 1100px metrics wrap, and at 760px the map and review columns stack. The MapLibre map uses OpenStreetMap raster tiles, with fictional positions and score markers. It is not the Mapbox basemap and requires a network connection for tiles.

The workspace itself demonstrates component states; there is no separate gallery.

The project landing page uses a decorative rotating WebGL network with an SVG fallback and role-progress rails. The project workspace shares the dark palette, with a sticky section navigation and synthetic finding rows. Property assessment uses three labelled observation tiles and a separate `Not shown` state; selected tiles use an icon, label and colour, with no implied pass/fail score. Motion is suppressed when reduced motion is requested.
