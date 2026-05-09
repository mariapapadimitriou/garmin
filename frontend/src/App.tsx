import { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { useGarminData } from './hooks/useGarminData';
import ConnectPage from './components/ConnectPage';
import Dashboard from './components/Dashboard';
import LoadingScreen from './components/LoadingScreen';
import { mockSummary, mockSleep, mockActivities } from './data/mockData';

export default function App() {
  const { connected, loading: authLoading, connect, disconnect, refresh } = useAuth();
  const [demoMode, setDemoMode] = useState(false);

  const { summary, sleep, activities, loading, error, refresh: refreshData, lastRefresh } =
    useGarminData(connected && !demoMode);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('connected') === 'true') {
      refresh();
      window.history.replaceState({}, '', '/');
    }
  }, [refresh]);

  if (authLoading) return <LoadingScreen />;

  if (!connected && !demoMode) {
    return <ConnectPage onConnect={connect} onDemo={() => setDemoMode(true)} />;
  }

  return (
    <Dashboard
      summary={demoMode ? mockSummary : summary}
      sleep={demoMode ? mockSleep : sleep}
      activities={demoMode ? mockActivities : activities}
      loading={demoMode ? false : loading}
      error={demoMode ? null : error}
      onRefresh={demoMode ? () => {} : refreshData}
      onDisconnect={demoMode ? () => setDemoMode(false) : disconnect}
      lastRefresh={demoMode ? new Date() : lastRefresh}
      isDemo={demoMode}
    />
  );
}
