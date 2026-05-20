# 🍳 RecipeVault — React Native Recipe Manager

A fully interactive mobile application built with **React Native & Expo** for discovering, creating, and managing recipes. Features full CRUD operations via REST API, and demonstrates Tab, Drawer, and Stack navigation.

---

## 📋 Features

- **CRUD Operations** — Create, Read, Update, and Delete recipes via REST API
- **Tab Navigation** — Home, Search, Add Recipe, Favorites, Profile
- **Drawer Navigation** — Categories, Settings, About
- **Stack Navigation** — Recipe List → Recipe Detail → Edit Recipe
- **Search & Filter** — Find recipes by name or category
- **Favorites** — Save recipes locally with AsyncStorage
- **Dark/Light Theme** — Toggle in Settings
- **15 Pre-loaded Recipes** — Across 5 categories

---

## 🚀 Setup Instructions (Any PC)

### 📦 Transferring to a New PC
1. Copy the entire `RecipeVault` folder to a USB drive or zip it and send it to yourself.
   *Tip: To save space and speed up the transfer, you can delete the `node_modules` and `.expo` folders before transferring. They will be automatically regenerated when you run `npm install`.*
2. Once copied to the new PC, follow the setup steps below.

### Prerequisites
- **Node.js** (v18+) — [Download](https://nodejs.org)
- **Expo Go** app installed on your phone — [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | [iOS](https://apps.apple.com/app/expo-go/id982107779)
- Phone and PC must be on the **same WiFi network**

### Step 1: Install Dependencies
```bash
cd RecipeVault
npm install
```

### Step 2: Start the API Server
Open a terminal and run:
```bash
npm run api
```
This starts JSON Server on port 3001. You should see:
```
Resources:
  http://0.0.0.0:3001/recipes
  http://0.0.0.0:3001/categories
  http://0.0.0.0:3001/users
```

### Step 3: Start Expo
Open a **second terminal** and run:
```bash
npx expo start --lan
```

### Step 4: Open on Phone
1. Open **Expo Go** on your phone
2. Scan the **QR code** shown in the terminal
3. The app will load automatically

> **Note:** The API URL is auto-detected from Expo's dev server — no IP configuration needed!

### Step 5 (Optional): Configure API URL Manually
If the auto-detection doesn't work:
1. Find your PC's IP: run `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Open the app → go to **Settings** (from Drawer menu)
3. Enter your PC's IP: `http://YOUR_IP:3001`
4. Tap **Save URL**

---

## 🔥 Firewall Note (Windows)

If the phone can't connect to the API, you may need to allow port 3001 through Windows Firewall.

Run in **Admin PowerShell**:
```powershell
netsh advfirewall firewall add rule name="JSON Server 3001" dir=in action=allow protocol=TCP localport=3001
```

---

## 📱 Build APK (For Device Deployment)

```bash
npx expo install eas-cli
npx eas build --platform android --profile preview
```

---

## 🗂️ Project Structure

```
RecipeVault/
├── App.js                        # Entry point
├── babel.config.js               # Babel config (Reanimated plugin)
├── db.json                       # JSON Server database
├── package.json                  # Dependencies & scripts
└── src/
    ├── api/
    │   └── recipeApi.js          # Axios CRUD service (auto-detects IP)
    ├── components/
    │   ├── CategoryChip.js       # Filter chip
    │   ├── EmptyState.js         # Empty list placeholder
    │   ├── IngredientItem.js     # Checkable ingredient
    │   ├── LoadingSpinner.js     # Loading indicator
    │   ├── RecipeCard.js         # Recipe card
    │   └── SearchBar.js          # Search input
    ├── context/
    │   ├── FavoritesContext.js   # Favorites + AsyncStorage
    │   └── ThemeContext.js       # Dark/Light theme
    ├── navigation/
    │   ├── DrawerNavigator.js    # Drawer (root)
    │   ├── FavoritesStack.js     # Favorites stack
    │   ├── HomeStack.js          # Home stack
    │   ├── SearchStack.js        # Search stack
    │   └── TabNavigator.js       # Bottom tabs
    ├── screens/
    │   ├── AboutScreen.js
    │   ├── AddRecipeScreen.js    # CREATE
    │   ├── CategoriesScreen.js
    │   ├── EditRecipeScreen.js   # UPDATE
    │   ├── FavoritesScreen.js
    │   ├── HomeScreen.js         # READ (list)
    │   ├── ProfileScreen.js
    │   ├── RecipeDetailScreen.js # READ (detail) + DELETE
    │   ├── SearchScreen.js
    │   └── SettingsScreen.js
    └── theme/
        ├── colors.js             # Color palettes
        └── typography.js         # Design tokens
```

---

## 🔌 API Endpoints (JSON Server)

| Method   | Endpoint        | Operation       |
|----------|-----------------|-----------------|
| `GET`    | `/recipes`      | Read all recipes |
| `GET`    | `/recipes/:id`  | Read one recipe  |
| `POST`   | `/recipes`      | Create recipe    |
| `PUT`    | `/recipes/:id`  | Update recipe    |
| `DELETE` | `/recipes/:id`  | Delete recipe    |
| `GET`    | `/categories`   | Read categories  |
| `GET`    | `/users/:id`    | Read user profile|

---

## 🛠️ Tech Stack

| Layer        | Technology                              |
|--------------|-----------------------------------------|
| Framework    | React Native + Expo SDK 54              |
| Navigation   | React Navigation v7 (Drawer + Tabs + Stack) |
| API Client   | Axios                                   |
| Backend API  | JSON Server (fake REST API)             |
| Storage      | AsyncStorage (favorites & theme)        |
| Icons        | @expo/vector-icons (Ionicons)           |

---

## 👨‍💻 Author

RecipeVault — Built with React Native & Expo
