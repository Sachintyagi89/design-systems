# Apple Human Interface Guidelines

Use this guide alone to build the requested interface. Start with the user's primary object and the next action they need. Prefer native platform components. For the web, translate the hierarchy and interaction to familiar browser controls.

## Layout and navigation

- Put the current location and most important content high on the leading edge. Use directional insets so reading order mirrors in right-to-left locales.
- A phone shows a navigable list or a focused detail. Back restores list position and selection. A wider window can show a sidebar, list and detail if each has useful reading width. Preserve drafts when the layout changes.
- Keep controls inside safe areas. Backgrounds can extend behind system bars. Check the keyboard, landscape, split views and text enlargement. Size classes describe available space and can change without a device change.
- Use a tab bar for stable peer destinations. Put actions like Add or Edit in the relevant toolbar. Use a sheet for a bounded task with a clear way to cancel and finish.

## Visual language

Use system type with Dynamic Type on native platforms. On iOS a 17 pt body is a useful default. Use a larger leading title and quieter secondary labels. Align icons and text to a common inset and separate rows with a fine inset rule. Put related settings on one surface with space between groups. Reserve accent tint for actionable or selected elements. Choose semantic backgrounds and labels for light and dark appearances. Let native navigation controls supply platform materials where supported. Keep reading surfaces stable and legible.

## Example implementation

For SwiftUI, pair a selection-bound `List` with `NavigationSplitView`. Use `Form`, `Section`, `Toggle` and text styles for settings. Keep models outside transient panes. On the web these are illustrative defaults, in CSS units rather than device points.

```css
.settings {
  font: 1.0625rem/1.35 system-ui, sans-serif;
  padding-inline: 1rem;
  padding-bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
}
.settings-group { border-radius: .875rem; background: var(--group-surface); }
.settings-row {
  display: flex; align-items: center; gap: .75rem;
  min-block-size: 2.75rem; padding: .5rem 1rem;
}
.settings-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
```

Bind the surface variable to the project's elevated group color. Keep touch areas generous and allow rows to grow. A switch commits a setting immediately. A disclosure opens a destination. Keep a single interactive target per setting and programmatically name it. Show a recoverable error if persistence fails.

## Acceptance check

Can someone with larger text change a setting, open a detail and go back without losing context? Verify that the last action remains reachable above the keyboard and that reduced transparency leaves controls distinct.

## Sources

[Layout from the post](https://developer.apple.com/design/human-interface-guidelines/layout) · [Readable layout documentation](https://developer.apple.com/design/human-interface-guidelines/layout.md) · [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [Color](https://developer.apple.com/design/human-interface-guidelines/color)

Independent implementation guide. Example values and interface choices are local starting points.
