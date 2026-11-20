# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable design decisions

- Use Montserrat for all interface typography.
- The visual target is the selected Gen Z pastel dashboard mock: warm off-white canvas, white surfaces, navy foundation, and balanced powder-blue, mint, peach, blush, butter-yellow, and lilac accents.
- Do not constrain the palette to Jasindo brand colors.
- Preserve three manual insurance channels: Internal, Eksternal, and Rekanan.
- Give each channel its own visual identity: Internal green with an employee ID badge icon for Jasindo staff, Eksternal blue with an individual user icon for end users, and Rekanan orange with a handshake icon.
- Provide a dedicated Edit Dashboard page. Manual edits persist in browser local storage and immediately update the dashboard.
- Require a session login before opening Edit Dashboard. Prototype credentials are supplied by the user and the gate is client-side only.
- Keep the login page focused on one centered form; do not add a separate promotional or security-information side panel.
