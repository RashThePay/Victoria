import React, { useState } from 'react';
import { createGame, getGameState } from '../services/api';
import QuickFactionSelect from './QuickFactionSelect';

export default function GameLobby({ onGameCreated, onGameJoined }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [joinCode, setJoinCode] = useState('');

  const handleCreateGame = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await createGame();

      if (response.error) {
        setError(response.error);
      } else if (response.success) {
        onGameCreated(response.gameCode);
      }
    } catch (err) {
      setError('خطا در ایجاد بازی');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGame = async (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;

    setLoading(true);
    setError('');

    try {
      // Verify game exists by getting its state
      const response = await getGameState(joinCode.trim());

      if (response.error) {
        setError('بازی یافت نشد');
      } else if (response.success) {
        onGameJoined(joinCode.trim());
      }
    } catch (err) {
      setError('خطا در اتصال به بازی');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-2">
      {/* Create New Game */}
      <div className="panel">
        <h2 className="panel-title mb-3">
          <span>🎮</span>
          ایجاد بازی جدید
        </h2>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          یک بازی جدید ایجاد کنید و کد بازی را با دوستان خود به اشتراک بگذارید.
        </p>

        <div className="card" style={{ marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '12px' }}>اطلاعات بازی:</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-secondary)' }}>
            <li style={{ marginBottom: '8px' }}>👥 تعداد بازیکنان: ۶ نفر</li>
            <li style={{ marginBottom: '8px' }}>⏱️ مدت زمان: ۲.۵-۳ ساعت</li>
            <li style={{ marginBottom: '8px' }}>🔄 تعداد دور: ۷ دور</li>
            <li>🎯 هدف: کسب بیشترین امتیاز</li>
          </ul>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleCreateGame}
          disabled={loading}
          style={{ width: '100%' }}
        >
          {loading ? (
            <>
              <span className="loading"></span>
              در حال ایجاد...
            </>
          ) : (
            '✨ ایجاد بازی جدید'
          )}
        </button>
      </div>

      {/* Join Existing Game */}
      <div className="panel">
        <h2 className="panel-title mb-3">
          <span>🚪</span>
          ورود به بازی موجود
        </h2>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          کد بازی را از سازنده بازی دریافت کرده و وارد کنید.
        </p>

        <form onSubmit={handleJoinGame}>
          <div className="form-group">
            <label className="form-label">کد بازی</label>
            <input
              type="text"
              className="form-input"
              placeholder="مثال: A1B2C3"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              disabled={loading}
              style={{ textAlign: 'center', fontSize: '20px', letterSpacing: '2px' }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !joinCode.trim()}
            style={{ width: '100%' }}
          >
            {loading ? (
              <>
                <span className="loading"></span>
                در حال اتصال...
              </>
            ) : (
              '🎯 ورود به بازی'
            )}
          </button>
        </form>
      </div>

      {/* Error Display */}
      {error && (
        <div className="panel" style={{ gridColumn: '1 / -1' }}>
          <div className="status-badge error" style={{ fontSize: '15px', padding: '12px 16px' }}>
            ⚠️ {error}
          </div>
        </div>
      )}

      {/* Game Rules Summary */}
      
        <div className="panel" style={{ gridColumn: '1 / -1' }}>
          <h3 className="mb-2">قوانین بازی</h3>
          <div className="grid grid-3">
            <div className="card">
              <h4 style={{ marginBottom: '8px' }}>⚔️ موضع‌گیری</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                هر دور یکی از موضع‌های دفاعی، همکاری یا تهاجمی را انتخاب کنید و جناح هدف را مشخص کنید.
              </p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: '8px' }}>🎯 اقدامات</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                سه نوع اقدام: ساخت (زیرساخت)، فشار (سرکوب) و نفوذ (تبلیغات) برای تاثیرگذاری بر طبقات.
              </p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: '8px' }}>🏆 پیروزی</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                امتیاز از طریق کسب نفوذ، کنترل حکومت و دستیابی به اهداف منحصربه‌فرد جناح خود.
              </p>
            </div>
          </div>
        </div>
    </div>
  );
}
