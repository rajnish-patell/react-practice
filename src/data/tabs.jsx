/**
 * data/tabs.jsx
 *
 * Single source of truth for every tab in the sidebar.
 * Add a new topic → add one object here. That's it.
 *
 * Fields:
 *   id              – unique string key
 *   label           – display name
 *   icon            – emoji shown in sidebar + header
 *   simpleDefinition – one-liner shown in the header
 *   description     – deeper explanation shown in ConceptCard
 *   keyPoints       – array of bullet points
 *   codeExample     – code snippet string
 *   whenToUse       – comma-separated real-world use cases
 *   component       – live demo JSX (null = show ConceptCard)
 */
import Virtualization from '../components/Virtualization/Virtualization'
import LazyLoading from '../components/LazyLoading/LazyLoading'
import UseStateDemo from '../components/UseStateDemo/UseStateDemo'
import UseEffectDemo from '../components/UseEffectDemo/UseEffectDemo'
import UseMemoDemo from '../components/UseMemoDemo/UseMemoDemo'
import UseCallbackDemo from '../components/UseCallbackDemo/UseCallbackDemo'
import UseRefDemo from '../components/UseRefDemo/UseRefDemo'
import ContextDemo from '../components/ContextDemo/ContextDemo'
import UseReducerDemo from '../components/UseReducerDemo/UseReducerDemo'
import ReactMemoDemo from '../components/ReactMemoDemo/ReactMemoDemo'
import CustomHooksDemo from '../components/CustomHooksDemo/CustomHooksDemo'

