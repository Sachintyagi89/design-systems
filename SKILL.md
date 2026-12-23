---
name: design-systems
description: Apply one of six UI design systems from Sachintyagi89/design-systems to a requested build or review. Use when the user shares this repo or asks to select its Apple HIG, Material 3, Fluent 2, Carbon, Atlassian or Ant Design guide.
---

# Choose one design system

When the user links the catalog without selecting a system, offer these six choices in one question. If they name a system, paste a guide URL, or include a picker fragment such as `#carbon`, open just that guide. If the intended screen is missing, ask what to build.

| Choice | File next to this skill | Good fit |
| --- | --- | --- |
| Apple HIG, iOS or `apple` | [Apple](systems/apple/DESIGN.md) | Native-feeling settings, lists and detail views |
| Google Material 3, M3 or `material` | [Material](systems/material/DESIGN.md) | Adaptive apps with destinations and panes |
| Microsoft Fluent 2 or `fluent` | [Fluent](systems/fluent/DESIGN.md) | Command bars and document work |
| IBM Carbon or `carbon` | [Carbon](systems/carbon/DESIGN.md) | Dense tables, charts and operations |
| Atlassian, ADS or `atlassian` | [Atlassian](systems/atlassian/DESIGN.md) | Collaborative work and issue tracking |
| Ant Design, antd or `ant` | [Ant](systems/ant/DESIGN.md) | Complex forms and admin workflows |

For a remote read, replace SYSTEM with the listed lowercase key in `https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/SYSTEM/DESIGN.md`. When the guide is already in the prompt, use it directly.

Apply the selected guide to the user's task in their project. Preserve existing functionality, platform conventions, dependencies and brand constraints. Map visual roles into the project's components and tokens. For new work, follow the hierarchy and responsive behavior before picking colors. Treat web examples as adjustable starting points. Check the primary task at narrow and wide sizes and with keyboard focus. When only reviewing, report the most consequential gaps and specific fixes.
