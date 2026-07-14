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
  // Without this, filtering 2000 items would run on EVERY render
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
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
          Filter 2,000 Products — only recalculates when filter changes
        </h3>

        <div className="flex gap-3 flex-wrap mb-4">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 min-w-[160px] bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition"
          >
            {['All', 'Electronics', 'Clothing', 'Books', 'Food'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Stats */}
        <div className="flex gap-4 flex-wrap">
          <div className="bg-slate-900 rounded-lg px-4 py-2 text-sm">
            <span className="text-slate-400">Results: </span>
            <span className="text-indigo-400 font-bold">{filtered.length}</span>
          </div>
          <div className="bg-slate-900 rounded-lg px-4 py-2 text-sm">
            <span className="text-slate-400">Total renders: </span>
            <span className="text-amber-400 font-bold">{renderCount.current}</span>
          </div>
          <button
            onClick={() => setTick(t => t + 1)}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            Force re-render (tick: {tick})
          </button>
        </div>

        <p className="text-slate-500 text-xs mt-3">
          Click "Force re-render" — the filter result stays cached because query & category didn't change.
        </p>
      </div>

      {/* Results preview */}
      <div className="bg-slate-800 rounded-xl p-4 max-h-64 overflow-y-auto">
        <div className="space-y-1">
          {filtered.slice(0, 20).map(p => (
            <div
              key={p.id}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700 transition"
            >
              <span className="text-sm text-slate-300">{p.name}</span>
              <div className="flex gap-3 items-center">
                <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                  {p.category}
                </span>
                <span className="text-sm font-medium text-emerald-400">
                  ${p.price}
                </span>
              </div>
            </div>
          ))}
          {filtered.length > 20 && (
            <p className="text-slate-500 text-xs text-center py-2">
              + {filtered.length - 20} more results
            </p>
          )}
        </div>
      </div>

    </div>
  )
}
