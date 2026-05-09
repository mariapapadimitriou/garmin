import { MapPin, Clock, Heart, Flame } from 'lucide-react';
import type { Activity } from '../types/garmin';

interface ActivityFeedProps {
  activities: Activity[];
}

function fmtDur(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function fmtDist(meters: number): string {
  if (meters <= 0) return '';
  return meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${Math.round(meters)} m`;
}

function fmtDate(ts: number): string {
  return new Date(ts * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function fmtType(type: string): string {
  return type
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const activityColors: Record<string, string> = {
  RUNNING: '#22c55e',
  CYCLING: '#3b82f6',
  SWIMMING: '#06b6d4',
  WALKING: '#a3e635',
  YOGA: '#818cf8',
  STRENGTH_TRAINING: '#f97316',
  HIKING: '#84cc16',
};

function getColor(type: string): string {
  return activityColors[type] ?? '#7070a0';
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  const sorted = [...activities]
    .sort((a, b) => b.startTimeInSeconds - a.startTimeInSeconds)
    .slice(0, 5);

  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: '#111119', border: '1px solid #1d1d35' }}
    >
      <h3 className="text-[10px] font-semibold text-garmin-muted uppercase tracking-[0.14em] mb-5">
        Recent Activities
      </h3>

      {sorted.length === 0 ? (
        <div className="h-28 flex items-center justify-center text-garmin-muted text-sm">
          No recent activities
        </div>
      ) : (
        <div className="space-y-2">
          {sorted.map((act) => {
            const color = getColor(act.activityType);
            const dist = fmtDist(act.distanceInMeters);
            return (
              <div
                key={act.summaryId}
                className="flex items-center gap-4 p-3 rounded-xl transition-colors hover:bg-garmin-card-hover"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold"
                  style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
                >
                  {act.activityType.charAt(0)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-garmin-primary font-medium text-sm">
                      {fmtType(act.activityType)}
                    </span>
                    <span className="text-garmin-muted text-xs">{fmtDate(act.startTimeInSeconds)}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="flex items-center gap-1 text-garmin-muted text-xs">
                      <Clock className="w-3 h-3" />
                      {fmtDur(act.durationInSeconds)}
                    </span>
                    {dist && (
                      <span className="flex items-center gap-1 text-garmin-muted text-xs">
                        <MapPin className="w-3 h-3" />
                        {dist}
                      </span>
                    )}
                    {act.averageHeartRateInBeatsPerMinute > 0 && (
                      <span className="flex items-center gap-1 text-garmin-muted text-xs">
                        <Heart className="w-3 h-3" />
                        {act.averageHeartRateInBeatsPerMinute} bpm
                      </span>
                    )}
                    {act.activeKilocalories > 0 && (
                      <span
                        className="flex items-center gap-1 text-xs font-medium"
                        style={{ color }}
                      >
                        <Flame className="w-3 h-3" />
                        {act.activeKilocalories} kcal
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
