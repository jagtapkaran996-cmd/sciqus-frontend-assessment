# Sciqus Innovation Hub — Mobile App (Part 2 Assessment)

A native cross-platform **React Native (Expo)** mobile application for Android and iOS that mirrors the **Sciqus Innovation Hub** responsive web portal (`sciqus-frontend-assessment`) with 1:1 brand colors, typography hierarchy, content schemas, and all six interactive assessment containers.

---

## Cross-Platform Parity with the Web Portal

| Aspect | Web App (`sciqus-frontend-assessment`) | Mobile App (`sciqus-mobile-app`) |
| --- | --- | --- |
| **Color System** | `src/index.css` (`--color-sciqus-50` .. `950`, Tailwind Slate neutrals) | `src/theme/tokens.js` (`COLORS.sciqus`, `COLORS.slate`, `GRADIENTS`) |
| **Typography** | `Plus Jakarta Sans` (display) + `Inter` (body) | `@expo-google-fonts/plus-jakarta-sans` + `@expo-google-fonts/inter` with instant system fallback |
| **Centralized Data** | `src/data/contentData.js` (`BRAND_INFO`, `SIDEBAR_NAV_ITEMS`, `CONTAINER_1_SLIDES`, `CONTAINER_2_OVERVIEW`, `CONTAINER_SHELLS`) | `src/data/contentData.js` (ported 1:1 + expanded schemas for Containers 3–6) |
| **Navigation** | Sticky `Header` + `Sidebar` / `MobileDrawer` + `IntersectionObserver` scroll-spy | Sticky `Header` + Animated slide-out `NavigationDrawer` + compact `BottomTabBar` + scroll-position tracking |
| **Vector Assets** | `src/assets/carousel/*.svg` + `src/components/ui/Icon.jsx` | `src/components/ui/SlideArtwork.js` + `src/components/ui/Icon.js` via `react-native-svg` |

---

## Project Architecture

```text
sciqus-mobile-app/
├── App.js                                    # SafeAreaProvider root, font loader, scroll-spy, 6-container feed
├── app.json                                  # Expo SDK 58 configuration (iOS & Android metadata)
├── package.json
└── src/
    ├── theme/
    │   └── tokens.js                         # Exact Sciqus plum palette, gradients, typography, spacing, shadows
    ├── data/
    │   └── contentData.js                    # Centralized brand info, nav items, slides, overview, & sections 3–6
    └── components/
        ├── ui/
        │   ├── Icon.js                       # Vector SVG icons ported from web Icon.jsx
        │   └── SlideArtwork.js               # Native SVG illustrations for carousels, gallery, & blueprint
        ├── layout/
        │   ├── Header.js                     # Sticky top bar with 44×44pt hamburger button & active section pill
        │   ├── NavigationDrawer.js           # Animated slide-out drawer with backdrop & section badges
        │   └── BottomTabBar.js               # 6-section bottom tab bar for one-tap jump navigation
        └── containers/
            ├── ContainerCard.js              # Reusable container frame (Container 01–06 header + spec pill)
            ├── Container1Carousel.js         # Swipeable carousel, autoplay, Prev/Next, dots, Play/Pause
            ├── Container2Info.js             # Editorial overview, 3 capability pillars, 3-column metrics grid
            ├── Container3Slider.js           # Solution Gallery touch slider with Prev/Next & 1 / 4 counter
            ├── Container4Standards.js        # Styled plum gradient card + architecture graphic + 5 principles
            ├── Container5Actions.js          # Dual Explore Services & Contact Us buttons + modals + live feedback
            └── Container6Stream.js           # Category filter tabs, animated autoplay stream, Play/Pause, dots
```

---

## Mandatory 6 Containers Implemented

1. **Container 01 — Featured Visual Showcase (`Container1Carousel.js`)**
   - Touch-swipeable horizontal `ScrollView` with paging snap, 4.5s autoplay (pauses during drag or user toggle), overlaid `44×44pt` Previous/Next controls, pagination dots, and slide captions.
2. **Container 02 — Innovation Overview (`Container2Info.js`)**
   - Editorial overview card featuring `About Sciqus Infotech`, summary & engineering details, 3 highlight cards, and the 3-column summary metrics grid (`Web & Mobile`, `Modular UI`, `WCAG Ready`).
3. **Container 03 — Solution Gallery Slider (`Container3Slider.js`)**
   - Interactive touch-swipeable solution gallery with `Prev`/`Next` buttons, tabular `1 / 4` slide counter, category tags, KPI pills, and descriptions.
4. **Container 04 — Engineering Standards (`Container4Standards.js`)**
   - Dark-plum gradient card (`expo-linear-gradient`) paired with a static vector architecture blueprint and all **5 Sciqus Engineering Principles** (`01`–`05`).
5. **Container 05 — Interactive Action Center (`Container5Actions.js`)**
   - Dual `48pt`-tall action buttons (**Explore Services** and **Contact Us**) providing live inline status feedback and opening native interactive modal sheets (service explorer & validated inquiry form).
6. **Container 06 — Dynamic Product Stream (`Container6Stream.js`)**
   - Interactive category filter tabs (`All`, `Cloud & SaaS`, `Applied AI`, `Mobile & UX`), horizontal slider with autoplay, spring-animated card transitions, pagination dots, and Play/Pause toggle.

---

## Getting Started

### Prerequisites
- **Node.js** (v18 or newer recommended) and **npm**
- **Expo Go** app installed on your physical Android or iOS device (or Android Studio / Xcode simulator)

### Installation & Running

```bash
# 1. Navigate into the mobile project directory
cd sciqus-mobile-app

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start
```

### Launching on a Target Platform
- **Expo Go (Android / iOS):** Scan the QR code shown in the terminal with the Expo Go app (Android) or Camera app (iOS).
- **Android Emulator:** Press `a` in the Expo CLI terminal or run `npm run android`.
- **iOS Simulator (macOS):** Press `i` in the Expo CLI terminal or run `npm run ios`.
- **Web Preview:** Press `w` in the Expo CLI terminal or run `npm run web`.
