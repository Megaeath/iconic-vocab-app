# Lexy Flow 2.0 (Cyber-Quiz)

Lexy Flow is a premium, high-performance vocabulary learning application built with **Ionic React**, **Vite**, and **Capacitor**. It features a stunning "Cyberpunk" aesthetic with advanced interaction models including Drag-and-Drop and direct Portal Tapping.

![Cyberpunk UI](https://img.shields.io/badge/UI-Cyberpunk-00f2ff)
![Tech Stack](https://img.shields.io/badge/Tech-Ionic%20%7C%20React%20%7C%20Capacitor-667eea)

## 🚀 Key Features

- **Intelligence Link (Quiz Engine)**: Neural vocabulary link with real-time feedback.
- **Cyber-Portal Interaction**: 
  - **Drag-to-Answer**: Drag word cards into energy portals for an immersive experience.
  - **Tap-to-Answer**: Fallback click interaction on portals for rapid-fire sessions.
- **Neural Statistics Dashboard**: Track your mastery, streaks, and ranking in a high-tech dashboard.
- **System Configuration**: Adjust neural speech rates and haptic feedback.
- **Buttery Smooth Performance**: Optimized direct-DOM manipulation for lag-free interactions on mobile devices.
- **Offline First**: All data is persistent via local storage.

## 🛠 Tech Stack

- **Core**: React 19, TypeScript
- **Framework**: Ionic Framework (Ionic React)
- **Build Tool**: Vite
- **Mobile Bridge**: Capacitor 6
- **Styling**: Cyber-Glassmorphism (Custom CSS)

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Megaeath/iconic-vocab-app.git
cd iconic-vocab-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run on Browser (Development)
```bash
npm run dev
```

### 4. Build & Run on Android
Ensure you have Android Studio and the Android SDK installed.
```bash
# Build web assets
npm run build

# Sync with Android project
npx cap sync android

# Open in Android Studio or run directly
npx cap open android
# OR
npx cap run android
```

## 📂 Project Structure

- `src/pages/Home.tsx`: The core Cyber-Quiz interaction engine.
- `src/pages/Dashboard.tsx`: Neural statistics and ranking logic.
- `src/pages/Settings.tsx`: System configuration and haptics.
- `src/theme/variables.css`: Global cyberpunk theme and CSS variables.
- `public/data/vocab.csv`: Source vocabulary data.

## 🛡 System OS
- **Version**: 2.0.42
- **Codename**: Digital Spirit
- **Aesthetic**: Glassmorphism + Neon Accents + CRT Scanlines

---
Created by **Antigravity AI** for **Megaeath**.
