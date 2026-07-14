import React from 'react'

const Home = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
        <span>🏠</span> Home Page
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed">
        Welcome to the React Lazy Loading Demonstration. This routing setup splits the application's page code into separate modules (chunks), loaded dynamically by the client only when needed.
      </p>
      <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl">
        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Performance tip</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-mono">
          Vite automatically bundles each route component defined inside <code className="text-slate-400">React.lazy(() =&gt; import(...))</code> into a separate chunk.
        </p>
      </div>
    </div>
  )
}

export default Home