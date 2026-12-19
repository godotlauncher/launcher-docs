---
id: install-git
sidebar_label: Install Git
title: "Install Git for Godot Launcher"
description: "Install Git, rescan it in Godot Launcher, and check that it is available for creating and importing project repositories."
slug: "/integrations/install-git"
tags:
  - guides
  - git
  - setup-guide
---

# Install Git for Godot Launcher {#installing-git}

Godot Launcher uses the system Git installation to create and import repositories and display repository status in **Projects**.

## Check whether Git is installed

```bash
git --version
```

If the command is not found, install Git from the [official Git downloads page](https://git-scm.com/downloads) and follow the instructions for your operating system.

## Rescan in Godot Launcher

After installing Git, open **Settings > Tools** and select **Rescan Git**. If the status does not change to **Available**, see [Git troubleshooting](../troubleshooting.md#git).

## Project repositories {#initialize-a-repository}

[Git setup for Godot projects](./using-git-with-godot-launcher.mdx) covers repository initialisation, commit identities and Git LFS.

## Related guides

- [Create a New Godot Project](../projects/create-project.mdx)
- [Add an Existing Project](../projects/add-existing-project.mdx)
- [Project Settings](../projects/project-settings.mdx)
