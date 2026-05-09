import { Activity, Moon, Zap } from 'lucide-react';

interface ConnectPageProps {
  onConnect: () => void;
  onDemo: () => void;
}

const features = [
  {
    icon: Activity,
    label: 'Body Battery',
    desc: 'Track recovery in real-time',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.1)',
    border: 'rgba(34,197,94,0.2)',
  },
  {
    icon: Moon,
    label: 'Sleep Score',
    desc: 'Deep, REM & light stages',
    color: '#818cf8',
    bg: 'rgba(129,140,248,0.1)',
    border: 'rgba(129,140,248,0.2)',
  },
  {
    icon: Zap,
    label: 'Daily Strain',
    desc: 'Activity & calorie load',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.1)',
    border: 'rgba(249,115,22,0.2)',
  },
];

export default function ConnectPage({ onConnect, onDemo }: ConnectPageProps) {
  return (
    <div className="min-h-screen bg-garmin-bg flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-64 -left-64 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-64 -right-64 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full mx-auto">
        <div className="mb-10 flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)' }}
          >
            <Activity className="w-5 h-5" style={{ color: '#22c55e' }} />
          </div>
          <span className="text-xl font-bold text-garmin-primary tracking-tight">Garmin Dashboard</span>
        </div>

        <h1 className="text-5xl font-extrabold text-garmin-primary mb-4 leading-[1.1] tracking-tight">
          Your health,
          <br />
          <span style={{ color: '#22c55e' }}>beautifully clear.</span>
        </h1>
        <p className="text-garmin-muted text-lg mb-12 leading-relaxed max-w-sm">
          A Whoop-style dashboard for your Garmin data — recovery, sleep, strain, and more.
        </p>

        <div className="grid grid-cols-3 gap-3 w-full mb-12">
          {features.map(({ icon: Icon, label, desc, color, bg, border }) => (
            <div
              key={label}
              className="rounded-2xl p-4 text-left"
              style={{ background: bg, border: `1px solid ${border}` }}
            >
              <Icon className="w-5 h-5 mb-3" style={{ color }} />
              <div className="font-semibold text-sm text-garmin-primary mb-0.5">{label}</div>
              <div className="text-garmin-muted text-xs leading-snug">{desc}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onConnect}
          className="w-full py-4 px-8 rounded-2xl font-bold text-base text-black transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] mb-3"
          style={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            boxShadow: '0 0 40px rgba(34,197,94,0.25)',
          }}
        >
          Connect with Garmin
        </button>

        <button
          onClick={onDemo}
          className="w-full py-3.5 px-8 rounded-2xl font-medium text-base text-garmin-muted hover:text-garmin-primary transition-colors duration-150"
          style={{ border: '1px solid #1d1d35' }}
        >
          View Demo
        </button>

        <p className="mt-6 text-garmin-muted text-xs">
          OAuth 1.0a — we never see your Garmin credentials.
        </p>
      </div>
    </div>
  );
}
