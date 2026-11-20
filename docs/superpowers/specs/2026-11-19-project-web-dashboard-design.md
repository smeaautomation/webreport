# Project Web Dashboard Design

## Intent

Build a friendly internal dashboard that summarizes the current condition of insurance web projects across Internal, Eksternal, and Rekanan purchase channels. The dashboard is maintained manually, so non-technical users need a clear edit page instead of a backend workflow.

## Goals

- Recreate the approved Gen Z pastel Board using Montserrat.
- Make Internal, Eksternal, and Rekanan selectable without reloading.
- Keep Board, Detail Produk, and Report useful as local project views.
- Provide an Edit Dashboard page for summary metrics, product progress, blockers, next steps, and report notes.
- Persist edits in browser local storage and provide a safe reset-to-default action.
- Remain usable on desktop, tablet, and mobile widths.

## Non-goals

- No authentication, backend, database, API integration, multi-user synchronization, or production authorization model.
- No editing of global Timeline, Laporan, or Arsip modules outside this dashboard prototype.
- No imported Jasindo brand palette requirement.

## Constraints

- Desktop visual source: `C:\Users\2994\.codex\generated_images\01a1f1c9-e0a6-71d1-9c16-7871a20a36dc\exec-f0a93618-218f-45d5-9280-3c8c32f94ef6.png`.
- Montserrat must be bundled locally.
- Use a real icon library; no custom SVG or CSS-drawn icons.
- Preserve the supplied product names and the initial Internal figures: 9 active, 2 ready, 7 in development, 46% overall progress.
- Use current visible date context: 19 November 2026, WIB.

## Chosen approach

Use a React/Vite single-page app with hash-based page state and a dedicated edit route. A versioned data model is stored as JSON in `localStorage`; all three read views share the same state, while the edit view works on a draft and commits only on Save.

Alternatives considered:

- Static dashboard only: closest to the mock, but does not satisfy manual editing.
- Backend persistence: supports collaboration, but is unnecessary and out of scope for a self-contained prototype.
- Local React state only: simple, but edits disappear on refresh.

## Interaction model

- Channel tabs change all Board, Detail, Report, and Edit content.
- Board shows manual KPI cards, product rows, stage distribution, blockers, and upcoming work.
- Detail Produk lets the user select one product and inspect its current status, blocker, next step, and stage journey.
- Report compares the three channels and shows the selected channel's narrative update.
- Edit Dashboard exposes three sections: Ringkasan, Produk, and Catatan. Save validates numeric inputs, persists the full model, and returns to Board. Cancel discards the draft. Reset restores seeded defaults after confirmation.

## Visual system

- Warm off-white background, white primary surfaces, dark plum text.
- Pastels: powder blue, mint, lavender, peach, blush, butter yellow, and pale aqua.
- Rounded 14–20 px surfaces, light borders, restrained shadows, and high-contrast text.
- Montserrat 400/500/600/700/800.
- Phosphor icons for a soft, rounded line style.

## Success criteria

- All three channels render their correct product count.
- Saving a changed product and summary value updates the Board and survives refresh.
- Cancel does not mutate saved data; Reset restores defaults.
- Board and Edit remain usable at 390 px width without horizontal page overflow.
- Tests, production build, Sites worker test, interaction verification, console check, and design QA pass.
