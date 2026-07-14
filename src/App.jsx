import { useState, Suspense } from 'react'
import './App.css'
import tabs from './data/tabs'
import Sidebar from './components/Layout/Sidebar'
import ConceptCard from './components/Layout/ConceptCard'

export default function App() {
  const [activeId, setActiveId] = useState(tabs[0].id)

  const current = tabs.find(tab => tab.id === activeId)
  const CurrentDemo = current.component

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">

      {/* ── Left Sidebar navigation ── */}
      <Sidebar tabs={tabs} activeId={activeId} onSelect={setActiveId} />

      {/* ── Right Content panel ────── */}
      <main className="flex flex-col flex-1 overflow-hidden bg-slate-950 relative">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

        {/* Content Header */}
        <header className="flex items-center justify-between px-8 py-5 border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md z-10 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(99,102,241,0.08)]">
              {current.icon}
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">{current.label}</h2>
              <p className="text-xs text-slate-400 mt-0.5 max-w-xl line-clamp-1">{current.simpleDefinition}</p>
            </div>
          </div>

          {current.component && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.05)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live Demo
            </span>
          )}
        </header>

        {/* Content Wrapper */}
        <div key={activeId} className="flex-1 overflow-y-auto px-8 py-8 z-10 scrollbar-thin">
          <div className="max-w-4xl mx-auto">
            {/* Suspense wrapper handles code split bundle loads on select */}
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="w-8 h-8 border-2 border-slate-850 border-t-indigo-500 rounded-full animate-spin" />
                <span className="text-xs text-slate-500 font-medium tracking-wide">Loading component bundle...</span>
              </div>
            }>
              {CurrentDemo ? (
                <CurrentDemo />
              ) : (
                <ConceptCard tab={current} />
              )}
            </Suspense>
          </div>
        </div>

      </main>
    </div>
  )
}
