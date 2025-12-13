import React from 'react';
import { getAllFactions } from '../data/gameData';

export default function QuickFactionSelect({ onSelectFaction }) {
  const factions = getAllFactions();
  if (!window.location.host.includes("localhost")) return;
  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">⚡ انتخاب سریع جناح (تست)</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
        {factions.map(faction => (
          <button
            key={faction.id}
            className={`btn btn-${faction.id}`}
            onClick={() => onSelectFaction(faction.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px',
              background: faction.color,
              color: faction.id === 'intellectuals' ? '#333' : 'white',
              border: 'none',
              fontSize: '14px',
              fontWeight: 600
            }}
          >
            <span style={{ fontSize: '20px' }}>{faction.icon}</span>
            <span>{faction.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
