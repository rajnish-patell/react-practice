import { useState } from 'react'
import './App.css'
import Virtualization from './components/Virtualization/Virtualization'
import LazyLoading from './components/LazyLoading/LazyLoading'

const TABS = [
  {
    id: 'virtualization',
    label: 'Virtualization',
    icon: '⚡',
    simpleDefinition: 'Displays only the visible items in a large list for better performance.',
    description: 'Renders only the DOM nodes visible in the viewport — even if the dataset has 10,000+ rows. Libraries like react-window calculate which items are on-screen and skip the rest, keeping the DOM lightweight and scrolling buttery smooth.',
    keyPoints: [
      'Only visible rows are mounted in the DOM at any time',
      'Dramatically reduces memory usage for large datasets',
      'react-window and react-virtuoso are popular libraries',
      'Works with both fixed and variable height rows',
    ],
    codeExample: `import { List } from "react-window";

<List
  style={{ height: 500, width: 450 }}
  rowCount={items.length}
  rowHeight={100}
  rowComponent={RowComponent}
  rowProps={{ items }}
/>`,
    whenToUse: 'Rendering large lists (100+ items), infinite scroll feeds, data tables, chat logs, file explorers.',
    component: <Virtualization />,
  },
  {
    id: 'lazy-loading',
    label: 'Lazy Loading',
    icon: '🦥',
    simpleDefinition: 'Loads components only when they are needed.',
    description: 'Wraps React.lazy() with <Suspense> to code-split heavy components into separate chunks. The browser only downloads them when they\'re first rendered, shrinking initial bundle size and speeding up Time-to-Interactive.',
    keyPoints: [
      'React.lazy() accepts a function returning a dynamic import()',
      '<Suspense fallback={...}> shows a loading UI while the chunk downloads',
      'Each lazy component becomes a separate JS bundle chunk',
      'Works great with route-based code splitting in React Router',
    ],
    codeExample: `const HeavyChart = React.lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyChart />
    </Suspense>
  );
}`,
    whenToUse: 'Route-level code splitting, heavy chart/editor components, admin panels, modals with complex content.',
    component: <LazyLoading />,
  },
  {
    id: 'use-state',
    label: 'useState',
    icon: '💾',
    simpleDefinition: 'Adds reactive state to a functional component.',
    description: 'Returns a stateful value and a setter function. When you call the setter, React re-renders the component with the new value. It\'s the most fundamental hook and the gateway to making components interactive.',
    keyPoints: [
      'setState triggers a re-render with the new value',
      'Use the callback form setState(prev => ...) for updates based on previous state',
      'State updates are batched — multiple setStates in one handler cause one re-render',
      'Initial value can be a function (lazy initialization) for expensive computations',
    ],
    codeExample: `const [count, setCount] = useState(0);
const [user, setUser] = useState(() => loadFromStorage());

// Direct update
setCount(5);

// Functional update (safe for concurrent updates)
setCount(prev => prev + 1);

// Object state — always spread!
setUser(prev => ({ ...prev, name: 'Jane' }));`,
    whenToUse: 'Form inputs, toggles, counters, any simple UI state that changes over time.',
    component: null,
  },
  {
    id: 'use-effect',
    label: 'useEffect',
    icon: '🔄',
    simpleDefinition: 'Runs side effects after a component renders.',
    description: 'Synchronizes your component with external systems — API calls, event listeners, timers, DOM mutations. The dependency array controls when the effect re-runs, and the cleanup function tears down subscriptions to prevent memory leaks.',
    keyPoints: [
      'No deps array → runs after every render',
      'Empty [] → runs only on mount (like componentDidMount)',
      '[a, b] → runs when a or b changes',
      'Return a cleanup function to unsubscribe / clear timers on unmount',
    ],
    codeExample: `// Fetch data on mount
useEffect(() => {
  let cancelled = false;
  fetch('/api/user')
    .then(res => res.json())
    .then(data => {
      if (!cancelled) setUser(data);
    });
  return () => { cancelled = true; }; // cleanup
}, []);

// Subscribe to window resize
useEffect(() => {
  const handler = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);`,
    whenToUse: 'Fetching data, subscribing to WebSockets, setting up IntersectionObserver, syncing with localStorage, timers.',
    component: null,
  },
  {
    id: 'use-memo',
    label: 'useMemo',
    icon: '🧠',
    simpleDefinition: 'Caches expensive calculations to improve performance.',
    description: 'Caches the return value of an expensive computation between re-renders. React skips re-computing when none of the dependencies have changed — preventing unnecessary work on every render cycle.',
    keyPoints: [
      'Returns a memoized value, not a function (use useCallback for functions)',
      'Only recalculates when dependencies in the array change',
      'Don\'t use for trivial computations — the memoization itself has overhead',
      'Pair with React.memo() on child components for maximum benefit',
    ],
    codeExample: `// Expensive filter — only recomputes when products or query change
const results = useMemo(() => {
  return products
    .filter(p => p.name.includes(query))
    .sort((a, b) => a.price - b.price);
}, [products, query]);

// Stable object reference for context
const auth = useMemo(() => ({
  user, login, logout
}), [user]);`,
    whenToUse: 'Expensive array filters/sorts, complex object transformations, preventing unnecessary child re-renders, stable context values.',
    component: null,
  },
  {
    id: 'use-callback',
    label: 'useCallback',
    icon: '🔗',
    simpleDefinition: 'Memoizes a function so it keeps the same reference between renders.',
    description: 'Returns a memoized version of the callback that only changes when its dependencies change. Prevents unnecessary re-renders of child components that receive the function as a prop, especially when paired with React.memo().',
    keyPoints: [
      'useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)',
      'Without it, a new function reference is created on every render',
      'Critical when passing callbacks to memoized child components',
      'Over-using it adds complexity — only use when there\'s a measurable benefit',
    ],
    codeExample: `const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // stable reference — no deps needed

// Child won't re-render unless handleDelete changes
<MemoizedList onDelete={handleDelete} />

// useCallback vs useMemo comparison:
useCallback(fn, deps)    // returns the function itself
useMemo(() => fn, deps)  // returns the function itself (same thing)`,
    whenToUse: 'Event handlers passed to memoized children, callbacks in dependency arrays of other hooks, debounced/throttled handlers.',
    component: null,
  },
  {
    id: 'use-ref',
    label: 'useRef',
    icon: '📌',
    simpleDefinition: 'Stores values or DOM references without causing re-renders.',
    description: 'Creates a mutable { current } container that persists for the full lifetime of the component — without triggering a re-render when it changes. Think of it as an "instance variable" for function components.',
    keyPoints: [
      'Changing .current does NOT cause a re-render',
      'Persists across re-renders (unlike regular variables)',
      'Attach to JSX via the ref attribute to access DOM nodes directly',
      'Great for storing previous values, timer IDs, or imperative handles',
    ],
    codeExample: `const inputRef = useRef(null);
const prevCountRef = useRef(count);

// Access DOM directly
const focusInput = () => inputRef.current.focus();

// Track previous value
useEffect(() => {
  prevCountRef.current = count;
}, [count]);

return (
  <>
    <input ref={inputRef} />
    <p>Previous count: {prevCountRef.current}</p>
  </>
);`,
    whenToUse: 'Focusing inputs, measuring DOM elements, storing previous state, holding interval/timeout IDs, imperative animations.',
    component: null,
  },
  {
    id: 'context',
    label: 'Context API',
    icon: '🌐',
    simpleDefinition: 'Shares data across components without prop drilling.',
    description: 'Broadcasts state to an entire subtree without manually threading props through every intermediate component. Ideal for global concerns like theme, auth, or locale — but overusing it for frequently-changing data can cause performance issues.',
    keyPoints: [
      'createContext() → Provider → useContext() is the standard pattern',
      'Every consumer re-renders when the Provider\'s value changes',
      'Split contexts by domain (ThemeCtx, AuthCtx) to limit blast radius',
      'Combine with useReducer for Redux-like patterns without any library',
    ],
    codeExample: `// 1. Create
const ThemeCtx = createContext('light');

// 2. Provide (wrap your app or subtree)
function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeCtx.Provider value={{ theme, setTheme }}>
      <Dashboard />
    </ThemeCtx.Provider>
  );
}

// 3. Consume (anywhere in the subtree)
function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeCtx);
  return <button className={theme}>Toggle</button>;
}`,
    whenToUse: 'Theme toggling, authentication state, locale/i18n, feature flags, shopping cart, notification system.',
    component: null,
  },
  {
    id: 'use-reducer',
    label: 'useReducer',
    icon: '🔀',
    simpleDefinition: 'Manages complex state using a reducer function and actions.',
    description: 'Manages complex state transitions through a pure reducer function — (state, action) → newState. Gives you predictable, testable updates when the next state depends on the previous one, or when multiple sub-values change together.',
    keyPoints: [
      'dispatch({ type, payload }) triggers the reducer — no direct state mutation',
      'Reducer must be a pure function — no side effects, no API calls inside',
      'Easier to test than useState chains: just assert reducer(oldState, action) === expectedState',
      'Combine with Context API to build a lightweight Redux alternative',
    ],
    codeExample: `function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case 'TOGGLE':
      return state.map(t =>
        t.id === action.id ? { ...t, done: !t.done } : t
      );
    case 'DELETE':
      return state.filter(t => t.id !== action.id);
    default:
      throw new Error(\`Unknown action: \${action.type}\`);
  }
}

const [todos, dispatch] = useReducer(todoReducer, []);
dispatch({ type: 'ADD', text: 'Learn useReducer' });`,
    whenToUse: 'Forms with many fields, todo apps, toggle groups, multi-step wizards, undo/redo, any state machine.',
    component: null,
  },
  {
    id: 'react-memo',
    label: 'React.memo',
    icon: '🛡️',
    simpleDefinition: 'Prevents a component from re-rendering if its props haven\'t changed.',
    description: 'A higher-order component that wraps your functional component and performs a shallow comparison of props. If the props are the same as the last render, React skips rendering that component and reuses the last result.',
    keyPoints: [
      'Performs a shallow comparison of all props by default',
      'You can pass a custom comparison function as the second argument',
      'Only helps when the component renders the same result given the same props',
      'Pair with useCallback/useMemo to ensure stable prop references',
    ],
    codeExample: `// Basic usage
const ExpensiveList = React.memo(function ExpensiveList({ items }) {
  return items.map(item => <div key={item.id}>{item.name}</div>);
});

// With custom comparison
const Chart = React.memo(
  function Chart({ data, config }) {
    return <canvas>{/* ... */}</canvas>;
  },
  (prevProps, nextProps) => {
    // Return true to SKIP re-render
    return prevProps.data.length === nextProps.data.length;
  }
);`,
    whenToUse: 'Expensive render trees, list items, chart/graph components, components receiving stable data but sitting under frequently-updating parents.',
    component: null,
  },
  {
    id: 'custom-hooks',
    label: 'Custom Hooks',
    icon: '🪝',
    simpleDefinition: 'Extract reusable stateful logic into your own hook functions.',
    description: 'Custom hooks are regular JavaScript functions starting with "use" that can call other hooks. They let you extract component logic into reusable functions — sharing behavior without sharing state between components.',
    keyPoints: [
      'Must start with "use" — React enforces hook rules on them',
      'Each component calling the hook gets its own independent state',
      'Can compose other hooks (useState, useEffect, useRef, etc.)',
      'Perfect for abstracting API calls, form handling, auth, animations',
    ],
    codeExample: `function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (!cancelled) { setData(data); setLoading(false); }
      })
      .catch(err => {
        if (!cancelled) { setError(err); setLoading(false); }
      });
    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// Usage — clean and reusable!
const { data, loading } = useFetch('/api/users');`,
    whenToUse: 'Data fetching, form validation, auth logic, localStorage sync, debounced values, media queries, animation state.',
    component: null,
  },
  {
    id: 'error-boundaries',
    label: 'Error Boundaries',
    icon: '🛑',
    simpleDefinition: 'Catch JavaScript errors in components and show a fallback UI.',
    description: 'Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI instead of crashing the entire app. They\'re class components using componentDidCatch.',
    keyPoints: [
      'Must be class components — no hook equivalent exists yet',
      'Catch errors during rendering, in lifecycle methods, and in constructors',
      'Do NOT catch errors in event handlers, async code, or server-side rendering',
      'Use static getDerivedStateFromError() for rendering fallback UI',
    ],
    codeExample: `class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    logToService(error, errorInfo); // send to Sentry, etc.
  }

  render() {
    if (this.state.hasError) {
      return <FallbackUI error={this.state.error} />;
    }
    return this.props.children;
  }
}

// Wrap around risky components
<ErrorBoundary>
  <UnstableWidget />
</ErrorBoundary>`,
    whenToUse: 'Wrapping third-party widgets, route-level error handling, protecting critical UI from crashing the entire app.',
    component: null,
  },
  {
    id: 'portals',
    label: 'Portals',
    icon: '🌀',
    simpleDefinition: 'Render children into a DOM node outside the parent component.',
    description: 'React Portals let you render a child component into a different DOM node — outside the parent\'s DOM hierarchy — while still maintaining the React component tree. Events still bubble up through the React tree, not the DOM tree.',
    keyPoints: [
      'createPortal(child, container) renders into any DOM node',
      'The component stays in React\'s virtual tree — context, events all work normally',
      'Events bubble through the React tree, not the DOM tree',
      'Commonly used for modals, tooltips, and dropdowns that need to escape overflow:hidden',
    ],
    codeExample: `import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root') // outside #root!
  );
}`,
    whenToUse: 'Modals, tooltips, dropdown menus, toasts/notifications, fullscreen overlays, anything that needs to escape parent CSS overflow or z-index.',
    component: null,
  },
  {
    id: 'forward-ref',
    label: 'forwardRef',
    icon: '↗️',
    simpleDefinition: 'Pass a ref through a component to access a child DOM element.',
    description: 'By default, refs don\'t pass through components. forwardRef creates a component that can receive a ref and forward it to a child DOM node or another component — essential for building reusable UI libraries.',
    keyPoints: [
      'Wraps a component to accept a ref as the second argument',
      'The ref is forwarded to a specific DOM element inside',
      'Essential for building reusable input, button, and form components',
      'Often combined with useImperativeHandle to customize the exposed ref API',
    ],
    codeExample: `const FancyInput = forwardRef(function FancyInput(props, ref) {
  return (
    <div className="fancy-wrapper">
      <input ref={ref} {...props} className="fancy-input" />
    </div>
  );
});

// Parent can now access the inner <input> directly
function Form() {
  const inputRef = useRef(null);
  return (
    <>
      <FancyInput ref={inputRef} placeholder="Type here..." />
      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
    </>
  );
}`,
    whenToUse: 'Reusable input/button components, design system primitives, components that need imperative focus/scroll control from parents.',
    component: null,
  },
]

