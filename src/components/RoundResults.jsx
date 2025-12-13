import React from 'react';
import { formatNumber, formatPercent, getFaction, getAction, SPECIAL_ACTIONS } from '../data/gameData';

export default function RoundResults({ roundData, onContinue }) {
  if (!roundData) return null;

  const { round, stances, actions, effects, scores } = roundData;

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">📊 نتایج دور {formatNumber(round)}</h2>
      </div>

      {/* Stances */}
      <div className="card mb-3">
        <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>🎭 موضع‌های اعلام شده</h3>
        <div className="grid grid-3">
          {Object.entries(stances || {}).map(([faction, data]) => {
            const factionData = getFaction(faction);
            const targetData = getFaction(data.target);

            return (
              <div key={faction} className={`card ${faction}`} style={{ padding: '12px' }}>
                <div className="faction-name" style={{ marginBottom: '8px', fontSize: '14px' }}>
                  {factionData.icon} {factionData.name}
                </div>
                <div style={{ fontSize: '13px' }}>
                  <div style={{ marginBottom: '4px' }}>
                    موضع: <strong>
                      {data.stance === 'defensive' ? '🛡️ دفاعی' :
                       data.stance === 'cooperative' ? '🤝 همکاری' : '⚔️ تهاجمی'}
                    </strong>
                  </div>
                  <div>
                    هدف: <strong>{targetData.icon} {targetData.name}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="card mb-3">
        <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>⚡ اقدامات انجام شده</h3>
        <div className="grid grid-2">
          {Object.entries(actions || {}).map(([faction, data]) => {
            const factionData = getFaction(faction);
            const actionData = getAction(faction, data.action);
            const isSpecial = data.useSpecial;
            const specialAction = isSpecial ? SPECIAL_ACTIONS[faction] : null;

            return (
              <div key={faction} className={`card ${faction}`} style={{ padding: '12px' }}>
                <div className="faction-name" style={{ marginBottom: '8px', fontSize: '14px' }}>
                  {factionData.icon} {factionData.name}
                </div>

                <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                  <div style={{ marginBottom: '4px' }}>
                    سطح: <strong>
                      {data.level === 'limited' ? '⚠️ محدود' :
                       data.level === 'normal' ? '✓ عادی' :
                       data.level === 'boosted' ? '⚡ قدرتی' : '🔥 فوق‌قدرتی'}
                    </strong>
                  </div>
                  <div style={{ marginBottom: '4px' }}>
                    اقدام: <strong>{actionData?.name || data.action}</strong>
                  </div>
                  {isSpecial && specialAction && (
                    <div style={{
                      marginTop: '8px',
                      padding: '6px 8px',
                      background: 'rgba(255, 193, 7, 0.2)',
                      borderRadius: '4px',
                      border: '1px solid rgba(255, 193, 7, 0.5)'
                    }}>
                      <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                        ⭐ {specialAction.name}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        {specialAction.description}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Effects Summary */}
      {effects && Object.keys(effects).length > 0 && (
        <div className="card mb-3">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>📈 تغییرات</h3>
          <div style={{ fontSize: '14px' }}>
            {Object.entries(effects).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '8px' }}>
                <strong>{key}:</strong> {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scores */}
      {scores && (
        <div className="card mb-3">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>🏆 امتیازات کسب شده</h3>
          <div className="grid grid-3">
            {Object.entries(scores).map(([faction, score]) => {
              const factionData = getFaction(faction);
              return (
                <div
                  key={faction}
                  className={`card ${faction}`}
                  style={{
                    padding: '12px',
                    opacity: score > 0 ? 1 : 0.6
                  }}
                >
                  <div className="faction-name" style={{ marginBottom: '8px', fontSize: '14px' }}>
                    {factionData.icon} {factionData.name}
                  </div>
                  <div style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: score > 0 ? '#4caf50' : 'var(--text-secondary)'
                  }}>
                    {score > 0 ? '+' : ''}{formatNumber(score)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button className="btn btn-primary" onClick={onContinue} style={{ width: '100%' }}>
        ادامه به دور بعد ←
      </button>
    </div>
  );
}
