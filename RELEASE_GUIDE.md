# Release Guide for Android

This guide explains how to generate a signed APK for your Expo project.

## 1. Using EAS Build (Recommended)

The easiest way to build a signed APK is using **EAS Build**.

### Prerequisites
- Install EAS CLI: `npm install -g eas-cli`
- Log in to your Expo account: `eas login`

### Build an APK
Run the following command to build a signed APK:
```bash
npm run build:android
```
This will build the APK on Expo's servers. EAS will handle the creation and management of your Android Keystore automatically.

## 2. Generating a Keystore Manually

If you need to generate a keystore manually (e.g., for local builds or to upload to EAS), run:

```bash
keytool -genkey -v -keystore keystores/release.keystore -alias release-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

**Keep your keystore file and passwords safe!** If you lose them, you won't be able to update your app on the Play Store.

## 3. Local Signed Builds

To build a signed APK locally on your machine:

1. Ensure you have the Android SDK installed and `JAVA_HOME` set.
2. Run the local build command:
   ```bash
   npm run build:apk
   ```
   *Note: This still uses EAS CLI but runs the build process on your local hardware.*

## 4. Manual Prebuild (Advanced)

If you want to manage the `android` folder yourself:

1. Run `npx expo prebuild`.
2. Place your `release.keystore` in `android/app/`.
3. Configure `android/app/build.gradle` with your signing configurations.

## Firebase Configuration (Optional)

Since your project uses Firebase, you may need to add native configuration for Android:

1. Download `google-services.json` from your Firebase Console.
2. Place it in the root directory of your project.
3. It is already configured in `app.json` under `expo.android.googleServicesFile`.
4. Ensure you add `google-services.json` to your `.gitignore` if it contains sensitive info (though it's generally safe to commit for client apps, some prefer not to).
