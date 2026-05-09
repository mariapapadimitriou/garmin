import { RefreshCw, LogOut, Activity, Heart, Zap, TrendingUp, Droplets, Layers } from 'lucide-react';
import type { DailySummary, SleepSummary, Activity as GarminActivity } from '../types/garmin';
import RingChart from './RingChart';
import MetricCard from './MetricCard';
import HeartRateChart from './HeartRateChart';
import SleepCard from './SleepCard';
import ActivityFeed from './ActivityFeed';

interface DashboardProps {
  summary: DailySummary | null;
  sleep: SleepSummary | null;
  activities: GarminActivity[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onDisconnect: () => void;
  lastRefresh: Date | null;
  isDemo: boolean;
}

function fmtSteps(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

function recoveryColor(pct: number): string {
  if (pct >= 67) return '#22c55e';
  if (pct >= 34) return '#f59e0b';
  return '#ef4444';
}

export default function Dashboard({
  summary,
  sleep,
  activities,
  loading,
  error,
  onRefresh,
  onDisconnect,
  lastRefresh,
  isDemo,
}: DashboardProps) {
  const battery = summary?.bodyBatteryMostRecentValue ?? 0;
  const sleepHrs = sleep ? sleep.durationInSeconds / 3600 : 0;
  const sleepPct = Math.min(100, Math.round((sleepHrs / 8) * 100));
  const activeCal = summary?.activeKilocalories ?? 0;
  const strainPct = Math.min(100, Math.round((activeCal / 1000) * 100));
  const rcColor = recoveryColor(battery);

  const activeMin = Math.round(
    ((summary?.moderateIntensityDurationInSeconds ?? 0) +
      (summary?.vigorousIntensityDurationInSeconds ?? 0)) /
      60
  );

  return (
    <div className="min-h-screen bg-garmin-bg">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.04) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.04) 0%, transparent 70%)' }}
        />
      </div>

      {/* Header */}
      <header
        className="sticky top-0 z-20 backdrop-blur-md"
        style={{ borderBottom: '1px solid #1d1d35', background: 'rgba(8,8,15,0.85)' }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)' }}
            >
              <Activity className="w-4 h-4" style={{ color: '#22c55e' }} />
            </div>
            <span className="font-bold text-garmin-primary">Garmin Dashboard</span>
            {isDemo && (
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider"
                style={{ background: 'rgba(249,115,22,0.15)', color: '#f97316', border: '1px solid rgba(249,115,22,0.25)' }}
              >
                Demo
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {lastRefresh && (
              <span className="hidden sm:block text-garmin-muted text-xs">
                {lastRefresh.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={onRefresh}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-garmin-muted hover:text-garmin-primary transition-colors text-sm disabled:opacity-40"
              style={{ border: '1px solid #1d1d35' }}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={onDisconnect}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-garmin-muted hover:text-red-400 transition-colors text-sm"
              style={{ border: '1px solid #1d1d35' }}
            >
              <LogOut className="w-3.5 h-3.5" />
              {isDemo ? 'Exit Demo' : 'Disconnect'}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-8 space-y-5">
        {error && (
          <div
            className="rounded-2xl p-4 text-sm"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}
          >
            {error}
          </div>
        )}

        <p className="text-garmin-muted text-sm">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>

        {/* Three rings */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              value: battery,
              color: rcColor,
              label: 'Recovery',
              displayValue: `${battery}`,
              sublabel: 'body battery',
            },
            {
              value: sleepPct,
              color: '#818cf8',
              label: 'Sleep',
              displayValue: sleepHrs > 0 ? `${sleepHrs.toFixed(1)}h` : '--',
              sublabel: sleep?.overallSleepScore ? `score ${sleep.overallSleepScore.value}` : undefined,
            },
            {
              value: strainPct,
              color: '#f97316',
              label: 'Strain',
              displayValue: activeCal > 0 ? String(activeCal) : '--',
              sublabel: 'kcal burned',
            },
          ].map((ring) => (
            <div
              key={ring.label}
              className="rounded-2xl p-6 flex flex-col items-center"
              style={{ background: '#111119', border: '1px solid #1d1d35' }}
            >
              <RingChart {...ring} size={156} strokeWidth={12} />
            </div>
          ))}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <MetricCard
            label="Steps"
            value={summary ? fmtSteps(summary.steps) : '--'}
            color="#22c55e"
            icon={<TrendingUp size={13} />}
            subtitle={summary ? `${(summary.distanceInMeters / 1000).toFixed(1)} km` : undefined}
          />
          <MetricCard
            label="Resting HR"
            value={summary?.restingHeartRateInBeatsPerMinute ?? '--'}
            unit="bpm"
            color="#ef4444"
            icon={<Heart size={13} />}
          />
          <MetricCard
            label="Avg Stress"
            value={summary?.averageStressLevel ?? '--'}
            color="#f59e0b"
            icon={<Activity size={13} />}
            subtitle={summary ? `max ${summary.maxStressLevel}` : undefined}
          />
          <MetricCard
            label="SpO₂"
            value={summary?.averageSpo2 ? summary.averageSpo2.toFixed(0) : '--'}
            unit="%"
            color="#3b82f6"
            icon={<Droplets size={13} />}
            subtitle={summary ? `low ${summary.lowestSpo2}%` : undefined}
          />
          <MetricCard
            label="Active Min"
            value={activeMin || '--'}
            unit={activeMin ? 'min' : undefined}
            color="#f97316"
            icon={<Zap size={13} />}
          />
          <MetricCard
            label="Floors"
            value={summary?.floorsClimbed ?? '--'}
            color="#8b5cf6"
            icon={<Layers size={13} />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <HeartRateChart samples={summary?.timeOffsetHeartRateSamples} />
          <SleepCard sleep={sleep} />
        </div>

        <ActivityFeed activities={activities} />
      </main>
    </div>
  );
}
