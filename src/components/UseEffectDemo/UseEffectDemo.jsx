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
    <div className="bg-slate-800 rounded-xl p-6">
      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
        Example 1 — Live Clock (setInterval)
      </h3>
      <p className="text-4xl font-mono font-bold text-indigo-400 text-center">
        {time.toLocaleTimeString()}
      </p>
      <p className="text-slate-500 text-xs text-center mt-4">
        <code className="text-indigo-400">setInterval</code> started on mount,
        cleared on unmount via cleanup function.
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
    <div className="bg-slate-800 rounded-xl p-6">
      <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
        Example 2 — Window Width (event listener)
      </h3>
      <p className="text-4xl font-bold text-emerald-400 text-center">
        {width}
        <span className="text-xl text-slate-400 ml-1">px</span>
      </p>
      <p className="text-slate-500 text-xs text-center mt-4">
        Resize the window — the value updates in real time.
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
