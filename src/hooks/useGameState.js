import { useState, useEffect, useCallback } from 'react';
import { getGameState, getStanceStatus, getSubmissionStatus, getAvailableOptions } from '../services/api';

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
      const result = await getGameState(gameCode);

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

  return { state, loading, error, refresh: () => refresh(false), setState };
}

/**
 * Hook to manage stance submission status with polling
 */
export function useStanceStatus(gameCode, enabled = true) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!gameCode || !enabled) return;

    try {
      const result = await getStanceStatus(gameCode);

      if (result.success) {
        setStatus(result);
      }
    } catch (err) {
      console.error('Error fetching stance status:', err);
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

/**
 * Hook to manage action submission status with polling
 */
export function useSubmissionStatus(gameCode, enabled = true) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!gameCode || !enabled) return;

    try {
      const result = await getSubmissionStatus(gameCode);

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

/**
 * Hook to get available options for a faction (considering restrictions)
 */
export function useAvailableOptions(gameCode, faction, enabled = true) {
  const [options, setOptions] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!gameCode || !faction || !enabled) return;

    try {
      const result = await getAvailableOptions(gameCode, faction);

      if (result.success) {
        setOptions(result);
      }
    } catch (err) {
      console.error('Error fetching available options:', err);
    }
  }, [gameCode, faction, enabled]);

  useEffect(() => {
    if (!enabled) return;

    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, [refresh, enabled]);

  return { options, loading, refresh };
}
