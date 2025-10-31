# Croakus

A playful focus & planning app (Expo/React Native) featuring a frog companion. **Croakus** helps you plan your day, focus in timed sessions, take healthy breaks, and spend earned coins in a cosmetic shop.

> Pages: **Home**, **Focus**, **Plan**, **Break**, **Shop**

---

## 1) Key Features

- **Plan**: Calendar + per‑day task list with start/end times. Tasks are stored in Firebase Firestore.
- **Focus**: Distraction‑free timer; periodic break reminders; coins rewarded for sustained focus.
- **Break**: Suggested break activities (walk/music/café) with Maps & Directions and nearby café lookup.
- **Shop**: Spend coins to equip hats/boots/accessories on your frog (purely cosmetic).
- **Cross‑platform**: Expo Router navigation; runs on Android, iOS, and Web.
- **Persistent coins**: Coins tracked per user in Firestore (demo UID).

---

## 2) Getting Started — Download, Install, Run

### Prerequisites
- **Node.js 18+** (recommend 18 LTS) and **Git**
- **Expo CLI** (installed automatically via `npx expo`)
- Optional: **Android Studio** or **Xcode** for device simulators

### Clone
```bash
git clone <your-fork-or-class-repo-url>.git
cd COMP5216-2025-GA-T03-G03
```

### Install dependencies
```bash
npm install
```

### Run the app (choose one)
```bash
# start the dev server with dev build 
# motion sensor is not available with Expo

# Android
npm run android

# iOS
npm run ios
```

If the iOS build error with error code 65:
```bash
cd ios
rm -rf Pods Podfile.lock
cd ..
rm -rf node_modules
npm cache clean —force
npm install
cd ios
pod install —repo-update
```

If the iOS build error due to Google Maps dependency:
- Install dependency
```bash
cd ios
rm -rf Pods Podfile.lock
cd ..
rm -rf node_modules
npm cache clean —force
npm install
cd ios
pod install —repo-update
```
- Link AirGoogleMaps in Xcode
  - Open the project in Xcode (ios/croakus.xcworkspace)
  - In the Project Navigator, drag the AirGoogleMaps and AirMpas folder into the croakus if it’s missing
  ```swift
  node_modules/react-native-maps/lib/ios/AirGoogleMaps
  node_modules/react-native-maps/lib/ios/AirMaps
  ```
  - In the Project Navigator'r root croakus, add this key-value pair to the Build Settings > Preprocessor Macros
  ```swift
  HAVE_GOOGLE_MAPS=1
  ```
  - Rebuild native iOS project 
  ```bash
  npx expo prebuild
  cd ios
  pod install
  cd ..
  npx expo run:ios
  ```

---

## 3) Services, Config & Data Models

### 3.1 Firebase (Firestore)
Config lives at `config/firebase.ts`. The demo project is already wired so the app runs without login.

- **Project ID:** `w6-c6ab4`
- **Collections**
  - `users/{uid}`
    - `coins: number` — user’s coin balance  
    - Demo UID is hardcoded as **`DEV`** (see `src/services/coins.ts` → `getUid()`).
  - `tasks/{taskId}`
    - `title: string`
    - `date: string` (format `YYYY-MM-DD`)
    - `startTime: string` (format `HH:mm`)
    - `endTime: string` (format `HH:mm`)
    - `done: boolean`

**Important:** For a production project you should move credentials to env/secrets and add Firebase Auth. For the assignment demo, the config is embedded for convenience.

