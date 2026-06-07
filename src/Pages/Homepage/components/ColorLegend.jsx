/**
 * ColorLegend — displays color-coded legend for the current algorithm.
 * Each item shows a color swatch and its meaning.
 */
export default function ColorLegend({ legend }) {
  if (!legend || legend.length === 0) return null;

  return (
    <div className="flex flex-wrap justify-center gap-4 px-5 py-3 bg-white/3 backdrop-blur-md border border-white/6 rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.2)]" id="color-legend">
      {legend.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <span
            className="w-3.5 h-3.5 rounded-sm shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
            style={{ background: item.color }}
          />
          <span className="text-[12.5px] font-medium text-white/65 tracking-wide">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
