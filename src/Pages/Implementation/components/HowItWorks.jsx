/**
 * HowItWorks — renders the step-by-step explanation card for the sorting algorithm.
 */
export default function HowItWorks({ steps }) {
  if (!steps) return null;

  return (
    <div className="bg-white/4 backdrop-blur-xl border border-white/6 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
      <h2 className="text-lg font-bold text-white/90 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        How It Works
      </h2>
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 text-sm text-white/65 leading-relaxed">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500/40 to-purple-600/40 text-white/80 text-xs font-bold flex items-center justify-center mt-0.5">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
