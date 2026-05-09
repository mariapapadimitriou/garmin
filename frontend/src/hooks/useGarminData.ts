import { useState, useEffect } from 'react';
import { fetchDailySummary, fetchSleepData, fetchActivities } from '../api/client';
import type { DailySummary, SleepSummary, Activity } from '../types/garmin';

export function useGarminData(enabled: boolean) {
  const [summary, setSummary] = useState<DailySummary | null>(null);
  const [sleep, setSleep] = useState<SleepSummary | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const load = async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);

    const [summaryRes, sleepRes, activitiesRes] = await Promise.allSettled([
      fetchDailySummary(),
      fetchSleepData(),
      fetchActivities(),
    ]);

    if (summaryRes.status === 'fulfilled') {
      const arr = summaryRes.value;
      setSummary(Array.isArray(arr) && arr.length > 0 ? arr[arr.length - 1] : null);
    }
    if (sleepRes.status === 'fulfilled') {
      const arr = sleepRes.value;
      setSleep(Array.isArray(arr) && arr.length > 0 ? arr[arr.length - 1] : null);
    }
    if (activitiesRes.status === 'fulfilled') {
      setActivities(Array.isArray(activitiesRes.value) ? activitiesRes.value : []);
    }

    const allFailed = [summaryRes, sleepRes, activitiesRes].every((r) => r.status === 'rejected');
    if (allFailed) setError('Failed to load Garmin data. Please try again.');

    setLoading(false);
    setLastRefresh(new Date());
  };

  useEffect(() => {
    if (enabled) load();
  }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps

  return { summary, sleep, activities, loading, error, refresh: load, lastRefresh };
}
