import React from 'react';
import { INDICATORS, formatNumber } from '../data/gameData';

export default function IndicatorsDisplay({ gameState }) {
  // Note: Indicators would be calculated on the backend
  // For now, we'll show placeholders or calculate basic ones if available
  
  const indicators = gameState.indicators || {
    legitimacy: 0,
    security: 0,
    literacy: 0,
    religious_authority: 0,
    industrialization: 0,
  };

  return (
    <div className="panel">
      <h3 className="mb-2">شاخص‌های کشور</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Object.entries(INDICATORS).map(([key, indicator]) => {
          const value = indicators[key] || 0;
          const percentage = Math.min(100, Math.max(0, value));
          
          // Color coding based on value
          let barColor = 'var(--accent-gold)';
          if (percentage < 30) barColor = '#DC2626';
          else if (percentage < 60) barColor = '#D97706';
          else barColor = '#059669';
          
          return (
            <div key={key} className="card" style={{ padding: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{indicator.icon}</span>
                  <span style={{ fontWeight: 600 }}>{indicator.name}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '16px' }}>
                  {formatNumber(Math.round(value))}
                </span>
              </div>
              
              <div className="progress-bar" style={{ height: '10px' }}>
                <div
                  style={{
                    width: `${percentage}%`,
                    height: '100%',
                    background: barColor,
                    borderRadius: '12px',
                    transition: 'width 0.3s ease',
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card mt-2" style={{ background: 'var(--bg-panel)' }}>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          💡 <strong>راهنما:</strong> شاخص‌ها بر امتیازدهی و امکان تغییرات حکومتی تأثیر می‌گذارند.
        </div>
      </div>
    </div>
  );
}
