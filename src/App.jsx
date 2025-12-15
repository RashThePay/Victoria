import React, { useState, useEffect } from 'react';
import GameLobby from './components/GameLobby';
import GameBoard from './components/GameBoard';
import { getAllFactions } from './data/gameData';
import StorageService from './services/storage';
import QuickFactionSelect from './components/QuickFactionSelect';

export default function App() {
  const [gameState, setGameState] = useState('lobby'); // 'lobby', 'faction-select', 'playing'
  const [gameCode, setGameCode] = useState('');
  const [selectedFaction, setSelectedFaction] = useState(null);

  // Check for saved session on mount
  useEffect(() => {
    const savedData = StorageService.getAllData();

    if (savedData.gameCode && savedData.faction) {
      // Restore saved session
      setGameCode(savedData.gameCode);
      setSelectedFaction(savedData.faction);
      setGameState('playing');

      console.log('Restored saved session:', {
        gameCode: savedData.gameCode,
        faction: savedData.faction,
      });
    }
  }, []);

  const handleGameCreated = (code) => {
    setGameCode(code);
    StorageService.saveGameCode(code);
    setGameState('faction-select');
  };

  const handleGameJoined = (code) => {
    setGameCode(code);
    StorageService.saveGameCode(code);
    setGameState('faction-select');
  };

  const handleFactionSelected = (factionId) => {
    setSelectedFaction(factionId);
    StorageService.saveFaction(factionId);
    StorageService.saveSession(gameCode, factionId);
    setGameState('playing');
  };

  const handleBackToLobby = () => {
    // Clear saved session
    StorageService.clearAll();

    setGameState('lobby');
    setGameCode('');
    setSelectedFaction(null);
  };

  const handleChangeGame = () => {
    // Keep faction but clear game code to join a different game
    StorageService.clearGameCode();
    setGameCode('');
    setGameState('lobby');
  };

  return (
    <div className="app-root">
      <header className="app-hero">
        <h1>ویکتوریا</h1>
        <p className="subtitle">شبیه‌سازی سیاسی ایران قرن نوزدهم</p>

        {/* Show session indicator when in game */}
        {gameState !== 'lobby' && (
          <div className="session-indicator">
            <span className="session-badge">
              کد بازی: <strong>{gameCode}</strong>
            </span>
            {selectedFaction && (
              <span className="session-badge">
                جناح: <strong>{getAllFactions().find(f => f.id === selectedFaction)?.name}</strong>
              </span>
            )}
          </div>
        )}
      </header>

      <main>

        {gameState === 'lobby' && (
          <GameLobby
            onGameCreated={handleGameCreated}
            onGameJoined={handleGameJoined}
          />
        )}

        {gameState === 'faction-select' && (
          <FactionSelector
            gameCode={gameCode}
            onFactionSelected={handleFactionSelected}
            onBack={handleBackToLobby}
          />
        )}

        {gameState === 'playing' && (
          <GameBoard
            gameCode={gameCode}
            faction={selectedFaction}
            onBack={handleBackToLobby}
            onChangeGame={handleChangeGame}
          />
        )}
      </main>

      <QuickFactionSelect onSelectFaction={handleFactionSelected} />
      <footer className="app-footer">
        <p>طرح: ویکتوریایی - قاجار • ساخته شده با React و Google Apps Script</p>
        {StorageService.hasSavedSession() && gameState === 'lobby' && (
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.7 }}>
            💾 یک بازی ذخیره شده یافت شد
          </p>
        )}
      </footer>
    </div>
  );
}

// Faction Selector Component
function FactionSelector({ gameCode, onFactionSelected, onBack }) {
  const [selectedFaction, setSelectedFaction] = useState(null);
  const factions = getAllFactions();

  // Try to restore previously selected faction
  useEffect(() => {
    const savedFaction = StorageService.getFaction();
    if (savedFaction) {
      setSelectedFaction(savedFaction);
    }
  }, []);

  const handleSelectFaction = (factionId) => {
    setSelectedFaction(factionId);
  };

  const handleConfirm = () => {
    if (selectedFaction) {
      onFactionSelected(selectedFaction);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">انتخاب جناح سیاسی</h2>
        <span className="panel-badge">کد بازی: {gameCode}</span>
      </div>

      <p className="mb-3" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
        یکی از جناح‌های سیاسی را برای بازی انتخاب کنید
      </p>

      <div className="grid grid-3 mb-3">
        {factions.map((faction) => (
          <div
            key={faction.id}
            className={`card faction-card ${faction.id} ${selectedFaction === faction.id ? 'selected' : ''
              }`}
            onClick={() => handleSelectFaction(faction.id)}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div className="faction-icon" style={{ background: faction.color + '22' }}>
                {faction.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div className="faction-name">{faction.name}</div>
                <div className="faction-description">{faction.description}</div>
              </div>
            </div>

            <div className="faction-stats">
              <div className="faction-stat">
                <div className="faction-stat-label">نفوذ اولیه</div>
                <div className={`faction-stat-value ${faction.id}`}>
                  {faction.initialInfluence}٪
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="btn-group" style={{ justifyContent: 'center' }}>
        <button className="btn" onClick={onBack}>
          بازگشت
        </button>
        <button
          className="btn btn-primary"
          onClick={handleConfirm}
          disabled={!selectedFaction}
        >
          تایید و ورود به بازی
        </button>
      </div>
    </div>
  );
}
