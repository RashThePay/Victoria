# Victoria Game - Implementation Progress

## ✅ Completed: LocalStorage Service

### What was added:

#### 1. **Storage Service** (`src/services/storage.js`)
A complete localStorage management system with the following features:

- **Save/Load Game Code**: Persist the current game code
- **Save/Load Faction**: Remember player's faction choice
- **Save/Load Player Name**: Optional player name storage
- **Session Management**: 
  - `saveSession()` - Save complete game session (code + faction)
  - `hasSavedSession()` - Check if there's a saved session
  - `getAllData()` - Get all saved data at once
  - `clearAll()` - Clear all stored data
- **Error Handling**: All methods wrapped in try-catch blocks
- **TypeScript-ready**: Well-documented with JSDoc comments

#### 2. **App.jsx Updates**
Integrated storage service with automatic session restoration:

- **Auto-restore on mount**: When the app loads, it checks for saved session and automatically restores the game
- **Save on actions**: Game code and faction are saved whenever user takes action
- **Clear on exit**: Data is cleared when player leaves the game
- **Session indicator**: Visual display showing current game code and faction in the header
- **Faction pre-selection**: When returning to faction selector, previously selected faction is pre-selected

#### 3. **CSS Updates** 
Added styles for session indicator badges in the header:

- `.session-indicator` - Container for session badges
- `.session-badge` - Individual badge styling with Victorian theme
- Responsive design that works on mobile

### How it works:

1. **First time user**:
   - User creates or joins a game → code is saved
   - User selects faction → faction is saved
   - User plays the game

2. **Returning user**:
   - Opens the app → automatically restored to their game
   - No need to re-enter code or re-select faction

3. **Leave game**:
   - User clicks "بازگشت" → all data is cleared
   - User can start fresh

## 🎯 Next Steps: Complete UI Implementation

Based on the game manual and backend API, here's what needs to be implemented:

### Phase 1: Core Game Display Components

#### 1. **Game State Display** (`components/GameStateDisplay.jsx`)
Show comprehensive game information:
- Current round (1-7)
- Current government type (absolute_monarchy, constitutional, military_dictatorship, republic)
- Round phase indicator (stance, action, execution, scoring)
- Historical events for current round

#### 2. **Enhanced Influence Display** (`components/InfluenceDisplay.jsx`)
Currently exists but needs enhancement:
- All 6 factions with current influence percentages
- Visual progress bars with faction colors
- Change indicators (↑↓) showing influence changes from last round
- Highlight current player's faction

#### 3. **Population Display** (`components/PopulationDisplay.jsx`)
Show all 8 social classes:
- Population numbers with emojis (👑⛪💰🏛️🌾🪖🔨🛖)
- Per capita political power
- Alignment percentages to each faction
- Visual representation (charts/bars)

#### 4. **Indicators Display** (`components/IndicatorsDisplay.jsx`)
Show 5 key indicators (0-100 scale):
- 📜 مشروعیت (Legitimacy)
- 🛡️ امنیت (Security)  
- 📚 سوادآموزی (Literacy)
- ⛪ اقتدار دینی (Religious Authority)
- 🏭 صنعتی‌سازی (Industrialization)

With progress bars and contextual warnings (e.g., if security > 60, show coup warning)

### Phase 2: Action Submission System

#### 5. **Stance Selection** (`components/StanceSelection.jsx`)
Three stance cards with full details:
- 🛡️ **دفاعی** (Defensive)
- 🤝 **همکاری** (Cooperative)  
- ⚔️ **تهاجمی** (Aggressive)

Each card shows:
- Effect on self
- Effect on target
- Special conditions

#### 6. **Target Selection** (`components/TargetSelection.jsx`)
- Show all other 5 factions as target options
- Cannot target yourself
- Show each faction's current influence
- Visual indication of selected target

#### 7. **Action Selection** (`components/ActionSelection.jsx`)
Show 3 actions specific to player's faction:
- **Type**: Build/Pressure/Influence
- **Effects**: What it does (population changes, alignment changes, etc.)
- **Current level**: Normal/Limited/Powered/Super based on stances
- **Multiplier display**: 0.5x / 1x / 2x / 4x

Example for Capitalists:
- صنعتی‌سازی (Build)
- انحصارطلبی (Pressure)
- مطبوعات آزاد (Influence)

#### 8. **Action Summary & Submission** (`components/ActionSubmission.jsx`)
Currently exists but needs enhancement:
- Show selected stance + target + action
- Confirmation dialog with effects preview
- Submit button
- Show submission status

### Phase 3: Round Management

#### 9. **Submission Status** (`components/SubmissionStatus.jsx`)
Real-time display showing:
- Who has submitted (✓)
- Who hasn't submitted yet (⏳)
- "All submitted" indicator
- Auto-refresh every 5 seconds

#### 10. **Round Resolution Display** (`components/RoundResolution.jsx`)
After all submit:
- Show all players' choices (revealed simultaneously)
- Calculate and display:
  - Action levels for each player
  - Actual effects executed
  - Population changes
  - Alignment shifts
  - New influence percentages
- "Continue to next round" button

