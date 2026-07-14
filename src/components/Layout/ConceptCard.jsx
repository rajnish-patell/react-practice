// ConceptCard.jsx
// Shown when a tab has no live demo yet.
// Renders: definition banner, in-depth description, key points, code example, when-to-use.

export default function ConceptCard({ tab }) {
  return (
    <div className="max-w-4xl space-y-6 animate-fadeIn">

      {/* Header Info */}
      <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800 p-5 rounded-2xl">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(99,102,241,0.1)] flex-shrink-0">
          {tab.icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">{tab.label}</h2>
          <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/10 px-2.5 py-0.5 rounded-full">
            📚 React Core Concept
          </span>
        </div>
      </div>

      {/* Grid Layout for details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Definition & Details) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Definition Banner */}
          <div className="border-l-4 border-indigo-500 bg-gradient-to-r from-indigo-500/10 to-indigo-500/5 rounded-r-xl px-5 py-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-1">Definition</p>
            <p className="text-slate-100 font-semibold text-sm leading-relaxed">{tab.simpleDefinition}</p>
          </div>

          {/* In-depth Explanation */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl px-6 py-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <span>📝</span> In Depth
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{tab.description}</p>
          </div>

          {/* Code Example */}
          {tab.codeExample && (
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl px-6 py-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <span>💻</span> Syntax & Usage
              </h3>
              <div className="relative group">
                <pre className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 overflow-x-auto text-[13px] leading-relaxed text-slate-300 font-mono scrollbar-thin">
                  <code>{tab.codeExample}</code>
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Right Column (Key points & Use Cases) */}
        <div className="space-y-6">
          {/* Key Points */}
          {tab.keyPoints && (
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl px-5 py-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                <span>💡</span> Key Takeaways
              </h3>
              <ul className="space-y-3">
                {tab.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                    <span className="text-indigo-400 font-bold text-sm mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* When to Use */}
          {tab.whenToUse && (
            <div className="bg-slate-900/40 border border-slate-800/80 border-l-4 border-purple-500 rounded-r-2xl px-5 py-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2 flex items-center gap-1.5">
                <span>🎯</span> Best Use Cases
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">{tab.whenToUse}</p>
            </div>
          )}
        </div>

      </div>

      {/* Dynamic practice prompt */}
      <div className="flex items-start gap-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5">
        <span className="text-2xl mt-0.5">🚀</span>
        <div>
          <h4 className="text-sm font-semibold text-emerald-400 mb-0.5">Ready to build?</h4>
          <p className="text-slate-400 text-xs leading-relaxed">
            You can create your practice code under{" "}
            <code className="bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded font-mono text-[10px]">
              src/components/{tab.label}/
            </code>{" "}
            and assign it inside{" "}
            <code className="bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded font-mono text-[10px]">
              data/tabs.jsx
            </code>.
          </p>
        </div>
      </div>

    </div>
  )
}
