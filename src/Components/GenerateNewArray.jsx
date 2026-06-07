/**
 * NewArrayButton — compact icon button to generate a fresh random array.
 * Disabled while sorting is in progress.
 */
export default function GenerateNewArray({ onGenerateArray, disabled }) {
  return (
    <button
      type="button"
      id="new-array-btn"
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-sans text-[12.8px] font-semibold tracking-wide cursor-pointer transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed border border-white/20 bg-transparent text-white enabled:hover:bg-white/5 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0"
      onClick={onGenerateArray}
      disabled={disabled}
      title="Generate New Array"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
      New Array
    </button>
  );
}
