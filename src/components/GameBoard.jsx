import React, { useState, useEffect } from 'react';
import { submitStance, submitAction } from '../services/api';
import { getFaction, formatNumber, GOVERNMENTS } from '../data/gameData';
import { useGameState, useSubmissionStatus } from '../hooks/useGameState';
import StanceSelection from './StanceSelection';
import StanceResults from './StanceResults';
import ActionSelection from './ActionSelection';
import InfluenceDisplay from './InfluenceDisplay';
import IndicatorsDisplay from './IndicatorsDisplay';
import PopulationDisplay from './PopulationDisplay';

export default function GameBoard({ gameCode, faction, onBack }) {
  const { state: gameState, loading, error, refresh } = useGameState(gameCode);
  const { status: submissionStatus, refresh: refreshStatus } = useSubmissionStatus(gameCode, true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const factionData = getFaction(faction);

  // Determine current phase
  const getCurrentPhase = () => {
    if (!gameState || !submissionStatus) return 'loading';
    
    // Check if all stances submitted
    const allStancesSubmitted = submissionStatus.submittedStances?.length === 6;
    
    // Check if all actions submitted
    const allActionsSubmitted = submissionStatus.submittedActions?.length === 6;
    
    // Check if current player submitted
    const hasSubmittedStance = submissionStatus.submittedStances?.includes(faction);
    const hasSubmittedAction = submissionStatus.submittedActions?.includes(faction);
    
    if (!allStancesSubmitted) {
      return hasSubmittedStance ? 'waiting_stances' : 'submit_stance';
    } else if (!allActionsSubmitted) {
      return hasSubmittedAction ? 'waiting_actions' : 'submit_action';
    } else {
      return 'round_complete';
    }
  };

  const phase = getCurrentPhase();

  // Calculate action level for current faction
  const calculateActionLevel = () => {
    if (!gameState?.stances) return 'normal';
    
    const stances = gameState.stances;
    const factionStance = stances[faction];
    if (!factionStance) return 'normal';

    let level = 1; // normal = 1

    // Self boost from aggressive stance
    if (factionStance.stance === 'aggressive') {
      level += 1;
    }

    // Check who targeted this faction
    Object.entries(stances).forEach(([otherFaction, otherStance]) => {
      if (otherStance.target === faction) {
        if (otherStance.stance === 'aggressive' && factionStance.stance !== 'defensive') {
          level -= 1; // weakened (unless defensive)
        } else if (otherStance.stance === 'cooperative') {
          // Check mutual cooperation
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

  // Handle stance submission
  const handleStanceSubmit = async (stance, target) => {
    try {
      const response = await submitStance(gameCode, faction, stance, target);
      if (response.success) {
        // Wait a bit for backend to update
        setTimeout(async () => {
          await Promise.all([refresh(), refreshStatus()]);
        }, 500);
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      throw err;
    }
  };

  // Handle action submission
  const handleActionSubmit = async (actionType) => {
    try {
      const response = await submitAction(gameCode, faction, actionType);
      if (response.success) {
        // Wait a bit for backend to update
        setTimeout(async () => {
          await Promise.all([refresh(), refreshStatus()]);
        }, 500);
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      throw err;
    }
  };

  if (loading) {
    return (
      <div className="panel">
        <div className="loading-center">
          <div className="loading"></div>
          <p style={{ marginRight: '12px' }}>در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="panel">
        <div className="status-badge error" style={{ fontSize: '16px', padding: '16px' }}>
          ⚠️ {error}
        </div>
        <button className="btn mt-3" onClick={onBack}>
          بازگشت به لابی
        </button>
      </div>
    );
  }

  if (!gameState) return null;

  const government = GOVERNMENTS[gameState.government];

  return (
    <div>
      {/* Header with Game Info */}
      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="faction-icon" style={{ background: factionData.color + '22', width: '56px', height: '56px', fontSize: '36px' }}>
              {factionData.icon}
            </div>
            <div>
              <h2 style={{ margin: 0, color: factionData.color }}>{factionData.name}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{factionData.description}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div className="status-badge" style={{ background: government.icon === '👑' ? 'var(--landlords-light)' : 'var(--bg-panel)' }}>
              {government.icon} {government.name}
            </div>
            <div className="status-badge" style={{ background: 'var(--accent-gold)', color: 'white' }}>
              دور {formatNumber(gameState.round)} از ۷
            </div>
            <div className="panel-badge">
              کد: {gameCode}
            </div>
          </div>
        </div>
      </div>

      {/* Phase Status Banner */}
      {submissionStatus && (
        <div className="panel" style={{ 
          background: phase === 'waiting_stances' || phase === 'waiting_actions' ? 'rgba(5, 150, 105, 0.1)' : 
                     phase === 'round_complete' ? 'rgba(201, 169, 97, 0.1)' : 'rgba(217, 119, 6, 0.1)' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>
                {phase === 'submit_stance' && '🎯 لطفاً موضع خود را انتخاب کنید'}
                {phase === 'waiting_stances' && '✅ موضع شما ثبت شد - در انتظار دیگران...'}
                {phase === 'submit_action' && '⚡ لطفاً اقدام خود را انتخاب کنید'}
                {phase === 'waiting_actions' && '✅ اقدام شما ثبت شد - در انتظار دیگران...'}
                {phase === 'round_complete' && '🎉 دور کامل شد!'}
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                {phase.includes('stance') || phase === 'submit_stance' ? (
                  <>{(submissionStatus.submittedStances?.length || 0).toLocaleString("fa-IR")} از ۶ موضع ثبت شده</>
                ) : (
                  <>{(submissionStatus.submittedActions?.length || 0).toLocaleString("fa-IR")} از ۶ اقدام ثبت شده</>
                )}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-bar mt-2">
            <div
              className="progress-fill"
              style={{ 
                width: phase.includes('stance') || phase === 'submit_stance' ? 
                  `${((submissionStatus.submittedStances?.length || 0) / 6) * 100}%` :
                  `${((submissionStatus.submittedActions?.length || 0) / 6) * 100}%`
              }}
            >
              {phase.includes('stance') || phase === 'submit_stance' ? 
                `${submissionStatus.submittedStances?.length || 0}/۶` :
                `${submissionStatus.submittedActions?.length || 0}/۶`
              }
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-2">
        {/* Left Column - Phase-specific content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {phase === 'submit_stance' && (
            <StanceSelection
              gameCode={gameCode}
              faction={faction}
              onSubmit={handleStanceSubmit}
              disabled={false}
            />
          )}

          {phase === 'waiting_stances' && (
            <div className="panel">
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                <h3 style={{ marginBottom: '8px' }}>در انتظار سایر بازیکنان</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  پس از ثبت موضع همه بازیکنان، نتایج نمایش داده می‌شود
                </p>
              </div>
            </div>
          )}

          {(phase === 'submit_action' || phase === 'waiting_actions') && gameState.stances && (
            <>
              <StanceResults 
                stances={gameState.stances}
                currentFaction={faction}
              />
              
              {phase === 'submit_action' && (
                <ActionSelection
                  gameCode={gameCode}
                  faction={faction}
                  actionLevel={calculateActionLevel()}
                  onSubmit={handleActionSubmit}
                  disabled={false}
                />
              )}

              {phase === 'waiting_actions' && (
                <div className="panel">
                  <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
                    <h3 style={{ marginBottom: '8px' }}>در انتظار سایر بازیکنان</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      پس از ثبت اقدام همه بازیکنان، نتایج محاسبه می‌شود
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {phase === 'round_complete' && (
            <div className="panel">
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎊</div>
                <h2 style={{ marginBottom: '8px' }}>دور تمام شد!</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  نتایج در حال محاسبه است...
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    refresh();
                    refreshStatus();
                  }}
                >
                  🔄 بررسی وضعیت
                </button>
              </div>
            </div>
          )}

          {/* Indicators */}
          <IndicatorsDisplay gameState={gameState} />
        </div>

        {/* Right Column - Always visible info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Influence Display */}
          <InfluenceDisplay 
            gameState={gameState} 
            currentFaction={faction}
          />

          {/* Population Display */}
          <PopulationDisplay gameState={gameState} />

          {/* Scores Display */}
          <div className="panel">
            <h3 className="mb-2">امتیازات جناح‌ها</h3>
            <div className="grid grid-3">
              {Object.entries(gameState.scores || {}).map(([factionId, score]) => {
                const f = getFaction(factionId);
                return (
                  <div key={factionId} className="indicator">
                    <div className="indicator-icon" style={{ fontSize: '28px' }}>
                      {f.icon}
                    </div>
                    <div className="indicator-content">
                      <div className="indicator-label">{f.name}</div>
                      <div className={`indicator-value ${factionId}`}>
                        {formatNumber(score || 0)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="panel">
        <div className="btn-group" style={{ justifyContent: 'space-between' }}>
          <button className="btn" onClick={onBack}>
            ← خروج از بازی
          </button>

          <div className="btn-group">
            <button
              className="btn"
              onClick={() => {
                refresh();
                refreshStatus();
              }}
            >
              🔄 به‌روزرسانی
            </button>
            
            <button
              className={`btn ${autoRefresh ? 'btn-primary' : ''}`}
              onClick={() => setAutoRefresh(!autoRefresh)}
            >
              {autoRefresh ? '⏸️ توقف خودکار' : '▶️ به‌روزرسانی خودکار'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
