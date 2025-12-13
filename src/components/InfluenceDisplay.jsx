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
      <div className="panel-header">
        <h3 className="panel-title">📊 نفوذ سیاسی</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {sortedFactions.map((faction, index) => {
          const influence = gameState.influence?.[faction.id] || 0;
          const isCurrent = faction.id === currentFaction;

          return (
            <div
              key={faction.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px',
                background: isCurrent ? faction.color + '11' : 'transparent',
                borderRadius: '6px',
                border: isCurrent ? `1px solid ${faction.color}44` : 'none'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: faction.color + '22',
                borderRadius: '50%'
              }}>
                {faction.icon}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>
                    {faction.name}
                  </span>
                  <span style={{
                    fontWeight: 700,
                    fontSize: '14px',
                    color: faction.color
                  }}>
                    {formatPercent(influence)}
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{
                  height: '6px',
                  background: 'var(--border-light)',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div
                    style={{
                      width: `${influence}%`,
                      height: '100%',
                      background: faction.color,
                      borderRadius: '3px',
                      transition: 'width 0.3s ease',
                    }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
