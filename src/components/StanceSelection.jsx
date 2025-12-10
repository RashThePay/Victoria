import React, { useState } from 'react';
import { getAllFactions } from '../data/gameData';

const STANCES = [
  {
    id: 'defensive',
    name: '🛡️ دفاعی',
    icon: '🛡️',
    description: 'محافظت از خود',
    selfEffect: 'اقدامات شما عادی می‌ماند و مقابل تضعیف/تقویت مصون است',
    targetEffect: 'تضعیف/تقویت روی هدف خنثی می‌شود (مگر با همکاری نرم شوید)',
    color: '#4B5563'
  },
  {
    id: 'cooperative',
    name: '🤝 همکاری',
    icon: '🤝',
    description: 'کمک به دیگران',
    selfEffect: 'بدون تغییر بر خود',
    targetEffect: 'اقدامات هدف ۱ سطح تقویت می‌شود (همکاری متقابل = ۲ سطح)',
    color: '#059669'
  },
  {
    id: 'aggressive',
    name: '⚔️ تهاجمی',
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

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">فاز موضع‌گیری</h2>
      </div>

      {/* Stance Selection */}
      <div className="mb-3">
        <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>انتخاب موضع</h3>
        <div className="grid grid-3">
          {STANCES.map(stance => (
            <div
              key={stance.id}
              className={`card stance-card ${stance.id} ${selectedStance === stance.id ? 'selected' : ''}`}
              onClick={() => !disabled && setSelectedStance(stance.id)}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1 }}
            >
              <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>
                {stance.icon}
              </div>
              <div className="faction-name" style={{ textAlign: 'center', marginBottom: '8px' }}>
                {stance.name}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', textAlign: 'center' }}>
                {stance.description}
              </div>
              <div style={{ fontSize: '12px', lineHeight: '1.6' }}>
                <div style={{ marginBottom: '8px' }}>
                  <strong>اثر بر خود:</strong><br />
                  {stance.selfEffect}
                </div>
                <div>
                  <strong>اثر بر هدف:</strong><br />
                  {stance.targetEffect}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Selection */}
      {selectedStance && (
        <div className="mb-3">
          <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>انتخاب هدف</h3>
          <div className="grid grid-3">
            {availableTargets.map(target => (
              <div
                key={target.id}
                className={`card faction-card ${target.id} ${selectedTarget === target.id ? 'selected' : ''}`}
                onClick={() => !disabled && setSelectedTarget(target.id)}
                style={{ cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="faction-icon" style={{ background: target.color + '22', fontSize: '24px' }}>
                    {target.icon}
                  </div>
                  <div>
                    <div className="faction-name" style={{ fontSize: '16px' }}>{target.name}</div>
                    <div className="faction-description">{target.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submit Button */}
      {selectedStance && selectedTarget && (
        <div style={{ textAlign: 'center' }}>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={disabled || submitting}
            style={{ minWidth: '200px' }}
          >
            {submitting ? 'در حال ارسال...' : 'ثبت موضع'}
          </button>
        </div>
      )}
    </div>
  );
}
