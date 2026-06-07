import { useState } from 'react';

const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
];

/**
 * highlightCode — escapes HTML and wraps single/multi-line code comments in a green span.
 */
function highlightCode(codeStr, lang) {
  if (!codeStr) return '';

  // Escape HTML entities
  let escaped = codeStr
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  if (lang === 'python') {
    // Match Python comments: # comment
    return escaped.replace(/(#.*)$/gm, '<span class="text-emerald-400">$1</span>');
  } else {
    // Match JS/C++/Java comments: /* ... */ and // ...
    escaped = escaped.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-emerald-400">$1</span>');
    return escaped.replace(/(\/\/.*)$/gm, '<span class="text-emerald-400">$1</span>');
  }
}

/**
 * CodeDisplay — handles selecting a coding language and displaying the corresponding code block.
 */
export default function CodeDisplay({ code }) {
  const [selectedLang, setSelectedLang] = useState('javascript');
  const [copied, setCopied] = useState(false);

  if (!code) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code[selectedLang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  };

  return (
    <div className="bg-white/4 backdrop-blur-xl border border-white/6 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden h-full">
      {/* Language Tabs & Copy Button */}
      <div className="flex items-center justify-between border-b border-white/6 w-full pr-3 select-none">
        <div className="flex overflow-x-auto">
          {LANGUAGES.map((lang) => {
            const isActive = selectedLang === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => setSelectedLang(lang.id)}
                className={`px-5 py-3 text-[13px] font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap border-b-2 ${
                  isActive
                    ? 'text-white border-indigo-500 bg-indigo-500/10'
                    : 'text-white/45 border-transparent hover:text-white/70 hover:bg-white/3'
                }`}
              >
                {lang.label}
              </button>
            );
          })}
        </div>

        {/* Copy Button (Icon-only) */}
        <button
          onClick={handleCopy}
          className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all duration-200 cursor-pointer select-none"
          title="Copy code to clipboard"
        >
          {copied ? (
            <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          ) : (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          )}
        </button>
      </div>

      {/* Code Block Container */}
      <div className="flex-1 p-5 overflow-auto relative">
        {/* Transient Popup Message */}
        <div
          className={`absolute top-4 right-4 bg-emerald-500/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg border border-emerald-400/20 backdrop-blur-md transition-all duration-300 transform select-none z-10 ${
            copied
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
          }`}
        >
          Copied to Clipboard!
        </div>

        <pre className="text-[15px] leading-relaxed font-mono text-white/80 whitespace-pre overflow-x-auto">
          <code dangerouslySetInnerHTML={{ __html: highlightCode(code[selectedLang], selectedLang) }} />
        </pre>
      </div>
    </div>
  );
}
