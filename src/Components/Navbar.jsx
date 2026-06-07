import GenerateNewArray from './GenerateNewArray';
import Element from './Element';
import Speed from './Speed';
import AlgorithmSelector from './AlgorithmSelector';
import ImplementationButton from './ImplementationButton';

/**
 * Navbar — compact glassmorphism top bar.
 * Algorithm selection is now a dropdown. Implementation is a simple button.
 */
export default function Navbar({
  onGenerateArray,
  size,
  onSizeChange,
  speed,
  onSpeedChange,
  selectedAlgorithm,
  onAlgorithmChange,
  isSorting,
}) {
  return (
    <header
      className="flex items-stretch justify-between gap-4 w-full flex-wrap max-lg:flex-col max-lg:items-stretch max-lg:gap-3"
      id="header"
    >
      {/* Brand - Left Section */}
      <div className="flex items-center gap-2.5 shrink-0 max-lg:justify-center bg-white/4 backdrop-blur-2xl border border-white/6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] px-5 py-2.5">
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="256" cy="256" r="236" fill="currentColor" className="text-zinc-950/40" stroke="url(#navBorderGrad)" strokeWidth="20" />
          <rect x="116" y="220" width="55" height="160" rx="27.5" fill="url(#navBarBlue)" />
          <rect x="191" y="280" width="55" height="100" rx="27.5" fill="url(#navBarPink)" />
          <rect x="266" y="140" width="55" height="240" rx="27.5" fill="url(#navBarViolet)" />
          <rect x="341" y="200" width="55" height="180" rx="27.5" fill="url(#navBarEmerald)" />
          <defs>
            <linearGradient id="navBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9bbbf2" />
              <stop offset="50%" stopColor="#c3b4fc" />
              <stop offset="100%" stopColor="#f2a3c2" />
            </linearGradient>
            <linearGradient id="navBarBlue" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#9bbbf2" />
            </linearGradient>
            <linearGradient id="navBarPink" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#f2a3c2" />
            </linearGradient>
            <linearGradient id="navBarViolet" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#c3b4fc" />
            </linearGradient>
            <linearGradient id="navBarEmerald" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#96e3c1" />
            </linearGradient>
          </defs>
        </svg>
        <h1 className="text-[17.6px] font-bold bg-gradient-to-br from-indigo-100 to-purple-300 bg-clip-text text-transparent whitespace-nowrap m-0 select-none">
          Sorting Visualizer
        </h1>
      </div>

      {/* Controls - Center Section */}
      <div className="flex items-center justify-center gap-5 flex-wrap max-lg:flex-col max-lg:w-full bg-white/4 backdrop-blur-2xl border border-white/6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] px-6 py-2.5">
        {/* Algorithm Dropdown */}
        <AlgorithmSelector
          selected={selectedAlgorithm}
          onSelect={onAlgorithmChange}
          disabled={isSorting}
        />

        <div className="w-[1px] h-6 bg-white/10 shrink-0 max-lg:hidden" />

        {/* Action Controls */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <GenerateNewArray onGenerateArray={onGenerateArray} disabled={isSorting} />
          <Element size={size} onSizeChange={onSizeChange} disabled={isSorting} />
          <Speed speed={speed} onSpeedChange={onSpeedChange} disabled={false} />
        </div>
      </div>

      {/* Implementation - Right Section */}
      <div className="flex items-center justify-center shrink-0 max-lg:justify-center bg-white/4 backdrop-blur-2xl border border-white/6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] px-5 py-2.5">
        <ImplementationButton selectedAlgorithm={selectedAlgorithm} />
      </div>
    </header>
  );
}
