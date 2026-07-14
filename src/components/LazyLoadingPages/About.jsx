import React from 'react'

const About = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
        <span>ℹ️</span> About Page
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed">
        This app demonstrates optimized loading architecture using React 19, react-router-dom, and Tailwind CSS.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl">
          <h4 className="text-xs font-semibold text-slate-350 mb-1">Code Splitting</h4>
          <p className="text-slate-500 text-xs leading-relaxed">Splits JS assets so you don't load the entire app code on first paint.</p>
        </div>
        <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl">
          <h4 className="text-xs font-semibold text-slate-350 mb-1">Tailwind CSS v4</h4>
          <p className="text-slate-500 text-xs leading-relaxed">Lightning fast compiled CSS output matching our dark dashboard theme.</p>
        </div>
      </div>
    </div>
  )
}

export default About