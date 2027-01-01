---
id: install-git
sidebar_label: Install Git
title: "Install Git for Godot Launcher"
description: "Check which version of Git Godot Launcher detects, install or update Git, and rescan it in Settings."
slug: "/integrations/install-git"
tags:
  - guides
  - git
  - setup-guide
---

import ThemedImage from '@theme/ThemedImage';

# Install Git for Godot Launcher {#installing-git}

Godot Launcher's Git features require **Git 2.46.0 or later**. Without Git, you can still create local projects, [add projects from disk](../projects/add-existing-project.mdx), and [manage GitHub connections](../settings/connections.mdx).

## Check whether Git is installed

Open **Settings > Tools** to check the detected Git version and executable path. If Git is **Available**, [skip to project setup](#initialize-a-repository).

If Git is missing, follow the [installation instructions for your operating system](https://git-scm.com/install/). If the launcher shows **Update required** or **Unrecognised version**, select **Download Git** to open the same page. Godot Launcher does not install or update Git.

<ThemedImage
  className="docs-media-frame"
  alt="Git in Settings > Tools showing Update required and the Download Git link below the detected version"
  sources={{
    light: '/img/screenshots/screen_settings_tools_git_update_required_light.webp',
    dark: '/img/screenshots/screen_settings_tools_git_update_required_dark.webp',
  }}
/>

## Rescan in Godot Launcher

After installing or updating Git, open **Settings > Tools** and select **Rescan Git**. If the status does not change to **Available**, see [Git troubleshooting](../troubleshooting.md#git).

## Project repositories {#initialize-a-repository}

[Git setup for Godot projects](./using-git-with-godot-launcher.mdx) covers repository initialisation, commit identities and Git LFS.

## Related guides

- [Create a New Godot Project](../projects/create-project.mdx)
- [Add an Existing Project](../projects/add-existing-project.mdx)
- [Project Settings](../projects/project-settings.mdx)
