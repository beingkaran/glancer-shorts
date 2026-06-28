# Glancer Shorts

InShorts-style mobile app for **Glancer AI** — swipeable AI news cards + expert blogs.  
Built with **Expo** (iOS & Android from one codebase).  
Separate project; does not modify `glancer-ai`.

## Features

- **Vertical swipe feed** — full-screen story cards (InShorts UX)
- **Live AI news** — same RSS sources as glancerai.com (The Verge, TechCrunch, Wired…)
- **Fallback + cache** — works offline with curated stories
- **Blogs tab** — deep dives from glancerai.com
- **Saved tab** — bookmark stories locally
- **Read in-app** — WebView reader + open in browser
- **Onboarding** — 3-step intro for first-time users

## Run locally

```bash
cd glancer-shorts
npm install          # uses legacy-peer-deps via .npmrc
npm start
```

Then press **`i`** for iOS Simulator, **`a`** for Android emulator, or scan the QR code with **Expo Go**.

If the simulator shows a blank screen or Metro errors:

```bash
# kill any stale Metro process on port 8081
lsof -ti:8081 | xargs kill -9

# clear cache and relaunch iOS
npx expo start --clear --ios
```

## Build for stores

```bash
npx expo prebuild
# iOS
npx expo run:ios
# Android
npx expo run:android
```

For production builds, use [EAS Build](https://docs.expo.dev/build/introduction/):

```bash
npm install -g eas-cli
eas build --platform all
```

## Data sources

| Content | Source |
|---------|--------|
| News | RSS via rss2json + `glancerai.com/api/proxy` fallback |
| Blogs | Curated metadata → `https://glancerai.com/blog/:id` |
| Branding | Glancer AI purple/cyan design system |

## Project structure

```
app/           Expo Router screens
components/    StoryCard, CategoryBar
lib/           news fetch, storage, theme
constants/     fallback news + blog cards
```