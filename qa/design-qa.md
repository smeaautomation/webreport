# Design QA — Project Web Dashboard

## Evidence

- Source visual truth: `C:\Users\2994\.codex\generated_images\01a1f1c9-e0a6-71d1-9c16-7871a20a36dc\exec-f0a93618-218f-45d5-9280-3c8c32f94ef6.png`
- Desktop implementation: `qa/implementation-board-desktop.jpg`
- Edit page implementation: `qa/implementation-edit-desktop.jpg`
- Mobile implementation: `qa/implementation-board-mobile.jpg`
- Desktop test viewport: 1664 × 932 CSS px
- Mobile test viewport: 390 × 844 CSS px
- Browser density: 1.0 DPR
- Source pixels: 1673 × 940
- Desktop screenshot pixels: 1648 × 939 (browser content width excludes the vertical scrollbar)
- Mobile full-page pixels: 384 × 2204
- State captured: Internal / Board, default data; editor captured on Rekanan / Ringkasan.

The source and desktop implementation were reviewed together in one comparison input. Their effective scale differs by about 1.5% in width and 0.1% in height, so no additional density normalization was necessary.

## Full-view comparison

The implementation preserves the selected visual direction:

- off-white/lilac canvas with white floating surfaces;
- Montserrat typography with dark-plum hierarchy;
- pastel powder-blue, mint, lavender, peach, blush, and butter accents;
- three summary KPI cards;
- vertical product table, progress ring, blockers, and nearest milestones;
- channel and view controls in the same reading order as the source.

The source's `Update Status` control is intentionally replaced by `Edit Dashboard` above the summary. This is a deliberate product change requested by the user and opens a complete manual editing page.

## Focused-region evidence

No separate crop was needed: the near-identical desktop dimensions keep the navigation, KPI row, product list, ring chart, blockers, and milestone cards legible in the full-view comparison. The dedicated editor and mobile screenshots provide focused evidence for the two states not present in the source visual.

## Findings and iteration history

### P0

- None.

### P1

- Initial runtime rendering was blocked by an invalid icon export (`ArchiveBox`). Replaced it with the supported `Archive` icon and added browser verification. Resolved.

### P2

- The production layout uses slightly tighter table typography than the generated reference so all nine products remain visible at the target viewport. Legibility and hierarchy remain intact.
- The editor is intentionally more form-dense than the board and uses the same pastel system, spacing, and typography.

No open P0, P1, or P2 visual defects remain.

## Functional browser QA

- Internal, Eksternal, and Rekanan switching verified.
- Board, Detail Produk, and Report switching verified.
- Edit Dashboard opens and exposes Ringkasan, Produk, and Catatan sections.
- A temporary edit was saved, reflected on Board, survived a browser reload, and was then restored to the default example value.
- Desktop and mobile layouts verified; mobile document width remains within the viewport (`384px` content width at a `390px` viewport).
- Browser console: no errors or warnings.

## Automated verification

- `pnpm test`: 13/13 tests passed.
- `pnpm test:sites`: 4/4 tests passed.
- `pnpm build`: production build passed; Sites package prepared.
- Non-blocking build note: the primary JavaScript chunk is 622.36 kB before gzip (185.02 kB gzip), so future code splitting may improve first-load performance.

## Final result

**Passed.**
