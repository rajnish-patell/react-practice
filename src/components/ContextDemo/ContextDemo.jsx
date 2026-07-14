// Demo: Context API
// A theme toggle (dark/light) shared across nested components via context.
// Proves no prop drilling — ThemeToggle and ThemedCard are completely separate.

import { createContext, useContext, useState } from 'react'

// ── 1. Create the context ──────────────────────────
const ThemeContext = createContext(null)

// ── 2. Custom hook for easy consumption ───────────
function useTheme() {
  return useContext(ThemeContext)
}

// ── 3. Deeply nested consumer — receives nothing via props ──
function ThemedCard() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div
      className={`rounded-xl p-5 border transition-all ${
        isDark
          ? 'bg-slate-900 border-slate-700 text-slate-100'
          : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      <p className="font-semibold text-sm mb-1">ThemedCard</p>
      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        This component reads the theme directly from context. No prop was passed to it.
      </p>
    </div>
  )
}

// ── 4. Another deeply nested consumer ─────────────
function ThemeToggleButton() {
  const { theme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
      className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-semibold transition text-sm"
    >
      Switch to {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}

// ── 5. Provider wraps everything ───────────────────
export default function ContextDemo() {
  const [theme, setTheme] = useState('dark')

  return (
    // Provider at the top — all children below can consume
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className="space-y-4">

        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Context Value — current theme:
            <span className="ml-2 text-indigo-400 font-mono">"{theme}"</span>
          </h3>

          {/* ThemeToggleButton reads + sets context, no props needed */}
          <ThemeToggleButton />
        </div>

        {/* ThemedCard reads context, no props needed */}
        <ThemedCard />

        <p className="text-slate-500 text-xs bg-slate-800 rounded-lg px-4 py-3">
          💡 <code className="text-indigo-400">ThemeToggleButton</code> and{' '}
          <code className="text-indigo-400">ThemedCard</code> both call{' '}
          <code className="text-indigo-400">useTheme()</code> — zero props passed between components.
        </p>
      </div>
    </ThemeContext.Provider>
  )
}
