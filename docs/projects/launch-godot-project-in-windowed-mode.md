---
id: launch-godot-project-in-windowed-mode
title: "Open the Godot Editor in Windowed Mode"
description: "Start the Godot editor in windowed mode when opening a project from Godot Launcher."
sidebar_label: Windowed Editor
slug: "/projects/launch-godot-project-in-windowed-mode"
tags:
  - godot
  - godot-project-setup
  - quality-of-life
---

import ThemedImage from '@theme/ThemedImage';

# Open the Godot Editor in Windowed Mode {#launch-a-godot-project-in-windowed-mode}

The **Windowed editor** option in Godot Launcher passes `--windowed` to the Godot editor. The game's display settings are unaffected.

## Change the project setting

In **Projects**, open the project's settings, enable **Launch > Windowed editor** and select **Update**.

<ThemedImage
  className="docs-media-frame"
  alt="Enabling windowed mode from the Launch tab in Project Settings"
  sources={{
    light: '/img/animations/windowed-mode/windowed-mode-anim_light.gif',
    dark: '/img/animations/windowed-mode/windowed-mode-anim_dark.gif',
  }}
/>

The **Windowed** badge identifies projects with this option enabled. The setting applies on the next launch from the main window or system tray.

## Startup window state {#when-to-enable-it}

Enable this option to start the editor in a window even if the previous session used full screen. When disabled, Godot determines the initial window state.

## Related guides

- [Project Settings](./project-settings.mdx)
- [Godot command-line display options](https://docs.godotengine.org/en/4.4/tutorials/editor/command_line_tutorial.html#display-options)
