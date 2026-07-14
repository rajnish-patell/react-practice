import React, { useState, Suspense, lazy } from "react";

// Simulate a "heavy" component by lazy-loading with an artificial delay
const HeavyCard = lazy(() =>
  new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          default: function HeavyCard() {
            const items = [
              { id: 1, title: "React.lazy()", desc: "Splits component code into a separate bundle chunk that loads on demand.", icon: "📦" },
              { id: 2, title: "<Suspense>", desc: "Wraps lazy components and shows a fallback UI while they load.", icon: "⏳" },
              { id: 3, title: "Code Splitting", desc: "Reduces initial bundle size so your app loads faster for users.", icon: "✂️" },
              { id: 4, title: "Dynamic import()", desc: "The underlying mechanism — import() returns a Promise of the module.", icon: "🔌" },
            ];

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-800/60 border border-slate-700/50 hover:border-indigo-500/40 rounded-xl p-5 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/5 transition duration-300 group"
                  >
                    <span className="text-3xl block group-hover:scale-110 transition duration-300 transform origin-left">{item.icon}</span>
                    <h3 className="text-indigo-300 font-semibold text-base mt-3 mb-1.5">{item.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            );
          },
        }),
      2000 // 2-second fake network delay
    )
  )
);

function FallbackSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 px-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
      <div className="w-10 h-10 border-2 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
      <p className="text-slate-400 text-xs tracking-wider">
        Fetching chunk over simulated network (2s delay)...
      </p>
    </div>
  );
}

function LazyLoading() {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-2">
          🦥 React Lazy Loading Demo
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
          <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-xs font-mono">React.lazy()</code> lets you defer
          loading a component's bundle until it's rendered. Combined with{" "}
          <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-xs font-mono">&lt;Suspense&gt;</code>,
          it avoids downloading unused code upfront. Click below to load the bundle dynamically with an artificial delay.
        </p>

        <button
          onClick={() => setShowHeavy((prev) => !prev)}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            showHeavy
              ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md shadow-rose-500/10"
              : "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/10"
          }`}
        >
          {showHeavy ? "🔻 Unmount Heavy Component" : "🚀 Load Heavy Component"}
        </button>
      </div>

      {showHeavy && (
        <Suspense fallback={<FallbackSpinner />}>
          <HeavyCard />
        </Suspense>
      )}
    </div>
  );
}

export default LazyLoading;
