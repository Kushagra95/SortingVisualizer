import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import algorithmData from '../../data/algorithmData';
import HowItWorks from './components/HowItWorks';
import ComplexityTable from './components/ComplexityTable';
import CodeDisplay from './components/CodeDisplay';

const ALGORITHM_LIST = [
  { id: 'bubbleSort', label: 'Bubble Sort' },
  { id: 'selectionSort', label: 'Selection Sort' },
  { id: 'insertionSort', label: 'Insertion Sort' },
  { id: 'mergeSort', label: 'Merge Sort' },
  { id: 'quickSort', label: 'Quick Sort' },
  { id: 'heapSort', label: 'Heap Sort' },
];

/**
 * Implementation — page showing algorithm code, complexity, and description.
 */
export default function Implementation() {
  const { algorithmId } = useParams();
  const navigate = useNavigate();

  const data = algorithmData[algorithmId];
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fallback if invalid algorithm
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/60 text-lg">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Algorithm not found</p>
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-lg border border-white/20 bg-transparent text-white font-semibold cursor-pointer transition-all duration-200 hover:bg-white/5 hover:-translate-y-0.5"
          >
            ← Back to Visualizer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 max-sm:p-3">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg cursor-pointer transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] border border-white/20 bg-transparent text-white hover:bg-white/5 hover:-translate-y-0.5 active:translate-y-0"
          title="Back to Visualizer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5m7-7l-7 7 7 7" />
          </svg>
        </button>

        {/* Custom Dropdown Selector */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 text-white/80 text-sm font-medium px-4 py-2.5 rounded-lg outline-none cursor-pointer transition-all duration-200 hover:bg-white/10 hover:border-white/15 min-w-[160px]"
          >
            <span>{ALGORITHM_LIST.find((algo) => algo.id === algorithmId)?.label}</span>
            <svg
              className={`w-4 h-4 text-white/50 transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {/* Animated Dropdown Menu */}
          <div
            className={`absolute right-0 mt-2 w-48 bg-[#18181b]/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl py-1 z-50 transition-all duration-200 origin-top-right transform ${
              isDropdownOpen
                ? 'opacity-100 scale-100 translate-y-0 visible'
                : 'opacity-0 scale-95 -translate-y-2 invisible pointer-events-none'
            }`}
          >
            {ALGORITHM_LIST.map((algo) => (
              <button
                key={algo.id}
                onClick={() => {
                  navigate(`/implementation/${algo.id}`);
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors duration-150 cursor-pointer ${
                  algo.id === algorithmId
                    ? 'bg-indigo-500/20 text-indigo-300 font-semibold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {algo.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch min-h-[calc(100vh-140px)]">
        {/* Left Column — Theory & Complexity */}
        <div className="flex flex-col gap-5">
          {/* Title & Description Container */}
          <div className="bg-white/4 backdrop-blur-xl border border-white/6 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
            <h1 className="text-3xl font-bold bg-gradient-to-br from-indigo-100 to-purple-300 bg-clip-text text-transparent mb-3 max-sm:text-2xl">
              {data.name}
            </h1>
            <p className="text-white/55 text-sm leading-relaxed">
              {data.description}
            </p>
          </div>

          <HowItWorks steps={data.steps} />
          <ComplexityTable complexity={data.complexity} />
        </div>

        {/* Right Column — Code */}
        <CodeDisplay code={data.code} />
      </div>
    </div>
  );
}
