# Changelog

All notable changes to this project will be documented in this file.

## [3.0.0] - 2026-06-19

### Changed
- **Major Architecture Shift:** Migrated the entire application from a Next.js / React web codebase to a pure React Native codebase using Expo Router.
- **Styling Pipeline:** Swapped standard Tailwind classes on web for `NativeWind` to support utility classes directly on React Native components. Kept custom styling tokens like `zinc-950` and `violet-600`.
- **Navigation:** Replaced `next/router` and `next/link` with `expo-router`'s file-based routing and `<Link>` components. Re-implemented the main App navigation via `expo-router` Tabs in `app-tabs.tsx`.
- **Animations:** Fully replaced `framer-motion` with `moti` and `react-native-reanimated`. Retained the signature 150ms `easeOutCubic` feel for micro-interactions (taps, sheet reveals, input focus borders).
- **Forms & Inputs:** Rebuilt `DestricInput` and forms using `react-hook-form`'s `<Controller>` to properly interface with native `TextInput`. Added Moti-driven focus border scaling.

### Added
- **Authentication Screens:** Ported `LoginForm` and `SignupForm` to native, complete with keyboard avoidance where applicable.
- **Main Tabs Migration:**
  - `Feed`: Refactored `NearYouSection` with `ScrollView horizontal` and `AreaFeed` lists.
  - `Explore`: Ported the interactive, sticky tab-header layout to React Native.
  - `Marketplace`: Replaced CSS grids with `flex-wrap` layouts for item listings.
  - `Profile`: Built out the user settings and dashboard using `Pressable` rows.
- **Moderation:** Upgraded `DestricReportSheet` to use fully native Modal overlays with `MotiView` spring entrances and animated inner `Pressable` selections.
- **App Configuration:** Set app version to `3.0.0` and assigned Android package name to `in.besquare` in `app.json`. Configured `eas.json` to enable local APK `.apk` builds via the `preview` profile for testing distribution via Firebase App Distribution.
