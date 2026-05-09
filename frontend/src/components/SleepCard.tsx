import type { SleepSummary } from '../types/garmin';

interface SleepCardProps {
  sleep: SleepSummary | null;
}

function fmtDur(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return `${h}h ${m}m`;
}

const stages = [
  { key: 'deepSleepDurationInSeconds' as const, label: 'Deep', color: '#4338ca' },
  { key: 'remSleepInSeconds' as const, label: 'REM', color: '#818cf8' },
  { key: 'lightSleepDurationInSeconds' as const, label: 'Light', color: '#a5b4fc' },
  { key: 'awakeDurationInSeconds' as const, label: 'Awake', color: '#1d1d35' },
];

export default function SleepCard({ sleep }: SleepCardProps) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: '#111119', border: '1px solid #1d1d35' }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-semibold text-garmin-muted uppercase tracking-[0.14em]">
          Sleep Breakdown
        </h3>
        {sleep?.overallSleepScore && (
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold" style={{ color: '#818cf8' }}>
              {sleep.overallSleepScore.value}
            </span>
            <span className="text-[10px] text-garmin-muted uppercase tracking-wide">
              {sleep.overallSleepScore.qualifier}
            </span>
          </div>
        )}
      </div>

      {sleep ? (
        <>
          <div className="flex h-7 rounded-xl overflow-hidden mb-4 gap-0.5">
            {stages.map(({ key, label, color }) => {
              const pct = (sleep[key] / sleep.durationInSeconds) * 100;
              return (
                <div
                  key={label}
                  style={{ width: `${pct}%`, background: color }}
                  title={`${label}: ${fmtDur(sleep[key])}`}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-y-2.5 mb-5">
            {stages.map(({ key, label, color }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                <span className="text-garmin-muted text-xs">{label}</span>
                <span className="text-garmin-primary text-xs font-medium ml-auto">
                  {fmtDur(sleep[key])}
                </span>
              </div>
            ))}
          </div>

          <div
            className="grid grid-cols-3 gap-3 pt-4"
            style={{ borderTop: '1px solid #1d1d35' }}
          >
            <div className="text-center">
              <div className="text-garmin-primary font-semibold text-sm">
                {fmtDur(sleep.durationInSeconds)}
              </div>
              <div className="text-garmin-muted text-[10px] mt-0.5">Total</div>
            </div>
            {sleep.averageRespirationValue ? (
              <div className="text-center">
                <div className="text-garmin-primary font-semibold text-sm">
                  {sleep.averageRespirationValue.toFixed(1)}
                </div>
                <div className="text-garmin-muted text-[10px] mt-0.5">Resp/min</div>
              </div>
            ) : null}
            {sleep.averageSpO2Value ? (
              <div className="text-center">
                <div className="text-garmin-primary font-semibold text-sm">
                  {sleep.averageSpO2Value.toFixed(0)}%
                </div>
                <div className="text-garmin-muted text-[10px] mt-0.5">SpO₂</div>
              </div>
            ) : null}
          </div>
        </>
      ) : (
        <div className="h-36 flex items-center justify-center text-garmin-muted text-sm">
          No sleep data available
        </div>
      )}
    </div>
  );
}
