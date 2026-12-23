# Six design systems for Codex and Claude

**[Open the design system picker →](https://sachintyagi89.github.io/design-systems/)** · [Watch with sound (13s)](https://sachintyagi89.github.io/design-systems/media/ai-controls.mp4)

<a href="https://sachintyagi89.github.io/design-systems/media/ai-controls.mp4">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="media/ai-controls.png">
    <img src="media/ai-controls.gif" width="100%" alt="Six versions of an AI workspace switch from GPT-5.4 to Claude Sonnet, attach an eclipse image, then preview a website switching from light to dark and back. Watch with sound.">
  </picture>
</a>

Select one preview, describe your project and click **Copy prompt**. Paste it into Codex or Claude. Choose **Full guide** if your assistant can’t open URLs. No install or GitHub login is needed. Your project description stays in the browser until you copy it.

<details>
<summary>Try the model picker, image attachment and theme switcher</summary>

Choose a design system in the picker. Paste this into the project field and copy the resulting prompt into Codex or Claude.

```text
Build a small interactive prototype of an AI workspace. Let me switch
between GPT-5.4, Claude Sonnet and Gemini Pro without losing my draft.
Support image uploads by drag-and-drop or file picker. Show the thumbnail,
filename and a remove button.

When I send “Add a dark mode switch”, show a local website preview with
a sun and moon toggle. Animate an eclipse as the theme changes. Keep
the toggle keyboard accessible and respect reduced motion. Use local
demo data. No model API or server upload is needed.
```

Try it with [the eclipse artwork from the video](media/eclipse.png). Use the same prompt with a second guide to compare the selection, attachment and transition.

</details>

<details>
<summary>Try the music player example</summary>

[Watch the music player demo with sound](https://sachintyagi89.github.io/design-systems/media/six-players.mp4) · [Silent preview](media/six-players.gif) · [Still image](media/six-players.png)

Choose a system in the picker, then paste this into the project field.

```text
Build a compact music player with album art, a play button, a three-song queue
and a favorite button. Show what changes when I press play, pick another
song from the queue and favorite it. Keep the current song visible and give
me a clear confirmation. Support keyboard controls and reduced motion.
```

To compare two systems, keep the songs and artwork the same. Watch where the queue opens and how the player confirms a favorite.

</details>

Or paste the repo link directly into an assistant with web access.

```text
Use https://github.com/Sachintyagi89/design-systems and choose Carbon.
Build a service dashboard with a traffic chart, a status table and a time filter.
```

Replace Carbon and the task with your choice. Click a preview to start with that system.

<table>
<tr>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#apple"><img src="systems/apple/preview.svg" alt="Apple HIG example" width="100%"><br><strong>Apple HIG</strong></a><br>Settings, navigation and native apps<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/apple/DESIGN.md">Raw guide</a></td>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#material"><img src="systems/material/preview.svg" alt="Material 3 example" width="100%"><br><strong>Material 3</strong></a><br>Adaptive layouts and mobile apps<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/material/DESIGN.md">Raw guide</a></td>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#fluent"><img src="systems/fluent/preview.svg" alt="Fluent 2 example" width="100%"><br><strong>Fluent 2</strong></a><br>Files, toolbars and productivity apps<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/fluent/DESIGN.md">Raw guide</a></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#carbon"><img src="systems/carbon/preview.svg" alt="Carbon example" width="100%"><br><strong>Carbon</strong></a><br>Data tables and monitoring dashboards<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/carbon/DESIGN.md">Raw guide</a></td>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#atlassian"><img src="systems/atlassian/preview.svg" alt="Atlassian example" width="100%"><br><strong>Atlassian</strong></a><br>Project boards and team workflows<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/atlassian/DESIGN.md">Raw guide</a></td>
<td width="33%" valign="top"><a href="https://sachintyagi89.github.io/design-systems/#ant"><img src="systems/ant/preview.svg" alt="Ant Design example" width="100%"><br><strong>Ant Design</strong></a><br>Admin panels and complex forms<br><a href="https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/ant/DESIGN.md">Raw guide</a></td>
</tr>
</table>

## Use a single link

Click **Raw guide** above and paste its URL with your request. The file includes layout decisions, spacing, type, component behavior, an implementation example, checks and links to the official sources.

```text
Use https://raw.githubusercontent.com/Sachintyagi89/design-systems/main/systems/material/DESIGN.md
Build a responsive inbox. Keep the selected message open when the window changes size.
```

If your assistant cannot fetch links, paste the guide text. If you already use skills, the repository root also contains an optional [SKILL.md](SKILL.md) for [Codex](https://developers.openai.com/codex/skills/) and [Claude Code](https://code.claude.com/docs/en/skills).

## For coding assistants

If the user links this repo without naming a system, offer the six choices above in one question. Read only the selected `systems/<key>/DESIGN.md` from the table below. If the task is missing, ask what to build. Apply the guide to the target project, keeping its existing stack and behavior.

## Sources and scope

Inspired by [@jackluos3lpo’s six references](https://x.com/jackluos3lpo/status/2135264321584128336). The original links focus on layout and spacing. These are independent implementation guides and original interface examples. The videos illustrate design choices in fictional interfaces. The workspace simulates model selection and the website preview. [Matteo’s switch](https://x.com/matteodotsui/status/2131776178218561556) inspired the eclipse transition. Brand marks identify the systems and models and use [Simple Icons](https://github.com/simple-icons/simple-icons) and original vector shapes. For platform-specific details, use the upstream documentation in the chosen guide.

| Key | Official reference |
| --- | --- |
| [`apple`](systems/apple/DESIGN.md) | [Apple HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout) |
| [`material`](systems/material/DESIGN.md) | [Material 3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview) |
| [`fluent`](systems/fluent/DESIGN.md) | [Fluent 2 · Layout](https://fluent2.microsoft.design/layout) |
| [`carbon`](systems/carbon/DESIGN.md) | [Carbon · Spacing](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview) |
| [`atlassian`](systems/atlassian/DESIGN.md) | [Atlassian · Spacing](https://atlassian.design/foundations/spacing/) |
| [`ant`](systems/ant/DESIGN.md) | [Ant Design · Layout](https://ant.design/docs/spec/layout/) |
