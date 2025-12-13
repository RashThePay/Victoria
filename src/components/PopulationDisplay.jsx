import React, { useState } from 'react';
import { CLASSES, formatNumber, formatPercent } from '../data/gameData';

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
  const sortedClasses = [...classesData].sort((a, b) => b.perCapita - a.perCapita);

  return (
    <div className="panel" style={{gridRow: "span 1 / span 2"}}>
      <div className="panel-header">
        <h3 className="panel-title">👥 طبقات اجتماعی</h3>
        <button
          className="btn btn-sm"
          onClick={() => setShowDetails(!showDetails)}
          style={{ padding: '4px 10px', fontSize: '12px' }}
        >
          {showDetails ? '📊' : '🔍'}
        </button>
      </div>

      {!showDetails ? (
        // Summary View
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {sortedClasses.map((classData) => {
            const percentage = (classData.population / totalPopulation) * 100;

            return (
              <div
                key={classData.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 0'
                }}
              >
                <span style={{ fontSize: '16px' }}>{classData.icon}</span>
                <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '80px' }}>{classData.name}</span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    height: '6px',
                    background: 'var(--border-light)',
                    borderRadius: '3px',
                    overflow: 'hidden'
                  }}>
                    <div
                      style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: 'var(--accent-gold)',
                        borderRadius: '3px',
                      }}
                    ></div>
                  </div>
                </div>

                <div style={{ fontSize: '13px', fontWeight: 700, minWidth: '60px', textAlign: 'left', direction: 'ltr' }}>
                  {formatNumber(classData.population)}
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
                  <td style={{ padding: '12px', textAlign: 'center', }}>
                    {formatNumber(classData.population)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', }}>
                    {formatNumber(classData.perCapita)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center', fontWeight: 700,  }}>
                    {formatNumber(classData.politicalPower)}
                  </td>
                </tr>
              ))}
              <tr style={{ background: 'var(--bg-panel)', fontWeight: 700 }}>
                <td style={{ padding: '12px' }}>مجموع</td>
                <td style={{ padding: '12px', textAlign: 'center', }}>
                  {formatNumber(totalPopulation)}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>—</td>
                <td style={{ padding: '12px', textAlign: 'center', fontFamily: '' }}>
                  {formatNumber(sortedClasses.reduce((sum, c) => sum + c.politicalPower, 0))}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
