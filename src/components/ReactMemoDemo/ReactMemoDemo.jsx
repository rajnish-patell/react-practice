// Demo: React.memo
// A parent counter that re-renders frequently.
// Shows that the MemoChild skips renders while NormalChild does not.

import { useState, memo, useRef } from 'react'

// Render counter badge
function RenderCount({ count, highlight }) {
  return (
    <span
      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
        highlight ? 'bg-rose-500 text-white' : 'bg-slate-700 text-slate-300'
      }`}
    >
      {count} render{count !== 1 ? 's' : ''}
    </span>
  )
}

// ❌ Normal child — re-renders every time parent renders
function NormalChild({ label }) {
  const renders = useRef(0)
  renders.current += 1
  return (
    <div className="bg-slate-800 rounded-xl p-5 flex items-center justify-between">
      <div>
        <p className="text-rose-400 font-semibold text-sm">❌ {label}</p>
        <p className="text-slate-500 text-xs mt-0.5">Not wrapped in React.memo</p>
      </div>
      <RenderCount count={renders.current} highlight />
    </div>
  )
}

// ✅ Memoized child — skips renders when props haven't changed
const MemoChild = memo(function MemoChild({ label }) {
  const renders = useRef(0)
  renders.current += 1
  return (
    <div className="bg-slate-800 rounded-xl p-5 flex items-center justify-between">
      <div>
        <p className="text-emerald-400 font-semibold text-sm">✅ {label}</p>
        <p className="text-slate-500 text-xs mt-0.5">Wrapped in React.memo</p>
      </div>
      <RenderCount count={renders.current} highlight={false} />
    </div>
  )
})

export default function ReactMemoDemo() {
  const [count, setCount] = useState(0)
  const [value, setValue] = useState('')

  return (
    <div className="space-y-6">

      {/* Parent controls */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
          Parent — update state to trigger re-renders
        </h3>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setCount(c => c + 1)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-semibold transition text-sm"
          >
            Increment counter ({count})
          </button>
          <input
            type="text"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Type here to trigger re-renders..."
            className="flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition text-sm"
          />
        </div>
      </div>

      {/* Children */}
      <div className="space-y-3">
        <NormalChild label="NormalChild (re-renders with parent)" />
        <MemoChild label="MemoChild (skips renders — same props)" />
      </div>

      <p className="text-slate-500 text-xs bg-slate-800 rounded-lg px-4 py-3">
        💡 Both children receive the same static <code className="text-indigo-400">label</code> prop.
        Since <code className="text-indigo-400">MemoChild</code>'s props never change, it stays at 1 render
        no matter how many times the parent updates.
      </p>
    </div>
  )
}
