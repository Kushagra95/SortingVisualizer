/**
 * ComplexityTable — renders the time and space complexity table for the sorting algorithm.
 */
export default function ComplexityTable({ complexity }) {
  if (!complexity) return null;

  const rows = [
    { label: 'Best Case', value: complexity.best, color: 'text-emerald-400' },
    { label: 'Average Case', value: complexity.average, color: 'text-amber-400' },
    { label: 'Worst Case', value: complexity.worst, color: 'text-rose-400' },
  ];

  return (
    <div className="bg-white/4 backdrop-blur-xl border border-white/6 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
      <h2 className="text-lg font-bold text-white/90 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Time Complexity
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/8">
              <th className="text-left text-white/50 font-medium py-3 pr-4 uppercase text-xs tracking-wider">Metric</th>
              <th className="text-left text-white/50 font-medium py-3 uppercase text-xs tracking-wider">Value</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-white/4 last:border-none">
                <td className="py-3 pr-4 text-white/70 font-medium">{row.label}</td>
                <td className={`py-3 font-mono font-semibold ${row.color}`}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
