// Demo: useState
// Shows a simple counter + a form input to demonstrate reactive state.

import { useState } from 'react'

export default function UseStateDemo() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div className="space-y-6">

      {/* Counter */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
          Example 1 — Counter
        </h3>
        <p className="text-4xl font-bold text-indigo-400 mb-6 text-center">{count}</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setCount(c => c - 1)}
            className="px-5 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
          >
            − Decrement
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-5 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg font-semibold transition"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(c => c + 1)}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition"
          >
            + Increment
          </button>
        </div>
        <p className="text-slate-500 text-xs text-center mt-4">
          Uses functional update: <code className="text-indigo-400">setCount(prev =&gt; prev + 1)</code>
        </p>
      </div>

      {/* Controlled input */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
          Example 2 — Controlled Input
        </h3>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Type your name..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
        />
        {name && (
          <p className="mt-3 text-indigo-300 font-medium">
            👋 Hello, <span className="text-white">{name}</span>!
          </p>
        )}
        <p className="text-slate-500 text-xs mt-4">
          Every keystroke calls <code className="text-indigo-400">setName(e.target.value)</code>, re-rendering the component.
        </p>
      </div>

    </div>
  )
}
