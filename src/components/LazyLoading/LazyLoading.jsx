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
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: "linear-gradient(135deg, #1e293b, #334155)",
                      border: "1px solid #475569",
                      borderRadius: "12px",
                      padding: "20px",
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(99,102,241,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <span style={{ fontSize: "2rem" }}>{item.icon}</span>
                    <h3 style={{ margin: "8px 0 4px", color: "#c4b5fd", fontSize: "1.1rem" }}>{item.title}</h3>
                    <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.6 }}>{item.desc}</p>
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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        padding: "4rem 2rem",
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          border: "4px solid #334155",
          borderTop: "4px solid #818cf8",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
        Lazy loading the component…
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function LazyLoading() {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div>
      <h2 style={{ fontSize: "1.35rem", marginBottom: "6px" }}>
        🦥 React Lazy Loading
      </h2>
      <p style={{ color: "#94a3b8", marginBottom: "20px", lineHeight: 1.6 }}>
        <code style={{ color: "#c4b5fd" }}>React.lazy()</code> lets you defer
        loading a component's code until it's actually rendered. Combined with{" "}
        <code style={{ color: "#c4b5fd" }}>&lt;Suspense&gt;</code>, you get a
        smooth loading experience. Click the button below — the component is
        loaded with a fake 2-second delay so you can see the fallback.
      </p>

      <button
        onClick={() => setShowHeavy((prev) => !prev)}
        style={{
          padding: "10px 24px",
          border: "none",
          borderRadius: "8px",
          background: showHeavy
            ? "linear-gradient(135deg, #ef4444, #f97316)"
            : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: "pointer",
          transition: "transform 0.15s",
          marginBottom: "24px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {showHeavy ? "🔻 Unmount Component" : "🚀 Load Heavy Component"}
      </button>

      {showHeavy && (
        <Suspense fallback={<FallbackSpinner />}>
          <HeavyCard />
        </Suspense>
      )}
    </div>
  );
}

export default LazyLoading;
