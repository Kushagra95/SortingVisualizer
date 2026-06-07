const ALGORITHMS = [
  { id: 'bubbleSort', label: 'Bubble Sort' },
  { id: 'selectionSort', label: 'Selection Sort' },
  { id: 'insertionSort', label: 'Insertion Sort' },
  { id: 'mergeSort', label: 'Merge Sort' },
  { id: 'quickSort', label: 'Quick Sort' },
  { id: 'heapSort', label: 'Heap Sort' },
];

/**
 * AlgorithmSelector — compact dropdown for choosing sorting algorithm.
 * Disabled during active sorting.
 */
export default function AlgorithmSelector({ selected, onSelect, disabled }) {
  return (
    <div className="flex items-center gap-1.5" id="algorithm-selector">
      <label className="flex items-center gap-1.5 text-[11px] font-medium text-white/65 uppercase tracking-wider whitespace-nowrap">
        <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
        </svg>
        Algorithm
      </label>
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        disabled={disabled}
        className="appearance-none bg-white/5 border border-white/10 text-white/80 text-[13px] font-medium px-3 py-1.5 pr-8 rounded-lg outline-none cursor-pointer transition-all duration-200 hover:bg-white/10 hover:border-white/15 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 disabled:opacity-40 disabled:cursor-not-allowed bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.5)%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_8px_center]"
      >
        {ALGORITHMS.map((algo) => (
          <option key={algo.id} value={algo.id} className="bg-[#18181b] text-white">
            {algo.label}
          </option>
        ))}
      </select>
    </div>
  );
}
