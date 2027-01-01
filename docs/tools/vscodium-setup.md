---
id: vscodium-setup-for-godot
sidebar_label: VSCodium Setup
title: "VSCodium Setup for Godot"
description: "Set up VSCodium for a Godot Launcher project and understand the workspace files it maintains."
slug: "/integrations/vscodium-setup-for-godot"
tags:
  - guides
  - code-editor
  - vscodium
  - editor-setup
  - troubleshooting
  - dotnet
---

import ThemedImage from '@theme/ThemedImage';

# VSCodium Setup for Godot

Godot Launcher can configure [VSCodium](https://vscodium.com/) as the external script editor for a Godot project. The integration uses Open VSX for extension recommendations and supports GDScript and C#.

## Install VSCodium

1. [Install VSCodium](https://vscodium.com/install).
2. In **Settings > Code Editors**, select **Rescan** on the **VSCodium** card and enable the editor.

Select the star to use VSCodium as the default for new projects. [Code Editor Settings](../settings/code-editors.mdx) covers custom executable paths and script navigation arguments.

## Choose VSCodium for a project

For a new project, select **VSCodium** from **Code Editor** in the **New Project** drawer.

<ThemedImage
  className="docs-media-frame"
  alt="New Project drawer with Visual Studio Code and VSCodium in the Code Editor selector"
  sources={{
    light: '/img/screenshots/screen_projects_new_project_code_editor_options_light.webp',
    dark: '/img/screenshots/screen_projects_new_project_code_editor_options_dark.webp',
  }}
/>

For existing projects, select **VSCodium** under **Project Settings > Code Editor** and select **Update**. The next time the launcher opens the project, Godot opens scripts in VSCodium.

To restore Godot's built-in script editor, select **None** and **Update**. This preserves existing `.vscode` files.

## Workspace files and extension recommendations

The launcher configures the following files in the project's `.vscode` directory.

| File | Configuration |
| --- | --- |
| `settings.json` | Path to the project's Godot executable and language server settings |
| `extensions.json` | Recommendations for [Godot Tools](https://open-vsx.org/extension/geequlim/godot-tools) and, for .NET projects, [DotRush](https://open-vsx.org/extension/nromanov/dotrush) |
| `launch.json` | GDScript launch profile and, for .NET projects, a C# attach configuration |
| `tasks.json` | VSCodium build task for .NET projects |

Install the recommended extensions from Open VSX in VSCodium. The launcher adds **GDScript: Launch** if the workspace lacks a compatible launch profile. [Project Ports](../settings/project-ports.mdx) can also add a separate profile for debugging through the running Godot editor.

Switching from Visual Studio Code replaces the entries managed for that editor. Other valid settings, recommendations, tasks and launch configurations are preserved.

## Imported projects

Several editors share the `.vscode` directory. Its presence alone does not identify a VSCodium project. Check the selection in **Project Settings > Code Editor** after import.

For editor detection and project setup recovery, see [Troubleshooting](../troubleshooting.md#code-editors).

## Related guides

- [Code Editor Settings](../settings/code-editors.mdx)
- [Project Settings](../projects/project-settings.mdx)
- [Project Ports](../settings/project-ports.mdx)
- [Visual Studio Code Setup for Godot](./vscode-setup.md)