const tabs = [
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
    description: "Wraps React.lazy() with <Suspense> to code-split heavy components into separate chunks. The browser only downloads them when they're first rendered, shrinking initial bundle size and speeding up Time-to-Interactive.",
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
    description: "Returns a stateful value and a setter function. When you call the setter, React re-renders the component with the new value. It's the most fundamental hook and the gateway to making components interactive.",
    keyPoints: [
      'setState triggers a re-render with the new value',
      'Use the callback form setState(prev => ...) for updates based on previous state',
      'State updates are batched — multiple setStates in one handler cause one re-render',
      'Initial value can be a lazy function to avoid expensive recomputation on every render',
    ],
    codeExample: `const [count, setCount] = useState(0);

// Direct update
setCount(5);

// Functional update (safe for concurrent React)
setCount(prev => prev + 1);

// Object state — always spread to preserve other keys!
setUser(prev => ({ ...prev, name: 'Jane' }));`,
    whenToUse: 'Form inputs, toggles, counters, any simple UI state that changes over time.',
    component: <UseStateDemo />,
  },
  {
    id: 'use-effect',
    label: 'useEffect',
    icon: '🔄',
    simpleDefinition: 'Runs side effects after a component renders.',
    description: 'Synchronizes your component with external systems — API calls, event listeners, timers, DOM mutations. The dependency array controls when the effect re-runs, and the cleanup function tears down subscriptions to prevent memory leaks.',
    keyPoints: [
      'No deps array → runs after every render',
      'Empty [] → runs only on mount',
      '[a, b] → runs when a or b changes',
      'Return a cleanup function to clear timers / remove listeners on unmount',
    ],
    codeExample: `useEffect(() => {
  const id = setInterval(() => setTime(new Date()), 1000);
  return () => clearInterval(id); // cleanup on unmount
}, []); // [] = run once on mount`,
    whenToUse: 'Fetching data, subscribing to WebSockets, timers, window event listeners, syncing with localStorage.',
    component: <UseEffectDemo />,
  },
  {
    id: 'use-memo',
    label: 'useMemo',
    icon: '🧠',
    simpleDefinition: 'Caches expensive calculations to improve performance.',
    description: 'Caches the return value of an expensive computation between re-renders. React skips re-computing when none of the dependencies have changed — preventing unnecessary work on every render cycle.',
    keyPoints: [
      'Returns a memoized value (use useCallback to memoize functions)',
      'Only recalculates when dependencies in the array change',
      "Don't use for trivial computations — memoization itself has overhead",
      'Pair with React.memo() on child components for maximum benefit',
    ],
    codeExample: `const filtered = useMemo(() => {
  // Only runs when products or query changes
  return products.filter(p => p.name.includes(query));
}, [products, query]);`,
    whenToUse: 'Filtering/sorting large arrays, complex derived state, stable object references for context values.',
    component: <UseMemoDemo />,
  },
  {
    id: 'use-callback',
    label: 'useCallback',
    icon: '🔗',
    simpleDefinition: 'Memoizes a function so it keeps the same reference between renders.',
    description: 'Returns a memoized version of the callback that only changes when its dependencies change. Prevents unnecessary re-renders of child components that receive the function as a prop, especially when paired with React.memo().',
    keyPoints: [
      'useCallback(fn, deps) ≡ useMemo(() => fn, deps)',
      'Without it, a new function reference is created on every render',
      'Critical when passing callbacks to memoized child components',
      "Over-using it adds complexity — only use when there's a measurable benefit",
    ],
    codeExample: `// Stable reference — MemoChild won't re-render
const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // empty deps → created once

<MemoizedChild onDelete={handleDelete} />`,
    whenToUse: 'Event handlers passed to memoized children, callbacks used as deps in other hooks, debounced handlers.',
    component: <UseCallbackDemo />,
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
      'Attach to JSX via the ref attribute to access DOM nodes',
      'Great for storing previous values, timer IDs, or imperative handles',
    ],
    codeExample: `const inputRef = useRef(null);

// Imperative DOM access — no re-render needed
const focusInput = () => inputRef.current.focus();

return <input ref={inputRef} />;`,
    whenToUse: 'Focusing inputs, measuring DOM elements, tracking previous values, holding timer/interval IDs.',
    component: <UseRefDemo />,
  },
  {
    id: 'context',
    label: 'Context API',
    icon: '🌐',
    simpleDefinition: 'Shares data across components without prop drilling.',
    description: "Broadcasts state to an entire subtree without manually threading props through every intermediate component. Ideal for global concerns like theme, auth, or locale — but overusing it for frequently-changing data can cause performance issues.",
    keyPoints: [
      'createContext() → Provider → useContext() is the full pattern',
      "Every consumer re-renders when the Provider's value changes",
      'Split contexts by domain (ThemeCtx, AuthCtx) to limit re-renders',
      'Combine with useReducer for a lightweight Redux alternative',
    ],
    codeExample: `const ThemeCtx = createContext('light');

// Provider wraps your component tree
<ThemeCtx.Provider value={{ theme, setTheme }}>
  <App />
</ThemeCtx.Provider>

// Any child can consume directly
const { theme } = useContext(ThemeCtx);`,
    whenToUse: 'Theme toggling, auth state, i18n, feature flags, shopping cart, notifications.',
    component: <ContextDemo />,
  },
  {
    id: 'use-reducer',
    label: 'useReducer',
    icon: '🔀',
    simpleDefinition: 'Manages complex state using a reducer function and actions.',
    description: 'Manages complex state transitions through a pure reducer function — (state, action) → newState. Gives you predictable, testable updates when the next state depends on the previous one, or when multiple sub-values change together.',
    keyPoints: [
      'dispatch({ type, payload }) triggers the reducer — no direct mutation',
      'Reducer must be pure — no side effects, no API calls inside',
      'Easier to test: just assert reducer(oldState, action) === newState',
      'Combine with Context API to build a lightweight global store',
    ],
    codeExample: `function reducer(state, action) {
  switch (action.type) {
    case 'ADD':    return [...state, newItem];
    case 'TOGGLE': return state.map(toggleItem);
    case 'DELETE': return state.filter(removeItem);
    default: throw new Error('Unknown action');
  }
}

const [todos, dispatch] = useReducer(reducer, []);
dispatch({ type: 'ADD', text: 'Buy milk' });`,
    whenToUse: 'Todo apps, forms with many fields, multi-step wizards, undo/redo, any state machine.',
    component: <UseReducerDemo />,
  },
  {
    id: 'react-memo',
    label: 'React.memo',
    icon: '🛡️',
    simpleDefinition: "Prevents a component from re-rendering if its props haven't changed.",
    description: 'A higher-order component that wraps your functional component and performs a shallow comparison of props. If the props are the same as the last render, React skips rendering that component and reuses the last result.',
    keyPoints: [
      'Performs a shallow comparison of all props by default',
      'Pass a custom comparison function as the second argument for deep control',
      'Only helps when the component renders the same output given the same props',
      'Pair with useCallback/useMemo to ensure stable prop references',
    ],
    codeExample: `// Basic
const List = React.memo(({ items }) => (
  items.map(item => <div key={item.id}>{item.name}</div>)
));

// Custom comparison
const Chart = React.memo(Chart, (prev, next) => {
  return prev.data.length === next.data.length; // skip if length same
});`,
    whenToUse: 'Expensive list items, charts, components under frequently-updating parents, design system primitives.',
    component: <ReactMemoDemo />,
  },
  {
    id: 'custom-hooks',
    label: 'Custom Hooks',
    icon: '🪝',
    simpleDefinition: 'Extract reusable stateful logic into your own hook functions.',
    description: 'Custom hooks are regular JavaScript functions starting with "use" that can call other hooks. They let you extract component logic into reusable functions — sharing behavior without sharing state between components.',
    keyPoints: [
      'Must start with "use" so React can enforce the Rules of Hooks',
      'Each component calling the hook gets its own independent state',
      'Can compose other hooks (useState, useEffect, useRef, etc.)',
      'Perfect for abstracting API calls, form handling, auth, animations',
    ],
    codeExample: `function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
    setLoading(false);
  }, [url]);

  return { data, loading };
}

// Usage — zero boilerplate in the component
const { data, loading } = useFetch('/api/users');`,
    whenToUse: 'Data fetching, form validation, localStorage sync, debounced values, auth, media queries.',
    component: <CustomHooksDemo />,
  },
]

export default tabs
