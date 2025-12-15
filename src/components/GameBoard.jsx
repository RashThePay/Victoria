import React, { useState, useEffect } from 'react';
import { formatNumber, getFaction } from '../data/gameData';
import { useGameState, useStanceStatus, useSubmissionStatus } from '../hooks/useGameState';
import StanceSelection from './StanceSelection';
import ActionSelection from './ActionSelection';
import InfluenceDisplay from './InfluenceDisplay';
import PopulationDisplay from './PopulationDisplay';
import FactionSupportChart from './FactionSupportChart';
import ScoreBoard from './ScoreBoard';
import RoundResults from './RoundResults';
import RoundHistory from './RoundHistory';
import QuickFactionSelect from './QuickFactionSelect';
import StorageService from '../services/storage';

export default function GameBoard({ gameCode, faction, onBack }) {
  const { state: gameState, loading, error, refresh } = useGameState(gameCode);
  const { status: stanceStatus, refresh: refreshStance } = useStanceStatus(gameCode, true);
  const { status: actionStatus, refresh: refreshAction } = useSubmissionStatus(gameCode, true);
  const [showRoundResult, setShowRoundResult] = useState(false);

  const factionData = getFaction(faction);

  // Show round results when lastRoundResult is available
  useEffect(() => {
    if (gameState?.lastRoundResult && gameState.lastRoundResult.round === gameState.round - 1) {
      setShowRoundResult(true);
    }
  }, [gameState?.lastRoundResult, gameState?.round]);

  // Determine current phase
  const getCurrentPhase = () => {
    if (!gameState || !stanceStatus || !actionStatus) return 'loading';

    const hasSubmittedStance = stanceStatus.submitted?.includes(faction);
    const allStancesSubmitted = stanceStatus.allSubmitted;
    const hasSubmittedAction = actionStatus.submitted?.includes(faction);
    const allActionsSubmitted = actionStatus.allSubmitted;

    if (!allStancesSubmitted) {
      return hasSubmittedStance ? 'waiting_stances' : 'submit_stance';
    } else if (!allActionsSubmitted) {
      return hasSubmittedAction ? 'waiting_actions' : 'submit_action';
    } else {
      return 'round_complete';
    }
  };

  const phase = getCurrentPhase();

  // Get action level from backend (calculated in getStanceStatus)
  const getActionLevelDisplay = (level) => {
    if (level === 'limited') return { text: '⚠️ محدود', color: '#dc2626' };
    if (level === 'normal') return { text: '✓ عادی', color: '#6b5a4a' };
    if (level === 'powered') return { text: '⚡ قدرتی', color: '#f59e0b' };
    if (level === 'super') return { text: '🔥 فوق‌قدرتی', color: '#10b981' };
    return { text: '✓ عادی', color: '#6b5a4a' };
  };

  // Handle stance submission
  const handleStanceSubmit = async (stance, target) => {
    try {
      const { submitStance } = await import('../services/api');
      const response = await submitStance(gameCode, faction, stance, target);
      if (response.success) {
        setTimeout(async () => {
          await Promise.all([refresh(), refreshStance()]);
        }, 500);
      } else {
        throw new Error(response.error);
      }
    } catch (err) {
      throw err;
    }
  };

  // Handle action submission
  const handleActionSubmit = async (actionType, useSpecial = false) => {
    try {
      const { submitAction } = await import('../services/api');
      const response = await submitAction(gameCode, faction, actionType, useSpecial);
      if (response.success) {
        setTimeout(async () => {
          await Promise.all([refresh(), refreshAction()]);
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

  // Check if game is complete
  if (gameState.round > 7 || gameState.gameEnded) {
    return (
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">🏆 پایان بازی</h2>
        </div>

        <div className="card mb-3" style={{ textAlign: 'center', padding: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
          <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>برنده: {getFaction(gameState.winner)?.name}</h3>

          <div className="mb-3">
            <h4 style={{ fontSize: '18px', marginBottom: '12px' }}>امتیازات نهایی</h4>
            <div className="grid grid-3">
              {Object.entries(gameState.scores || {}).map(([fac, score]) => (
                <div key={fac} className={`card ${fac}`} style={{ padding: '16px' }}>
                  <div className="faction-name">{getFaction(fac)?.name}</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, marginTop: '8px' }}>
                    {score} امتیاز
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="btn" onClick={onBack}>
          بازگشت به لابی
        </button>
      </div>
    );
  }

  // Handle continuing after viewing round results
  const handleContinueFromResults = () => {
    setShowRoundResult(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              fontSize: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: factionData.color + '22',
              borderRadius: '50%'
            }}>
              {factionData.icon}
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '2px' }}>
                {factionData.name}
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                دور {formatNumber(gameState.round)}/۷
              </p>
            </div>
          </div>
          <button className="btn btn-sm" onClick={onBack} style={{ padding: '6px 12px', fontSize: '13px' }}>
            خروج
          </button>
        </div>
      </div>
      <div className="game-container">

        {/* Main Content */}
        <div className='game-col'>
          {/* Phase Display */}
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
              <div className="panel-header">
                <h2 className="panel-title">⏳ در انتظار سایر بازیکنان</h2>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '32px' }}>⏱️</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                      موضع شما ثبت شد
                    </p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {formatNumber(stanceStatus?.submitted?.length || 0)} از ۶ بازیکن آماده‌اند
                    </p>
                  </div>
                </div>
                {stanceStatus && (
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {stanceStatus.submitted?.map(fac => (
                      <span key={fac} className={`panel-badge ${fac}`} style={{ fontSize: '11px', padding: '3px 8px' }}>
                        {getFaction(fac)?.icon}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {phase === 'submit_action' && stanceStatus?.stances && (
            <>
              {/* Show Revealed Stances with Action Levels */}
              <div className="panel">
                <div className="panel-header">
                  <h2 className="panel-title">📊 موضع‌ها</h2>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {Object.entries(stanceStatus.stances).map(([fac, { stance, target }]) => {
                    const actionLevel = stanceStatus.actionLevels?.[fac] || 'normal';
                    const levelDisplay = getActionLevelDisplay(actionLevel);

                    return (
                      <div
                        key={fac}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px',
                          background: fac === faction ? getFaction(fac).color + '11' : 'var(--bg-card)',
                          borderRadius: '6px',
                          border: fac === faction ? `1px solid ${getFaction(fac).color}` : '1px solid var(--border-light)'
                        }}
                      >
                        <div style={{
                          width: '28px',
                          height: '28px',
                          fontSize: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: getFaction(fac).color + '22',
                          borderRadius: '50%',
                          flexShrink: 0
                        }}>
                          {getFaction(fac)?.icon}
                        </div>

                        <div style={{ flex: 1, minWidth: 0, fontSize: '12px' }}>
                          <div style={{ fontWeight: 600, marginBottom: '2px', fontSize: '13px' }}>
                            {getFaction(fac)?.name}
                          </div>
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '11px', color: 'var(--text-secondary)' }}>
                            <span>{stance === 'defensive' ? '🛡️ دفاعی' : stance === 'cooperative' ? '🤝 همکاری' : '⚔️ تهاجمی'}</span>
                            <span>←</span>
                            <span>
                              <div style={{ height: "12px", display: "inline-block" }}>
                                {getFaction(target)?.icon}
                              </div>
                              {getFaction(target)?.name}</span>
                          </div>
                        </div>

                        {/* Action Level Badge */}
                        <div style={{
                          padding: '3px 8px',
                          background: levelDisplay.color + '22',
                          borderRadius: '3px',
                          fontSize: '10px',
                          fontWeight: 600,
                          color: levelDisplay.color,
                          border: `1px solid ${levelDisplay.color}44`,
                          whiteSpace: 'nowrap',
                          flexShrink: 0
                        }}>
                          {levelDisplay.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Selection */}
              <ActionSelection
                gameCode={gameCode}
                faction={faction}
                actionLevel={stanceStatus.actionLevels?.[faction] || 'normal'}
                gameState={gameState}
                onSubmit={handleActionSubmit}
                disabled={false}
              />
            </>
          )}

          {phase === 'waiting_actions' && (
            <div className="panel">
              <div className="panel-header">
                <h2 className="panel-title">⏳ در انتظار سایر بازیکنان</h2>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '32px' }}>⏱️</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                      اقدام شما ثبت شد
                    </p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {formatNumber(actionStatus?.submitted?.length || 0)} از ۶ بازیکن آماده‌اند
                    </p>
                  </div>
                </div>
                {actionStatus && (
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {actionStatus.submitted?.map(fac => (
                      <span key={fac} className={`panel-badge ${fac}`} style={{ fontSize: '11px', padding: '3px 8px' }}>
                        {getFaction(fac)?.icon}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {phase === 'round_complete' && (
            <div className="panel">
              <div className="panel-header">
                <h2 className="panel-title">✅ دور در حال اجرا</h2>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontSize: '32px' }}>⚙️</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                      همه اقدامات ثبت شد
                    </p>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      دور در حال اجرا است...
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {gameState.lastRoundResult && <RoundResults
          roundData={gameState.lastRoundResult}
        />}
          {/* ScoreBoard */}
          <ScoreBoard gameState={gameState} currentFaction={faction} />

          {/* Round History */}
          {/* <RoundHistory gameState={gameState} /> */}
       
        </div>
        <div className='game-col'>

          {/* Influence Display */}
          {gameState.influence && (
            <InfluenceDisplay gameState={gameState} currentFaction={faction} />
          )}
          {/* Faction Support Chart */}
          {gameState.populations && gameState.alignments && (
            <FactionSupportChart gameState={gameState} />
          )}
          {/* Population Display */}
          {gameState.populations && (
            <PopulationDisplay gameState={gameState} />
          )}
        </div>
  
      </div>

    </div>
  );
}
