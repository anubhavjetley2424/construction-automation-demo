# Design system

The system is implemented in `src/app/globals.css` and `src/components/workspace.tsx`. CSS variables define ink `#1d2926`, muted text `#738079`, border `#e6eae6`, canvas `#f8faf8`, white surfaces and green accent `#335e4d`. Statuses use text plus restrained colour: neutral for new, ochre for research, green for draft and blue for approved. Do not use colour alone to communicate state.

Arial/system sans fonts are used without external requests. Type ranges from 9–10px uppercase metadata to 36px overview headings; body copy is generally 12–14px. The spacing rhythm uses 6, 8, 12, 16, 24, 32 and 42px steps. Panels use 10px corners; controls use 7px. Borders create hierarchy; shadows are reserved for the detail overlay.

The sidebar, top bar, content container, metrics and table are shared layout primitives. Reusable patterns include primary/secondary buttons, text actions, labelled search and select controls, status labels, tables, notifications and a keyboard-operable detail dialog. The opportunity table scrolls horizontally on narrow screens. At 1100px the insight panel moves below the table; at 760px the sidebar becomes a menu and metrics become two columns. Focus outlines and reduced-motion handling are supplied globally.

The overview and opportunities views serve as the component showcase; there is no separate gallery.
