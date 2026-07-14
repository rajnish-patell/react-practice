/**
 * App.jsx — Root component
 *
 * Responsibilities:
 *   1. Hold the active tab state
 *   2. Compose Sidebar + content area
 *
 * Nothing else. All data lives in data/tabs.jsx.
 * All UI lives in components/.
 */
import { useState } from 'react'
import tabs from './data/tabs'
import Sidebar from './components/Layout/Sidebar'
import ConceptCard from './components/Layout/ConceptCard'

export default function App() {
  const [activeId, setActiveId] = useState(tabs[0].id)

  // Find the currently selected tab object
  const current = tabs.find(tab => tab.id === activeId)

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white">

      {/* ── Left sidebar navigation ── */}
      <Sidebar tabs={tabs} activeId={activeId} onSelect={setActiveId} />

      {/* ── Right content panel ────── */}
      <main className="flex flex-col flex-1 overflow-hidden">

        {/* Content header */}
        <header className="flex items-center justify-between px-8 py-4 border-b border-slate-800 bg-slate-900 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 grid place-items-center text-xl">
              {current.icon}
            </div>
            <div>
              <h2 className="text-base font-bold text-white">{current.label}</h2>
              <p className="text-xs text-slate-400 max-w-md">{current.simpleDefinition}</p>
            </div>
          </div>

          {/* Show "Live Demo" badge if this tab has a component */}
          {current.component && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
              ● Live Demo
            </span>
          )}
        </header>

        {/* Scrollable content */}
        <div key={activeId} className="flex-1 overflow-y-auto px-8 py-7 animate-fadeIn">
          {current.component
            ? current.component          // Live interactive demo
            : <ConceptCard tab={current} />  // Rich concept reference card
          }
        </div>

      </main>
    </div>
  )
}
