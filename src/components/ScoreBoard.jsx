import React from 'react';
import { formatNumber, getFaction } from '../data/gameData';

export default function ScoreBoard({ gameState, currentFaction }) {
  if (!gameState?.scores) return null;

  const sortedScores = Object.entries(gameState.scores)
    .map(([fac, score]) => ({ faction: fac, score, data: getFaction(fac) }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">🏆 امتیازات</h2>
        <span className="panel-badge">دور {formatNumber(gameState.round)}/۷</span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', overflow: 'hidden' }}>
        {sortedScores.map(({ faction, score, data }, index) => (
          <div
            key={faction}
            className={`card ${faction} faction-card ${faction === currentFaction ? 'highlight-border' : ''}`}
            style={{
              flex: '1 1 calc(33.333% - 8px)',
              minWidth: '140px',
              padding: '10px',
              position: 'relative',
              border: faction === currentFaction ? `2px solid ${data.color}` : undefined,
              boxSizing: 'border-box'
            }}
          >
            {index === 0 && score > 0 && (
              <div style={{
                position: 'absolute',
                top: '6px',
                left: '6px',
                fontSize: '16px'
              }}>
                👑
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: data.color + '22',
                borderRadius: '50%'
              }}>
                {data.icon}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, flex: 1 }}>
                {data.name}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: "end", gap: '4px' }}>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>
                {formatNumber(score)}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                امتیاز
              </div>
            </div>

            {/* Show last round score gain */}
            {gameState.lastRoundScores?.[faction] > 0 && (
              <div style={{
                marginTop: '4px',
                padding: '2px 6px',
                background: 'rgba(76, 175, 80, 0.1)',
                borderRadius: '3px',
                fontSize: '10px',
                color: '#4caf50',
                display: 'inline-block'
              }}>
                +{formatNumber(gameState.lastRoundScores[faction])}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
