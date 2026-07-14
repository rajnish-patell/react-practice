// Demo: useMemo
// Filters a large product list — shows render count WITHOUT and WITH useMemo.

import { useState, useMemo, useRef } from 'react'

const PRODUCTS = Array.from({ length: 2000 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  category: ['Electronics', 'Clothing', 'Books', 'Food'][i % 4],
  price: Math.floor(Math.random() * 500) + 10,
}))

export default function UseMemoDemo() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [tick, setTick] = useState(0) // forces re-render to show the difference

  // renderCount tracks how many times this component rendered
  const renderCount = useRef(0)
  renderCount.current += 1

  // ✅ useMemo: only re-filters when query or category changes
  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'All' || p.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  return (
    <div className="space-y-6">

      {/* Controls */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
          <span>🧠</span> Example — Product Filtering (2,000 items)
        </h3>

        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 min-w-[200px] bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-200"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-200"
          >
            {['All', 'Electronics', 'Clothing', 'Books', 'Food'].map(c => (
              <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
            ))}
          </select>
        </div>

        {/* Stats */}
        <div className="flex gap-3 items-center flex-wrap pt-2">
          <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl px-4 py-2 text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <span className="text-slate-500">Results:</span>
            <span className="text-indigo-400 font-bold font-mono">{filtered.length}</span>
          </div>
          <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl px-4 py-2 text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <span className="text-slate-500">Total renders:</span>
            <span className="text-amber-400 font-bold font-mono">{renderCount.current}</span>
          </div>
          
          <button
            onClick={() => setTick(t => t + 1)}
            className="bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold border border-slate-700/50 transition duration-200"
          >
            Force re-render
          </button>
        </div>

        <p className="text-slate-500 text-[10px] font-mono">
          Click "Force re-render" — the search matches stay memoized, avoiding re-calculation unless filters change.
        </p>
      </div>

      {/* Results preview */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 max-h-64 overflow-y-auto scrollbar-thin">
        <div className="space-y-1">
          {filtered.slice(0, 20).map(p => (
            <div
              key={p.id}
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/30 border border-transparent hover:border-slate-800/50 transition duration-150"
            >
              <span className="text-xs font-medium text-slate-300">{p.name}</span>
              <div className="flex gap-3 items-center">
                <span className="text-[10px] font-bold text-slate-400 bg-slate-950/60 border border-slate-800/50 px-2.5 py-0.5 rounded-md">
                  {p.category}
                </span>
                <span className="text-xs font-bold text-emerald-400 font-mono">
                  ${p.price}
                </span>
              </div>
            </div>
          ))}
          {filtered.length > 20 && (
            <p className="text-slate-500 text-[10px] font-mono text-center py-2 border-t border-slate-800/50 mt-2">
              Showing top 20 of {filtered.length} matches
            </p>
          )}
        </div>
      </div>

    </div>
  )
}
