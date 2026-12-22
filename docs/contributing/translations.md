---
id: translations
sidebar_label: Translations
title: Translate Godot Launcher
slug: /contributing/translations
description: "Report a wording problem, edit a Godot Launcher translation or add a new language. Find the right files, test your changes and submit a pull request."
tags:
  - contributing
  - localisation
  - community
  - translations
---

# Translate Godot Launcher {#translation-contribution-guide}

In Godot Launcher, choose your language in **Settings > Appearance > Language**. Try a familiar task, such as adding a project. Look for missing translations, unclear instructions and labels that do not fit.

You can [suggest a correction](#quick-feedback-no-files-needed) without editing any files. To change the text yourself or add a language, [edit the translation files](#quick-start-for-new-or-updated-translations).

## Report a translation problem {#quick-feedback-no-files-needed}

Check the [existing issues](https://github.com/godotlauncher/launcher/issues?q=is%3Aissue) before [reporting a bug](https://github.com/godotlauncher/launcher/issues/new?template=bug_report.yaml). You can also share a correction on the [community Discord](../support/community.md).

Include the language, how to find the text, what it says and what you would write instead. If a label is cut off, a screenshot helps show how much space is available. Hide any private details before sharing it.

## Supported languages {#supported-languages-today}

The [language setting](../settings/appearance-language.mdx#language) offers 14 languages. **System (Auto-detect)** follows your operating system's language when a translation is available.

| Language in Settings | Translation folder |
| --- | --- |
| English | `locales/en/` |
| Italiano | `locales/it/` |
| Português | `locales/pt/` |
| Português (Brasil) | `locales/pt-BR/` |
| 简体中文 | `locales/zh-CN/` |
| 繁體中文 | `locales/zh-TW/` |
| Deutsch | `locales/de/` |
| Français | `locales/fr/` |
| Español | `locales/es/` |
| Polski | `locales/pl/` |
| Русский | `locales/ru/` |
| 日本語 | `locales/ja/` |
| Türkçe | `locales/tr/` |
| Malti | `locales/mt/` |

## Add or update a translation {#quick-start-for-new-or-updated-translations}

Fork the [Godot Launcher repository](https://github.com/godotlauncher/launcher), clone your fork and create a branch for your changes.

### Choose a language folder {#1-create-the-locale-folder}

For an existing language, use the [folder listed above](#supported-languages-today). To correct a single phrase, search that folder for the text you see in the launcher. If the text includes a project name or version, search for the words around it. [Translate the affected value](#3-translate-the-values-only), then [test your changes](#testing-your-work).

For a new language, [open a feature request](https://github.com/godotlauncher/launcher/issues/new?template=feature_request.yaml) to discuss the language code and any regional variants before you start. Create a folder under `locales/` using the agreed code. Most languages use a two-letter code such as `es`. Keep the capitalisation of regional codes such as `pt-BR`.

### Find the translation files {#2-copy-the-english-templates}

Each language has 11 JSON files, also called namespaces. For a new language, copy all 11 files from [`locales/en/`](https://github.com/godotlauncher/launcher/tree/main/locales/en) into the new folder. For an existing language, use the English files as a reference so you keep the translations already there.

| File | Where the text appears |
| --- | --- |
| `common.json` | Shared buttons, navigation, notifications and updates |
| `projects.json` | Project list, project actions and imports |
| `createProject.json` | Project creation and duplication |
| `installs.json` | Installed editors and custom builds |
| `installEditor.json` | Editor selection and downloads |
| `exportTemplates.json` | Export template downloads, imports and storage |
| `settings.json` | Settings, including search terms and descriptions |
| `help.json` | Help and community links |
| `welcome.json` | First-run setup |
| `dialogs.json` | Confirmation prompts and file dialogs |
| `menus.json` | Application, context and system tray menus |

### Translate the values {#3-translate-the-values-only}

In `locales/en/projects.json`, the value of `card.opened` is `Opened {{age}}`. The launcher replaces `{{age}}` with a time such as "2 hours ago". Here is the corresponding excerpt from `locales/es/projects.json`.

```json
{
  "card": {
    "opened": "Abierto {{age}}"
  }
}
```

For a project opened two hours ago, the Spanish project card reads "Abierto hace 2 horas".

### Preserve variables and formatting {#helpful-translation-tips}

- Translate the text inside each value. Keep the keys, nesting and filenames unchanged.
- Keep all plural forms, such as `moveSummary_one` and `moveSummary_other`, even if they use the same wording in your language.
- Move placeholders such as `{{age}}` or `{{count}}` to suit the sentence, keeping their names and braces intact.
- Preserve line breaks (`\n`) and tags. In `<Button>Try again</Button>`, translate only `Try again`.
- Use the same terms for recurring actions. Keep labels short enough to fit on buttons and menus.

### Register a new language {#4-register-a-new-locale}

Skip this step for an existing language. For a new language, use the folder name as the locale code.

1. Add the code to `SUPPORTED_LOCALES` in [`main/src/i18n/config.ts`](https://github.com/godotlauncher/launcher/blob/main/main/src/i18n/config.ts).
2. Add the code and the language's native name to `LANGUAGE_OPTIONS` in [`renderer/src/components/settings/language-select.component.tsx`](https://github.com/godotlauncher/launcher/blob/main/renderer/src/components/settings/language-select.component.tsx). This makes the language available in **Settings**.
3. In [`renderer/src/i18n/relative-time.util.ts`](https://github.com/godotlauncher/launcher/blob/main/renderer/src/i18n/relative-time.util.ts), import the matching `javascript-time-ago` locale and add it to `RELATIVE_TIME_LOCALES`. Use the lowercase launcher code as the key and the library's locale code as the value. For example, `zh-TW` maps to `'zh-tw': 'zh-Hant'`. Without a mapping, relative times appear in English.
4. Add the mapping to `renderer/src/i18n/relative-time.util.test.ts` and the exact name shown in **Language** to the `languages` list in `e2e/app-updates.spec.ts`. This includes the language in the checks for relative times and update panel layout.

## Test your changes {#testing-your-work}

Follow the [local development requirements](https://github.com/godotlauncher/launcher#local-development) for Node.js and npm. From the repository root, install the dependencies and run the translation tests.

```sh
npm ci
npx vitest run main/src/i18n renderer/src/i18n
```

The tests check for missing files, invalid JSON, missing or extra keys, empty strings, unmatched tags and inconsistent placeholders. If a test reports a problem, compare the affected entry with the same key in the other language files.

If you added a language, run the update panel test. It checks that the buttons fit on one row and the release notes link appears above them at the minimum window size in every supported language.

```sh
npm run test:e2e -- e2e/app-updates.spec.ts -g "all supported languages"
```

Run `npm run dev` to open the launcher. Select your language in **Settings > Appearance > Language** and return to the screen you changed. Check that the wording makes sense in context, characters display correctly and placeholders show actual values.

For a new language, also check project creation, editor installation, export templates, settings, help, menus and dialogs. Check the time shown for a previously opened project.

To review first-run setup without removing your saved settings, use a separate user account on your computer with the system language set to the one you are testing.

<span id="ready-to-submit-checklist"></span>

## Submit a pull request {#submitting-your-contribution}

Commit your changes, push the branch to your fork and open a [pull request](https://github.com/godotlauncher/launcher/compare) against `main` in the Godot Launcher repository. Keep to one language per pull request where possible.

Describe what you changed, link any related issue and list the screens you checked. Mention anything you could not test. For a new language, include all 11 files and the [registration changes](#4-register-a-new-locale).

## Translation support {#need-help}

Ask about a term or share a draft on [Discord](../support/community.md) or in the relevant issue or pull request. See the [contribution guide](../contributing.md) for general project guidelines.
