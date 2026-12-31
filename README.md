# Multitudes
Seeking portals through sacred geometry and celestial pattern recognition. Utilizing ancient advanced civilizations clues and examples they left behind for us.

## Build the mobile apps

The site is wrapped with Capacitor. The same web app is bundled into native Android and iOS projects.

### Requirements

- Node.js 24 or newer and npm
- Android Studio and the Android SDK to build or run Android
- macOS with Xcode to build or run iOS

### Set up

```sh
npm install
npm run sync
```

`npm run sync` copies the web app into `www/` and updates both native projects. The generated `www/` directory is ignored by Git; GitHub Pages continues to publish the existing site from the repository root.

The Android and iOS projects are already included. If creating either platform project from scratch, use `npx cap add android` or `npx cap add ios` once before syncing.

Every push builds an Android debug APK in GitHub Actions. Download `multitudes-android-demo` from the completed workflow run's **Artifacts** section to try it on an Android device.

### Open a native project

```sh
npm run android
npm run ios
```

Android can be built on a machine with Android Studio and its SDK installed. iOS builds require macOS and Xcode. Before publishing, configure signing and store listings in the respective native IDEs.
