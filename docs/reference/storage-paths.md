---
id: storage-paths
title: Storage Paths and Files
slug: /reference/storage-paths
description: "Find Godot Launcher configuration files, editor and project folders, export template storage paths, and portable project metadata."
tags:
  - configuration
  - launcher-settings
  - reference
---

# Storage Paths and Files

Godot Launcher stores its configuration in `<home>/.gd-launcher`. Project files, editor installations and export templates use separate directories.

## Default folders

| Purpose | Default path |
| --- | --- |
| New projects | `<home>/Godot/Projects` |
| Downloaded editor installs | `<home>/Godot/Editors` |
| Godot Launcher configuration files | `<home>/.gd-launcher` |

On Windows, `<home>` is your user profile folder, such as `C:\Users\You`. On Linux and macOS, `<home>` is your home directory, such as `/home/you` or `/Users/you`.

You can change the project and editor install locations from [Godot Launcher Settings](../settings/launcher-settings.mdx).

## Shared export templates

Official export templates use Godot's normal per-user location by default:

| System | Default template folder |
| --- | --- |
| Windows | `%APPDATA%\Godot\export_templates` |
| macOS | `~/Library/Application Support/Godot/export_templates` |
| Linux | `$XDG_DATA_HOME/godot/export_templates`, or `~/.local/share/godot/export_templates` when `XDG_DATA_HOME` is unset or is not absolute |

Each collection has a folder named for its full Godot version and edition, such as `4.7.stable` or `4.7.stable.mono`. It can contain a selection of template files rather than every supported platform.

To relocate templates independently of the editor installation, open **Settings > Export Templates**. After a move, a directory link at Godot's default location points to the new storage directory. Windows uses directory junctions. Select **Move back to Godot's default location** in **Settings > Export Templates** to restore the original location.

In each project's editor directory, `editor_data/export_templates` links to the shared Official collection or contains separate links for individual versions. During migration, each version links to the selected collection or imported build. Versions excluded from migration retain their local files.

Older installations may use `editor_data/launcher_export_templates/official`. Use the migration review to manage these directories.

See [Export Templates](../editors/export-templates.mdx) for downloads, migration, build selection, and storage moves.

## Imported export template library

The default physical library location is `<home>/Godot/ExportTemplates`. You can change it independently of Official storage from **Settings > Export Templates**.

Within the library, package files are stored under `imported/<version-and-edition>/<build-folder>`. For example, `imported/4.7.stable/Cloud Build` contains a named Standard build. Folder names are derived from build names and adjusted for supported filesystem names. Use **Open template folder** on the build to find its exact location.

`imported-templates.json` in the library records build identities, names, versions, and package files. Renaming changes the readable folder name; replacement keeps the build identity and the projects' selections.

The launcher maintains a connection from `<home>/.gd-launcher/export-templates` to the physical library. If the default location cannot be set up, this configuration-folder location may be used instead. **Settings > Export Templates** shows the location in use.

:::warning Manage packages through Godot Launcher

Do not rename, move, or delete library folders manually. Use **Rename**, **Replace TPZ**, **Delete imported build**, or the storage **Move** action so saved project references and connections are updated. If files are missing, the build can appear as **Unavailable** in Project Settings.

:::

Project build choices are stored in `projects.json`. Selecting a build connects the project to the library files; it does not create a project-local copy.

## Config files

Godot Launcher stores these files in `<home>/.gd-launcher`. To open this folder in your file manager, select **Help > Community and Support > Open configuration folder**.

| File | Purpose |
| --- | --- |
| `prefs.json` | User preferences, including paths, language, updates, default Godot arguments and environment variables. |
| `projects.json` | Project list, activity, pin order, editors, port assignments, launch overrides, skipped defaults and per-version template selections. |
| `project-tags.json` | Project tag names, colours, and assignments on this computer. |
| `template-storage.json` | Saved Official and imported template storage locations. |
| `app-integrations.json` | Non-secret connection details used to show connected accounts, installations, and connection health. |
| `app-integration-secrets.json` | Encrypted connection credentials. The operating system's secure credential storage must be available to save or read them. |
| `editor-catalog.json` | Saved official editor catalogue data used when a refresh is unavailable. |
| `tool-integrations.json` | Tool settings and cached installation details managed by the launcher. |
| `releases.json` | Cached official stable Godot release metadata. |
| `prereleases.json` | Cached official prerelease metadata. |
| `installed-releases.json` | Registered official and custom editor installs. |
| `command-line-godot.json` | The editor selected for the default `godot` terminal command. |
| `command-line-aliases.json` | Named terminal alias registrations and information used to recover interrupted command changes. |
| `migrations.json` | Internal migration state. |

:::warning Environment variables

The launcher stores [default environment variables](../settings/environment-variables.mdx) in `prefs.json` and [project variables](../projects/environment-variables.mdx) in `projects.json` as plain text. Remove sensitive values before sharing either file.

:::

## Project folders

Godot Launcher expects each imported or created project to have a `project.godot` file.

Adding an existing project does not move it. The launcher keeps a local record that points to its folder.

## Local preferences {#information-that-stays-on-this-computer}

Adding the project on another computer does not transfer the following preferences.

- External code editor selection and [project port mode](../settings/project-ports.mdx).
- The project's last-opened history used for recent-project ordering and tray quick launch.
- Pin state and pinned-project order.
- Project tags and their assignments.
- Terminal and window options, launch arguments, environment variables and skipped defaults.
- Per-version imported-build selections.
- The default `godot` terminal editor, named aliases, and automatic alias preference.

## Information stored with the project

When present, `.godotlauncher` identifies:

- The metadata format version.
- The Godot Launcher version that wrote it.
- The project's display name, when saved by Godot Launcher.
- The selected Godot editor channel, flavour, compatible base version, and exact version.

The `.godotlauncher` file excludes local preferences. The launcher can detect a supported code editor from the project's existing configuration.

Visual Studio Code and VSCodium store workspace settings in the project directory. Even in **Default** port mode, the launcher can write language server settings to `.vscode/settings.json` and a debug profile to `.vscode/launch.json`. These files may be under version control.

:::warning Use the launcher to change saved settings

`.godotlauncher` and the JSON files in the launcher config folder are launcher-managed. Edit them manually only when you are recovering from a specific problem and have a backup.

:::

## Per-project editor settings

The project's [editor settings directory](../editors/editor-settings.mdx#where-editor-settings-are-stored) contains `editor_settings-4.tres` for Godot 4.0 to 4.2 and `editor_settings-<major.minor>.tres` for Godot 4.3 and later.

## Custom editor manifests

The [custom editor manifest](./custom-editor-manifest.md), `godotlauncher-editor-manifest.json`, describes a custom build for registration in **Installs**.
