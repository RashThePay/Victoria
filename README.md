# Victoria - ویکتوریا

**شبیه‌سازی سیاسی ایران قرن نوزدهم (۱۸۷۰-۱۹۰۰ میلادی)**

A multiplayer political simulation board game set in 19th century Qajar Iran, built with React and Google Apps Script.

## 🎮 Features

- ✅ **LocalStorage Persistence**: Your game session is automatically saved
- ✅ **6 Political Factions**: Each with unique abilities and goals
- ✅ **Persian UI**: Beautiful RTL interface with Victorian-era theming
- 🚧 **Real-time Multiplayer**: Via Google Sheets backend
- 🚧 **Complex Politics**: Stances, coalitions, and government changes

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Navigate to client directory
cd D:\Projects\personal\victoria\client

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
client/
├── src/
│   ├── components/       # React components
│   │   ├── GameLobby.jsx
│   │   ├── GameBoard.jsx
│   │   ├── ActionSubmission.jsx
│   │   └── ...
│   ├── services/         # API & Storage services
│   │   ├── api.js        # Google Apps Script API
│   │   └── storage.js    # LocalStorage management
│   ├── data/             # Game data & constants
│   │   └── gameData.js   # Factions, classes, actions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # App entry point
│   └── styles.css        # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 How to Play

1. **Create or Join a Game**: Enter a game code or create a new game
2. **Select Your Faction**: Choose from 6 political factions:
   - 👑 اربابان (Landlords)
   - ⛪ مذهبیون (Devout)
   - 🪖 نظامیان (Military)
   - 💰 سرمایه‌داران (Capitalists)
   - 📚 روشنفکران (Intellectuals)
   - 🔨 اتحادیه کارگران (Workers)

3. **Each Round**:
   - Choose your stance (Defensive/Cooperative/Aggressive)
   - Select a target faction
   - Pick an action (Build/Pressure/Influence)
   - Submit and wait for others

4. **Win the Game**: Score points based on your faction's goals over 7 rounds!

## 🔧 Configuration

### Backend URL

Set your Google Apps Script backend URL in `.env`:

```env
VITE_API_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

Or it will use the default from `src/services/api.js`

## 🧩 What's Next?

Check [IMPLEMENTATION.md](./IMPLEMENTATION.md) for:
- ✅ Completed features
- 🎯 Planned components
- 💡 Implementation suggestions
- 🚀 Development roadmap

## 🎨 Design

- **Persian/RTL UI**: Fully right-to-left interface
- **Victorian Theme**: Inspired by 19th century aesthetics
- **Faction Colors**: Each faction has unique color coding
- **Responsive**: Works on desktop and mobile

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Google Apps Script
- **Storage**: LocalStorage for session persistence
- **Styling**: Custom CSS with CSS variables

## 📜 License

This is a personal project for educational purposes.

## 👥 Credits

- Game Design: Qajar-era Iran political simulation
- Development: React + Google Sheets architecture
- Persian Typography: Vazirmatn font family

---

**Next Steps**: See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for full implementation guide!
