import Bar from './Bar';

/**
 * BarContainer — renders the entire bar chart.
 * Maps the array values to individual <Bar> components styled via Tailwind.
 */
export default function BarContainer({ array, colorMap, maxHeight }) {
  // Calculate width per bar dynamically
  const barWidth = Math.max(2, Math.floor(100 / array.length));

  return (
    <div
      className="relative flex items-end justify-center gap-[2px] w-full h-[65vh] px-4 py-6 rounded-2xl bg-[#18181b]/50 backdrop-blur-md border border-white/5 shadow-[inset_0_0_60px_rgba(0,0,0,0.3)]"
      id="bar-container"
    >
      {array.map((value, index) => (
        <Bar
          key={index}
          value={value}
          maxHeight={maxHeight}
          width={barWidth}
          colorType={colorMap[index] || 'default'}
          showValue={array.length <= 30}
        />
      ))}
    </div>
  );
}
