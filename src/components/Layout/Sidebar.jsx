// Sidebar.jsx
// Left navigation — lists every tab, shows live-demo dot, progress footer.

export default function Sidebar({ tabs, activeId, onSelect }) {
  const builtCount = tabs.filter(t => t.component).length

  return (
    <aside className="w-64 min-w-[256px] h-screen flex flex-col bg-slate-900 border-r border-slate-800">

      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 grid place-items-center text-xl">
          ⚛️
        </div>
        <div>
          <h1 className="text-sm font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            React Practice
          </h1>
          <p className="text-xs text-slate-500 font-medium">Hooks & Patterns</p>
        </div>
      </div>

      {/* Nav list */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 px-2 pb-2 pt-1">
          Concepts
        </p>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all text-sm font-medium
              ${activeId === tab.id
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-transparent'
              }`}
          >
            <span className="text-base w-5 text-center">{tab.icon}</span>
            <span className="flex-1">{tab.label}</span>
            {/* Green dot = has a live demo */}
            {tab.component && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Progress</p>
          <p className="text-[10px] text-slate-500">{builtCount}/{tabs.length}</p>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-800">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all"
            style={{ width: `${(builtCount / tabs.length) * 100}%` }}
          />
        </div>
      </div>

    </aside>
  )
}
