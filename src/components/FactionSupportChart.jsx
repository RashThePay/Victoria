import React from 'react';
import { getAllFactions, CLASSES, formatNumber } from '../data/gameData';

export default function FactionSupportChart({ gameState }) {
  const factions = getAllFactions();

  // Calculate power each faction gets from each class
  const calculateFactionSupport = () => {
    const support = {};

    factions.forEach(faction => {
      support[faction.id] = {
        total: 0,
        byClass: {}
      };
    });
    
    Object.entries(CLASSES).forEach(([cls]) => {
      const classPower = gameState.populations[cls] * gameState.perCapita[cls];
      const alignmentSum = Object.values(gameState.alignments[cls]).reduce((a, b) => a + b, 0);
      
      if (alignmentSum > 0) {
        factions.forEach(faction => {
          const factionShare = (gameState.alignments[cls][faction.id] / alignmentSum) * classPower;
          support[faction.id].total += factionShare;
          support[faction.id].byClass[cls]= factionShare;
        });
      }
      });


    return support;
  };

  const support = calculateFactionSupport();

  // Sort factions by total support (descending)
  const sortedFactions = [...factions].sort((a, b) =>
    support[b.id].total - support[a.id].total
  );

  // Find max support for scaling
  const maxSupport = Math.max(...factions.map(f => support[f.id].total));

  // Color palette for classes
  const classColors = {
    nobles: '#9333ea',
    clergy: '#059669',
    merchants: '#ea580c',
    bureaucrats: '#0891b2',
    farmers: '#84cc16',
    soldiers: '#eab308',
    laborers: '#dc2626',
    peasants: '#78716c'
  };

  return (
    <div className="panel">
      <h3 className="mb-2">پایگاه حمایتی جناح‌ها</h3>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
        قدرت هر جناح از طبقات مختلف (جمعیت × قدرت سرانه × گرایش)
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {sortedFactions.map((faction) => {
          const factionSupport = support[faction.id];
          const percentage = maxSupport > 0 ? (factionSupport.total / maxSupport) * 100 : 0;

          return (
            <div key={faction.id} className="card" style={{ padding: '12px' }}>
              {/* Faction Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '24px' }}>{faction.icon}</span>
                  <span style={{ fontWeight: 600, color: faction.color }}>{faction.name}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '16px', direction: 'ltr' }}>
                  {formatNumber(Math.round(factionSupport.total))}
                </div>
              </div>

              {/* Stacked Bar */}
              <div style={{
                width: 100*factionSupport.total/maxSupport+'%',
                height: '32px',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                display: 'flex',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {Object.entries(CLASSES).map(([classId, classData]) => {
                  const classPower = factionSupport.byClass[classId] || 0;
                  const classPercentage = factionSupport.total > 0
                    ? (classPower / factionSupport.total) * 100
                    : 0;

                  if (classPercentage < 0.5) return null; // Don't show tiny segments

                  return (
                    <div
                      key={classId}
                      title={`${classData.name}: ${formatNumber(Math.round(classPower))}`}
                      style={{
                        width: `${classPercentage}%`,
                        background: classColors[classId],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        cursor: 'help',
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      {classPercentage > 20 && <div style={{padding: '2px'}}>{classData.icon}</div>}
                    </div>
                  );
                })}
              </div>

              {/* Class Breakdown (compact) */}
              <div style={{
                marginTop: '8px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                fontSize: '12px'
              }}>
                {Object.entries(CLASSES)
                  .filter(([classId]) => {
                    const classPower = factionSupport.byClass[classId] || 0;
                    return factionSupport.total > 0 && (classPower / factionSupport.total) * 100 >= 0.5;
                  })
                  .sort(([aId], [bId]) => factionSupport.byClass[bId] - factionSupport.byClass[aId])
                  .map(([classId, classData]) => {
                    // Show alignment per class
                    return (
                      <div
                        key={classId}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '2px',
                            background: classColors[classId],
                            display: 'inline-block'
                          }}
                        />
                        <span>{classData.name}</span>
                        <span style={{ fontWeight: 600 }}>
                          {formatNumber(gameState.alignments[classId][faction.id] || 0)}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="card mt-2" style={{ background: 'var(--bg-panel)', padding: '12px' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>راهنمای طبقات:</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', fontSize: '12px' }}>
          {Object.entries(CLASSES).map(([classId, classData]) => (
            <div key={classId} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '2px',
                  background: classColors[classId],
                  display: 'inline-block'
                }}
              />
              <span style={{ fontSize: '14px' }}>{classData.icon}</span>
              <span>{classData.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
