# FitTrack Pro – Fitness & Diet App

FitTrack Pro is a comprehensive fitness and diet tracking application designed to help users monitor their daily health metrics, including workouts, water intake, and meals. Built with modern web technologies and optimized for mobile devices.

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Installation

Install the necessary dependencies:

```bash
npm install
```

### Run the App

Start the development server:

```bash
npx expo start
```

## ✨ Features

### 📊 Dashboard
A centralized hub that provides a quick overview of your daily progress.
- **Activity Summary**: View calories burned and water consumed at a glance.
- **Quick Actions**: Easy access to log workouts, meals, and water.

### 🏋️ Workout Tracker
Log and monitor your physical activities.
- **Custom Workouts**: Record different types of exercises (Cardio, Strength, Flexibility, etc.).
- **Detailed Metrics**: Track duration and calories burned for each session.
- **History**: View a log of your past workouts.

### 💧 Water Tracker
Stay hydrated with specific daily goals.
- **Daily Goal**: Set a personal water intake target (e.g., 2000ml).
- **Visual Progress**: Dynamic progress bar (or ring) showing current hydration level.
- **Quick Add**: One-tap buttons to add standard water amounts (e.g., 250ml, 500ml).

### 🥗 Meal Tracker
Manage your diet and caloric intake.
- **Food Logging**: Log breakfast, lunch, dinner, and snacks.
- **Calorie Counting**: Track total calories consumed vs. your daily allowance.
- **Meal Details**: Record food item names and their estimated caloric value.

### 📈 Weekly Report
Analyze your long-term trends.
- **Analytics Charts**: Visual graphs displaying calories burned and workout frequency over the last 7 days.
- **Performance Review**: Compare current performance against weekly goals.

### 👤 Profile Management
Personalize your app experience.
- **User Stats**: Manage personal details like height, weight, and age.
- **Goal Setting**: Customize daily calorie and hydrations goals.
- **Notifications**: Toggle reminders for workouts and hydration.

### 🔔 Smart Notifications
Never miss a workout or a glass of water.
- **Workout Reminders**: Scheduled alerts to remind you to exercise.
- **Hydration Alerts**: Timely reminders to drink water throughout the day.

## Project Structure

```
fittrack-pro/
├── .expo/              # Expo development files
├── app/                # Main application source
│   ├── (tabs)/         # Tab navigation screens
│   ├── src/            # Reusable components and hooks
│   ├── _layout.tsx     # Root layout definition
│   ├── global.css      # Global styles
│   └── index.tsx       # Entry point
├── assets/             # Images and fonts
├── node_modules/       # Project dependencies
├── .gitignore          # Git ignore configuration
├── app.json            # Expo app configuration
├── babel.config.js     # Babel configuration
├── metro.config.js     # Metro bundler configuration
├── package.json        # Project metadata and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## 🛠 Technologies Used

This project exploits a modern React Native stack to ensure performance and a great developer experience.

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **State Management**: React Context API
- **Local Storage**: [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- **Charts**: [React Native Chart Kit](https://github.com/indiespirit/react-native-chart-kit)
- **Notifications**: [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)