/* ──────────────────────────────────────────────────── */
/*  Concept Card — rich reference for concept tabs      */
/* ──────────────────────────────────────────────────── */
function ConceptCard({ tab }) {
  return (
    <div className="concept-card">
      <div className="concept-header">
        <span className="concept-icon">{tab.icon}</span>
        <div>
          <h2 className="concept-title">{tab.label}</h2>
          <span className="concept-badge">📖 Concept Overview</span>
        </div>
      </div>

      {tab.simpleDefinition && (
        <div className="concept-simple-def">
          <span className="def-label">Definition</span>
          <p>{tab.simpleDefinition}</p>
        </div>
      )}

      <div className="concept-detail-block">
        <h3>📝 In Depth</h3>
        <p className="concept-desc">{tab.description}</p>
      </div>

      {tab.keyPoints && (
        <div className="concept-section">
          <h3>💡 Key Points</h3>
          <ul className="concept-points">
            {tab.keyPoints.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      )}

      {tab.codeExample && (
        <div className="concept-section">
          <h3>{'</>'} Code Example</h3>
          <pre className="concept-code">
            <code>{tab.codeExample}</code>
          </pre>
        </div>
      )}

      {tab.whenToUse && (
        <div className="concept-section concept-when">
          <h3>🎯 When to Use</h3>
          <p className="concept-use-case">{tab.whenToUse}</p>
        </div>
      )}

      <div className="concept-build-prompt">
        <span>🚀</span>
        <p>
          Ready to practice? Create a component in{' '}
          <code>src/components/{tab.label}/</code> and wire it into the{' '}
          <code>TABS</code> array.
        </p>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────── */
/*  App                                                 */
/* ──────────────────────────────────────────────────── */
function App() {
  const [activeTab, setActiveTab] = useState(TABS[0].id)
  const current = TABS.find((t) => t.id === activeTab)

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">⚛️</span>
          <div>
            <h1 className="brand-title">React Practice</h1>
            <p className="brand-sub">Hooks & Patterns</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-group-label">Concepts</p>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
              {tab.component && <span className="nav-live-dot" title="Has live demo" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>{TABS.filter(t => t.component).length} / {TABS.length} built</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content" key={activeTab}>
        <header className="content-header">
          <div className="content-header-left">
            <span className="header-icon">{current.icon}</span>
            <div>
              <h2 className="header-title">{current.label}</h2>
              <p className="header-def">{current.simpleDefinition}</p>
            </div>
          </div>
          {current.component && (
            <span className="live-badge">● Live Demo</span>
          )}
        </header>

        <div className="content-body">
          {current.component ?? <ConceptCard tab={current} />}
        </div>
      </main>
    </div>
  )
}

export default App
