---
id: update-states
sidebar_label: Update States
title: Godot Launcher Update States
slug: /reference/update-states
description: "Look up Godot Launcher update status messages and the controls for downloading, installing, skipping, or retrying an update."
tags:
  - launcher-updates
  - reference
---

# Godot Launcher Update States

Godot Launcher shows update messages in **Settings > Updates**. When an update is available or needs attention, select **Update** in the sidebar to open its details and actions. During a download, this control shows **Downloading**, with a percentage when progress is known.

Automatic checks are enabled by default. You choose when to download an update and restart to install it.

In the update panel, **Read release notes** opens the notes for the offered version in your browser. From 1.15 onwards, each minor version has one page for its prereleases, stable release and patches.

## States

| State | Meaning | User action |
| --- | --- | --- |
| Checking | The launcher is checking for a newer release. | No action required. |
| No updates available | No update is available for your computer on the selected channel. A newer release may require a newer operating system or still be rolling out. | No action required. |
| Update available | A newer version is available for download. | Select **Download update** or **Skip this version**. |
| Downloading | The download continues when the panel is closed. | Select **Downloading** in the sidebar to check progress. |
| Ready to install | Installation requires a restart. | Select **Restart and install** in the panel or **Restart now** in Settings. Select **Later** to defer installation. |
| Manual update required | The app cannot install the update on this rpm-ostree system. | Select **Download manually** in the panel or **Open download page** in Settings and install the package manually. |
| Error | The update could not be checked, downloaded, or installed. | Open the sidebar panel to read the error. **Retry**, when available, repeats the failed check, download, or installation. If the failed operation is unknown, use **Check for updates** in Settings to start a new check. |

Closing the panel, including selecting **Later**, does not skip the update or cancel a download. A downloaded update remains ready to install.

When you select **Skip this version**, the status changes to **No updates available**. Background checks show the same message for that version. Select **Check for updates** to see it again if it is still available, or **Unskip skipped update** to restore background reminders.

## Stable and prerelease channels

- Stable releases are offered by default.
- Enable **Receive beta updates** in **Settings > Updates** to include beta builds.
- Turning **Receive beta updates** off returns future checks to stable releases. It does not downgrade the installed version.

## rpm-ostree systems

On rpm-ostree Linux systems, the launcher can check for updates, but installation requires a manual download. You can still use **Skip this version** when the message includes a version number.

## More details

For installation steps and recovery if updates keep failing, see [Update Godot Launcher](../updates/manage-launcher-updates.mdx).
