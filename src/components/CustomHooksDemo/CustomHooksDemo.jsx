// Demo: Custom Hooks
// Shows a useFetch hook + a useLocalStorage hook — real-world custom hooks.

import { useState, useEffect } from 'react'

// ── Custom Hook 1: useFetch ────────────────────────
// Encapsulates the fetch + loading + error pattern.
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setData(null)
    setError(null)

    fetch(url)
      .then(res => res.json())
      .then(json => {
        if (!cancelled) {
          setData(json)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

// ── Custom Hook 2: useLocalStorage ────────────────
// Syncs state with localStorage automatically.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  const setStoredValue = (newValue) => {
    setValue(newValue)
    localStorage.setItem(key, JSON.stringify(newValue))
  }

  return [value, setStoredValue]
}

// ── Demo Component ─────────────────────────────────
export default function CustomHooksDemo() {
  const [postId, setPostId] = useState(1)
  const [note, setNote] = useLocalStorage('custom-hook-note', '')

  // Clean API usage — no boilerplate in the component
  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  )

  return (
    <div className="space-y-6">

      {/* useFetch demo */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1">
          Hook 1 — useFetch
        </h3>
        <p className="text-slate-500 text-xs mb-4">
          Fetches a post from JSONPlaceholder. All the fetch + loading + error logic lives inside the hook.
        </p>

        <div className="flex gap-2 mb-4 flex-wrap">
          {[1, 2, 3, 4, 5].map(id => (
            <button
              key={id}
              onClick={() => setPostId(id)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                postId === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Post {id}
            </button>
          ))}
        </div>

        <div className="bg-slate-900 rounded-lg p-4 min-h-[80px]">
          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <div className="w-4 h-4 border-2 border-slate-600 border-t-indigo-400 rounded-full animate-spin" />
              Loading...
            </div>
          )}
          {error && <p className="text-rose-400 text-sm">Error: {error}</p>}
          {post && !loading && (
            <>
              <p className="text-white font-semibold text-sm mb-1">{post.title}</p>
              <p className="text-slate-400 text-xs leading-relaxed">{post.body}</p>
            </>
          )}
        </div>
      </div>

      {/* useLocalStorage demo */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1">
          Hook 2 — useLocalStorage
        </h3>
        <p className="text-slate-500 text-xs mb-4">
          Type a note — it persists in localStorage. Refresh the page and it's still there.
        </p>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          rows={3}
          placeholder="Type a note... it will survive a page refresh!"
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none"
        />
        <p className="text-slate-500 text-xs mt-2">
          Saved to <code className="text-indigo-400">localStorage["{`custom-hook-note`}"]</code>
        </p>
      </div>

    </div>
  )
}
