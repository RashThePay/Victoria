import React, { useState } from 'react';
import { getFactionActions, getSpecialAction } from '../data/gameData';
import { useAvailableOptions } from '../hooks/useGameState';

const ACTION_LEVELS = {
  limited: { name: 'محدود', multiplier: '×۰.۵', color: '#DC2626' },
  normal: { name: 'عادی', multiplier: '×۱', color: '#6b5a4a' },
  powered: { name: 'قدرتی', multiplier: '×۲', color: '#059669' },
  super: { name: 'فوق‌قدرتی', multiplier: '×۴', color: '#c9a961' }
};

export default function ActionSelection({
  gameCode,
  faction,
  actionLevel,
  gameState,
  onSubmit,
  disabled
}) {
  const [selectedAction, setSelectedAction] = useState(null);
  const [useSpecial, setUseSpecial] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { options: availableOptions } = useAvailableOptions(gameCode, faction, !disabled);

  const actions = getFactionActions(faction);
  const levelInfo = ACTION_LEVELS[actionLevel] || ACTION_LEVELS.normal;

  const handleSubmit = async () => {
    if (!selectedAction) return;

    setSubmitting(true);
    try {
      await onSubmit(selectedAction, useSpecial);
    } catch (error) {
      console.error('Failed to submit action:', error);
      alert('خطا در ارسال اقدام');
    } finally {
      setSubmitting(false);
    }
  };

  const getMultipliedEffect = (effect, multiplier) => {
    // Extract numbers from effect string and multiply them
    return effect.replace(/(\d+(?:,\d+)*)/g, (match) => {
      const num = parseInt(match.replace(/,/g, ''));
      const result = Math.round(num * multiplier);
      return result.toLocaleString('fa-IR');
    });
  };

  const multiplierValue = parseFloat(levelInfo.multiplier.replace('×', '').replace('۰', '0').replace('۱', '1').replace('۲', '2').replace('۴', '4'));

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">فاز اقدام</h2>
      </div>

      {/* Action Level Display */}
      <div className="card" style={{ 
        background: `${levelInfo.color}11`, 
        border: `2px solid ${levelInfo.color}`, 
        marginBottom: '24px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
          سطح اقدام شما
        </div>
        <div style={{ 
          fontSize: '32px', 
          fontWeight: 700, 
          color: levelInfo.color,
          marginBottom: '4px'
        }}>
          {levelInfo.name}
        </div>
        <div style={{ fontSize: '24px', fontWeight: 600, color: levelInfo.color }}>
          {levelInfo.multiplier}
        </div>
      </div>

      {/* Action Selection */}
      <div className="mb-3">
        <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>انتخاب اقدام</h3>
        <div className="grid grid-3">
          {actions.map(action => {
            const isAvailable = availableOptions?.availableActions?.[action.type] !== false;
            const isActionDisabled = disabled || !isAvailable;

            return (
              <div
                key={action.type}
                className={`card ${selectedAction === action.type ? 'selected' : ''}`}
                onClick={() => !isActionDisabled && setSelectedAction(action.type)}
                style={{
                  cursor: isActionDisabled ? 'not-allowed' : 'pointer',
                  opacity: isActionDisabled ? 0.4 : 1,
                  border: selectedAction === action.type ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                  position: 'relative'
                }}
              >
              <div style={{ marginBottom: '12px' }}>
                <div style={{ 
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                  background: action.type === 'build' ? '#4B556311' : 
                             action.type === 'pressure' ? '#DC262611' : '#05966911',
                  color: action.type === 'build' ? '#4B5563' : 
                         action.type === 'pressure' ? '#DC2626' : '#059669'
                }}>
                  {action.type === 'build' ? 'ساخت' : action.type === 'pressure' ? 'فشار' : 'نفوذ'}
                </div>
                <div className="faction-name" style={{ fontSize: '16px', marginBottom: '4px' }}>
                  {action.name}
                </div>
              </div>

              <div style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                {action.effects.map((effect, idx) => (
                  <div key={idx} style={{ 
                    marginBottom: '6px',
                    color: actionLevel !== 'normal' ? levelInfo.color : 'var(--text-secondary)'
                  }}>
                    • {actionLevel !== 'normal' ? getMultipliedEffect(effect, multiplierValue) : effect}
                  </div>
                ))}
              </div>

              {actionLevel !== 'normal' && (
                <div style={{
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-light)',
                  fontSize: '11px',
                  color: levelInfo.color,
                  fontWeight: 600
                }}>
                  اثرات {levelInfo.multiplier} می‌شود
                </div>
              )}

              {/* Restriction Badge */}
              {!isAvailable && (
                <div style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  background: '#dc2626',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '3px',
                  fontSize: '10px',
                  fontWeight: 600
                }}>
                  مسدود
                </div>
              )}
            </div>
            );
          })}
        </div>
      </div>

      {/* Special Action Checkbox */}
      {gameState && !gameState.specialsUsed?.[faction] && selectedAction && (
        <div className="card mb-3" style={{ padding: '16px', textAlign: 'center' }}>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: availableOptions?.specialActionConditionsMet ? 'pointer' : 'not-allowed',
            opacity: availableOptions?.specialActionConditionsMet === false ? 0.5 : 1
          }}>
            <input
              type="checkbox"
              checked={useSpecial}
              onChange={(e) => setUseSpecial(e.target.checked)}
              disabled={disabled || !availableOptions?.specialActionConditionsMet}
            />
            <span style={{ fontSize: '16px', fontWeight: 600 }}>
              {getSpecialAction(faction).icon} {getSpecialAction(faction).name}
            </span>
          </label>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            اقدام ویژه در کنار اقدام عادی شما اجرا می‌شود
          </p>
          {availableOptions?.specialActionConditionsMet === false && (
            <p style={{ fontSize: '12px', color: '#dc2626', marginTop: '8px', fontWeight: 600 }}>
              شرایط استفاده از اقدام ویژه فراهم نیست: {getSpecialAction(faction).conditions.join("، یا ")}
            </p>
          )}
          {
            useSpecial && <p>{getSpecialAction(faction).description}</p>
          }
        </div>
      )}

      {/* Submit Button */}
      {selectedAction && (
        <div style={{ textAlign: 'center' }}>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={disabled || submitting}
            style={{ minWidth: '200px' }}
          >
            {submitting ? 'در حال ارسال...' : useSpecial ? 'ثبت اقدام + اقدام ویژه' : 'ثبت اقدام'}
          </button>
        </div>
      )}
    </div>
  );
}
