// Sidebar.jsx
// Left navigation — lists every tab grouped by logical React concepts, shows live-demo indicator, progress footer.

export default function Sidebar({ tabs, activeId, onSelect }) {
  const builtCount = tabs.filter(t => t.component).length

  // Categorize tabs logically to present a clean, organized hierarchy
  const categories = [
    {
      name: "State & Lifecycle",
      ids: ["use-state", "use-effect", "use-ref", "use-reducer"]
    },
    {
      name: "Performance & Scaling",
      ids: ["virtualization", "lazy-loading", "use-memo", "use-callback", "react-memo"]
    },
    {
      name: "Architecture & Reuse",
      ids: ["context", "custom-hooks"]
    }
  ]

  return (
    <aside className="w-64 min-w-[256px] h-screen flex flex-col bg-slate-900/90 backdrop-blur-md border-r border-slate-800/80">

      {/* Brand & Logo Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800/50">
        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-lg shadow-[0_0_20px_rgba(99,102,241,0.2)] animate-pulse">
          ⚛️
        </div>
        <div>
          <h1 className="text-sm font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            React Sandbox
          </h1>
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Concept Explorer</p>
        </div>
      </div>

      {/* Structured Navigation Groups */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-5 scrollbar-thin">
        {categories.map((cat, index) => {
          // Get the tabs that belong to this category
          const categoryTabs = tabs.filter(tab => cat.ids.includes(tab.id))
          
          if (categoryTabs.length === 0) return null

          return (
            <div key={index} className="space-y-1">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500/80 px-3 pb-1">
                {cat.name}
              </h3>
              <div className="space-y-0.5">
                {categoryTabs.map(tab => {
                  const isActive = activeId === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onSelect(tab.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all duration-200 text-xs font-semibold relative group ${
                        isActive
                          ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/25 shadow-[0_4px_12px_rgba(99,102,241,0.03)]'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent'
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-md bg-indigo-500" />
                      )}
                      <span className={`text-sm w-5 text-center transition-transform duration-200 ${
                        isActive ? 'scale-110' : 'group-hover:scale-110'
                      }`}>{tab.icon}</span>
                      <span className="flex-1 truncate">{tab.label}</span>
                      
                      {/* Green dot = has a live interactive demo */}
                      {tab.component && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </nav>

      {/* Progress Tracker Footer */}
      <div className="px-6 py-5 border-t border-slate-800/60 bg-slate-900/50">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Overall Progress</p>
          <p className="text-[10px] font-mono text-slate-400">{builtCount}/{tabs.length} Demos</p>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500"
            style={{ width: `${(builtCount / tabs.length) * 100}%` }}
          />
        </div>
      </div>

    </aside>
  )
}
