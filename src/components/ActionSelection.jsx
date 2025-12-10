import React, { useState } from 'react';
import { getFactionActions } from '../data/gameData';

const ACTION_LEVELS = {
  limited: { name: 'محدود', multiplier: '×۰.۵', color: '#DC2626' },
  normal: { name: 'عادی', multiplier: '×۱', color: '#6b5a4a' },
  powered: { name: 'قدرتی', multiplier: '×۲', color: '#059669' },
  super: { name: 'فوق‌قدرتی', multiplier: '×۴', color: '#c9a961' }
};

export default function ActionSelection({ gameCode, faction, actionLevel, onSubmit, disabled }) {
  const [selectedAction, setSelectedAction] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const actions = getFactionActions(faction);
  const levelInfo = ACTION_LEVELS[actionLevel] || ACTION_LEVELS.normal;

  const handleSubmit = async () => {
    if (!selectedAction) return;

    setSubmitting(true);
    try {
      await onSubmit(selectedAction);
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
          {actions.map(action => (
            <div
              key={action.type}
              className={`card ${selectedAction === action.type ? 'selected' : ''}`}
              onClick={() => !disabled && setSelectedAction(action.type)}
              style={{ 
                cursor: disabled ? 'not-allowed' : 'pointer', 
                opacity: disabled ? 0.6 : 1,
                border: selectedAction === action.type ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)'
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
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      {selectedAction && (
        <div style={{ textAlign: 'center' }}>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={disabled || submitting}
            style={{ minWidth: '200px' }}
          >
            {submitting ? 'در حال ارسال...' : 'ثبت اقدام'}
          </button>
        </div>
      )}
    </div>
  );
}
