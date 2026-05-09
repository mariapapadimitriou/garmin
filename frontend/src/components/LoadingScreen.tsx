export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-garmin-bg">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-garmin-recovery border-t-transparent rounded-full animate-spin" />
        <p className="text-garmin-muted text-sm tracking-wide">Loading...</p>
      </div>
    </div>
  );
}
