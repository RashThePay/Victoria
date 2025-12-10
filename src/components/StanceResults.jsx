import React from 'react';
import { getAllFactions } from '../data/gameData';

const STANCE_ICONS = {
  defensive: '🛡️',
  cooperative: '🤝',
  aggressive: '⚔️'
};

export default function StanceResults({ stances, currentFaction }) {
  const allFactions = getAllFactions();
  
  // Calculate action levels for each faction
  const calculateActionLevel = (factionId) => {
    const factionStance = stances[factionId];
    if (!factionStance) return 'normal';

    let level = 1; // normal = 1

    // Check if aggressive (self boost)
    if (factionStance.stance === 'aggressive') {
      level += 1;
    }

    // Check who targeted this faction
    Object.entries(stances).forEach(([otherFaction, otherStance]) => {
      if (otherStance.target === factionId) {
        if (otherStance.stance === 'aggressive' && factionStance.stance !== 'defensive') {
          level -= 1; // weakened (unless defensive)
        } else if (otherStance.stance === 'cooperative') {
          // Check if mutual cooperation
          if (factionStance.target === otherFaction && factionStance.stance === 'cooperative') {
            level += 2; // mutual cooperation
          } else if (factionStance.stance !== 'defensive') {
            level += 1; // one-way cooperation (unless defensive)
          }
        }
      }
    });

    // Convert level to string
    if (level <= 0) return 'limited';
    if (level === 1) return 'normal';
    if (level === 2) return 'powered';
    return 'super';
  };

  const getLevelDisplay = (level) => {
    const levels = {
      limited: { name: 'محدود', multiplier: '×۰.۵', color: '#DC2626' },
      normal: { name: 'عادی', multiplier: '×۱', color: '#6b5a4a' },
      powered: { name: 'قدرتی', multiplier: '×۲', color: '#059669' },
      super: { name: 'فوق‌قدرتی', multiplier: '×۴', color: '#c9a961' }
    };
    return levels[level] || levels.normal;
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">نتایج موضع‌گیری</h2>
      </div>

      <div className="grid grid-2">
        {allFactions.map(faction => {
          const stance = stances[faction.id];
          const target = allFactions.find(f => f.id === stance?.target);
          const actionLevel = calculateActionLevel(faction.id);
          const levelInfo = getLevelDisplay(actionLevel);
          const isCurrentFaction = faction.id === currentFaction;

          return (
            <div 
              key={faction.id} 
              className={`card ${isCurrentFaction ? 'selected' : ''}`}
              style={{
                border: isCurrentFaction ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                background: isCurrentFaction ? 'var(--accent-gold-light)' : 'transparent'
              }}
            >
              {/* Faction Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div className="faction-icon" style={{ background: faction.color + '22', fontSize: '24px' }}>
                  {faction.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="faction-name" style={{ fontSize: '16px' }}>
                    {faction.name}
                    {isCurrentFaction && <span style={{ marginRight: '8px', fontSize: '14px' }}>(شما)</span>}
                  </div>
                </div>
              </div>

              {/* Stance Display */}
              {stance && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    padding: '8px 12px',
                    background: 'var(--bg-dark)',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}>
                    <span style={{ fontSize: '20px' }}>{STANCE_ICONS[stance.stance]}</span>
                    <span style={{ flex: 1 }}>→</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '18px' }}>{target?.icon}</span>
                      <span>{target?.name}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Level Result */}
              <div style={{
                padding: '12px',
                background: `${levelInfo.color}11`,
                border: `2px solid ${levelInfo.color}`,
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  سطح اقدام
                </div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: levelInfo.color, marginBottom: '2px' }}>
                  {levelInfo.name}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: levelInfo.color }}>
                  {levelInfo.multiplier}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
