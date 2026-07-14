// ConceptCard.jsx
// Shown when a tab has no live demo yet.
// Renders: definition banner, in-depth description, key points, code example, when-to-use.

export default function ConceptCard({ tab }) {
  return (
    <div className="max-w-3xl space-y-5">

      {/* Icon + title + badge */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 grid place-items-center text-3xl flex-shrink-0">
          {tab.icon}
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{tab.label}</h2>
          <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 bg-purple-400/10 border border-purple-400/15 px-2.5 py-0.5 rounded-full">
            📖 Concept Overview
          </span>
        </div>
      </div>

      {/* One-liner definition */}
      <div className="border-l-4 border-indigo-500 bg-indigo-500/8 rounded-r-xl px-5 py-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-1.5">Definition</p>
        <p className="text-white font-semibold text-[15px] leading-relaxed">{tab.simpleDefinition}</p>
      </div>

      {/* In-depth description */}
      <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-5 py-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">📝 In Depth</p>
        <p className="text-slate-300 text-sm leading-7">{tab.description}</p>
      </div>

      {/* Key Points */}
      {tab.keyPoints && (
        <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">💡 Key Points</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {tab.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-indigo-400 font-bold mt-0.5">▸</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Code example */}
      {tab.codeExample && (
        <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">{'</>'} Code Example</p>
          <pre className="bg-[#0c1222] border border-slate-800 rounded-lg p-4 overflow-x-auto text-[13px] leading-7 text-slate-300 font-mono">
            <code>{tab.codeExample}</code>
          </pre>
        </div>
      )}

      {/* When to use */}
      {tab.whenToUse && (
        <div className="bg-slate-800/70 border-l-4 border-purple-500 rounded-r-xl px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">🎯 When to Use</p>
          <p className="text-purple-200 text-sm leading-relaxed">{tab.whenToUse}</p>
        </div>
      )}

      {/* Build prompt */}
      <div className="flex items-start gap-3 bg-emerald-500/6 border border-emerald-500/15 rounded-xl px-5 py-4">
        <span className="text-xl mt-0.5">🚀</span>
        <p className="text-emerald-300 text-sm leading-relaxed">
          Ready to practice? Create your component in{' '}
          <code className="bg-emerald-500/10 text-emerald-200 px-1.5 py-0.5 rounded font-mono text-xs">
            src/components/{tab.label}/
          </code>{' '}
          and set <code className="bg-emerald-500/10 text-emerald-200 px-1.5 py-0.5 rounded font-mono text-xs">component</code> in{' '}
          <code className="bg-emerald-500/10 text-emerald-200 px-1.5 py-0.5 rounded font-mono text-xs">data/tabs.jsx</code>.
        </p>
      </div>

    </div>
  )
}
