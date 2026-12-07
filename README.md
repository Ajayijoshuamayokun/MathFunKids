# MathFun Kids 🧮

**Learn, Play, Count and Grow!**

A beautiful, highly interactive mathematics learning application for children aged 2–12 (Creche to Primary 6).

## Features (Phase 1 + Phase 2)

- ✅ Bright, cheerful UI + Mathy the Lion (bouncy animation + speech bubble)
- ✅ Child profile creation with age-based learning stage selection
- ✅ Persistent progress (stars, coins, streaks, accuracy) via AsyncStorage
- ✅ Fully playable games with dynamic questions:
  - Number Hunter
  - Count the Fruits
  - Shape Explorer
  - Big & Small
  - Fruit Addition
  - Take Away Adventure
  - Missing Number
  - Multiplication Race
  - Colour & Count
  - Sharing Is Caring (Division)
  - Fraction Pizza
  - Shopping Adventure (₦ Naira)
  - Time Challenge
  - Geometry Builder
- ✅ Rich feedback: scale/spring, shake on wrong, star-burst confetti on correct
- ✅ Sound effects (correct, wrong, click, success) + spoken instructions
- ✅ Haptic feedback + animated progress bar + button press scale
- ✅ Reward system (stars & coins)
- ✅ Results screen with celebration
- ✅ Age-appropriate difficulty and content filtering
- ✅ Parent / Teacher area (PIN-protected, default 1234)
- ✅ Achievements & Badges system
- ✅ Smart Daily Challenge (random age-appropriate game)

## Tech Stack

- **React Native + Expo** (SDK 52) – true cross-platform Android & iOS
- TypeScript
- React Navigation ready (simple state navigation used for reliability)
- Expo Speech, Haptics, Linear Gradient, AsyncStorage
- Fully offline-capable progress

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g expo-cli` or use npx)
- Expo Go app on your phone (optional) or Android Studio / Xcode

### Installation

```bash
cd MathFunKids
npm install
npx expo start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app on a physical device

### Build for Stores (later phases)

```bash
npx eas build --platform android
npx eas build --platform ios
```

## Project Structure

```
MathFunKids/
├── App.tsx                 # Main entry & navigation
├── src/
│   ├── components/         # Reusable UI (FunButton, GameScreen, Mathy, etc.)
│   ├── screens/            # Welcome, Home, Games, Results, Profile
│   ├── context/            # AppContext (profiles, progress, settings)
│   ├── constants/          # Theme, stages, colours
│   ├── utils/              # Dynamic question generators
│   └── types/              # TypeScript interfaces
├── assets/                 # Icons & splash (add your own)
└── package.json
```

## Roadmap

**Phase 1 (Current)**  
Home, profiles, number recognition, counting, shapes, addition & subtraction games.

**Phase 2**  
Multiplication/division depth, fractions, geometry, time, money (₦), richer rewards.

**Phase 3**  
Adaptive learning engine, full Parent/Teacher dashboard with PIN, performance reports, badges.

**Phase 4**  
Full audio narration assets, offline lesson packs, multi-language support, production store builds.

## Child Safety

- No ads
- No chat / social features
- No external links
- Parental controls separated
- Minimal data collection

## Licence

Private / Educational use.

---

Made with ❤️ so children fall in love with mathematics.
