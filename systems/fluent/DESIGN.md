# Microsoft Fluent 2

Use this guide alone for a productivity interface. Make the object in focus, the available commands and the current selection clear at a glance.

## Layout and spacing

- Start with a navigation region, main work surface and optional inspector. Put the title and command bar directly above the active content. Scope commands to the selection they affect.
- Align labels, lists and work surfaces to a few shared edges. A column grid can flex while the outer margins and gutters remain consistent within a size band.
- Use a four-unit base. The web ramp includes 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52 and 56 px. The 2, 6 and 10 steps help align icon bounds. Use the equivalent native platform units when applicable.
- The layout guide groups widths at 320, 480, 640, 1024, 1366 and 1920 px. Choose transitions based on how the actual content fits. Move secondary commands to an accessible overflow menu, then collapse the inspector and navigation as needed. Preserve a direct path to each command.

## Visual language

Use Segoe UI where available with the platform UI font as fallback. Web Body 1 is 14/20, Caption 1 is 12/16 and Subtitle 1 is 20/26 in pixels. Use semibold for hierarchy. Keep text and icon contrast strong on restrained neutral layers. A brand fill identifies the primary command. Apply subtle fill or a selection marker to the current item and a separate visible focus ring. Use modest control radii and give temporary surfaces like menus a clear boundary and restrained elevation.

## Example implementation

For a file manager, place New and Upload above the file list. Selecting a file reveals contextual commands such as Share. Keep the name flexible and align file metadata. Use a real table or the project's existing accessible grid. When Fluent UI is present use its theme tokens and controls. A web fallback could start with these values.

```css
.workspace { font: .875rem/1.25rem "Segoe UI", system-ui, sans-serif; }
.commands { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; }
.file-view { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
@media (min-width: 64rem) {
  .file-view { grid-template-columns: 14rem minmax(0, 1fr); gap: 1.5rem; }
}
```

## Acceptance check

Try multiselect, narrow the viewport, open overflow with a keyboard and dismiss it. Return focus to its trigger. Keep selection and command availability consistent, including during loading, permission errors and empty folders.

## Sources

[Layout from the post](https://fluent2.microsoft.design/layout) · [Typography](https://fluent2.microsoft.design/typography) · [Color](https://fluent2.microsoft.design/color) · [Shapes](https://fluent2.microsoft.design/shapes)

Independent implementation guide. The file manager and CSS are examples.
