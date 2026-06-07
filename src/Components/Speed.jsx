/**
 * SpeedSlider — controls animation delay between sorting steps.
 * Inverts the value so higher slider = faster speed.
 */
export default function Speed({ speed, onSpeedChange, disabled }) {
  return (
    <div className="flex flex-col gap-1.5 min-w-[120px]" id="speed-control">
      <label className="flex items-center gap-1.5 text-[11px] font-medium text-white/65 uppercase tracking-wider">
        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Speed
      </label>
      <input
        type="range"
        min="10"
        max="900"
        value={speed}
        className="w-full h-1.5 rounded-full bg-white/10 outline-none appearance-none cursor-pointer transition-colors duration-200 hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4.5 [&::-webkit-slider-thumb]:h-4.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-br [&::-webkit-slider-thumb]:from-purple-400 [&::-webkit-slider-thumb]:to-indigo-500 [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(99,102,241,0.4)] [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:hover:scale-120 [&::-webkit-slider-thumb]:hover:shadow-[0_3px_12px_rgba(99,102,241,0.6)] [&::-moz-range-thumb]:w-4.5 [&::-moz-range-thumb]:h-4.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-gradient-to-br [&::-moz-range-thumb]:from-purple-400 [&::-moz-range-thumb]:to-indigo-500 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(99,102,241,0.4)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:duration-150 [&::-moz-range-thumb]:hover:scale-120"
        onChange={(e) => onSpeedChange(Number(e.target.value))}
        disabled={disabled}
      />
    </div>
  );
}
