// Demo: useCallback
// Two lists side by side: one WITHOUT memo, one WITH memo + useCallback.
// A render flash shows which child re-renders on each parent update.

import { useState, useCallback, memo, useRef } from 'react'

// Flash helper — highlights the component when it renders
function useFlash() {
  const ref = useRef(null)
  const flash = () => {
    if (!ref.current) return
    ref.current.classList.add('ring-2', 'ring-rose-500')
    setTimeout(() => ref.current?.classList.remove('ring-2', 'ring-rose-500'), 500)
  }
  return { ref, flash }
}

// ❌ NOT memoized — re-renders every time parent renders
function NormalButton({ onClick, label }) {
  const { ref, flash } = useFlash()
  flash()
  return (
    <button
      ref={ref}
      onClick={onClick}
      className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm transition"
    >
      {label}
    </button>
  )
}

// ✅ Memoized — only re-renders when its props actually change
const MemoButton = memo(function MemoButton({ onClick, label }) {
  const { ref, flash } = useFlash()
  flash()
  return (
    <button
      ref={ref}
      onClick={onClick}
      className="w-full bg-indigo-700 hover:bg-indigo-600 text-white py-2 rounded-lg text-sm transition"
    >
      {label}
    </button>
  )
})

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0)
  const [items, setItems] = useState(['Apple', 'Banana', 'Cherry'])

  // ❌ New function reference on every render
  const handleClickNormal = () => setItems(i => [...i, `Item ${i.length + 1}`])

  // ✅ Stable reference — MemoButton won't re-render due to this
  const handleClickMemo = useCallback(
    () => setItems(i => [...i, `Item ${i.length + 1}`]),
    [] // no deps — setItems is stable
  )

  return (
    <div className="space-y-6">

      {/* Trigger re-render */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
          Parent State (triggers parent re-render)
        </h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount(c => c + 1)}
            className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Re-render parent (count: {count})
          </button>
          <p className="text-slate-400 text-sm">
            Watch which buttons below flash red ↓
          </p>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-2 gap-4">
        {/* Without useCallback */}
        <div className="bg-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-rose-400 text-lg">❌</span>
            <h3 className="text-white font-semibold text-sm">Without useCallback</h3>
          </div>
          <p className="text-slate-500 text-xs mb-4">
            New function on every render → MemoButton can't skip
          </p>
          <NormalButton onClick={handleClickNormal} label="Add item (flashes every render)" />
          <ul className="mt-3 space-y-1">
            {items.map((item, i) => (
              <li key={i} className="text-slate-400 text-xs">• {item}</li>
            ))}
          </ul>
        </div>

        {/* With useCallback */}
        <div className="bg-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-emerald-400 text-lg">✅</span>
            <h3 className="text-white font-semibold text-sm">With useCallback</h3>
          </div>
          <p className="text-slate-500 text-xs mb-4">
            Stable function reference → MemoButton skips re-render
          </p>
          <MemoButton onClick={handleClickMemo} label="Add item (only flashes on prop change)" />
          <ul className="mt-3 space-y-1">
            {items.map((item, i) => (
              <li key={i} className="text-slate-400 text-xs">• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-slate-500 text-xs bg-slate-800 rounded-lg px-4 py-3">
        💡 Tip: Click "Re-render parent" and watch the buttons flash red. The left button always flashes. The right button only flashes when you add items.
      </p>
    </div>
  )
}
