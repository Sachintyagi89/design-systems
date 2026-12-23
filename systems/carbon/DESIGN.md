# IBM Carbon

Use this guide alone. Organize the interface around the data people compare, the decisions they make and the actions they take on selected rows.

## Layout and spacing

Carbon uses two complementary scales. The 2x Grid gives whole regions common edges using an 8px mini unit. The finer component scale below handles space inside and between controls.

| Minimum width in px | 320 | 672 | 1056 | 1312 | 1584 |
| --- | --- | --- | --- | --- | --- |
| Columns | 4 | 8 | 16 | 16 | 16 |
| Outer margin in px | 0 | 16 | 16 | 16 | 24 |
| Padding in px | 16 | 16 | 16 | 16 | 16 |

| Spacing suffix | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nominal px | 2 | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 48 | 64 | 80 | 96 | 160 |

Use the installed Carbon tokens, for example `$spacing-05` for 1rem. Have the parent stack own the gap. Change the token a region uses at a breakpoint while keeping token definitions stable. Join related regions edge to edge. For visually independent sections, a full gutter combines two 16px insets.

## Visual language

Choose productive typography for app screens, expressive styles for storytelling. Prefer IBM Plex Sans when available. Use mono selectively for IDs or code and tabular figures for aligned values. Build hierarchy from square edges, precise type, neutral color layers and thin dividers. Reserve a strong fill for the principal action. Use the project's semantic status tokens with text and symbols.

## Example implementation

For service health, place the headline and time range over aligned trend and alert panels. Follow them with a full-width data table. Keep table search near filters. Expose batch actions once rows are selected. A compact layout can stack the panels while preserving the comparison order.

```css
.metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.metrics > * { grid-column: span 4; padding: 1rem; }
@media (min-width: 42rem) {
  .metrics { grid-template-columns: repeat(8, minmax(0, 1fr)); }
}
@media (min-width: 66rem) {
  .metrics { grid-template-columns: repeat(16, minmax(0, 1fr)); }
  .metrics > .trend { grid-column: span 12; }
}
```

## Acceptance check

Test sorting with screen-reader labels, keyboard row selection, filtered empty results and service failure. Keep scrollable wide tables inside a labeled region. Provide an accessible text summary or equivalent values for charts and preserve headers and units.

## Sources

[Spacing from the post](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview) · [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) · [Typography](https://carbondesignsystem.com/elements/typography/overview/) · [Data tables](https://carbondesignsystem.com/components/data-table/usage/)

Independent implementation guide. The service dashboard and CSS are examples.
