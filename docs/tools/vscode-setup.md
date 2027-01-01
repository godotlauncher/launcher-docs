---
id: vscode-setup-for-godot
sidebar_label: VS Code Setup
title: "Visual Studio Code Setup for Godot"
description: "Set up Visual Studio Code for a Godot Launcher project and understand the workspace files it maintains."
slug: "/integrations/vscode-setup-for-godot"
tags:
  - guides
  - code-editor
  - vscode
  - editor-setup
  - troubleshooting
---

import ThemedImage from '@theme/ThemedImage';

# Visual Studio Code Setup for Godot

Godot Launcher can configure [Visual Studio Code](https://code.visualstudio.com/) (VS Code) as the external script editor for a Godot project. The integration includes workspace settings, debug configurations and extension recommendations.

## Install Visual Studio Code

1. [Install VS Code](https://code.visualstudio.com/download).
2. In **Settings > Code Editors**, select **Rescan** on the **Visual Studio Code** card and enable the editor.

Select the star to use VS Code as the default for new projects. [Code Editor Settings](../settings/code-editors.mdx) covers custom executable paths and script navigation arguments.

## Choose VS Code for a project

For new projects, select **Visual Studio Code** under **New Project > Code Editor**. For existing projects, select **Visual Studio Code** under **Project Settings > Code Editor** and select **Update**.

<ThemedImage
  className="docs-media-frame"
  alt="Project Settings Code Editor tab with Visual Studio Code selected"
  sources={{
    light: '/img/screenshots/screen_projects_settings_code_editor_light.webp',
    dark: '/img/screenshots/screen_projects_settings_code_editor_dark.webp',
  }}
/>

The next time the launcher opens the project, Godot opens scripts in VS Code. To restore Godot's built-in script editor, select **None** and **Update**. This preserves existing `.vscode` files.

## Workspace files and extension recommendations

The launcher configures the following files in the project's `.vscode` directory.

| File | Configuration |
| --- | --- |
| `settings.json` | Path to the project's Godot executable and language server settings |
| `extensions.json` | Recommendations for Godot Tools, a Godot theme and, for .NET projects, Microsoft C# |
| `launch.json` | GDScript launch profile and, for .NET projects, a C# debug configuration |
| `tasks.json` | Build task for .NET projects |

Install the recommended extensions from VS Code. The launcher adds **GDScript: Launch** if the workspace lacks a compatible launch profile. [Project Ports](../settings/project-ports.mdx) can also add a separate profile for debugging through the running Godot editor.

Switching from VSCodium replaces the entries managed for that editor. Other valid settings, recommendations, tasks and launch configurations are preserved.

For manual Godot Tools configuration, see the [Godot Tools extension documentation](https://marketplace.visualstudio.com/items?itemName=geequlim.godot-tools#godot-tools).

For editor detection and project setup recovery, see [Troubleshooting](../troubleshooting.md#code-editors).

## Related guides

- [Code Editor Settings](../settings/code-editors.mdx)
- [Project Settings](../projects/project-settings.mdx)
- [Project Ports](../settings/project-ports.mdx)
- [VSCodium Setup for Godot](./vscodium-setup.md)
