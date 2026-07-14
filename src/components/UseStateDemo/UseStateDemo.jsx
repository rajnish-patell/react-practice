// Demo: useState
// Shows a simple counter + a form input to demonstrate reactive state.

import { useState } from 'react'

export default function UseStateDemo() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div className="space-y-6">

      {/* Counter */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>🔢</span> Example 1 — Reactive Counter
        </h3>
        
        <div className="flex flex-col items-center justify-center py-6 bg-slate-950/40 border border-slate-800/50 rounded-xl mb-6">
          <p className="text-sm text-slate-500 font-semibold uppercase tracking-widest mb-1">State Value</p>
          <p className="text-5xl font-extrabold text-indigo-400 tracking-tight">{count}</p>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={() => setCount(c => c - 1)}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700/80 text-slate-200 rounded-xl text-xs font-bold border border-slate-700/50 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            − Decrement
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-5 py-2.5 bg-slate-800/40 hover:bg-slate-800/70 text-slate-400 hover:text-slate-300 rounded-xl text-xs font-bold border border-slate-700/30 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(c => c + 1)}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            + Increment
          </button>
        </div>
        <p className="text-slate-500 text-[10px] text-center mt-4 font-mono">
          Uses functional update: <code className="text-indigo-400 font-bold">setCount(prev =&gt; prev + 1)</code>
        </p>
      </div>

      {/* Controlled input */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>✍️</span> Example 2 — Controlled Input
        </h3>
        
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Type your name..."
          className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-200"
        />
        
        {name && (
          <div className="mt-4 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl animate-fadeIn">
            <p className="text-indigo-300 text-sm font-semibold">
              👋 Hello, <span className="text-white font-bold">{name}</span>!
            </p>
          </div>
        )}
        
        <p className="text-slate-500 text-[10px] mt-4 font-mono">
          Every keystroke calls <code className="text-indigo-400 font-bold">setName(e.target.value)</code>, triggering a visual repaint.
        </p>
      </div>

    </div>
  )
}
