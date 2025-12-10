import React, { useState } from 'react';
import { STANCES, ACTION_TYPES, ACTIONS_BY_FACTION, getAllFactions } from '../data/gameData';

export default function ActionSubmission({ faction, gameState, hasSubmitted, onSubmit }) {
  const [selectedStance, setSelectedStance] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const factionActions = ACTIONS_BY_FACTION[faction];
  const availableTargets = getAllFactions().filter(f => f.id !== faction);

  const handleSubmit = async () => {
    if (!selectedStance || !selectedTarget || !selectedAction) {
      setError('لطفاً تمام گزینه‌ها را انتخاب کنید');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    const result = await onSubmit(selectedStance, selectedTarget, selectedAction);

    if (result.success) {
      setSuccess('اقدام شما با موفقیت ثبت شد!');
    } else {
      setError(result.error || 'خطا در ارسال اقدام');
    }

    setSubmitting(false);
  };

  return (
    <div className="panel">
      <h3 className="panel-title mb-3">
        <span>⚙️</span>
        ارسال اقدام دور {gameState.round}
      </h3>

      {hasSubmitted && (
        <div className="status-badge success mb-3" style={{ width: '100%', justifyContent: 'center' }}>
          ✅ اقدام شما ثبت شده است
        </div>
      )}

      {/* Stance Selection */}
      <div className="form-group">
        <label className="form-label">۱. انتخاب موضع</label>
        <div className="grid grid-3 gap-2">
          {Object.values(STANCES).map((stance) => (
            <div
              key={stance.id}
              className={`card stance-card ${stance.id} ${
                selectedStance === stance.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedStance(stance.id)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>
                {stance.icon}
              </div>
              <div style={{ fontWeight: 600, textAlign: 'center', marginBottom: '4px' }}>
                {stance.name}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>
                {stance.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Selection */}
      <div className="form-group">
        <label className="form-label">۲. انتخاب هدف</label>
        <div className="grid grid-3 gap-2">
          {availableTargets.map((target) => (
            <div
              key={target.id}
              className={`card faction-card ${target.id} ${
                selectedTarget === target.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedTarget(target.id)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ fontSize: '24px' }}>{target.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{target.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {target.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Type Selection */}
      <div className="form-group">
        <label className="form-label">۳. انتخاب نوع اقدام</label>
        <div className="grid grid-3 gap-2">
          {Object.entries(ACTION_TYPES).map(([actionId, actionType]) => {
            const specificAction = factionActions[actionId];
            return (
              <div
                key={actionId}
                className={`card ${selectedAction === actionId ? 'selected' : ''}`}
                onClick={() => setSelectedAction(actionId)}
                style={{ cursor: 'pointer', border: selectedAction === actionId ? '2px solid var(--accent-gold)' : undefined }}
              >
                <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>
                  {specificAction.icon}
                </div>
                <div style={{ fontWeight: 600, textAlign: 'center', marginBottom: '4px' }}>
                  {specificAction.name}
                </div>
                <div style={{ 
                  fontSize: '12px', 
                  color: 'var(--text-secondary)', 
                  textAlign: 'center',
                  minHeight: '36px'
                }}>
                  {specificAction.description}
                </div>
                <div style={{
                  marginTop: '8px',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-light)',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  textAlign: 'center'
                }}>
                  {actionType.icon} {actionType.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-2">
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={submitting || !selectedStance || !selectedTarget || !selectedAction}
          style={{ width: '100%', fontSize: '16px', padding: '14px' }}
        >
          {submitting ? (
            <>
              <span className="loading"></span>
              در حال ارسال...
            </>
          ) : hasSubmitted ? (
            '🔄 به‌روزرسانی اقدام'
          ) : (
            '✅ ثبت اقدام'
          )}
        </button>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="status-badge error mt-2" style={{ width: '100%' }}>
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div className="status-badge success mt-2" style={{ width: '100%' }}>
          ✅ {success}
        </div>
      )}

      {/* Help Text */}
      {!hasSubmitted && (
        <div className="card mt-2" style={{ background: 'var(--bg-panel)' }}>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            💡 <strong>نکته:</strong> می‌توانید اقدام خود را تا زمانی که همه بازیکنان ارسال نکرده‌اند تغییر دهید.
          </div>
        </div>
      )}
    </div>
  );
}
