# JustAgram

**Instagram, but *just a gram* at a time.**

JustAgram is a distraction-free wrapper for Instagram designed to kill the doomscroll. It allows you to toggle exactly what you want to see—hiding Reels, the Explore page, Stories, and the Home feed, or keeping what you need.

Why "JustAgram"? Because you should ideally use it *just a gram* at a time, not kilos of brainrot content per hour. 😉

## 📸 Screenshots

<p align="center">
  <img src="screenshots/settings.png" width="180" alt="JustAgram filter settings">
  <img src="screenshots/profiles.png" width="180" alt="Profile picker with Personal and Work profiles">
  <img src="screenshots/commitment-mode.png" width="180" alt="Commitment Mode confirmation in settings">
</p>

## ✨ Features

- **Toggleable filters** let you hide Reels, Stories, Explore, the Home feed, suggested Reels, Threads promos, or Notes.
- **DM Only Mode** limits Instagram to messages, with Notes optional.
- **Floating settings** let you adjust filters inside the app.

### Profiles

Use **Switch profile** in settings to manage profiles. Each has its own Instagram login and filters, and JustAgram reopens the last one you used.

Additional profiles need iOS 17+ or an Android System WebView with multi-profile support.

<details>
  <summary>Watch a profile switch</summary>
  <img src="screenshots/switch-profiles.gif" width="240" alt="Opening the profile picker and switching from Personal to Work">
</details>

### Commitment Mode

Turn on **Commitment Mode** to lock the filters already enabled for that profile. Filters you turn on later lock after confirmation. You can still change DM Only Mode.

<details>
  <summary>Watch filters lock</summary>
  <img src="screenshots/commitment-mode.gif" width="240" alt="Enabling Commitment Mode and seeing the selected filters lock">
</details>

## 📥 Installation

If you find this useful, click ⭐ in the top-right of the page to support the project.

[![GitHub stars](https://img.shields.io/github/stars/AlexMatter1512/justagram?style=social)](https://github.com/AlexMatter1512/justagram)

### Android

[**Download the latest APK from Releases**](../../releases) or build it yourself using the instructions below.

### iOS

Currently you can only build it yourself using the instructions below.

---

## 🛠 How It Works

This application is a **CapacitorJS** container that loads the mobile Instagram website via [my fork of `cordova-plugin-inappbrowser`](https://github.com/AlexMatter1512/cordova-plugin-inappbrowser) that enables script injection.

**Bun** bundles the TypeScript sources into the final web assets.

1.  **Main App:** `src/app/main.ts` manages the Capacitor app lifecycle and persistent settings.
2.  **Injected Script:** `src/injected/ts/app_menu.ts` renders settings in the Instagram WebView and communicates with the main app.
3.  **Modular CSS:** Individual filter rules are loaded dynamically based on user settings.

## 💻 Development

Built with **Bun** and **TypeScript**.

### Prerequisites

- [Bun](https://bun.sh/) (Runtime & Bundler)
- Android Studio (for Android development)
- Xcode (for iOS development)

### Commands

```bash
# Install dependencies
bun install

# Build TypeScript sources, generate AssetManifest, and copy assets to www/
bun run build

# Sync web assets to native projects
bun run sync

# Open native project in IDE
bun run open:android
bun run open:ios

# Run tests, type checking, and linting
bun test
bun run check
```

### Folder Structure

- [`src/`](src/): TypeScript source code
    - [`app/`](src/app/): Main application logic (`main.ts`) and styles.
    - [`injected/`](src/injected/): Code injected into Instagram.
        - [`ts/`](src/injected/ts/): TypeScript for the settings menu and page handlers.
        - [`css/rules/`](src/injected/css/rules/): Individual CSS filter rules.
        - [`html/`](src/injected/html/): HTML templates.
    - [`types/`](src/types/): Shared TypeScript definitions.
- [`www/`](www/): Compiled output (do not edit directly).
- [`android/`](android/): Android native project.
- [`ios/`](ios/): iOS native project.
