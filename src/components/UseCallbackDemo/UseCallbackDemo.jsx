// Demo: useCallback
// Two lists side by side: one WITHOUT memo, one WITH memo + useCallback.
// A render flash shows which child re-renders on each parent update.

import { useState, useCallback, memo, useRef } from 'react'

// Flash helper — highlights the component when it renders
function useFlash() {
  const ref = useRef(null)
  const flash = () => {
    if (!ref.current) return
    ref.current.classList.add('ring-2', 'ring-rose-500', 'scale-[0.98]')
    setTimeout(() => {
      ref.current?.classList.remove('ring-2', 'ring-rose-500', 'scale-[0.98]')
    }, 400)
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
      className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-700/50 transition duration-150"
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
      className="w-full bg-indigo-650 hover:bg-indigo-600 text-white py-2.5 px-4 rounded-xl text-xs font-bold border border-indigo-500/20 shadow-md shadow-indigo-500/5 transition duration-150"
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
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>🔄</span> Parent Container State
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={() => setCount(c => c + 1)}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/10 transition duration-200"
          >
            Re-render parent (count: {count})
          </button>
          <p className="text-slate-400 text-xs font-medium">
            Click to re-render parent and watch which button below flashes red ↓
          </p>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Without useCallback */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-rose-400 text-sm">❌</span>
            <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Without useCallback</h3>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Function reference is re-created on parent renders. Child is forced to rebuild.
          </p>
          <NormalButton onClick={handleClickNormal} label="Add Normal Item (always flashes)" />
          
          <div className="border-t border-slate-800/80 pt-3">
            <ul className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
              {items.map((item, i) => (
                <li key={i} className="text-slate-400 text-xs font-medium flex items-center gap-2">
                  <span className="text-slate-650">•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* With useCallback */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-sm">✅</span>
            <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">With useCallback</h3>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Callback keeps same reference across parent renders. Child skips rebuilding.
          </p>
          <MemoButton onClick={handleClickMemo} label="Add Memoized Item (skips parent flash)" />
          
          <div className="border-t border-slate-800/80 pt-3">
            <ul className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
              {items.map((item, i) => (
                <li key={i} className="text-slate-400 text-xs font-medium flex items-center gap-2">
                  <span className="text-indigo-500">•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4 flex items-start gap-2.5">
        <span className="text-lg">💡</span>
        <p className="text-slate-400 text-xs leading-relaxed">
          The left button is a normal component. The right button is wrapped in <code className="text-indigo-400 font-mono">React.memo</code>. 
          When you click <code className="text-indigo-400 font-mono">Re-render parent</code>, the left button always repaints, but the memoized right button skips it because the handler prop is memoized via <code className="text-indigo-400 font-mono">useCallback</code>.
        </p>
      </div>
    </div>
  )
}
