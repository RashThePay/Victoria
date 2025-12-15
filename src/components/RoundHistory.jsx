import React, { useState } from 'react';
import { formatNumber, getFaction } from '../data/gameData';

export default function RoundHistory({ gameState }) {
  const [expanded, setExpanded] = useState(false);

  if (!gameState?.roundHistory || gameState.roundHistory.length === 0) {
    return null;
  }

  const history = gameState.roundHistory;

  return (
    <div className="panel mb-3">
      <div
        className="panel-header"
        style={{ cursor: 'pointer' }}
        onClick={() => setExpanded(!expanded)}
      >
        <h2 className="panel-title">
          📜 تاریخچه دورها ({formatNumber(history.length)} دور)
        </h2>
        <span style={{ fontSize: '20px' }}>
          {expanded ? '▼' : '◀'}
        </span>
      </div>

      {expanded && (
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {history.map((round, index) => (
            <div
              key={index}
              className="card mb-2"
              style={{ background: 'var(--bg-secondary)', padding: '12px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <strong style={{ fontSize: '16px' }}>دور {formatNumber(round.round)}</strong>
              </div>

              {/* Stances Summary */}
              <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  موضع‌ها:
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {Object.entries(round.stances || {}).map(([faction, data]) => {
                    const factionData = getFaction(faction);
                    const stanceIcon =
                      data.stance === 'defensive' ? '🛡️' :
                      data.stance === 'cooperative' ? '🤝' : '⚔️';

                    return (
                      <span
                        key={faction}
                        className={`panel-badge ${faction}`}
                        style={{ fontSize: '11px', width: "fit-content", display:"flex"  }}
                      >
                        {factionData.icon} {stanceIcon}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Actions Summary */}
              <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  اقدامات:
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {Object.entries(round.actions || {}).map(([faction, data]) => {
                    const factionData = getFaction(faction);
                    const levelIcon =
                      data.level === 'limited' ? '⚠️' :
                      data.level === 'normal' ? '✓' :
                      data.level === 'powered' ? '⚡' : '🔥';

                    return (
                      <span
                        key={faction}
                        className={`panel-badge ${faction}`}
                        style={{ fontSize: '11px', width: "fit-content", display:"flex"  }}
                      >
                        {factionData.icon} {levelIcon} {data.useSpecial && ' ⭐'}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Scores */}
              {round.scores && (
                <div style={{ fontSize: '13px' }}>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    امتیازات:
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {Object.entries(round.scores)
                      .filter(([_, score]) => score > 0)
                      .map(([faction, score]) => {
                        const factionData = getFaction(faction);
                        return (
                          <span
                            key={faction}
                            className={`panel-badge ${faction}`}
                            style={{ fontSize: '11px', width: "fit-content", display:"flex" }}
                          >
                            {factionData.icon} +{formatNumber(score)}
                          </span>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
