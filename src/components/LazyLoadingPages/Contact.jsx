import React from 'react'

const Contact = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
        <span>📞</span> Contact Page
      </h2>
      <p className="text-slate-400 text-sm leading-relaxed">
        Have questions about React 19 performance optimizations or routing configurations? Drop a message below.
      </p>

      <form onSubmit={e => e.preventDefault()} className="space-y-4 pt-2">
        <div>
          <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Message</label>
          <textarea
            rows={4}
            placeholder="Type your message here..."
            className="w-full bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-200"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:-translate-y-0.5"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default Contact