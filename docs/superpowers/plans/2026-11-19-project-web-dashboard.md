# Project Web Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive Gen Z pastel project dashboard with manual editing and persistent browser storage.

**Architecture:** A React/Vite SPA reads a versioned dashboard model through focused storage helpers. Board, Detail, Report, and Edit views receive shared data and callbacks from `App`; the edit view uses a draft so Cancel is non-destructive.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, Phosphor Icons, Fontsource Montserrat, CSS.

**Spec:** `docs/superpowers/specs/2026-11-19-project-web-dashboard-design.md`

## Global Constraints

- Use Montserrat for all UI typography.
- Match the selected Gen Z pastel mock and do not apply Jasindo color restrictions.
- Store manual edits under one versioned local-storage key.
- Preserve the supplied channel/product content and 19 November 2026 date context.
- Use Phosphor icons; no handcrafted SVG or CSS icon art.

## Review Focus

- Corrupt or missing local-storage payload falls back to defaults without crashing.
- Numeric inputs remain within progress/count ranges and never render `NaN`.
- Switching channels keeps the selected read or edit context coherent.
- Cancel leaves persisted data unchanged; Reset restores exact defaults.
- Narrow viewports stack controls without horizontal page overflow.

---

### Task 1: Dashboard data model and persistence

**Files:**
- Create: `src/data/dashboardData.js`
- Test: `src/data/dashboardData.test.js`

**Interfaces:**
- Produces: `DEFAULT_DASHBOARD_DATA`, `loadDashboardData(storage)`, `saveDashboardData(storage, data)`, `resetDashboardData(storage)`, `cloneDashboardData(data)`.

- [ ] Write tests for default channel contents, corrupt payload fallback, save/reload, clone isolation, and reset.
- [ ] Run focused tests and verify they fail because the module does not exist.
- [ ] Implement the minimal versioned data helpers.
- [ ] Run focused tests and the full suite.

### Task 2: Core dashboard views and navigation

**Files:**
- Create: `src/components/AppShell.jsx`
- Create: `src/components/ChannelTabs.jsx`
- Create: `src/views/BoardView.jsx`
- Create: `src/views/DetailView.jsx`
- Create: `src/views/ReportView.jsx`
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: dashboard model from Task 1.
- Produces: working channel selection and Board/Detail/Report navigation.

- [ ] Write interaction tests for initial KPI/content, channel switching, and local view navigation.
- [ ] Run tests and verify expected failures.
- [ ] Implement the minimal shell and read views using Phosphor icons.
- [ ] Run focused tests and the full suite.

### Task 3: Manual Edit Dashboard workflow

**Files:**
- Create: `src/views/EditView.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `cloneDashboardData`, `saveDashboardData`, and current channel state.
- Produces: draft editing, Save, Cancel, and Reset interactions.

- [ ] Write tests proving Save persists and updates Board, Cancel discards changes, and Reset restores defaults.
- [ ] Run tests and verify expected failures.
- [ ] Implement draft forms for Ringkasan, Produk, and Catatan with bounded numeric values.
- [ ] Run focused tests and the full suite.

### Task 4: Faithful pastel styling and responsive behavior

**Files:**
- Modify: `src/styles.css`
- Modify: `src/main.jsx`
- Modify: `package.json`

**Interfaces:**
- Consumes: view class names from Tasks 2–3.
- Produces: Montserrat typography and responsive 1664 px-to-mobile visual system.

- [ ] Add local Montserrat and Phosphor packages plus test tooling.
- [ ] Implement source-matched spacing, color tokens, radii, shadows, table density, focus/hover states, and mobile breakpoints.
- [ ] Run tests, build, and Sites worker test.

### Task 5: Browser verification and design QA

**Files:**
- Create: `design-qa.md`
- Create: `qa/implementation-dashboard.png`
- Create: `qa/implementation-edit.png`

**Interfaces:**
- Consumes: running local prototype and selected source visual.
- Produces: browser-tested dashboard with `final result: passed`.

- [ ] Open the Board at the source viewport and test channel/local navigation.
- [ ] Open Edit Dashboard, modify a product, Save, refresh, and verify persistence; exercise Cancel and Reset.
- [ ] Check browser console, desktop capture, and responsive layout.
- [ ] Compare the source and implementation together, fix all P0/P1/P2 findings, and record the final QA evidence.
- [ ] Run a fresh full verification suite before handoff.
