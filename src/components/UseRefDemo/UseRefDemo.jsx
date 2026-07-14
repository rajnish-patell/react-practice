// Demo: useRef
// Two examples: DOM focus control + tracking previous value.

import { useState, useEffect, useRef } from 'react'

function FocusExample() {
  const inputRef = useRef(null)

  return (
    <div className="bg-slate-800 rounded-xl p-6">
      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
        Example 1 — DOM Access (focus input)
      </h3>
      <div className="flex gap-3">
        <input
          ref={inputRef}
          type="text"
          placeholder="Click the button to focus me"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
        />
        <button
          onClick={() => inputRef.current.focus()}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          Focus
        </button>
      </div>
      <p className="text-slate-500 text-xs mt-3">
        <code className="text-indigo-400">inputRef.current.focus()</code> — imperative DOM access, no re-render triggered.
      </p>
    </div>
  )
}

function PreviousValueExample() {
  const [count, setCount] = useState(0)
  const prevCount = useRef(0)

  // After every render, save the current count into the ref
  useEffect(() => {
    prevCount.current = count
  }, [count])

  return (
    <div className="bg-slate-800 rounded-xl p-6">
      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
        Example 2 — Track Previous Value
      </h3>
      <div className="flex gap-8 justify-center mb-6">
        <div className="text-center">
          <p className="text-slate-400 text-xs mb-1">Previous</p>
          <p className="text-3xl font-bold text-slate-400">{prevCount.current}</p>
        </div>
        <div className="text-center">
          <p className="text-slate-400 text-xs mb-1">Current</p>
          <p className="text-3xl font-bold text-indigo-400">{count}</p>
        </div>
      </div>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => setCount(c => c - 1)}
          className="px-5 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
        >
          −
        </button>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition"
        >
          +
        </button>
      </div>
      <p className="text-slate-500 text-xs text-center mt-3">
        <code className="text-indigo-400">prevCount.current</code> updates silently after each render — no extra re-render caused.
      </p>
    </div>
  )
}

export default function UseRefDemo() {
  return (
    <div className="space-y-6">
      <FocusExample />
      <PreviousValueExample />
    </div>
  )
}
