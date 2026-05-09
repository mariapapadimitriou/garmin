import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  color: string;
  subtitle?: string;
}

export default function MetricCard({ label, value, unit, icon, color, subtitle }: MetricCardProps) {
  return (
    <div
      className="rounded-2xl p-4 transition-colors duration-200 hover:bg-garmin-card-hover"
      style={{ background: '#111119', border: '1px solid #1d1d35' }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-semibold text-garmin-muted uppercase tracking-[0.14em]">
          {label}
        </span>
        <div
          className="w-6 h-6 rounded-lg flex items-center justify-center"
          style={{ background: `${color}18` }}
        >
          <span style={{ color, display: 'flex' }}>{icon}</span>
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold" style={{ color }}>
          {value}
        </span>
        {unit && <span className="text-garmin-muted text-xs">{unit}</span>}
      </div>
      {subtitle && <p className="text-garmin-muted text-[10px] mt-1 leading-snug">{subtitle}</p>}
    </div>
  );
}
