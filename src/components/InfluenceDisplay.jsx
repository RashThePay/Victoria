import React from 'react';
import { getAllFactions, formatPercent } from '../data/gameData';

export default function InfluenceDisplay({ gameState, currentFaction }) {
  const factions = getAllFactions();
  const sortedFactions = [...factions].sort((a, b) => {
    const influenceA = gameState.influence?.[a.id] || 0;
    const influenceB = gameState.influence?.[b.id] || 0;
    return influenceB - influenceA;
  });

  return (
    <div className="panel">
      <h3 className="mb-2">نفوذ جناح‌های سیاسی</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedFactions.map((faction, index) => {
          const influence = gameState.influence?.[faction.id] || 0;
          const isCurrent = faction.id === currentFaction;
          
          return (
            <div
              key={faction.id}
              className={`card ${isCurrent ? 'faction-card ' + faction.id + ' selected' : ''}`}
              style={{ padding: '12px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ 
                  width: '32px', 
                  height: '32px', 
                  background: faction.color + '22',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  marginLeft: '12px'
                }}>
                  {faction.icon}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600 }}>
                      {index + 1}. {faction.name}
                    </span>
                    <span style={{ 
                      fontWeight: 700, 
                      fontSize: '18px',
                      color: faction.color 
                    }}>
                      {formatPercent(influence)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="progress-bar" style={{ height: '8px' }}>
                <div
                  style={{
                    width: `${influence}%`,
                    height: '100%',
                    background: faction.color,
                    borderRadius: '12px',
                    transition: 'width 0.3s ease',
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Check */}
      <div className="card mt-2" style={{ background: 'var(--bg-panel)', textAlign: 'center' }}>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          مجموع نفوذ: {formatPercent(
            Object.values(gameState.influence || {}).reduce((sum, val) => sum + val, 0)
          )}
        </div>
      </div>
    </div>
  );
}
