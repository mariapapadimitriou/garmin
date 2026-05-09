import { useEffect, useRef } from 'react';

interface RingChartProps {
  value: number;
  color: string;
  size?: number;
  strokeWidth?: number;
  label: string;
  displayValue: string;
  sublabel?: string;
}

export default function RingChart({
  value,
  color,
  size = 164,
  strokeWidth = 13,
  label,
  displayValue,
  sublabel,
}: RingChartProps) {
  const progressRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const targetOffset = circumference - (clamped / 100) * circumference;
  const cx = size / 2;
  const cy = size / 2;

  useEffect(() => {
    const animate = (el: SVGCircleElement | null) => {
      if (!el) return;
      el.style.transition = 'none';
      el.style.strokeDashoffset = String(circumference);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          el.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.34, 1.3, 0.64, 1)';
          el.style.strokeDashoffset = String(targetOffset);
        })
      );
    };
    animate(progressRef.current);
    animate(glowRef.current);
  }, [targetOffset, circumference]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}
        >
          <defs>
            <filter id={`glow-${label}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
          />

          {/* Glow layer */}
          <circle
            ref={glowRef}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth + 4}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            opacity={0.25}
            filter={`url(#glow-${label})`}
          />

          {/* Progress */}
          <circle
            ref={progressRef}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-garmin-primary leading-none">{displayValue}</span>
          {sublabel && (
            <span className="text-xs text-garmin-muted mt-1.5 tracking-wide">{sublabel}</span>
          )}
        </div>
      </div>

      <span className="text-xs font-semibold text-garmin-muted uppercase tracking-[0.15em]">{label}</span>
    </div>
  );
}
