// Demo: useEffect
// Shows a live clock (timer side effect) + window width tracker.

import { useState, useEffect } from 'react'

function LiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    // Start an interval — this is a side effect
    const id = setInterval(() => setTime(new Date()), 1000)

    // Cleanup: stop the interval when component unmounts
    return () => clearInterval(id)
  }, []) // [] → run once on mount

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
        <span>⏰</span> Example 1 — Live Clock (setInterval)
      </h3>
      
      <div className="flex flex-col items-center justify-center py-6 bg-slate-950/40 border border-slate-800/50 rounded-xl">
        <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-1">Current Time</p>
        <p className="text-4xl font-mono font-bold text-indigo-400 tracking-tight">
          {time.toLocaleTimeString()}
        </p>
      </div>

      <p className="text-slate-500 text-[10px] font-mono mt-4">
        <code className="text-indigo-400 font-bold">setInterval</code> started on mount, cleared on unmount via cleanup return.
      </p>
    </div>
  )
}

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handler)

    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener('resize', handler)
  }, []) // [] → subscribe once

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
        <span>📏</span> Example 2 — Window Width Listener
      </h3>
      
      <div className="flex flex-col items-center justify-center py-6 bg-slate-950/40 border border-slate-800/50 rounded-xl">
        <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mb-1">Viewport Width</p>
        <p className="text-4xl font-bold text-emerald-400 tracking-tight">
          {width}
          <span className="text-lg text-slate-500 ml-1.5 font-medium">px</span>
        </p>
      </div>

      <p className="text-slate-500 text-[10px] font-mono mt-4">
        Dynamic window <code className="text-indigo-400 font-bold">resize</code> subscription synced to state with unmount cleanup.
      </p>
    </div>
  )
}

export default function UseEffectDemo() {
  return (
    <div className="space-y-6">
      <LiveClock />
      <WindowWidth />
    </div>
  )
}
