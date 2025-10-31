# Croakus

A playful focus & planning app (Expo/React Native) featuring a frog companion. **Croakus** helps you plan your day, focus in timed sessions, take healthy breaks, earn coins, and customize your frog with cosmetic items.

> **Pages**: Home, Focus, Plan, Break, Shop

---

## Table of Contents
1. [Key Features](#1-key-features)
2. [Getting Started](#2-getting-started---download-install-run)
3. [Demo Account & Testing](#3-demo-account--testing)
4. [Services, Configuration & Data Models](#4-services-configuration--data-models)
5. [Source Code Architecture](#5-source-code-architecture)
6. [Libraries Used](#6-libraries-used)
7. [How to Extend](#7-how-to-extend)
8. [Troubleshooting](#8-troubleshooting)

---

## 1) Key Features

### Core Functionality

**Plan (Calendar & Task Management)**
- Visual calendar with date selection (`react-native-calendars`)
- Create, edit, and delete tasks with start/end times
- Mark tasks as complete to earn rewards
- Tasks stored per user in Firestore with real-time sync
- Today's progress tracker on home page

**Focus (Pomodoro-Style Timer)**
- Customizable focus sessions
- Distraction-free countdown timer
- Automatic break reminders every 30 minutes (optional)
- Reward system: earn 5 coins for completing focus sessions (2+ minutes)
- Real-time tracking of minutes focused (displayed on home page)
- Background state handling to prevent cheating
- Push notifications when break time arrives
- Visual feedback with animated frog mascot

**Break (Healthy Break Activities)**
- Suggested break activities:
  - **Go for a walk**: Interactive map with walking directions
  - **Listen to music**: Calming music player
  - **Find nearby cafes**: Google Places API integration showing nearby cafes with ratings and distance
- Google Maps integration with turn-by-turn directions
- 5-minute break timer (returns to focus session automatically)

**Shop (Cosmetics & Customization)**
- Purchase cosmetic items (hats, boots) using earned coins
- Items available:
  - Mushroom Hat (5 coins)
  - Flower Crown (5 coins)
  - Wizard Hat (5 coins)
  - Duck Boots (5 coins)
- "Try it on" preview system before purchase
- Equip/unequip owned items
- Persistent inventory stored in Firestore
- Real-time visual updates on home page and shop

**Home (Dashboard)**
- Animated frog mascot with equipped cosmetics
- Weekly stats: minutes focused and tasks completed
- Today's progress bar showing completed vs total tasks
- Coin balance display
- Quick navigation to Focus, Plan, and Break pages
- Stats automatically reset every Monday

### Technical Features

- **Cross-platform**: Runs on Android and iOS
- **Real-time synchronization**: All data synced via Firebase Firestore
- **Anonymous authentication**: No signup required, each user gets unique UID
- **Offline-capable**: Uses AsyncStorage for persistence
- **Animated sprites**: Custom frog animations using sprite sheets
- **Push notifications**: Break reminders when app is backgrounded
- **Inactivity tracking**: Monitors user activity for analytics

---

## 2) Getting Started — Download, Install, Run

### Prerequisites

- **Node.js 18+** (recommend 18 LTS or higher)
- **npm** or **yarn** package manager
- **Git** for cloning the repository
- **Expo CLI** (installed automatically via `npx expo`)
- Optional: **Android Studio** (for Android emulator) or **Xcode** (for iOS simulator on macOS)

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-organization/COMP5216-2025-GA-T03-G03.git
cd COMP5216-2025-GA-T03-G03
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables (Optional)

The app includes embedded Firebase credentials for demo purposes. For production deployment:

1. Create a `.env` file in the root directory
2. Add your Google Maps API key:
```bash
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### Step 4: Run the Application

Start the dev server with dev build (motion sensor is not available with Expo)
```bash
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

### Step 5: Verify Installation

Once the app launches, you should see:
1. Home screen with animated frog mascot
2. Coin balance (starts at 0)
3. Navigation buttons for Focus, Plan, and Break
4. Weekly stats (initially 0)

### Troubleshooting First Launch

**If you see "Firebase Error: Missing or insufficient permissions":**
- Ensure your Firestore rules allow read/write access (see Section 4.1)
- Check that `config/firebase.ts` has the correct project configuration

**If maps don't load on Android:**
- Verify Google Maps API key is configured
- Ensure Google Maps SDK for Android is enabled in Google Cloud Console
- Use a system image with Google APIs (not just AOSP)

---

## 3) Demo Account & Testing

### Authentication

**No login required!** The app uses **Firebase Anonymous Authentication**:

- On first launch, the app automatically creates an anonymous user
- Each device/installation gets a unique user ID (UID)
- All data (coins, tasks, inventory, stats) is scoped to this UID
- Data persists across app restarts on the same device
- For testing on multiple devices, each will have separate data

---

## 4) Services, Configuration & Data Models

### 4.1 Firebase Setup

#### Firebase Project Configuration

The app is configured to use Firebase project **`w6-c6ab4`**. Configuration is in `config/firebase.ts`:

```typescript
const firebaseConfig = {
    apiKey: "AIzaSyAfdYyMjTKaFpgtEq3OaSmwqX3nYFheStQ",
    authDomain: "w6-c6ab4.firebaseapp.com",
    projectId: "w6-c6ab4",
    storageBucket: "w6-c6ab4.firebasestorage.app",
    messagingSenderId: "744538115211",
    appId: "1:744538115211:web:d3528b4777e589f761588e",
    measurementId: "G-RBVGNZ2SQH",
};
```

#### To Replicate with Your Own Firebase Project

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Firestore Database**
   - In Firebase Console, go to **Firestore Database**
   - Click "Create database"
   - Start in **test mode** for development (see security rules below)

3. **Enable Authentication**
   - Go to **Authentication** > **Sign-in method**
   - Enable **Anonymous** authentication

4. **Configure Firestore Security Rules**

For development/demo (allows all access):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. **Update Configuration**
   - Copy your project's config from Firebase Console
   - Replace the values in `config/firebase.ts`

#### Authentication Implementation

**How it works:**
- On first app launch, `signInAnonymously()` is called
- Firebase generates a unique UID for the device
- UID is stored locally via `AsyncStorage` (through Firebase SDK)
- Subsequent launches reuse the same UID
- All Firestore queries use this UID to scope user data

### 4.2 Firestore Data Models

**All data is user-scoped** - every collection uses the user's UID to ensure data isolation and privacy.

#### Collection: `users/{uid}`

Main user document containing coins, stats, and equipped items.

**Fields:**
| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `coins` | number | User's coin balance | `25` |
| `minutesFocused` | number | Total minutes focused this week | `120` |
| `tasksCompleted` | number | Total tasks completed this week | `8` |
| `weekStartDate` | string | Start of current week (YYYY-MM-DD) | `"2025-10-28"` |
| `equipped` | object | Currently equipped cosmetic items | `{ hat: "hat:mushroom_hat", shoes: null }` |
| `equipped.hat` | string \| null | ID of equipped hat | `"hat:mushroom_hat"` |
| `equipped.shoes` | string \| null | ID of equipped shoes | `"shoes:duck_boots"` |
| `updatedAt` | Timestamp | Last update time | Firestore Timestamp |

**Example Document:**
```json
{
  "coins": 25,
  "minutesFocused": 120,
  "tasksCompleted": 8,
  "weekStartDate": "2025-10-28",
  "equipped": {
    "hat": "hat:wizard_hat",
    "shoes": "shoes:duck_boots"
  },
  "updatedAt": "2025-10-30T10:30:00.000Z"
}
```

**Stats Reset Logic:**
- `minutesFocused` and `tasksCompleted` reset every Monday
- Implemented in `src/services/userStats.ts` → `ensureUserStatsDoc()`
- Checks if `weekStartDate` matches current week
- If new week detected, resets stats to 0

#### Subcollection: `users/{uid}/inventory/{itemId}`

Stores items owned by the user.

**Fields:**
| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `owned` | boolean | Always true (indicates ownership) | `true` |
| `itemId` | string | Unique item identifier | `"hat:mushroom_hat"` |
| `itemName` | string | Display name of item | `"Mushroom Hat"` |
| `itemType` | string | Type of item (hat or shoes) | `"hat"` |
| `pricePaid` | number | Coins spent on purchase | `5` |
| `acquiredAt` | Timestamp | Purchase timestamp | Firestore Timestamp |

**Example Document:**
```json
{
  "owned": true,
  "itemId": "hat:mushroom_hat",
  "itemName": "Mushroom Hat",
  "itemType": "hat",
  "pricePaid": 5,
  "acquiredAt": "2025-10-30T09:15:00.000Z"
}
```

**Item ID Format:**
- Pattern: `{itemType}:{item_name_lowercase_with_underscores}`
- Examples:
  - `hat:mushroom_hat`
  - `hat:flower_crown`
  - `hat:wizard_hat`
  - `shoes:duck_boots`

**Shop Logic** (in `app/shop.tsx`):
1. Query `users/{uid}/inventory` to get owned items
2. Display "Buy" button if not owned
3. On purchase: deduct coins + add document to inventory
4. Display "Equip" button if owned
5. On equip: update `users/{uid}/equipped.{itemType}` field

#### Subcollection: `users/{uid}/tasks/{taskId}`

Stores tasks for each user.

**Fields:**
| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `title` | string | Task description | `"COMP5216 Assignment"` |
| `date` | string | Task date (YYYY-MM-DD) | `"2025-10-30"` |
| `startTime` | string | Start time (HH:mm) | `"09:00"` |
| `endTime` | string | End time (HH:mm) | `"11:00"` |
| `done` | boolean | Completion status | `false` |

**Example Document:**
```json
{
  "title": "COMP5216 Assignment",
  "date": "2025-10-30",
  "startTime": "09:00",
  "endTime": "11:00",
  "done": false
}
```

### 4.3 Google Maps Platform Configuration

The Break page uses Google Maps APIs for location-based features.

#### Required APIs

Enable these APIs in [Google Cloud Console](https://console.cloud.google.com/):

1. **Maps SDK for Android** - For Android map rendering
2. **Maps SDK for iOS** - For iOS map rendering
3. **Maps JavaScript API** - For web map rendering
4. **Directions API** - For turn-by-turn navigation routes
5. **Places API** - For nearby cafe recommendations

#### Setup Steps

1. **Create/Select a Google Cloud Project**
   - Go to Google Cloud Console
   - Create a new project or select existing

2. **Enable Required APIs**
   - Navigate to "APIs & Services" > "Library"
   - Search for and enable each API listed above

3. **Create API Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the generated API key

4. **Restrict API Key (Recommended)**
   - Click on your API key to edit
   - Under "API restrictions", select "Restrict key"
   - Choose the APIs listed above
   - Under "Application restrictions":
     - For development: Select "None"
     - For production: Add your app's bundle ID (iOS) and SHA-1 fingerprint (Android)

5. **Add to Environment Variables**

Create a `.env` file in the project root:
```bash
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...your_key_here
```

Update `app/(break)/reminder.tsx`:
```typescript
const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
```

#### Current Implementation

Location: `app/(break)/reminder.tsx`

**Features Used:**
- **MapView** from `react-native-maps`: Displays interactive map
- **MapViewDirections**: Renders walking/driving routes from user location to selected cafe
- **Places API (Nearby Search)**: Finds cafes within 2km radius
- **Geolocation**: Gets user's current location via `expo-location`

**Example Places API Call:**
```typescript
const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=2000&type=cafe&key=${GOOGLE_MAPS_API_KEY}`;
const response = await fetch(url);
const data = await response.json();
```

### 4.4 Expo Location Permissions

The app requires location permissions for break features.

#### Platform-Specific Configuration

**iOS (app.json or app.config.js):**
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "Croakus needs your location to show nearby cafes and walking routes during breaks."
      }
    }
  }
}
```

**Android (automatically handled by Expo)**

### 4.5 Push Notifications Configuration

The app uses `expo-notifications` for break reminders.

#### Setup (Automatic for Development)

For development builds, Expo handles notification setup automatically.

**Used in Focus Timer** (`app/(focus)/focusTimer.tsx`):
- Timer checks elapsed time every second
- When 30 minutes elapsed (BREAK_INTERVAL), triggers break notification
- Navigates user to break page automatically

---

## 5) Source Code Architecture

### Project Structure

```
COMP5216-2025-GA-T03-G03/
├── app/                          # Expo Router pages
│   ├── index.tsx                 # Home screen
│   ├── shop.tsx                  # Shop page
│   ├── music.tsx                 # Music player page
│   ├── _layout.tsx               # Root layout
│   ├── (focus)/                  # Focus feature group
│   │   ├── focusMenu.tsx         # Focus session setup
│   │   ├── focusTimer.tsx        # Active focus timer
│   │   ├── focusFailed.tsx       # Timer interrupted
│   │   └── _layout.tsx
│   ├── (planner)/                # Planner feature group
│   │   ├── planner.tsx           # Calendar & tasks
│   │   └── _layout.tsx
│   └── (break)/                  # Break feature group
│       ├── reminder.tsx          # Break activities
│       └── _layout.tsx
├── components/                   # Reusable UI components
│   ├── Header.tsx                # Top navigation bar
│   ├── MushroomIcon.tsx          # Bottom nav buttons
│   ├── ItemCard.tsx              # Break activity cards
│   ├── ShopItemWorn.tsx          # Equipped item overlay
│   ├── CountdownTimer.tsx        # Timer hook
│   ├── Player.tsx                # Music player
│   └── Track.tsx                 # Music track item
├── src/services/                 # Business logic & Firebase
│   ├── coins.ts                  # Coin management
│   ├── userStats.ts              # Stats tracking
│   ├── focusNotifications.ts    # Break reminders
│   └── inactivityTracker.ts     # Activity monitoring
├── config/
│   └── firebase.ts               # Firebase initialization
├── context/
│   └── CountdownContext.tsx      # Timer state management
├── hooks/
│   └── useInactivityTracker.ts   # Inactivity hook
├── utils/
│   └── timer.ts                  # Time formatting
├── assets/
│   ├── sprites/                  # Frog animations
│   └── shopItems/                # Cosmetic item images
└── package.json
```

### Core Components Documentation

#### 5.1 Home Screen (`app/index.tsx`)

**Purpose**: Dashboard showing user stats, daily progress, and frog mascot.

**Key Features:**
- Displays animated frog with equipped cosmetics
- Shows weekly stats (minutes focused, tasks completed)
- Today's task completion progress bar
- Navigation to Focus, Plan, Break pages

#### 5.2 Focus Feature (`app/(focus)/`)

**File**: `focusMenu.tsx`
- **Purpose**: Setup screen for focus sessions
- **Features**:
  - Time duration selector (2, 5, 10, 15, 30, 45, 60 minutes)
  - "Remind me to take breaks" toggle
  - Explanation of rewards (5 coins for 2+ minutes)
- **Navigation**: Passes `seconds` and `reminderToggle` params to `focusTimer.tsx`

**File**: `focusTimer.tsx`
- **Purpose**: Active countdown timer during focus session

**File**: `focusFailed.tsx`
- **Purpose**: Shown when user exits timer early
- **Features**: Encouragement message, option to restart

#### 5.3 Planner Feature (`app/(planner)/planner.tsx`)

**Purpose**: Calendar-based task management system.

**Key Features:**
- Calendar Integration
- Real-time Task Query
- Task Creation
- Task Completion with Rewards
- Cross-Platform Time Picker

#### 5.4 Break Feature (`app/(break)/reminder.tsx`)

**Purpose**: Provides healthy break activities with location-based features.

**Break Activities:**

1. **Go for a Walk**
   - Shows interactive map with user location
   - Can search for nearby parks (future feature)

2. **Listen to Music**
   - Navigates to `music.tsx` page
   - Plays calming music tracks

3. **Find Nearby Cafes**
   - Fetches cafes using Google Places API
   - Displays cafes on map with markers
   - Shows cafe ratings, distance, and address
   - Provides turn-by-turn directions

#### 5.5 Shop Feature (`app/shop.tsx`)

**Purpose**: Cosmetic item shop for frog customization.

**Shop Items Configuration:**

### 5.6 Services Layer

#### `src/services/coins.ts`

Manages user coins and authentication.

#### `src/services/userStats.ts`

Tracks weekly statistics (minutes focused, tasks completed).

#### `src/services/focusNotifications.ts`

Handles push notifications for break reminders.

---

## 6) Libraries Used

### Core Framework & Navigation

| Library | Version | Purpose |
|---------|---------|---------|
| `expo` | ~54.0.7 | Core Expo SDK |
| `react` | 19.1.0 | React framework |
| `react-native` | 0.81.4 | Native mobile components |
| `expo-router` | ~6.0.7 | File-based routing |
| `@react-navigation/native` | ^7.1.17 | Navigation primitives |
| `@react-navigation/stack` | ^7.4.8 | Stack navigator |
| `react-native-screens` | ~4.16.0 | Native screen optimization |
| `react-native-safe-area-context` | ~5.6.0 | Safe area handling |
| `react-native-gesture-handler` | ~2.28.0 | Touch gesture system |

### Firebase & Data

| Library | Version | Purpose |
|---------|---------|---------|
| `firebase` | ^12.3.0 | Firebase SDK (Auth + Firestore) |
| `@react-native-async-storage/async-storage` | 2.2.0 | Local storage persistence |

### UI & Graphics

| Library | Version | Purpose |
|---------|---------|---------|
| `expo-linear-gradient` | ~15.0.7 | Gradient backgrounds |
| `@darrench3140/react-native-sprite-sheet` | ^1.1.0 | Sprite animations (frog) |
| `react-native-reanimated` | ~4.1.1 | Advanced animations |
| `@shopify/react-native-skia` | ^2.2.12 | 2D graphics rendering |
| `react-native-svg` | 15.12.1 | SVG support |
| `expo-image` | ^3.0.9 | Optimized image component |
| `react-icons` | ^5.5.0 | Icon library |

### Calendar & Date/Time

| Library | Version | Purpose |
|---------|---------|---------|
| `react-native-calendars` | ^1.1313.0 | Calendar UI component |
| `@react-native-community/datetimepicker` | 8.4.4 | Native time picker |

### Maps & Location

| Library | Version | Purpose |
|---------|---------|---------|
| `react-native-maps` | 1.20.1 | Google Maps integration |
| `react-native-maps-directions` | ^1.9.0 | Turn-by-turn directions |
| `expo-location` | ^19.0.7 | GPS location services |

### Notifications & Audio

| Library | Version | Purpose |
|---------|---------|---------|
| `expo-notifications` | ~0.32.12 | Push notifications |
| `expo-audio` | ~1.0.13 | Audio playback (music) |

### Utilities

| Library | Version | Purpose |
|---------|---------|---------|
| `expo-constants` | ~18.0.9 | App constants & config |
| `expo-linking` | ~8.0.8 | Deep linking support |
| `expo-status-bar` | ~3.0.8 | Status bar control |
| `react-native-webview` | 13.15.0 | Embedded web content |

### Development

| Library | Version | Purpose |
|---------|---------|---------|
| `typescript` | ~5.9.2 | TypeScript support |
| `@types/react` | ~19.1.0 | React type definitions |
| `@expo/metro-runtime` | ~6.1.2 | Metro bundler runtime |

### Installation Command

```bash
npm install
```

All dependencies are pre-configured in `package.json`. Run `npm install` to install everything at once.

---

## 7) How to Extend

### 7.1 Add New Cosmetic Items

**Steps:**

1. **Create Images**
   - Add `{itemName}Worn.png` (shown on frog) to `assets/shopItems/`
   - Add `{itemName}Preview.png` (shown in shop list) to `assets/shopItems/`
   - Recommended size: 200x200px for worn, 100x100px for preview

2. **Update Shop Configuration**

In `app/shop.tsx`:

```typescript
const shopItems = [
  // ... existing items
  {
    itemName: "Pirate Hat",
    itemType: "hat",
    imgSrcWorn: require("../assets/shopItems/pirateHatWorn.png"),
    imgSrcPreview: require("../assets/shopItems/pirateHatPreview.png"),
    price: 10, // Custom price
  },
];
```

3. **Add to Item Mapping**

```typescript
const ITEM_WORN_BY_ID: Record<string, ImageSourcePropType> = {
  // ... existing items
  "hat:pirate_hat": require("../assets/shopItems/pirateHatWorn.png"),
};
```

4. **No database changes needed** - the system automatically handles new items

### 7.2 Implement Proper Authentication

Replace anonymous auth with email/password or social login.

**Steps:**

1. **Enable Auth Method in Firebase Console**
   - Go to Authentication > Sign-in method
   - Enable Email/Password or Google/Apple

2. **Create Login Screen**

3. **Update `getUid()` Function**

In `src/services/coins.ts`:

```typescript
export const getUid = (): string => {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error("User not authenticated");
  }
  return uid;
};
```

4. **Add Auth Check in Root Layout**

In `app/_layout.tsx`:

```typescript
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) {
      router.replace("/(auth)/login");
    }
  });
  return unsubscribe;
}, []);
```

## 8) Troubleshooting

### Common Issues & Solutions

#### Issue: Location permission denied

**Solution:**
- Grant location permissions in device/emulator settings:
  - iOS: Settings > Privacy > Location Services > Expo Go
  - Android: Settings > Apps > Expo Go > Permissions > Location
- For fresh start: uninstall app and reinstall to retrigger permission prompt

#### Issue: Expo Router keeps returning to same page

**Solution:**
- Use `router.replace()` instead of `router.push()` to avoid stacking duplicate routes
- Example: `router.replace("/home")` instead of `router.push("/home")`

#### Issue: Notifications not appearing

**Solution:**
- Check notification permissions granted:
  ```typescript
  const { status } = await Notifications.getPermissionsAsync();
  console.log("Permission status:", status);
  ```
- For iOS simulator: notifications don't work; test on physical device
- For Android emulator: ensure Google Play Services installed

#### Issue: Shop items not appearing after purchase

**Solution:**
- Check Firestore inventory subcollection created:
  - Navigate to `users/{uid}/inventory` in Firebase Console
  - Should contain document with itemId
- Verify real-time listener active:
  ```typescript
  console.log("Owned items:", Array.from(owned));
  ```
- Check item ID format matches exactly:
  - Must be lowercase with underscores: `"hat:mushroom_hat"`
