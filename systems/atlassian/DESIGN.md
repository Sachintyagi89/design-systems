# Atlassian Design System

Use this guide alone. Favor quick scanning and in-place updates for shared work. Keep the project, current view and active filters visible as the user moves through tasks.

## Layout and spacing

Use semantic spacing tokens in components when available. The number after `space.` is a percentage of the 8px base. Use a small set of repeatable roles instead of choosing a new size on every screen.

| Token suffix | 0 | 025 | 050 | 075 | 100 | 150 | 200 | 250 | 300 | 400 | 500 | 600 | 800 | 1000 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nominal px | 0 | 2 | 4 | 6 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 80 |

Use up to 8px to group icons, labels and controls. Use 12–24px for card insets and neighboring objects, then 32–80px for larger structural breaks. Restrict negative values to deliberate overlap or alignment corrections.

The grid sits in the main work area. Its breakpoint follows viewport width. From 320px use 2 columns, from 480px use 6, and from 1024px use 12. Narrow layouts use 12px gutters and 16px margins. The usual desktop values are 16px and 32px respectively. Align containers to columns and space their contents independently.

## Visual language

Use a concise page title, a prominent creation command, a modest filter strip and clear task labels. Keep metadata subdued but readable. Pair a small status label with a semantic color and reserve strong emphasis for what needs attention. Prefer gentle neutral backdrops and minimal elevation. Use the project's theme roles for foregrounds, borders, status and focus. Keep hover-only commands reachable by keyboard.

## Example implementation

For a sprint board, three equal columns can each span four desktop grid units. Use a single status view or stacked groups on narrow screens. Preserve the chosen issue and active filters when the detail view changes from a side panel to a new route.

```css
.board { --s100: .5rem; --s150: .75rem; --s200: 1rem;
  display: grid; gap: var(--s200); }
.lane { display: flex; flex-direction: column; gap: var(--s100); min-inline-size: 0; }
.issue { padding: var(--s150); }
@media (min-width: 64rem) {
  .board { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
```

## Acceptance check

Can someone move an issue without dragging, undo a change, and return focus to that issue? Test long names and empty lanes, and distinguish “no matches” from a new project. Give initials and icons accessible names.

## Sources

[Spacing from the post](https://atlassian.design/foundations/spacing/) · [Grid](https://atlassian.design/foundations/grid/) · [Typography](https://atlassian.design/foundations/typography/) · [Color](https://atlassian.design/foundations/color/) · [Atlassian terms](https://atlassian.design/license)

Independent implementation guide. The CSS uses local aliases. This repository includes no Atlassian packages, logos or proprietary visual assets.
