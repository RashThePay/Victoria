import { useState, useEffect, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'https://script.google.com/macros/s/AKfycbxd57JgN2-sP5tNWDemCujN3hPnwLrVRvWaNnNoiSPfqRUKPns1Kp1M1TupDUUCZ4WW/exec';

/**
 * Hook to manage game state with auto-refresh
 */
export function useGameState(gameCode) {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async (isInitial = false) => {
    if (!gameCode) return;
    
    // Only show loading spinner on initial load
    if (isInitial) {
      setLoading(true);
    }
    
    try {
      const response = await fetch(`${API_URL}?${new URLSearchParams({
        action: 'getGameState',
        gameCode,
      })}`);
      const result = await response.json();
      
      if (result.success) {
        setState(result.state);
        setError(null);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      if (isInitial) {
        setLoading(false);
      }
    }
  }, [gameCode]);

  useEffect(() => {
    refresh(true); // Initial load with loading spinner
    const interval = setInterval(() => refresh(false), 10000); // Subsequent refreshes without spinner
    return () => clearInterval(interval);
  }, [refresh]);

  return { state, loading, error, refresh: () => refresh(false) };
}

/**
 * Hook to manage submission status with polling
 */
export function useSubmissionStatus(gameCode, enabled = true) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!gameCode || !enabled) return;
    
    try {
      const response = await fetch(`${API_URL}?${new URLSearchParams({
        action: 'getSubmissionStatus',
        gameCode,
      })}`);
      const result = await response.json();
      
      if (result.success) {
        setStatus(result);
      }
    } catch (err) {
      console.error('Error fetching submission status:', err);
    }
  }, [gameCode, enabled]);

  useEffect(() => {
    if (!enabled) return;
    
    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, [refresh, enabled]);

  return { status, loading, refresh };
}
