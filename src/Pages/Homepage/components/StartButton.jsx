/**
 * StartButton — starts or stops the sorting process.
 * Toggles between "Start Sorting" and "Stop" states (styled via Tailwind).
 */
export default function StartButton({ isSorting, onStart, onStop }) {
  const successClasses = 'border border-white/20 bg-transparent text-white enabled:hover:bg-white/5 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0';
  const dangerClasses = 'border border-white/20 bg-transparent text-white enabled:hover:bg-white/5 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 animate-pulse-red';

  return (
    <button
      type="button"
      id="start-btn"
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-sans text-sm font-semibold tracking-wide cursor-pointer transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap ${
        isSorting ? dangerClasses : successClasses
      }`}
      onClick={isSorting ? onStop : onStart}
    >
      {isSorting ? (
        <>
          <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="6" width="12" height="12" rx="2" />
          </svg>
          Stop
        </>
      ) : (
        <>
          <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          Start Sorting
        </>
      )}
    </button>
  );
}
