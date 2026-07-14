// Demo: useReducer
// A todo list — add, toggle done, delete.
// Shows how dispatch + actions replace multiple useState calls.

import { useReducer, useState } from 'react'

// ── Reducer — pure function, no side effects ───────
function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        { id: Date.now(), text: action.text, done: false },
      ]
    case 'TOGGLE':
      return state.map(t =>
        t.id === action.id ? { ...t, done: !t.done } : t
      )
    case 'DELETE':
      return state.filter(t => t.id !== action.id)
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

const INITIAL_TODOS = [
  { id: 1, text: 'Learn useReducer', done: true },
  { id: 2, text: 'Build a todo app', done: false },
  { id: 3, text: 'Understand dispatch', done: false },
]

export default function UseReducerDemo() {
  const [todos, dispatch] = useReducer(todoReducer, INITIAL_TODOS)
  const [text, setText] = useState('')

  const handleAdd = () => {
    if (!text.trim()) return
    dispatch({ type: 'ADD', text: text.trim() })
    setText('')
  }

  const done = todos.filter(t => t.done).length

  return (
    <div className="space-y-6">

      {/* Add todo */}
      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-4">
          Todo List — dispatching ADD / TOGGLE / DELETE
        </h3>

        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="Add a new task..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
          />
          <button
            onClick={handleAdd}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Add
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 bg-slate-700 rounded-full h-2">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all"
              style={{ width: `${todos.length ? (done / todos.length) * 100 : 0}%` }}
            />
          </div>
          <span className="text-slate-400 text-xs whitespace-nowrap">
            {done} / {todos.length} done
          </span>
        </div>

        {/* Todo items */}
        <ul className="space-y-2">
          {todos.map(todo => (
            <li
              key={todo.id}
              className="flex items-center gap-3 bg-slate-900 rounded-lg px-4 py-3"
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />
              <span
                className={`flex-1 text-sm ${
                  todo.done ? 'line-through text-slate-500' : 'text-slate-200'
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE', id: todo.id })}
                className="text-slate-600 hover:text-rose-400 transition text-lg leading-none"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Dispatch log */}
      <div className="bg-slate-800 rounded-xl px-5 py-4">
        <p className="text-slate-400 text-xs">
          Each interaction calls <code className="text-indigo-400">dispatch({'{ type, ...payload }'})</code>.
          The reducer is a pure function — same inputs always produce the same output.
        </p>
      </div>

    </div>
  )
}
