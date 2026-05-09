import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface HeartRateChartProps {
  samples?: Record<string, number>;
}

interface DataPoint {
  time: string;
  bpm: number;
}

export default function HeartRateChart({ samples }: HeartRateChartProps) {
  const data: DataPoint[] = [];

  if (samples && Object.keys(samples).length > 0) {
    const sorted = Object.entries(samples).sort(([a], [b]) => Number(a) - Number(b));
    const step = Math.max(1, Math.floor(sorted.length / 96));
    sorted.forEach(([offset, bpm], i) => {
      if (i % step === 0) {
        const totalMinutes = Number(offset) / 60;
        const h = Math.floor(totalMinutes / 60) % 24;
        const m = Math.floor(totalMinutes % 60);
        data.push({
          time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
          bpm,
        });
      }
    });
  }

  const hasData = data.length > 0;
  const minBpm = hasData ? Math.min(...data.map((d) => d.bpm)) - 8 : 40;
  const maxBpm = hasData ? Math.max(...data.map((d) => d.bpm)) + 8 : 200;

  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: '#111119', border: '1px solid #1d1d35' }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-semibold text-garmin-muted uppercase tracking-[0.14em]">
          Heart Rate · 24h
        </h3>
        {hasData && (
          <div className="flex items-center gap-3 text-xs text-garmin-muted">
            <span>
              <span className="text-garmin-red font-medium">
                {Math.max(...data.map((d) => d.bpm))}
              </span>{' '}
              max
            </span>
            <span>
              <span className="text-garmin-primary font-medium">
                {Math.min(...data.map((d) => d.bpm))}
              </span>{' '}
              min
            </span>
          </div>
        )}
      </div>

      {hasData ? (
        <ResponsiveContainer width="100%" height={148}>
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="hrFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1d1d35" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#7070a0', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={Math.floor(data.length / 5)}
            />
            <YAxis
              domain={[minBpm, maxBpm]}
              tick={{ fill: '#7070a0', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#181826',
                border: '1px solid #1d1d35',
                borderRadius: '10px',
                color: '#e8e8f0',
                fontSize: 12,
              }}
              formatter={(v: number) => [`${v} bpm`, 'Heart Rate']}
              labelStyle={{ color: '#7070a0' }}
            />
            <Area
              type="monotone"
              dataKey="bpm"
              stroke="#ef4444"
              strokeWidth={2}
              fill="url(#hrFill)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-36 flex items-center justify-center text-garmin-muted text-sm">
          No heart rate data available
        </div>
      )}
    </div>
  );
}
