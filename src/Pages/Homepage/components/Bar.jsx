/**
 * Bar — renders a single bar in the sorting visualizer.
 * Height is proportional to value, color is driven by colorType (using Tailwind CSS v4).
 */
export default function Bar({ value, maxHeight, width, colorType, showValue }) {
  const heightPercent = (value / maxHeight) * 100;

  // Map colorType to Tailwind gradient, shadow, and animation classes
  const colorClasses = {
    default: 'bg-gradient-to-b from-slate-400/90 to-slate-500/70 shadow-[0_0_6px_rgba(148,163,184,0.15)]',
    'comparing-a': 'bg-gradient-to-b from-comparing-a to-pink-500 shadow-[0_0_16px_rgba(244,114,182,0.5)]',
    'comparing-b': 'bg-gradient-to-b from-comparing-b to-blue-500 shadow-[0_0_16px_rgba(96,165,250,0.5)]',
    minimum: 'bg-gradient-to-b from-minimum to-emerald-500 shadow-[0_0_16px_rgba(52,211,153,0.5)]',
    sorted: 'bg-gradient-to-b from-sorted to-amber-500 shadow-[0_0_16px_rgba(251,191,36,0.4)] animate-sorted-pulse',
    range: 'bg-gradient-to-b from-range to-violet-500 shadow-[0_0_14px_rgba(167,139,250,0.4)]',
  };

  const selectedColorClass = colorClasses[colorType] || colorClasses.default;

  return (
    <div
      className={`relative rounded-t-sm transition-all duration-150 ease-out min-w-[4px] ${selectedColorClass}`}
      style={{
        height: `${heightPercent}%`,
        width: `${width}%`,
      }}
    >
      {showValue && (
        <span className="absolute -top-5.5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-white/60 whitespace-nowrap pointer-events-none">
          {value}
        </span>
      )}
    </div>
  );
}