**Firestore Rules (suggested for demo/testing)**
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // demo only — lock down for production!
    }
  }
}
```

### 3.2 Google Maps Platform
`app/(break)/reminder.tsx` uses:
- **react-native-maps** for map rendering
- **react-native-maps-directions** for driving/walking routes
- **Nearby Places** (café suggestions)

An API key is referenced in code (`GOOGLE_MAPS_API_KEY`). Replace this with your key:
1. Create a project in **Google Cloud Console**, enable **Maps SDK for Android/iOS**, **Directions API**, **Places API**.
2. Restrict the key to your bundle IDs / SHA or to `localhost` for web.
3. Update the constant in `app/(break)/reminder.tsx` (or refactor to read from env).

> On iOS/Android you may also need platform-specific setup (e.g., `AppDelegate`, `AndroidManifest`) for Maps; Expo handles most of this out of the box.

### 3.3 Location Permissions
Break page requests user location via `expo-location`. Ensure you grant permission on first launch in the emulator or device settings.

---

## 4) Source Code Tour (Key Components)

- **Navigation**: `expo-router`
  - Layouts at `app/_layout.tsx` and nested layouts per feature folders.
- **Home**: `app/index.tsx`
  - Shows frog mascot, coins (via `Header`), quick entry points.
- **Focus**: `app/(focus)/focusMenu.tsx`, `app/(focus)/focusTimer.tsx`, `app/(focus)/focusFailed.tsx`
  - `focusTimer.tsx`: core countdown logic, break intervals, rewards via `addCoins(...)`.
- **Plan**: `app/(planner)/planner.tsx`
  - Calendar UI (`react-native-calendars`), modal for adding/updating tasks.
  - Firestore query: `tasks` filtered by selected `date`, ordered by `startTime`.
- **Break**: `app/(break)/reminder.tsx`
  - Shows suggested activities and a map. Uses Directions + Places to find nearby cafés and draw routes.
- **Shop**: `app/shop.tsx`
  - Cosmetic items defined as local constants; visuals wired to frog sprite layers.
  - The current equipped state is shown live in the Shop and synchronized to Home.
  - Realtime updates: The Shop subscribes to both `inventory` and `equipped` collections so the UI reflects purchases instantly.
- **Shared UI**: `components/`
  - `Header.tsx`: top bar (coins, navigation).
  - `ItemCard.tsx`, `Player.tsx`, `Track.tsx`, `MushroomIcon.tsx`, `ShopItemWorn.tsx`.
- **Services**: `src/services/coins.ts`
  - `subscribeCoins(cb)` – realtime Firestore listener on `users/DEV`.
  - `addCoins(amount)` – increments balance (requires `ensureUserDoc()` on first use).
- **Utils**: `utils/timer.ts`
  - Time formatting helpers; break timer utilities.
- **Config**: `config/firebase.ts`
  - Firestore init (see section 3.1).

---

## 5) Demo Accounts / Test Data

- **Coins / User**: No login — the app uses a fixed demo UID: **`DEV`**.
  - On first run, `users/DEV` is created with `coins: 0`.
  - Completing focus sessions calls `addCoins(...)` to increment the balance.
- **Tasks**: Create tasks directly in the **Plan** page; they are written to `tasks` collection.
- **Shop**: Items are local. Buying/equipping is UI state; coins are deducted logically when implemented (basic visuals are included).

> You can also seed Firestore manually with a few tasks:
>
> ```json
> // tasks example
> { "title":"COMP5216 Report", "date":"2025-10-26", "startTime":"09:00", "endTime":"11:00", "done":false }
> { "title":"Gym", "date":"2025-10-26", "startTime":"18:00", "endTime":"19:00", "done":false }
> ```

---

## 6) Libraries Used (selected)

- **Expo & React Native**: `expo`, `expo-router`, `react-native`, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-screens`, `react-native-safe-area-context`
- **UI / Effects**: `expo-linear-gradient`, `@darrench3140/react-native-sprite-sheet`
- **Data & Storage**: `firebase` (Firestore), `@react-native-async-storage/async-storage`
- **Planner**: `react-native-calendars`, `@react-native-community/datetimepicker`
- **Maps & Places**: `react-native-maps`, `react-native-maps-directions`, `expo-location`
- **Media**: `expo-audio` (player scaffolding), `react-native-webview` (optional future use)

Full list: see `package.json`.

---

## 7) How to Extend

- **Authentication**: Replace demo UID with Firebase Auth (email/password or OAuth) and scope data to `users/{uid}/tasks`.
- **Task Model**: Add priority, tags, reminders; move to subcollection for per-user isolation.
- **Shop Economy**: Persist inventory and equipped items in Firestore (`users/{uid}/inventory`, `users/{uid}/equipped`). Deduct coins on purchase.
- **Music**: Store curated tracks in Firestore/Storage with metadata (name, duration, URL).
- **Env Management**: Use `expo-env` or `.env.*` files with `app.config.ts` to inject API keys securely.

---

## 8) Troubleshooting

- **Android emulator shows blank map** → Make sure Google APIs system image is used and Maps/Directions/Places are enabled for your key.
- **`[FirebaseError] Missing or insufficient permissions`** → Loosen Firestore rules for demo or sign in; confirm project ID matches your config.
- **Location permission denied** → Grant in OS settings or reinstall the app.
- **Expo Router returning to the same page** → Use `router.replace("/target")` (already used in `Header`) to avoid stacking duplicate routes.

---

## 9) License & Credits

This coursework project is for educational purposes. Third‑party libraries are licensed by their respective owners.
