import React, { useState } from 'react';
import { getAllFactions } from '../data/gameData';
import { useAvailableOptions } from '../hooks/useGameState';

const STANCES = [
  {
    id: 'defensive',
    name: 'دفاعی',
    icon: '🛡️',
    description: 'محافظت از خود',
    selfEffect: 'اقدامات شما عادی می‌ماند و مقابل تضعیف/تقویت مصون است',
    targetEffect: 'تضعیف/تقویت روی هدف خنثی می‌شود (مگر با همکاری نرم شوید)',
    color: '#1d63c6'
  },
  {
    id: 'cooperative',
    name: 'همکاری',
    icon: '🤝',
    description: 'کمک به دیگران',
    selfEffect: 'بدون تغییر بر خود',
    targetEffect: 'اقدامات هدف ۱ سطح تقویت می‌شود (همکاری متقابل = ۲ سطح)',
    color: '#059669'
  },
  {
    id: 'aggressive',
    name: 'تهاجمی',
    icon: '⚔️',
    description: 'حمله به رقبا',
    selfEffect: 'اقدامات شما ۱ سطح تقویت می‌شود',
    targetEffect: 'اقدامات هدف ۱ سطح تضعیف می‌شود',
    color: '#DC2626'
  }
];

export default function StanceSelection({ gameCode, faction, onSubmit, disabled }) {
  const [selectedStance, setSelectedStance] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { options: availableOptions } = useAvailableOptions(gameCode, faction, !disabled);

  const allFactions = getAllFactions();
  const availableTargets = allFactions.filter(f => f.id !== faction);

  const handleSubmit = async () => {
    if (!selectedStance || !selectedTarget) return;

    setSubmitting(true);
    try {
      console.log('Submitting stance:', { stance: selectedStance, target: selectedTarget });
      await onSubmit(selectedStance, selectedTarget);
      console.log('Stance submitted successfully');
    } catch (error) {
      console.error('Failed to submit stance:', error);
      alert('خطا در ارسال موضع');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedStanceData = STANCES.find(s => s.id === selectedStance);
  const selectedTargetData = availableTargets.find(t => t.id === selectedTarget);

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">⚡ موضع‌گیری</h2>
      </div>

      {/* Stance Selection */}
      <div className="mb-3">
        <h3 className="mb-2" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>انتخاب موضع</h3>
        <div className="grid grid-3">
          {STANCES.map(stance => {
            const isAvailable = availableOptions?.availableStances?.[stance.id] !== false;
            const isDisabled = disabled || !isAvailable;

            return (
              <div
                key={stance.id}
                className={`card stance-card ${stance.id} ${selectedStance === stance.id ? 'selected' : ''}`}
                onClick={() => !isDisabled && setSelectedStance(stance.id)}
                style={{
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  opacity: isDisabled ? 0.4 : 1,
                  padding: '10px',
                  border: selectedStance === stance.id ? `2px solid ${stance.color}` : undefined,
                  position: 'relative'
                }}
              >
                <div style={{ fontSize: '28px', textAlign: 'center', marginBottom: '6px' }}>
                  {stance.icon}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, textAlign: 'center', marginBottom: '4px' }}>
                  {stance.name}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  {stance.description}
                </div>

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

      {/* Target Selection */}
      {selectedStance && (
        <div className="mb-3">
          <h3 className="mb-2" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>انتخاب هدف</h3>
          <div className="grid grid-3">
            {availableTargets.map(target => (
              <div
                key={target.id}
                className={`card faction-card ${target.id} ${selectedTarget === target.id ? 'selected' : ''}`}
                onClick={() => !disabled && setSelectedTarget(target.id)}
                style={{
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  opacity: disabled ? 0.6 : 1,
                  padding: '10px',
                  border: selectedTarget === target.id ? `2px solid ${target.color}` : undefined
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    fontSize: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: target.color + '22',
                    borderRadius: '50%'
                  }}>
                    {target.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{target.name}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submit Button */}
      {selectedStance && selectedTarget && (
        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={disabled || submitting}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: 600
            }}
          >
            {submitting ? 'در حال ارسال...' : `ثبت: ${selectedStanceData?.name} ← ${selectedTargetData?.name}`}
          </button>
        </div>
      )}
    </div>
  );
}
