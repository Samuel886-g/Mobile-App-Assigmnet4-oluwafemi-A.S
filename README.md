# mid-sem

An Expo / React Native app built for the mid-semester project. It is a small clean-energy investing app with four tabs (Home, Energy, Invest, Feed), written in TypeScript with Expo Router.

## Screenshots

| iOS | Android |
| --- | --- |
| ![Home on iOS](screenshots/home-ios.png) | ![screenshoot/home-andriod.png](screenshots/home-android.png) |

> Add your own screenshots to a `screenshots/` folder using the file names above.

## Getting started

```bash
npm install
npx expo start -c
```

Then press `i` for the iOS simulator, `a` for the Android emulator, or scan the QR code with Expo Go.

## Project structure

```
src/
  app/
    _layout.tsx        Root layout (hides the default header for the tabs)
    list-perf.tsx      Task 1: ScrollView vs FlatList screen
    (tabs)/            Home, Energy, Invest and Feed screens
  theme.ts             Task 4: design tokens
components/            StockCard, SectionHeader, InvestmentSummary, BottomNav, ...
assets/images/         Backgrounds and card photos
```

## Tasks

### 1. List performance (ScrollView vs FlatList)

`src/app/list-perf.tsx` renders 1000 items using both `ScrollView` and `FlatList`, with the same row component and the same data, so the only difference is how the list mounts and recycles rows. Open it from **See all** on the Home screen.

Results measured with React Native's Perf Monitor:

| List | Lowest UI fps | Lowest JS fps | Notes |
| --- | --- | --- | --- |
| ScrollView | _fill in_ | _fill in_ | _fill in_ |
| FlatList | _fill in_ | _fill in_ | _fill in_ |

### 2. Flexbox layout

The Home screen (`src/app/(tabs)/index.tsx`) is built with flexbox, using `feed.png` as a full-screen background with a dark tint for readability:

- **Header and summary:** the investment summary card at the top.
- **Scrollable body:** a vertical `ScrollView` with two horizontal card lists.
- **Fixed footer:** the bottom tab bar (`components/BottomNav.tsx`), which stays in place while the body scrolls.

The Feed screen (`src/app/(tabs)/feed.tsx`) uses the same approach with a header row, a scrollable body, and the headline pushed to the bottom using `justifyContent: "flex-end"`.

### 3. Platform styling (shadow vs elevation)

`components/StockCard.tsx` uses two nested views:

- The outer view carries the platform depth from `theme.elevation.card`. It must not clip, because `overflow: "hidden"` removes the shadow on iOS.
- The inner view clips the photo to the rounded corners.

`elevation.card` in `src/theme.ts` uses `Platform.select`:

- **iOS:** `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.
- **Android:** `elevation`, with a tinted `shadowColor` (API 28+ only; older versions show a plain grey shadow).

Verified on:

- [ ] iOS simulator
- [ ] Android emulator

### 4. Design tokens

`src/theme.ts` holds every colour, spacing step, radius, font size, text style, shared layout size and the platform elevation. Components import from `@/theme` and contain no hardcoded values. Components using it include `StockCard`, `SectionHeader`, `InvestmentSummary` and `BottomNav`.

## Tech stack

- Expo and Expo Router
- React Native with TypeScript
- `react-native-safe-area-context`, `expo-image`, `@expo/vector-icons`

## Author

_Oluwafemi Ayodele Samuel, 24/1970 and Mobile Application_git add README.md

