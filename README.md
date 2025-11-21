# 📱 Nepali Chutkila App 🤣  
A fun and lightweight **React Native (Expo)** app that displays Nepali *chutkila* (jokes).  
The app is simple, fast, and designed for quick entertainment — perfect for daily laughs!

---

## 🚀 Features
- 🎉 Large collection of Nepali chutkila  
- ⚡ Built with Expo + React Native  
- 📱 Simple and clean UI    
- 🔄 Tap prev for previous jokes and next for new jokes 
- 🪶 Very lightweight (local data, no API calls)

---

## 🛠 Tech Stack
- **React Native**
- **Expo Router**
- **TypeScript**
- **Custom Constants (local jokes array)**

---

## 📂 Folder Structure

```
jokes/
│
├── app/
│   ├── _layout.tsx
│   ├── +not-found.tsx
│   ├── index.tsx
│   └── jokes.tsx
│
├── assets/
│   └── images/
│       ├── adaptive-icon.png
│       ├── favicon.png
│       ├── icon.png
│       └── splash-icon.png
│
├── constants/
│   ├── colors.ts
│   └── jokes.ts
│
├── .expo/
├── .vscode/
├── node_modules/
├── app.json
├── bun.lock
├── eslint.config.js
├── expo-env.d.ts
├── package-lock.json
├── package.json
├── README.md (you are here)
└── tsconfig.json
```

---

## 📦 Installation & Setup

```sh
git clone <repo-url>
cd jokes
npm install        # or bun install / yarn install
npm start          # expo start
```

---

## ▶️ Running the App

**To run on mobile (recommended):**
```sh
npm start
```
Then scan the QR code using:
- Expo Go (Android)
- Expo Go (iOS)

---

## 🧩 Screens Included

| Screen          | Description                           |
|-----------------|----------------------------------------|
| `index.tsx`     | Home screen                            |
| `jokes.tsx`     | Displays joke list                     |
| `+not-found.tsx`| 404 fallback screen                    |
| `_layout.tsx`   | Navigation layout using Expo Router    |

---

## 🔧 Customization
All jokes are stored in:

```
constants/jokes.ts
```

Just update the exported array to add your own content.

---

## ❤️ Contributing
Pull requests, suggestions, and improvements are welcome!

---

## ⭐ Support
If you like this project, please give the repo a **star ⭐ on GitHub**.  
It motivates me to build more apps!

---
