import React, { useState } from 'react';
import { CLASSES, formatNumber } from '../data/gameData';

export default function PopulationDisplay({ gameState }) {
  const [showDetails, setShowDetails] = useState(false);

  const populations = gameState.populations || {};
  const perCapita = gameState.perCapita || {};
  
  const totalPopulation = Object.values(populations).reduce((sum, pop) => sum + pop, 0);

  const classesData = Object.entries(CLASSES).map(([key, classData]) => ({
    ...classData,
    population: populations[key] || 0,
    perCapita: perCapita[key] || 0,
    politicalPower: (populations[key] || 0) * (perCapita[key] || 0),
  }));

  // Sort by political power
  const sortedClasses = [...classesData].sort((a, b) => b.politicalPower - a.politicalPower);

  return (
    <div className="panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0 }}>طبقات اجتماعی</h3>
        <button
          className="btn"
          onClick={() => setShowDetails(!showDetails)}
          style={{ padding: '6px 12px', fontSize: '13px' }}
        >
          {showDetails ? '📊 نمای خلاصه' : '🔍 جزئیات کامل'}
        </button>
      </div>

      {!showDetails ? (
        // Summary View
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {sortedClasses.map((classData) => {
            const percentage = (classData.population / totalPopulation) * 100;
            
            return (
              <div key={classData.id} className="card" style={{ padding: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '20px' }}>{classData.icon}</span>
                    <span style={{ fontWeight: 600 }}>{classData.name}</span>
                  </div>
                  <div style={{ textAlign: 'left', direction: 'ltr' }}>
                    <div style={{ fontWeight: 700 }}>
                      {formatNumber(classData.population)}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
                
                <div className="progress-bar" style={{ height: '6px' }}>
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: 'var(--accent-gold)',
                      borderRadius: '12px',
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Detailed View
        <div className="data-table" style={{ overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg-panel)' }}>
                <th style={{ padding: '12px', textAlign: 'right' }}>طبقه</th>
                <th style={{ padding: '12px', textAlign: 'center' }}>جمعیت</th>
                <th style={{ padding: '12px', textAlign: 'center' }}>قدرت سرانه</th>
                <th style={{ padding: '12px', textAlign: 'center' }}>قدرت کل</th>
              </tr>
            </thead>
            <tbody>
              {sortedClasses.map((classData) => (
                <tr key={classData.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '18px' }}>{classData.icon}</span>
                      <span style={{ fontWeight: 600 }}>{classData.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', fontFamily: 'monospace' }}>
                    {formatNumber(classData.population)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', fontFamily: 'monospace' }}>
                    {formatNumber(classData.perCapita)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', fontWeight: 700, fontFamily: 'monospace' }}>
                    {formatNumber(classData.politicalPower)}
                  </td>
                </tr>
              ))}
              <tr style={{ background: 'var(--bg-panel)', fontWeight: 700 }}>
                <td style={{ padding: '12px' }}>مجموع</td>
                <td style={{ padding: '12px', textAlign: 'center', fontFamily: 'monospace' }}>
                  {formatNumber(totalPopulation)}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'center', fontFamily: 'monospace' }}>
                  {formatNumber(sortedClasses.reduce((sum, c) => sum + c.politicalPower, 0))}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <div className="card mt-2" style={{ background: 'var(--bg-panel)' }}>
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          💡 <strong>قدرت کل:</strong> جمعیت × قدرت سیاسی سرانه = قدرت سیاسی کل طبقه
        </div>
      </div>
    </div>
  );
}
