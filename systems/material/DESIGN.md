# Google Material Design 3

Use this guide alone. First identify which content people navigate between, what they act on, and which information they need to see together. Adapt to the available window.

## Choose a layout

| Task | Narrow window | Wide window |
| --- | --- | --- |
| Browse and inspect, such as mail | A list opens the selected detail with Back | Show list and detail together with a clear current item |
| Scan a feed of equal items | Scroll one column | Add columns as cards reach their useful minimum width |
| Work on a primary object | Open supporting controls on demand | Dock a supporting pane beside the main content |

Android width classes use dp. Compact is below 600, medium begins at 600, expanded at 840, large at 1200 and extra large at 1600. Also consider available height. A compact-height landscape screen may need less navigation chrome. When resizing, preserve the selected ID, scroll position and unsaved work. Native Compose projects can use `ListDetailPaneScaffold` or `SupportingPaneScaffold` and adaptive navigation.

## Visual language

- Use a bottom navigation bar on small windows and a rail when width permits. For many destinations consider a navigation drawer. Distinguish selection with both shape and tone.
- Work in color-role pairs such as primary with on-primary and secondary-container with on-secondary-container. Use tonal surfaces to express layers. Generate appropriate schemes for dark mode and system color where available.
- Use Material title, body and label styles. Keep large display text for rare focal content. Choose coherent corner sizes and a consistent icon weight. A filled button or a single floating action button can carry the main action. Keep supporting actions quieter.
- Show visible focus, pressed and selected states. Give transient feedback with a snackbar and an undo action where reversible. On touch interfaces, leave enough space around controls.

## Example implementation

For a web inbox, use one source of truth for the current message. At compact widths set the inactive region to hidden and return focus on Back. At wider widths expose both regions. These CSS thresholds approximate a web layout and can be tuned independently of Android units.

```css
.inbox { display: grid; gap: 1rem; grid-template-columns: minmax(0, 1fr); }
.inbox > * { min-inline-size: 0; }
@media (min-width: 52.5rem) {
  .inbox { grid-template-columns: minmax(16rem, 2fr) minmax(0, 3fr); }
}
.feed { display: grid; gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); }
```

## Acceptance check

Open a message, start a draft, resize across the pane boundary and return. Verify the same draft, selected destination, readable color pairs and focus order. Check both zero results and a long translated title.

## Sources

[Canonical layouts from the post](https://m3.material.io/foundations/layout/canonical-examples/overview) · [Android canonical examples](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) · [Window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) · [Material 3 themes](https://developer.android.com/develop/ui/compose/designsystems/material3)

Independent implementation guide. The web recipe is illustrative.
