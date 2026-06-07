import { useNavigate } from 'react-router-dom';

/**
 * ImplementationButton — simple button that navigates to the
 * Implementation page for the currently selected algorithm.
 * No dropdown — algorithm selection happens on the Implementation page itself.
 */
export default function ImplementationButton({ selectedAlgorithm }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      id="implementation-btn"
      onClick={() => navigate(`/implementation/${selectedAlgorithm || 'bubbleSort'}`)}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.8px] font-semibold tracking-wide cursor-pointer transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap border border-white/20 bg-transparent text-white hover:bg-white/5 hover:-translate-y-0.5 active:translate-y-0"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
      Implementation
    </button>
  );
}