### Phase 4: Government Changes

#### 11. **Coalition Vote Dialog** (`components/CoalitionVote.jsx`)
When government change is triggered:
- Explain what's being voted on
- Show required threshold
- Vote buttons: موافق / مخالف / ممتنع
- Show current vote tally with weighted percentages
- Results display

#### 12. **Republic Election** (`components/RepublicElection.jsx`)
If government is Republic:
- Each player votes for themselves + one other faction
- Show candidates with current influence
- Weighted voting display
- Winner announcement

#### 13. **Special Action Dialog** (`components/SpecialActions.jsx`)
One-time-use special actions per faction:
- Check if already used
- Show requirements (e.g., security > 60 for coup)
- Confirmation with consequences
- Examples:
  - Military: اعلام کودتا (Declare Coup)
  - Intellectuals/Capitalists: راه‌اندازی نهضت مشروطه
  - Workers: دعوت به جمهوری
  - Landlords: بازگرداندن سلطنت

### Phase 5: Scoring & End Game

#### 14. **Score Tracker** (`components/ScoreTracker.jsx`)
Continuous display showing:
- Each faction's current score
- Breakdown by source:
  - Government type bonuses
  - Ruling faction bonuses
  - Indicator thresholds reached
  - Special achievements
- Round-by-round history

#### 15. **End Game Results** (`components/EndGameResults.jsx`)
After round 7:
- Final scores for all factions
- Winner announcement
- Score breakdown
- Statistics:
  - Government changes during game
  - Major events
  - Influence chart over time
- "New Game" button

### Phase 6: Supporting Features

#### 16. **Game Log** (`components/GameLog.jsx`)
Scrollable history showing:
- Major events each round
- Government changes
- Special actions used
- Significant population/influence shifts

#### 17. **Help & Rules** (`components/GameHelp.jsx`)
In-game reference:
- Stance interaction table
- Action multipliers explanation
- Government types and transitions
- Keyboard shortcuts (if any)

#### 18. **Responsive Design**
- Mobile-friendly layouts
- Collapsible sections
- Touch-friendly buttons
- Horizontal scroll for large tables

## 🛠️ Technical Implementation Suggestions

### State Management
The game has complex state. Consider:

**Option 1: React Context** (Simple, good for your current setup)
```jsx
// contexts/GameContext.js
export const GameContext = createContext();

export function GameProvider({ children }) {
  const [gameState, setGameState] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const refreshGameState = async (gameCode) => {
    const data = await getGameState(gameCode);
    setGameState(data.state);
  };
  
  return (
    <GameContext.Provider value={{ gameState, refreshGameState, loading }}>
      {children}
    </GameContext.Provider>
  );
}
```

**Option 2: Custom Hook** (My recommendation - clean and testable)
```jsx
// hooks/useGameState.js
export function useGameState(gameCode) {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getGameState(gameCode);
      if (result.success) {
        setState(result.state);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [gameCode]);
  
  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, [refresh]);
  
  return { state, loading, error, refresh };
}
```

### Polling Strategy
For submission status and waiting for round resolution:

```jsx
// hooks/usePolling.js
export function usePolling(callback, interval = 5000, condition = true) {
  useEffect(() => {
    if (!condition) return;
    
    callback();
    const id = setInterval(callback, interval);
    return () => clearInterval(id);
  }, [callback, interval, condition]);
}

// Usage:
const { submitted, allSubmitted } = useSubmissionStatus(gameCode);
usePolling(
  () => refreshSubmissionStatus(), 
  5000, 
  !allSubmitted // Stop polling when all submitted
);
```

### Data Utilities
Helper functions for game calculations:

```jsx
// utils/gameCalculations.js

export function calculateInfluenceChange(current, previous) {
  if (!previous) return 0;
  return current - previous;
}

export function getIndicatorStatus(value, thresholds) {
  if (value >= thresholds.high) return 'high';
  if (value >= thresholds.medium) return 'medium';
  return 'low';
}

export function getActionMultiplier(level) {
  const multipliers = {
    limited: 0.5,
    normal: 1,
    powered: 2,
    super: 4
  };
  return multipliers[level] || 1;
}
```

## 📝 Implementation Priority

### High Priority (Core Gameplay):
1. ✅ Storage Service
2. Game State Display
3. Enhanced Action Submission (with all 3 components)
4. Submission Status
5. Round Resolution Display

### Medium Priority (Full Features):
6. Population Display
7. Indicators Display
8. Coalition Voting
9. Score Tracker
10. Special Actions

### Lower Priority (Polish):
11. Game Log
12. Help System
13. End Game Results with charts
14. Advanced statistics

## 🚀 Getting Started with Next Phase

To continue implementing, I recommend starting with:

1. **Create `hooks/useGameState.js`** - Central hook for managing game state
2. **Update `GameBoard.jsx`** - Use the new hook and create layout structure
3. **Implement components in order** - Start with Game State Display, then work through the priority list

Would you like me to implement any specific component next? I can help with:
- Creating the game state hook
- Building the game board layout
- Implementing any of the components listed above
- Adding more interactive features

Just let me know which part you'd like to tackle next! 🎮
