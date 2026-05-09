import { useState, useEffect, useCallback } from 'react';
import { checkAuthStatus, initiateConnect, logout as apiLogout } from '../api/client';

export function useAuth() {
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | undefined>();

  const refresh = useCallback(async () => {
    try {
      const status = await checkAuthStatus();
      setConnected(status.connected);
      setUserId(status.userId);
    } catch {
      setConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const connect = async () => {
    const authUrl = await initiateConnect();
    window.location.href = authUrl;
  };

  const disconnect = async () => {
    await apiLogout();
    setConnected(false);
    setUserId(undefined);
  };

  return { connected, loading, userId, connect, disconnect, refresh };
}
