---
id: change-project-editor
title: Change a Project's Godot Version
sidebar_label: Change Godot version
slug: /editors/change-project-editor
description: "Change a project to another Godot release within the same major version, download an editor if needed, and keep its code editor choice."
tags:
  - guides
  - godot
  - editor-version
  - project-settings
  - custom-editor
  - dotnet
  - gdscript
---

import ThemedImage from '@theme/ThemedImage';

# Change a Project's Godot Version {#change-project-editor-version}

Godot Launcher records the editor version and edition separately for each project. A project can use an installed release, a compatible official download or a registered custom build.

<ThemedImage
  className="docs-media-frame"
  alt="Opening Project Settings and changing the Godot editor version"
  sources={{
    light: '/img/animations/change-project-editor/change-project-editor-anim_light.gif',
    dark: '/img/animations/change-project-editor/change-project-editor-anim_dark.gif',
  }}
/>

## Choose another Godot editor

:::warning Major version compatibility

The replacement editor must belong to the same Godot major version. Check project compatibility before switching releases. Migrating a Godot 3 project to Godot 4 requires the steps in the [official Godot upgrading guide](https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html).

:::

1. In **Projects**, open **Project settings** for the project.
2. On the **Project** tab, choose an installed version under **Godot Editor** or select **Browse releases** for official downloads.
3. Select **Update** for an installed version or **Install and save** for a download.

In **Browse releases**, select **Reload Release List** beside the release filters to check for new versions without changing your selection.

The selection takes effect on the next launch.

**Install and save** closes [Project Settings](../projects/project-settings.mdx) and starts a background download. Changing the selection during the download takes precedence over the original choice.

If installation fails, the project still requires the selected version. Select **Install required editor** to retry or choose an installed version.

## Use an official or custom build

Official releases and registered custom builds appear together in **Godot Editor**. The release browser shows compatible official releases from the stable and pre-release catalogues. Custom builds are useful for locally compiled or team-provided versions.

See [Custom-Built Godot Editors](./custom-editors.mdx) to register or replace one.

## Code editor integration {#keep-the-code-editor-working}

Changing Godot versions preserves the project's Visual Studio Code or VSCodium selection. If the code editor is available, the launcher updates the workspace for the new Godot version, including the build and debug configurations for .NET projects.

To choose another code editor, open [Project Settings > Code Editor](../projects/project-settings.mdx#code-editor).

If the selected editor is no longer available, see [Troubleshooting](../troubleshooting.md#project-editor-selection).

## Related guides

- [Project Settings](../projects/project-settings.mdx)
- [Editor Settings Per Project](./editor-settings.mdx)
